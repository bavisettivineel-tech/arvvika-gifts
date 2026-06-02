import { Phone, MessageCircle, Gift } from "lucide-react";

export function CTA() {
  return (
    <section className="py-16 md:py-24 bg-[color:var(--color-cream)]">
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <div className="relative bg-rose-gold rounded-[2rem] overflow-hidden p-10 md:p-16 text-center text-white shadow-hover">
          <div className="absolute -top-20 -right-20 size-72 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute -bottom-24 -left-16 size-72 rounded-full bg-[color:var(--color-gold-shimmer)]/20 blur-3xl" />
          <Gift className="size-12 mx-auto mb-4 text-[color:var(--color-gold-shimmer)]" />
          <h2 className="font-display font-bold text-3xl md:text-5xl text-white max-w-3xl mx-auto leading-tight">
            Have a special idea? Let's craft it together.
          </h2>
          <p className="mt-4 text-lg font-serif-italic text-white/90 max-w-xl mx-auto">
            Custom orders, bulk gifting & last-minute surprises — we love a creative challenge.
          </p>
          <div className="mt-8 flex flex-wrap gap-4 justify-center relative">
            <a
              href="tel:+917396223903"
              className="inline-flex items-center gap-2 bg-white text-[color:var(--color-rose)] px-7 py-3.5 rounded-full font-serif font-semibold tracking-[0.18em] uppercase text-sm shadow-card hover:scale-105 transition-transform"
            >
              <Phone className="size-4" /> Call +91 73962 23903
            </a>
            <a
              href="https://wa.me/917396223903"
              target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border-2 border-white text-white px-7 py-3.5 rounded-full font-serif font-semibold tracking-[0.18em] uppercase text-sm hover:bg-white hover:text-[color:var(--color-rose)] transition-all"
            >
              <MessageCircle className="size-4" /> WhatsApp Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
