import { Gift } from "lucide-react";

export function LoyaltyBanner() {
  return (
    <div className="bg-rose-gold text-white py-10 shadow-card">
      <div className="mx-auto max-w-7xl px-4 md:px-8 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
        <div className="flex flex-col md:flex-row items-center gap-5">
          <div className="size-16 rounded-full bg-white/20 flex items-center justify-center shrink-0 shadow-inner">
            <Gift className="size-7 text-[color:var(--color-gold-shimmer)]" />
          </div>
          <div>
            <h3 className="font-display font-bold text-2xl md:text-3xl text-white">
              Earn Points on Every Order — Redeem for Discounts!
            </h3>
            <p className="font-serif-italic text-white/90 mt-2 text-lg">
              Join 500+ happy customers already earning rewards.
            </p>
          </div>
        </div>
        <button className="shrink-0 border-2 border-white bg-white/10 backdrop-blur text-white px-8 py-3.5 rounded-full font-serif font-semibold tracking-[0.18em] uppercase text-sm hover:bg-white hover:text-[color:var(--color-rose)] transition-all shadow-hover">
          Learn More
        </button>
      </div>
    </div>
  );
}
