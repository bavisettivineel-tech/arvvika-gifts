const fs = require('fs');
const path = require('path');

const adminDir = path.join('src', 'components', 'admin');
if (!fs.existsSync(adminDir)) {
  fs.mkdirSync(adminDir, { recursive: true });
}

// 1. Admin Sidebar Component
const sidebarContent = `import { Link, useRouterState } from "@tanstack/react-router";
import { Logo } from "../site/Logo";
import { LayoutDashboard, Package, Grid, Image, ShoppingCart, IndianRupee, Users, Star, Settings, LogOut, Menu, X } from "lucide-react";
import { useState } from "react";

const navItems = [
  { name: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
  { name: "Products", href: "/admin/products", icon: Package },
  { name: "Categories", href: "/admin/categories", icon: Grid },
  { name: "Banners", href: "/admin/banners", icon: Image },
  { name: "Orders", href: "/admin/orders", icon: ShoppingCart },
  { name: "Customers", href: "/admin/customers", icon: Users },
  { name: "Expenses", href: "/admin/expenses", icon: IndianRupee },
  { name: "Reviews", href: "/admin/reviews", icon: Star },
  { name: "Settings", href: "/admin/settings", icon: Settings },
];

export function AdminSidebar() {
  const [open, setOpen] = useState(false);
  const router = useRouterState();
  const currentPath = router.location.pathname;

  return (
    <>
      <div className="lg:hidden flex items-center justify-between p-4 bg-[color:var(--color-charcoal)] text-white">
        <Logo variant="light" />
        <button onClick={() => setOpen(true)} className="p-2"><Menu /></button>
      </div>

      <div className={\`fixed inset-0 z-50 lg:hidden transition-opacity \${open ? "opacity-100" : "opacity-0 pointer-events-none"}\`}>
        <div className="absolute inset-0 bg-black/50" onClick={() => setOpen(false)} />
      </div>

      <aside className={\`fixed lg:sticky top-0 left-0 z-50 h-screen w-64 bg-[color:var(--color-charcoal)] text-white flex flex-col transition-transform \${open ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0\`}>
        <div className="p-6 flex justify-between items-center border-b border-white/10">
          <Logo variant="light" />
          <button onClick={() => setOpen(false)} className="lg:hidden p-1"><X className="size-5" /></button>
        </div>
        
        <div className="p-4 border-b border-white/10 flex items-center gap-3">
          <div className="size-10 rounded-full bg-[color:var(--color-rose)] flex items-center justify-center font-bold text-lg">A</div>
          <div>
            <div className="font-semibold text-sm">Admin User</div>
            <div className="text-xs text-[color:var(--color-gold)]">Administrator</div>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto py-4 flex flex-col gap-1 px-3">
          {navItems.map((item) => {
            const isActive = currentPath.startsWith(item.href);
            return (
              <Link key={item.name} to={item.href} onClick={() => setOpen(false)} className={\`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors \${isActive ? "bg-[color:var(--color-rose)] text-white" : "text-white/70 hover:bg-white/10 hover:text-white"}\`}>
                <item.icon className="size-5" />
                <span className="font-medium">{item.name}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10">
          <Link to="/admin/login" className="flex items-center gap-3 px-3 py-2.5 text-white/70 hover:text-white hover:bg-white/10 rounded-lg transition-colors">
            <LogOut className="size-5" />
            <span className="font-medium">Logout</span>
          </Link>
        </div>
      </aside>
    </>
  );
}
`;
fs.writeFileSync(path.join(adminDir, 'AdminSidebar.tsx'), sidebarContent);

// 2. Admin Layout Route
const adminLayoutContent = `import { createFileRoute, Outlet, useRouterState } from "@tanstack/react-router";
import { AdminSidebar } from "@/components/admin/AdminSidebar";

export const Route = createFileRoute("/admin")({
  component: AdminLayout,
});

function AdminLayout() {
  const router = useRouterState();
  const isLogin = router.location.pathname === "/admin/login";

  if (isLogin) {
    return <Outlet />;
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col lg:flex-row">
      <AdminSidebar />
      <main className="flex-1 p-4 lg:p-8 h-screen overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
}
`;
fs.writeFileSync(path.join('src', 'routes', 'admin.tsx'), adminLayoutContent);

// 3. Generate all admin pages
const adminPages = [
  { name: 'Dashboard', path: 'admin.dashboard', icon: 'LayoutDashboard' },
  { name: 'Products', path: 'admin.products', icon: 'Package' },
  { name: 'Categories', path: 'admin.categories', icon: 'Grid' },
  { name: 'Banners', path: 'admin.banners', icon: 'Image' },
  { name: 'Orders', path: 'admin.orders', icon: 'ShoppingCart' },
  { name: 'Customers', path: 'admin.customers', icon: 'Users' },
  { name: 'Expenses', path: 'admin.expenses', icon: 'IndianRupee' },
  { name: 'Reviews', path: 'admin.reviews', icon: 'Star' },
  { name: 'Settings', path: 'admin.settings', icon: 'Settings' },
];

adminPages.forEach(p => {
  let innerContent = '';
  
  if (p.name === 'Dashboard') {
    innerContent = `
      <div className="grid md:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Today's Revenue", val: "₹12,450", sub: "+14% vs yesterday", color: "text-[color:var(--color-rose)]" },
          { label: "Total Orders", val: "48", sub: "(12 pending)", color: "text-amber-600" },
          { label: "Total Customers", val: "1,204", sub: "+24 new this month", color: "text-green-600" },
          { label: "Products Sold", val: "340", sub: "units this month", color: "text-blue-600" }
        ].map(s => (
          <div key={s.label} className="bg-white p-5 rounded-2xl shadow-sm border-t-4 border-[color:var(--color-gold)]">
            <div className="text-sm text-gray-500 font-medium">{s.label}</div>
            <div className={\`text-3xl font-display font-bold mt-2 \${s.color}\`}>{s.val}</div>
            <div className="text-xs mt-1 text-gray-400">{s.sub}</div>
          </div>
        ))}
      </div>
      
      <div className="grid lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="font-display font-bold text-lg mb-4">Recent Orders</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-gray-50 text-gray-500">
                <tr><th className="p-3">Order #</th><th className="p-3">Customer</th><th className="p-3">Amount</th><th className="p-3">Status</th></tr>
              </thead>
              <tbody>
                <tr className="border-b"><td className="p-3">KCG-202401-001</td><td className="p-3">Priya S.</td><td className="p-3">₹1,499</td><td className="p-3"><span className="bg-amber-100 text-amber-700 px-2 py-1 rounded text-xs font-bold">Pending</span></td></tr>
                <tr className="border-b"><td className="p-3">KCG-202401-002</td><td className="p-3">Rahul V.</td><td className="p-3">₹899</td><td className="p-3"><span className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs font-bold">In Production</span></td></tr>
                <tr className="border-b"><td className="p-3">KCG-202401-003</td><td className="p-3">Anita K.</td><td className="p-3">₹2,499</td><td className="p-3"><span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs font-bold">Delivered</span></td></tr>
              </tbody>
            </table>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="font-display font-bold text-lg mb-4">Low Stock Alerts</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center p-3 bg-red-50 text-red-700 rounded-lg">
              <div><div className="font-bold">Magic Mirror Lamp</div><div className="text-xs">Only 2 left in stock</div></div>
              <button className="bg-white text-red-700 px-3 py-1 rounded shadow-sm text-xs font-bold border border-red-200">Update Stock</button>
            </div>
            <div className="flex justify-between items-center p-3 bg-red-50 text-red-700 rounded-lg">
              <div><div className="font-bold">Engraved Wood Frame</div><div className="text-xs">Out of stock!</div></div>
              <button className="bg-white text-red-700 px-3 py-1 rounded shadow-sm text-xs font-bold border border-red-200">Update Stock</button>
            </div>
          </div>
        </div>
      </div>
    `;
  } else {
    innerContent = `
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 text-center min-h-[400px] flex flex-col items-center justify-center">
        <div className="size-20 bg-gray-50 rounded-full flex items-center justify-center mb-4">
          <span className="text-4xl text-gray-300">🏗️</span>
        </div>
        <h2 className="text-2xl font-display font-bold text-gray-700 mb-2">${p.name} Management Module</h2>
        <p className="text-gray-500 max-w-md mx-auto">This module is part of the admin panel structure. It will feature data tables, CRUD forms, and reporting specific to ${p.name.toLowerCase()}.</p>
        <button className="mt-6 bg-[color:var(--color-rose)] text-white px-6 py-2 rounded-full font-serif font-semibold tracking-widest text-sm uppercase">Add New ${p.name.slice(0, -1)}</button>
      </div>
    `;
  }

  const fileContent = `import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute('/${p.path.replace('.', '/')}')({
  component: Admin${p.name}Page,
});

function Admin${p.name}Page() {
  return (
    <div className="animate-[fade-in_0.3s_ease-out]">
      <div className="flex justify-between items-center mb-6">
        <h1 className="font-display font-bold text-3xl text-gray-800">${p.name}</h1>
        { '${p.name}' !== 'Dashboard' && (
          <button className="bg-[color:var(--color-rose)] text-white px-5 py-2 rounded-lg font-medium shadow-sm hover:bg-[color:var(--color-rose-light)] transition-colors">
            + Create New
          </button>
        )}
      </div>
      ${innerContent}
    </div>
  );
}
`;
  fs.writeFileSync(path.join('src', 'routes', p.path + '.tsx'), fileContent);
});

// 4. Admin Login Page
const loginContent = `import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Logo } from "@/components/site/Logo";
import { Lock } from "lucide-react";

export const Route = createFileRoute("/admin/login")({
  component: AdminLogin,
});

function AdminLogin() {
  const navigate = useNavigate();
  
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    navigate({ to: "/admin/dashboard" });
  };

  return (
    <div className="min-h-screen bg-[color:var(--color-charcoal)] flex flex-col items-center justify-center p-4">
      <div className="mb-8 scale-125"><Logo variant="light" /></div>
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-8 border-t-4 border-[color:var(--color-rose)]">
        <div className="text-center mb-8">
          <div className="size-12 bg-rose-50 text-[color:var(--color-rose)] rounded-full flex items-center justify-center mx-auto mb-3">
            <Lock className="size-6" />
          </div>
          <h1 className="font-display font-bold text-2xl text-[color:var(--color-charcoal)]">Admin Portal</h1>
          <p className="text-sm text-gray-500 mt-1">Sign in to manage your store</p>
        </div>
        
        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
            <input type="email" defaultValue="Customgifts@gmail.com" className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:border-[color:var(--color-rose)] focus:ring-1 focus:ring-[color:var(--color-rose)] outline-none transition-colors" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input type="password" defaultValue="Customgifts56@" className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:border-[color:var(--color-rose)] focus:ring-1 focus:ring-[color:var(--color-rose)] outline-none transition-colors" />
          </div>
          <button type="submit" className="w-full bg-[color:var(--color-rose)] text-white font-medium py-3 rounded-lg hover:bg-[color:var(--color-rose-light)] transition-colors shadow-sm">
            Login to Admin Panel
          </button>
        </form>
      </div>
    </div>
  );
}
`;
fs.writeFileSync(path.join('src', 'routes', 'admin.login.tsx'), loginContent);

console.log('Admin panel built successfully.');
