import { createFileRoute, Link } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { ArrowLeft, Truck } from "lucide-react";

export const Route = createFileRoute("/shipping-policy")({
  head: () => ({ meta: [{ title: "Shipping Policy — Aarvika Gift Articles" }] }),
  component: ShippingPolicyPage,
});

function ShippingPolicyPage() {
  return (
    <div className="min-h-screen bg-[color:var(--color-cream)]">
      <Navbar />
      <main className="mx-auto max-w-3xl px-4 md:px-8 py-16">
        <Link to="/" className="inline-flex items-center gap-2 text-sm font-serif font-semibold text-[color:var(--color-charcoal)] hover:text-[color:var(--color-rose)] transition-colors mb-10">
          <ArrowLeft className="size-4" /> Back to Home
        </Link>
        <div className="inline-flex size-14 items-center justify-center rounded-full bg-[color:var(--color-rose-pale)] mb-5">
          <Truck className="size-7 text-[color:var(--color-rose)]" />
        </div>
        <h1 className="font-display text-4xl font-bold text-[color:var(--color-charcoal)] mb-3">Shipping Policy</h1>
        <p className="font-serif text-[color:var(--color-charcoal)]/60 mb-10">Last updated: May 2025</p>
        <div className="bg-white rounded-2xl shadow-card border border-[color:var(--color-border)] p-8 space-y-8 font-serif text-[color:var(--color-charcoal)]/80 leading-relaxed">
          <section>
            <h2 className="font-display text-xl font-bold text-[color:var(--color-charcoal)] mb-3">Processing Time</h2>
            <p>All orders are custom-made. Processing time (production) is typically <strong>2–4 business days</strong> after design approval. During peak seasons it may extend to 5–6 days.</p>
          </section>
          <section>
            <h2 className="font-display text-xl font-bold text-[color:var(--color-charcoal)] mb-3">Delivery Time</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-[color:var(--color-cream)]">
                    <th className="text-left px-4 py-3 font-display font-bold text-[color:var(--color-charcoal)] border border-[color:var(--color-border)]">Delivery Type</th>
                    <th className="text-left px-4 py-3 font-display font-bold text-[color:var(--color-charcoal)] border border-[color:var(--color-border)]">Estimated Days</th>
                    <th className="text-left px-4 py-3 font-display font-bold text-[color:var(--color-charcoal)] border border-[color:var(--color-border)]">Charges</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="px-4 py-3 border border-[color:var(--color-border)]">Standard (Pan India)</td>
                    <td className="px-4 py-3 border border-[color:var(--color-border)]">5–7 business days</td>
                    <td className="px-4 py-3 border border-[color:var(--color-border)]">₹60 (Free above ₹999)</td>
                  </tr>
                  <tr className="bg-[color:var(--color-cream)]">
                    <td className="px-4 py-3 border border-[color:var(--color-border)]">Express Delivery</td>
                    <td className="px-4 py-3 border border-[color:var(--color-border)]">2–3 business days</td>
                    <td className="px-4 py-3 border border-[color:var(--color-border)]">₹150 (select cities)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
          <section>
            <h2 className="font-display text-xl font-bold text-[color:var(--color-charcoal)] mb-3">Tracking</h2>
            <p>Once your order is dispatched, you'll receive a tracking link via WhatsApp. You can also track your order on our <Link to="/track" className="text-[color:var(--color-rose)] underline">Track Order</Link> page.</p>
          </section>
          <section>
            <h2 className="font-display text-xl font-bold text-[color:var(--color-charcoal)] mb-3">Delivery Issues</h2>
            <p>If your order is delayed beyond the estimated date or is lost in transit, please contact us immediately at <a href="https://wa.me/917396223903" className="text-[color:var(--color-rose)] underline" target="_blank" rel="noopener noreferrer">+91 73962 23903</a>. We will resolve it promptly.</p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
