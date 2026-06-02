
-- ==========================================================
-- Roles
-- ==========================================================
create type public.app_role as enum ('admin', 'user');

create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  role public.app_role not null default 'user',
  created_at timestamptz not null default now(),
  unique (user_id, role)
);
alter table public.user_roles enable row level security;

create or replace function public.has_role(_user_id uuid, _role public.app_role)
returns boolean
language sql stable security definer set search_path = public
as $$
  select exists (
    select 1 from public.user_roles
    where user_id = _user_id and role = _role
  )
$$;

create policy "Users can view their own roles"
on public.user_roles for select to authenticated
using (auth.uid() = user_id);

create policy "Admins can view all roles"
on public.user_roles for select to authenticated
using (public.has_role(auth.uid(), 'admin'));

create policy "Admins can manage roles"
on public.user_roles for all to authenticated
using (public.has_role(auth.uid(), 'admin'))
with check (public.has_role(auth.uid(), 'admin'));

-- ==========================================================
-- Updated-at trigger helper
-- ==========================================================
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end; $$;

-- ==========================================================
-- Profiles
-- ==========================================================
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  phone text,
  email text,
  avatar_url text,
  address_line1 text,
  address_line2 text,
  city text,
  state text,
  pincode text,
  loyalty_points integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.profiles enable row level security;

create policy "Users can view their own profile"
on public.profiles for select to authenticated using (auth.uid() = id);
create policy "Users can update their own profile"
on public.profiles for update to authenticated using (auth.uid() = id) with check (auth.uid() = id);
create policy "Users can insert their own profile"
on public.profiles for insert to authenticated with check (auth.uid() = id);
create policy "Admins can view all profiles"
on public.profiles for select to authenticated using (public.has_role(auth.uid(), 'admin'));
create policy "Admins can update all profiles"
on public.profiles for update to authenticated using (public.has_role(auth.uid(), 'admin'));

create trigger profiles_updated_at before update on public.profiles
for each row execute function public.set_updated_at();

-- Auto-create profile + default role on signup
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, email, phone)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', ''),
    new.email,
    coalesce(new.raw_user_meta_data->>'phone', '')
  ) on conflict (id) do nothing;

  insert into public.user_roles (user_id, role)
  values (new.id, 'user') on conflict do nothing;

  return new;
end; $$;

create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

-- ==========================================================
-- Categories
-- ==========================================================
create table public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text,
  image_url text,
  slug text not null unique,
  is_active boolean not null default true,
  display_order integer not null default 0,
  created_at timestamptz not null default now()
);
alter table public.categories enable row level security;

create policy "Anyone can view active categories"
on public.categories for select using (is_active = true);
create policy "Admins manage categories"
on public.categories for all to authenticated
using (public.has_role(auth.uid(), 'admin')) with check (public.has_role(auth.uid(), 'admin'));

-- ==========================================================
-- Products
-- ==========================================================
create table public.products (
  id uuid primary key default gen_random_uuid(),
  category_id uuid references public.categories(id) on delete set null,
  name text not null,
  description text,
  price numeric(10,2) not null,
  discount_price numeric(10,2),
  images text[] not null default '{}',
  customisation_options jsonb not null default '{}'::jsonb,
  allows_photo_upload boolean not null default true,
  stock_quantity integer not null default 0,
  is_active boolean not null default true,
  is_featured boolean not null default false,
  is_combo boolean not null default false,
  average_rating numeric(3,2) not null default 0,
  total_reviews integer not null default 0,
  loyalty_points_earned integer not null default 10,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.products enable row level security;

create policy "Anyone can view active products"
on public.products for select using (is_active = true);
create policy "Admins manage products"
on public.products for all to authenticated
using (public.has_role(auth.uid(), 'admin')) with check (public.has_role(auth.uid(), 'admin'));

create trigger products_updated_at before update on public.products
for each row execute function public.set_updated_at();

create index products_category_idx on public.products(category_id);
create index products_featured_idx on public.products(is_featured) where is_featured = true;

-- ==========================================================
-- Banners
-- ==========================================================
create table public.banners (
  id uuid primary key default gen_random_uuid(),
  title text,
  subtitle text,
  image_url text not null,
  link_url text,
  is_active boolean not null default true,
  display_order integer not null default 0,
  created_at timestamptz not null default now()
);
alter table public.banners enable row level security;

create policy "Anyone can view active banners"
on public.banners for select using (is_active = true);
create policy "Admins manage banners"
on public.banners for all to authenticated
using (public.has_role(auth.uid(), 'admin')) with check (public.has_role(auth.uid(), 'admin'));

-- ==========================================================
-- Cart items
-- ==========================================================
create table public.cart_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete cascade,
  quantity integer not null default 1 check (quantity > 0),
  customisation_data jsonb not null default '{}'::jsonb,
  uploaded_photo_url text,
  created_at timestamptz not null default now()
);
alter table public.cart_items enable row level security;

create policy "Users manage own cart"
on public.cart_items for all to authenticated
using (auth.uid() = user_id) with check (auth.uid() = user_id);

create index cart_items_user_idx on public.cart_items(user_id);

-- ==========================================================
-- Wishlist
-- ==========================================================
create table public.wishlist_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (user_id, product_id)
);
alter table public.wishlist_items enable row level security;

create policy "Users manage own wishlist"
on public.wishlist_items for all to authenticated
using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- ==========================================================
-- Orders
-- ==========================================================
create table public.orders (
  id uuid primary key default gen_random_uuid(),
  order_number text not null unique,
  user_id uuid not null references auth.users(id) on delete restrict,
  items jsonb not null default '[]'::jsonb,
  subtotal numeric(10,2) not null,
  delivery_charge numeric(10,2) not null default 0,
  discount_amount numeric(10,2) not null default 0,
  total_amount numeric(10,2) not null,
  loyalty_points_used integer not null default 0,
  loyalty_points_earned integer not null default 0,
  payment_method text not null default 'razorpay',
  razorpay_order_id text,
  razorpay_payment_id text,
  payment_status text not null default 'pending',
  delivery_type text not null default 'home_delivery',
  delivery_address jsonb,
  status text not null default 'pending',
  whatsapp_notification_sent boolean not null default false,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.orders enable row level security;

create policy "Users view own orders"
on public.orders for select to authenticated using (auth.uid() = user_id);
create policy "Users create own orders"
on public.orders for insert to authenticated with check (auth.uid() = user_id);
create policy "Admins view all orders"
on public.orders for select to authenticated using (public.has_role(auth.uid(), 'admin'));
create policy "Admins update orders"
on public.orders for update to authenticated using (public.has_role(auth.uid(), 'admin'));

create trigger orders_updated_at before update on public.orders
for each row execute function public.set_updated_at();

create index orders_user_idx on public.orders(user_id);

-- ==========================================================
-- Reviews
-- ==========================================================
create table public.reviews (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  rating integer not null check (rating between 1 and 5),
  title text,
  comment text,
  images text[] not null default '{}',
  is_approved boolean not null default false,
  created_at timestamptz not null default now()
);
alter table public.reviews enable row level security;

create policy "Anyone can view approved reviews"
on public.reviews for select using (is_approved = true);
create policy "Users view own reviews"
on public.reviews for select to authenticated using (auth.uid() = user_id);
create policy "Users create own reviews"
on public.reviews for insert to authenticated with check (auth.uid() = user_id);
create policy "Users update own reviews"
on public.reviews for update to authenticated using (auth.uid() = user_id);
create policy "Admins manage reviews"
on public.reviews for all to authenticated
using (public.has_role(auth.uid(), 'admin')) with check (public.has_role(auth.uid(), 'admin'));

create index reviews_product_idx on public.reviews(product_id);

-- ==========================================================
-- Loyalty transactions
-- ==========================================================
create table public.loyalty_transactions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  order_id uuid references public.orders(id) on delete set null,
  points integer not null,
  type text not null,
  description text,
  created_at timestamptz not null default now()
);
alter table public.loyalty_transactions enable row level security;

create policy "Users view own loyalty"
on public.loyalty_transactions for select to authenticated using (auth.uid() = user_id);
create policy "Admins manage loyalty"
on public.loyalty_transactions for all to authenticated
using (public.has_role(auth.uid(), 'admin')) with check (public.has_role(auth.uid(), 'admin'));

-- ==========================================================
-- Expenses (admin only)
-- ==========================================================
create table public.expenses (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null,
  amount numeric(10,2) not null,
  description text,
  date date not null default current_date,
  receipt_url text,
  created_at timestamptz not null default now()
);
alter table public.expenses enable row level security;

create policy "Admins manage expenses"
on public.expenses for all to authenticated
using (public.has_role(auth.uid(), 'admin')) with check (public.has_role(auth.uid(), 'admin'));
