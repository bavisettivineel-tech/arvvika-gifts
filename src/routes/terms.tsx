import { createFileRoute, Link } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { ArrowLeft, FileText } from "lucide-react";

export const Route = createFileRoute("/terms")({
  head: () => ({ meta: [{ title: "Terms & Conditions — Aarvika Gift Articles" }] }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <div className="min-h-screen bg-[color:var(--color-cream)]">
      <Navbar />
      <main className="mx-auto max-w-3xl px-4 md:px-8 py-16">
        <Link to="/" className="inline-flex items-center gap-2 text-sm font-serif font-semibold text-[color:var(--color-charcoal)] hover:text-[color:var(--color-rose)] transition-colors mb-10">
          <ArrowLeft className="size-4" /> Back to Home
        </Link>
        <div className="inline-flex size-14 items-center justify-center rounded-full bg-[color:var(--color-rose-pale)] mb-5">
          <FileText className="size-7 text-[color:var(--color-rose)]" />
        </div>
        <h1 className="font-display text-4xl font-bold text-[color:var(--color-charcoal)] mb-3">Terms & Conditions</h1>
        <p className="font-serif text-[color:var(--color-charcoal)]/60 mb-10">Last updated: May 2025</p>
        <div className="bg-white rounded-2xl shadow-card border border-[color:var(--color-border)] p-8 space-y-8 font-serif text-[color:var(--color-charcoal)]/80 leading-relaxed">
          <section>
            <h2 className="font-display text-xl font-bold text-[color:var(--color-charcoal)] mb-3">1. Acceptance of Terms</h2>
            <p>By placing an order with Aarvika Gift Articles, you agree to be bound by these terms and conditions. Please read them carefully before ordering.</p>
          </section>
          <section>
            <h2 className="font-display text-xl font-bold text-[color:var(--color-charcoal)] mb-3">2. Orders & Customisation</h2>
            <ul className="list-disc list-inside space-y-2">
              <li>All orders are made-to-order and personalised.</li>
              <li>You are responsible for providing accurate customisation details (names, photos, messages).</li>
              <li>Production begins only after you approve the design preview.</li>
              <li>Orders cannot be cancelled once production has started.</li>
            </ul>
          </section>
          <section>
            <h2 className="font-display text-xl font-bold text-[color:var(--color-charcoal)] mb-3">3. Payment</h2>
            <p>Full payment is required before production. All prices are in Indian Rupees (INR) and inclusive of GST where applicable.</p>
          </section>
          <section>
            <h2 className="font-display text-xl font-bold text-[color:var(--color-charcoal)] mb-3">4. Intellectual Property</h2>
            <p>By sharing photos or creative content with us, you confirm you have the right to use that content and grant us permission to use it solely for producing your order.</p>
          </section>
          <section>
            <h2 className="font-display text-xl font-bold text-[color:var(--color-charcoal)] mb-3">5. Governing Law</h2>
            <p>These terms are governed by the laws of India. Any disputes shall be subject to the jurisdiction of courts in Hyderabad, Telangana.</p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
