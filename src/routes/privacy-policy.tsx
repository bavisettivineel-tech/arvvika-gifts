import { createFileRoute, Link } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { ArrowLeft, Shield } from "lucide-react";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({ meta: [{ title: "Privacy Policy — Aarvika Gift Articles" }] }),
  component: PrivacyPolicyPage,
});

function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-[color:var(--color-cream)]">
      <Navbar />
      <main className="mx-auto max-w-3xl px-4 md:px-8 py-16">
        <Link to="/" className="inline-flex items-center gap-2 text-sm font-serif font-semibold text-[color:var(--color-charcoal)] hover:text-[color:var(--color-rose)] transition-colors mb-10">
          <ArrowLeft className="size-4" /> Back to Home
        </Link>
        <div className="inline-flex size-14 items-center justify-center rounded-full bg-[color:var(--color-rose-pale)] mb-5">
          <Shield className="size-7 text-[color:var(--color-rose)]" />
        </div>
        <h1 className="font-display text-4xl font-bold text-[color:var(--color-charcoal)] mb-3">Privacy Policy</h1>
        <p className="font-serif text-[color:var(--color-charcoal)]/60 mb-10">Last updated: May 2025</p>
        <div className="bg-white rounded-2xl shadow-card border border-[color:var(--color-border)] p-8 space-y-8 font-serif text-[color:var(--color-charcoal)]/80 leading-relaxed">
          <section>
            <h2 className="font-display text-xl font-bold text-[color:var(--color-charcoal)] mb-3">Information We Collect</h2>
            <p>We collect personal information you provide when placing an order or contacting us — including your name, phone number, email address, delivery address, and any custom design details (photos, text).</p>
          </section>
          <section>
            <h2 className="font-display text-xl font-bold text-[color:var(--color-charcoal)] mb-3">How We Use Your Information</h2>
            <ul className="list-disc list-inside space-y-2">
              <li>To process and fulfil your orders</li>
              <li>To send order updates and delivery notifications</li>
              <li>To respond to your queries and provide customer support</li>
              <li>To improve our products and services</li>
            </ul>
          </section>
          <section>
            <h2 className="font-display text-xl font-bold text-[color:var(--color-charcoal)] mb-3">Data Sharing</h2>
            <p>We do not sell or rent your personal data to third parties. We may share your delivery address with our courier partners solely to fulfil your order.</p>
          </section>
          <section>
            <h2 className="font-display text-xl font-bold text-[color:var(--color-charcoal)] mb-3">Photos You Share</h2>
            <p>Photos shared for custom products are used only for production. We do not use your photos in any marketing material without your explicit consent.</p>
          </section>
          <section>
            <h2 className="font-display text-xl font-bold text-[color:var(--color-charcoal)] mb-3">Contact Us</h2>
            <p>For any privacy concerns, email us at <strong>aarvikagiiftarticles@gmail.com</strong> or WhatsApp at <a href="https://wa.me/917396223903" className="text-[color:var(--color-rose)] underline" target="_blank" rel="noopener noreferrer">+91 73962 23903</a>.</p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
