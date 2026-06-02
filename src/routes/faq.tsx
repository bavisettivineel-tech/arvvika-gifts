import { createFileRoute, Link } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { ChevronDown, ArrowLeft } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ — Aarvika Gift Articles" },
      { name: "description", content: "Frequently asked questions about ordering, customisation, delivery, and returns at Aarvika Gift Articles." },
    ],
  }),
  component: FAQPage,
});

const faqs = [
  {
    q: "How do I place a customised order?",
    a: "Simply browse our products, choose your item, and WhatsApp us at +91 73962 23903 with your design details (name, photo, message). Our team will guide you through the process and send you a preview before production.",
  },
  {
    q: "How long does delivery take?",
    a: "Standard delivery takes 5–7 business days. Express delivery (2–3 days) is available for select cities. Delivery timelines may vary slightly during peak seasons like Diwali or Valentine's Day.",
  },
  {
    q: "Can I see a preview before my order is made?",
    a: "Yes! We always send a digital proof/preview for your approval before we start production. Your satisfaction is our priority.",
  },
  {
    q: "What if I'm not happy with the product?",
    a: "We have a 100% satisfaction guarantee. If the product has a manufacturing defect or doesn't match the approved preview, we will replace it free of charge. Please contact us within 48 hours of delivery.",
  },
  {
    q: "Do you deliver across India?",
    a: "Yes, we deliver Pan India via trusted courier partners. Free shipping is available on orders above ₹999.",
  },
  {
    q: "What image quality is required for photo products?",
    a: "Please share the highest resolution photo you have. A minimum of 1 MB file size is recommended. Blurry or very low-resolution photos may affect print quality.",
  },
  {
    q: "Can I order in bulk for corporate or event gifting?",
    a: "Absolutely! We offer special bulk pricing and branding options for corporate orders, weddings, and events. Contact us at +91 73962 23903 for a custom quote.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept UPI, credit/debit cards, net banking, and bank transfers. Full payment is required before production begins.",
  },
];

function FAQPage() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-[color:var(--color-cream)]">
      <Navbar />
      <main className="mx-auto max-w-3xl px-4 md:px-8 py-16">
        <Link to="/" className="inline-flex items-center gap-2 text-sm font-serif font-semibold text-[color:var(--color-charcoal)] hover:text-[color:var(--color-rose)] transition-colors mb-10">
          <ArrowLeft className="size-4" /> Back to Home
        </Link>
        <h1 className="font-display text-4xl font-bold text-[color:var(--color-charcoal)] mb-3">Frequently Asked Questions</h1>
        <p className="font-serif text-[color:var(--color-charcoal)]/60 mb-10">Everything you need to know about our products and process.</p>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-white rounded-2xl border border-[color:var(--color-border)] shadow-card overflow-hidden">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between px-6 py-5 text-left gap-4"
              >
                <span className="font-display font-semibold text-[color:var(--color-charcoal)]">{faq.q}</span>
                <ChevronDown className={`size-5 text-[color:var(--color-rose)] shrink-0 transition-transform ${open === i ? "rotate-180" : ""}`} />
              </button>
              {open === i && (
                <div className="px-6 pb-5 font-serif text-[color:var(--color-charcoal)]/70 leading-relaxed border-t border-[color:var(--color-border)] pt-4">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-14 bg-[color:var(--color-rose-pale)] rounded-2xl p-8 text-center">
          <h2 className="font-display text-xl font-bold text-[color:var(--color-charcoal)] mb-2">Still have questions?</h2>
          <p className="font-serif text-[color:var(--color-charcoal)]/70 mb-5">Our team is happy to help you. Reach out on WhatsApp for the fastest response.</p>
          <a
            href="https://wa.me/917396223903"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-3 rounded-full bg-[color:var(--color-rose)] text-white font-serif font-semibold tracking-widest uppercase text-sm hover:bg-[color:var(--color-rose)]/90 transition-colors"
          >
            Chat on WhatsApp
          </a>
        </div>
      </main>
      <Footer />
    </div>
  );
}
