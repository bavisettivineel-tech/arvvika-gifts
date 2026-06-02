import { createFileRoute, Link } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { ArrowLeft, RefreshCcw } from "lucide-react";

export const Route = createFileRoute("/return-policy")({
  head: () => ({ meta: [{ title: "Return Policy — Aarvika Gift Articles" }] }),
  component: ReturnPolicyPage,
});

function ReturnPolicyPage() {
  return (
    <div className="min-h-screen bg-[color:var(--color-cream)]">
      <Navbar />
      <main className="mx-auto max-w-3xl px-4 md:px-8 py-16">
        <Link to="/" className="inline-flex items-center gap-2 text-sm font-serif font-semibold text-[color:var(--color-charcoal)] hover:text-[color:var(--color-rose)] transition-colors mb-10">
          <ArrowLeft className="size-4" /> Back to Home
        </Link>
        <div className="inline-flex size-14 items-center justify-center rounded-full bg-[color:var(--color-rose-pale)] mb-5">
          <RefreshCcw className="size-7 text-[color:var(--color-rose)]" />
        </div>
        <h1 className="font-display text-4xl font-bold text-[color:var(--color-charcoal)] mb-3">Return & Replacement Policy</h1>
        <p className="font-serif text-[color:var(--color-charcoal)]/60 mb-10">Last updated: May 2025</p>
        <div className="bg-white rounded-2xl shadow-card border border-[color:var(--color-border)] p-8 space-y-8 font-serif text-[color:var(--color-charcoal)]/80 leading-relaxed">
          <section>
            <h2 className="font-display text-xl font-bold text-[color:var(--color-charcoal)] mb-3">Eligible for Replacement</h2>
            <ul className="list-disc list-inside space-y-2">
              <li>Product arrives damaged or broken due to transit</li>
              <li>Manufacturing defect (blurry print, incorrect colour)</li>
              <li>Product does not match the approved design preview</li>
              <li>Wrong item delivered</li>
            </ul>
            <p className="mt-3">Contact us within <strong>48 hours of delivery</strong> with photos. We will replace free of charge.</p>
          </section>
          <section>
            <h2 className="font-display text-xl font-bold text-[color:var(--color-charcoal)] mb-3">Not Eligible for Return</h2>
            <ul className="list-disc list-inside space-y-2">
              <li>Change of mind after production has started</li>
              <li>Incorrect details provided by the customer</li>
              <li>Damage caused by improper handling after delivery</li>
            </ul>
          </section>
          <section>
            <h2 className="font-display text-xl font-bold text-[color:var(--color-charcoal)] mb-3">How to Raise a Complaint</h2>
            <p>WhatsApp us at <a href="https://wa.me/917396223903" className="text-[color:var(--color-rose)] underline" target="_blank" rel="noopener noreferrer">+91 73962 23903</a> with photos and your Order ID within 48 hours of delivery.</p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
