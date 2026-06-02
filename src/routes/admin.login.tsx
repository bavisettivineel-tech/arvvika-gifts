import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { Logo } from "@/components/site/Logo";
import { Lock, Eye, EyeOff, AlertCircle } from "lucide-react";
import { useState } from "react";
import { adminLogin } from "@/lib/adminAuth";

export const Route = createFileRoute("/admin/login")({
  component: AdminLogin,
});

function AdminLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("Customgifts@gmail.com");
  const [password, setPassword] = useState("Customgifts56@");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    // Simulate slight delay for UX
    setTimeout(() => {
      const success = adminLogin(email, password);
      if (success) {
        navigate({ to: "/admin/dashboard" });
      } else {
        setError("Invalid email or password. Please try again.");
        setLoading(false);
      }
    }, 600);
  };

  return (
    <div className="min-h-screen bg-[color:var(--color-charcoal)] flex flex-col items-center justify-center p-4">
      {/* Back to site */}
      <Link
        to="/"
        className="mb-8 text-white/50 hover:text-white text-sm font-serif transition-colors"
      >
        ← Back to Aarvika Gift Articles
      </Link>

      <div className="mb-8 scale-125">
        <Logo variant="light" />
      </div>

      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-8 border-t-4 border-[color:var(--color-rose)]">
        <div className="text-center mb-8">
          <div className="size-14 bg-rose-50 text-[color:var(--color-rose)] rounded-full flex items-center justify-center mx-auto mb-3">
            <Lock className="size-7" />
          </div>
          <h1 className="font-display font-bold text-2xl text-[color:var(--color-charcoal)]">
            Admin Portal
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Sign in to manage your store
          </p>
        </div>

        {error && (
          <div className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 mb-5 text-sm font-serif">
            <AlertCircle className="size-4 shrink-0" />
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="admin-email">
              Email Address
            </label>
            <input
              id="admin-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:border-[color:var(--color-rose)] focus:ring-1 focus:ring-[color:var(--color-rose)] outline-none transition-colors"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="admin-password">
              Password
            </label>
            <div className="relative">
              <input
                id="admin-password"
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2.5 pr-11 rounded-lg border border-gray-300 focus:border-[color:var(--color-rose)] focus:ring-1 focus:ring-[color:var(--color-rose)] outline-none transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[color:var(--color-rose)] text-white font-medium py-3 rounded-lg hover:bg-[color:var(--color-rose)]/90 transition-colors shadow-sm disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <svg className="animate-spin size-4" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                </svg>
                Signing in…
              </>
            ) : (
              "Login to Admin Panel"
            )}
          </button>
        </form>

        <div className="mt-6 text-center">
          <Link
            to="/login"
            className="text-sm text-gray-400 hover:text-[color:var(--color-rose)] transition-colors font-serif"
          >
            Customer? Sign in here →
          </Link>
        </div>
      </div>
    </div>
  );
}
