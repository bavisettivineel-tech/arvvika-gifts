import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Logo } from "@/components/site/Logo";
import { Mail, Lock, Eye, EyeOff, ArrowLeft } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Login — Aarvika Gift Articles" },
      { name: "description", content: "Sign in to your Aarvika Gift Articles account to track orders, manage your wishlist, and more." },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate({ to: "/" });
  };

  return (
    <div className="min-h-screen bg-[color:var(--color-cream)] flex flex-col">
      {/* Top bar */}
      <div className="px-6 py-5 flex items-center justify-between max-w-7xl mx-auto w-full">
        <Link to="/" className="shrink-0"><Logo /></Link>
        <Link
          to="/"
          className="flex items-center gap-2 text-sm font-serif font-semibold text-[color:var(--color-charcoal)] hover:text-[color:var(--color-rose)] transition-colors"
        >
          <ArrowLeft className="size-4" /> Back to Home
        </Link>
      </div>

      {/* Card */}
      <div className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          {/* Decorative top accent */}
          <div className="h-1.5 rounded-t-2xl bg-gradient-to-r from-[color:var(--color-rose)] via-[color:var(--color-gold)] to-[color:var(--color-rose)]" />

          <div className="bg-white rounded-b-2xl shadow-hover border border-[color:var(--color-border)] border-t-0 p-8">
            {/* Header */}
            <div className="text-center mb-8">
              <h1 className="font-display text-3xl font-bold text-[color:var(--color-charcoal)]">
                {mode === "login" ? "Welcome Back" : "Create Account"}
              </h1>
              <p className="font-serif text-[color:var(--color-charcoal)]/60 mt-2 text-sm">
                {mode === "login"
                  ? "Sign in to access your orders & wishlist"
                  : "Join us for a personalised gifting experience"}
              </p>
            </div>

            {/* Tab toggle */}
            <div className="flex rounded-xl bg-[color:var(--color-cream)] p-1 mb-7 border border-[color:var(--color-border)]">
              {(["login", "signup"] as const).map((m) => (
                <button
                  key={m}
                  onClick={() => setMode(m)}
                  className={`flex-1 py-2 rounded-lg text-sm font-serif font-semibold transition-all ${
                    mode === m
                      ? "bg-[color:var(--color-rose)] text-white shadow-sm"
                      : "text-[color:var(--color-charcoal)]/60 hover:text-[color:var(--color-charcoal)]"
                  }`}
                >
                  {m === "login" ? "Sign In" : "Sign Up"}
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === "signup" && (
                <div>
                  <label className="block text-sm font-serif font-semibold text-[color:var(--color-charcoal)] mb-1.5" htmlFor="login-name">
                    Full Name
                  </label>
                  <input
                    id="login-name"
                    type="text"
                    required
                    placeholder="Your full name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-[color:var(--color-border)] font-serif text-[color:var(--color-charcoal)] bg-[color:var(--color-cream)] focus:outline-none focus:ring-2 focus:ring-[color:var(--color-rose)] transition"
                  />
                </div>
              )}

              <div>
                <label className="block text-sm font-serif font-semibold text-[color:var(--color-charcoal)] mb-1.5" htmlFor="login-email">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 size-4 text-[color:var(--color-charcoal)]/40" />
                  <input
                    id="login-email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full pl-11 pr-4 py-3 rounded-xl border border-[color:var(--color-border)] font-serif text-[color:var(--color-charcoal)] bg-[color:var(--color-cream)] focus:outline-none focus:ring-2 focus:ring-[color:var(--color-rose)] transition"
                  />
                </div>
              </div>

              {mode === "signup" && (
                <div>
                  <label className="block text-sm font-serif font-semibold text-[color:var(--color-charcoal)] mb-1.5" htmlFor="login-phone">
                    Phone Number
                  </label>
                  <input
                    id="login-phone"
                    type="tel"
                    placeholder="+91 XXXXX XXXXX"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-[color:var(--color-border)] font-serif text-[color:var(--color-charcoal)] bg-[color:var(--color-cream)] focus:outline-none focus:ring-2 focus:ring-[color:var(--color-rose)] transition"
                  />
                </div>
              )}

              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label className="text-sm font-serif font-semibold text-[color:var(--color-charcoal)]" htmlFor="login-password">
                    Password
                  </label>
                  {mode === "login" && (
                    <button type="button" className="text-xs font-serif text-[color:var(--color-rose)] hover:underline">
                      Forgot password?
                    </button>
                  )}
                </div>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 size-4 text-[color:var(--color-charcoal)]/40" />
                  <input
                    id="login-password"
                    type={showPassword ? "text" : "password"}
                    required
                    placeholder="••••••••"
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    className="w-full pl-11 pr-12 py-3 rounded-xl border border-[color:var(--color-border)] font-serif text-[color:var(--color-charcoal)] bg-[color:var(--color-cream)] focus:outline-none focus:ring-2 focus:ring-[color:var(--color-rose)] transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[color:var(--color-charcoal)]/40 hover:text-[color:var(--color-charcoal)] transition"
                  >
                    {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full mt-2 py-3.5 rounded-xl bg-[color:var(--color-rose)] text-white font-serif font-bold tracking-widest uppercase text-sm hover:bg-[color:var(--color-rose)]/90 transition-colors shadow-sm"
              >
                {mode === "login" ? "Sign In" : "Create Account"}
              </button>
            </form>

            {/* Divider */}
            <div className="flex items-center gap-4 my-6">
              <div className="flex-1 h-px bg-[color:var(--color-border)]" />
              <span className="text-xs font-serif text-[color:var(--color-charcoal)]/40">OR</span>
              <div className="flex-1 h-px bg-[color:var(--color-border)]" />
            </div>

            {/* WhatsApp login */}
            <a
              href="https://wa.me/917396223903?text=Hi%2C%20I%20want%20to%20login%20to%20my%20account"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 w-full py-3 rounded-xl border-2 border-green-500 text-green-600 font-serif font-semibold text-sm hover:bg-green-50 transition-colors"
            >
              <svg className="size-5 fill-green-500" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              Continue with WhatsApp
            </a>

            <p className="text-center text-xs font-serif text-[color:var(--color-charcoal)]/40 mt-6">
              By continuing, you agree to our{" "}
              <Link to="/terms" className="text-[color:var(--color-rose)] hover:underline">Terms</Link>
              {" & "}
              <Link to="/privacy-policy" className="text-[color:var(--color-rose)] hover:underline">Privacy Policy</Link>
            </p>

            {/* Admin portal separator */}
            <div className="mt-8 pt-6 border-t border-[color:var(--color-border)] text-center">
              <Link
                to="/admin/login"
                className="inline-flex items-center gap-2 text-xs font-serif text-[color:var(--color-charcoal)]/40 hover:text-[color:var(--color-charcoal)] transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="size-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                </svg>
                Admin Portal Sign In
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
