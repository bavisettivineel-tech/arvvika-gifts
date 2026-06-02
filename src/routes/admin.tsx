import { createFileRoute, Outlet, useRouterState, useNavigate } from "@tanstack/react-router";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { useEffect } from "react";
import { isAdminLoggedIn } from "@/lib/adminAuth";

export const Route = createFileRoute("/admin")({
  component: AdminLayout,
});

function AdminLayout() {
  const router = useRouterState();
  const navigate = useNavigate();
  const isLoginPage = router.location.pathname === "/admin/login";

  useEffect(() => {
    // If trying to access any admin page (other than login) while not authenticated,
    // redirect to admin login.
    if (!isLoginPage && !isAdminLoggedIn()) {
      navigate({ to: "/admin/login", replace: true });
    }
  }, [router.location.pathname]);

  // Always render the login page without the sidebar
  if (isLoginPage) {
    return <Outlet />;
  }

  // Block render until auth confirmed (avoid flash)
  if (!isAdminLoggedIn()) {
    return null;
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
