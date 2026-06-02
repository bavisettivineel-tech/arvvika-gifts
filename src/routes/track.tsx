import { createFileRoute, Link } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { Package, Search, ArrowLeft, MapPin, Clock, CheckCircle2 } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/track")({
  head: () => ({
    meta: [
      { title: "Track Your Order — Aarvika Gift Articles" },
      { name: "description", content: "Track the status of your order from Aarvika Gift Articles. Enter your order ID to get real-time updates." },
    ],
  }),
  component: TrackOrderPage,
});

function TrackOrderPage() {
  const [orderId, setOrderId] = useState("");
  const [searched, setSearched] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (orderId.trim()) setSearched(true);
  };

  return (
    <div className="min-h-screen bg-[color:var(--color-cream)]">
      <Navbar />
      <main className="mx-auto max-w-3xl px-4 md:px-8 py-16">
        <div className="flex items-center gap-4 mb-10">
          <Link to="/" className="flex items-center gap-2 text-sm font-serif font-semibold text-[color:var(--color-charcoal)] hover:text-[color:var(--color-rose)] transition-colors">
            <ArrowLeft className="size-4" /> Back to Home
          </Link>
        </div>

        <div className="text-center mb-12">
          <div className="inline-flex size-16 items-center justify-center rounded-full bg-[color:var(--color-rose-pale)] mb-4">
            <Package className="size-8 text-[color:var(--color-rose)]" />
          </div>
          <h1 className="font-display text-4xl font-bold text-[color:var(--color-charcoal)] mb-3">Track Your Order</h1>
          <p className="font-serif text-[color:var(--color-charcoal)]/60 max-w-md mx-auto">
            Enter your Order ID or the phone number used at checkout to see real-time delivery updates.
          </p>
        </div>

        {/* Search form */}
        <form onSubmit={handleSearch} className="bg-white rounded-2xl shadow-card border border-[color:var(--color-border)] p-8 mb-8">
          <label className="block font-serif font-semibold text-[color:var(--color-charcoal)] mb-2" htmlFor="order-id-input">
            Order ID / Phone Number
          </label>
          <div className="flex gap-3">
            <input
              id="order-id-input"
              type="text"
              value={orderId}
              onChange={(e) => setOrderId(e.target.value)}
              placeholder="e.g. MP-20241023-001 or 9876543210"
              className="flex-1 border border-[color:var(--color-border)] rounded-xl px-4 py-3 font-serif text-[color:var(--color-charcoal)] focus:outline-none focus:ring-2 focus:ring-[color:var(--color-rose)] bg-[color:var(--color-cream)]"
            />
            <button
              type="submit"
              className="px-6 py-3 rounded-xl bg-[color:var(--color-rose)] text-white font-serif font-semibold flex items-center gap-2 hover:bg-[color:var(--color-rose)]/90 transition-colors"
            >
              <Search className="size-4" /> Track
            </button>
          </div>
        </form>

        {/* Result when searched but not found */}
        {searched && (
          <div className="bg-white rounded-2xl shadow-card border border-[color:var(--color-border)] p-8 text-center">
            <p className="font-display text-lg font-bold text-[color:var(--color-charcoal)] mb-2">No order found</p>
            <p className="font-serif text-[color:var(--color-charcoal)]/60 mb-4">
              We couldn't find an order matching <strong>{orderId}</strong>. Please double-check and try again, or{" "}
              <a href="https://wa.me/917396223903" target="_blank" rel="noopener noreferrer" className="text-[color:var(--color-rose)] underline">contact us on WhatsApp</a>.
            </p>
          </div>
        )}

        {/* How it works */}
        <div className="mt-12">
          <h2 className="font-display text-2xl font-bold text-[color:var(--color-charcoal)] mb-6 text-center">How Order Tracking Works</h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { icon: Package, title: "Order Placed", desc: "We receive your order and begin crafting your personalised gift." },
              { icon: Clock, title: "In Production", desc: "Our artisans carefully craft and quality-check your item." },
              { icon: MapPin, title: "Out for Delivery", desc: "Your gift is dispatched and on its way to you." },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-white rounded-2xl border border-[color:var(--color-border)] p-6 text-center shadow-card">
                <div className="inline-flex size-12 items-center justify-center rounded-full bg-[color:var(--color-rose-pale)] mb-4">
                  <Icon className="size-6 text-[color:var(--color-rose)]" />
                </div>
                <h3 className="font-display font-bold text-[color:var(--color-charcoal)] mb-1">{title}</h3>
                <p className="font-serif text-sm text-[color:var(--color-charcoal)]/60">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
