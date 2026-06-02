import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Search, Heart, ShoppingBag, Menu, X, Phone, User } from "lucide-react";
import { Logo } from "./Logo";
import { useCart } from "@/lib/CartContext";

const links = [
  { to: "/", label: "Home" },
  { to: "/products", label: "Products" },
  { to: "/about", label: "About" },
  { to: "/track", label: "Track Order" },
  { to: "/contact", label: "Contact" },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { cartCount } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all ${
        scrolled
          ? "bg-white/85 backdrop-blur-md shadow-card border-b border-[color:var(--color-border)]"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 md:px-8 flex items-center justify-between h-20">
        <Link to="/" className="shrink-0"><Logo /></Link>

        <nav className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <Link
              key={l.label}
              to={l.to}
              className="font-serif font-semibold text-sm uppercase tracking-[0.18em] text-[color:var(--color-charcoal)] hover:text-[color:var(--color-rose)] transition-colors"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 md:gap-4">
          <a
            href="tel:+917396223903"
            className="hidden md:flex items-center gap-2 text-sm font-serif font-semibold text-[color:var(--color-charcoal)] hover:text-[color:var(--color-rose)] transition-colors"
          >
            <Phone className="size-4 text-[color:var(--color-gold)]" />
            +91 73962 23903
          </a>
          <button aria-label="Search" className="p-2 rounded-full hover:bg-[color:var(--color-rose-pale)] transition-colors">
            <Search className="size-5 text-[color:var(--color-charcoal)]" />
          </button>
          <Link aria-label="My Account" to="/login" className="p-2 rounded-full hover:bg-[color:var(--color-rose-pale)] transition-colors">
            <User className="size-5 text-[color:var(--color-charcoal)]" />
          </Link>
          <Link aria-label="Wishlist" to="/wishlist" className="p-2 rounded-full hover:bg-[color:var(--color-rose-pale)] transition-colors relative">
            <Heart className="size-5 text-[color:var(--color-charcoal)]" />
          </Link>
          <Link aria-label="Cart" to="/cart" className="p-2 rounded-full hover:bg-[color:var(--color-rose-pale)] transition-colors relative">
            <ShoppingBag className="size-5 text-[color:var(--color-charcoal)]" />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 size-4 text-[10px] font-bold rounded-full bg-[color:var(--color-rose)] text-white grid place-items-center">{cartCount}</span>
            )}
          </Link>
          <button
            aria-label="Menu"
            className="lg:hidden p-2 rounded-full hover:bg-[color:var(--color-rose-pale)] transition-colors"
            onClick={() => setOpen(true)}
          >
            <Menu className="size-5 text-[color:var(--color-charcoal)]" />
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        className={`lg:hidden fixed inset-0 z-50 transition ${
          open ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        <div
          className={`absolute inset-0 bg-[color:var(--color-charcoal)]/60 transition-opacity ${
            open ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setOpen(false)}
        />
        <aside
          className={`absolute right-0 top-0 h-full w-[82%] max-w-sm bg-[color:var(--color-cream)] shadow-hover p-6 transition-transform ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex justify-between items-center mb-8">
            <Logo />
            <button onClick={() => setOpen(false)} className="p-2 rounded-full hover:bg-[color:var(--color-rose-pale)]">
              <X className="size-5" />
            </button>
          </div>
          <nav className="flex flex-col gap-1">
            {links.map((l) => (
              <Link
                key={l.label}
                to={l.to}
                onClick={() => setOpen(false)}
                className="font-display text-2xl py-3 border-b border-[color:var(--color-border)] hover:text-[color:var(--color-rose)]"
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <a
            href="tel:+917396223903"
            className="mt-8 flex items-center gap-3 px-5 py-3 rounded-full bg-[color:var(--color-rose)] text-white font-serif font-semibold tracking-widest uppercase text-sm"
          >
            <Phone className="size-4" /> +91 73962 23903
          </a>
        </aside>
      </div>
    </header>
  );
}
