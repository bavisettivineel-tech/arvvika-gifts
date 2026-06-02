import { Link, useRouterState, useNavigate } from "@tanstack/react-router";
import { Logo } from "../site/Logo";
import { LayoutDashboard, Package, Grid, Image, ShoppingCart, IndianRupee, Users, Star, Settings, LogOut, Menu, X } from "lucide-react";
import { useState } from "react";
import { adminLogout } from "@/lib/adminAuth";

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
  const navigate = useNavigate();
  const currentPath = router.location.pathname;

  const handleLogout = () => {
    adminLogout();
    navigate({ to: "/admin/login", replace: true });
  };

  return (
    <>
      <div className="lg:hidden flex items-center justify-between p-4 bg-[color:var(--color-charcoal)] text-white">
        <Logo variant="light" />
        <button onClick={() => setOpen(true)} className="p-2"><Menu /></button>
      </div>

      <div className={`fixed inset-0 z-50 lg:hidden transition-opacity ${open ? "opacity-100" : "opacity-0 pointer-events-none"}`}>
        <div className="absolute inset-0 bg-black/50" onClick={() => setOpen(false)} />
      </div>

      <aside className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-64 bg-[color:var(--color-charcoal)] text-white flex flex-col transition-transform ${open ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0`}>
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
              <Link key={item.name} to={item.href} onClick={() => setOpen(false)} className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${isActive ? "bg-[color:var(--color-rose)] text-white" : "text-white/70 hover:bg-white/10 hover:text-white"}`}>
                <item.icon className="size-5" />
                <span className="font-medium">{item.name}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 text-white/70 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
          >
            <LogOut className="size-5" />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}
