import heroLamp from "@/assets/hero-lamp.jpg";
import prod1 from "@/assets/prod-1.jpg";
import prod3 from "@/assets/prod-3.jpg";
import catLamps from "@/assets/cat-lamps.jpg";
import { Truck, ShieldCheck, Star, Sparkles } from "lucide-react";
import { Link } from "@tanstack/react-router";

export function Hero() {
  return (
    <section className="relative bg-hero overflow-hidden">
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, var(--color-rose) 0, transparent 40%), radial-gradient(circle at 80% 70%, var(--color-gold) 0, transparent 45%)",
        }}
      />
      <div className="mx-auto max-w-7xl px-4 md:px-8 pt-12 pb-20 md:pt-20 md:pb-32 grid lg:grid-cols-[1.1fr_1fr] gap-12 items-center relative">
        {/* Left */}
        <div className="animate-[fade-up_0.7s_ease-out_both]">
          <span className="inline-flex items-center gap-2 bg-gold-grad text-[color:var(--color-charcoal)] px-4 py-1.5 rounded-full text-xs font-serif font-semibold tracking-[0.22em] uppercase shadow-gold">
            <Sparkles className="size-3.5" /> Premium Customised Gifts
          </span>
          <h1 className="font-display font-bold text-[44px] leading-[1.05] md:text-[68px] mt-6 text-[color:var(--color-charcoal)]">
            Make Every Moment{" "}
            <span className="underline-shimmer text-[color:var(--color-rose)] italic font-display">
              Unforgettable
            </span>
          </h1>
          <p className="mt-6 text-lg md:text-xl text-[color:var(--color-text-muted)] max-w-xl leading-relaxed font-body">
            From personalised photo frames to magical rotating lamps — we craft gifts that speak from the heart.
            <span className="block mt-1 text-[color:var(--color-charcoal)] font-serif italic">Pan India delivery.</span>
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/products"
              className="group inline-flex items-center gap-2 bg-[color:var(--color-rose)] text-white px-8 py-4 rounded-full font-serif font-semibold tracking-[0.18em] uppercase text-sm border border-[color:var(--color-gold)] shadow-card hover:shadow-hover hover:bg-[color:var(--color-rose-light)] transition-all hover:scale-[1.03]"
            >
              Shop Now
              <span className="size-1.5 rounded-full bg-white group-hover:scale-150 transition-transform" />
            </Link>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 border-2 border-[color:var(--color-rose)] text-[color:var(--color-rose)] px-8 py-4 rounded-full font-serif font-semibold tracking-[0.18em] uppercase text-sm hover:bg-[color:var(--color-rose-pale)] transition-all"
            >
              Explore Collections
            </Link>
          </div>
          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-[color:var(--color-text-muted)] font-body">
            <span className="inline-flex items-center gap-2"><Truck className="size-4 text-[color:var(--color-gold)]" /> Pan India Delivery</span>
            <span className="inline-flex items-center gap-2"><ShieldCheck className="size-4 text-[color:var(--color-gold)]" /> 100% Secure Payment</span>
            <span className="inline-flex items-center gap-2"><Star className="size-4 fill-[color:var(--color-gold)] text-[color:var(--color-gold)]" /> 4.9 Rated Shop</span>
          </div>
        </div>

        {/* Right */}
        <div className="relative h-[460px] md:h-[560px] animate-[fade-in_0.9s_ease-out_both]">
          <div className="absolute inset-0 rounded-[2rem] overflow-hidden shadow-hover border border-[color:var(--color-gold)]/30">
            <img
              src={heroLamp}
              alt="Personalised magic mirror lamp with rose petals — Aarvika Gift Articles"
              width={1024}
              height={1280}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[color:var(--color-charcoal)]/30 via-transparent to-transparent" />
          </div>

          {/* Floating cards */}
          <FloatCard
            img={prod1}
            title="Engraved Frame"
            price="₹899"
            className="top-6 -left-2 md:-left-10"
            delay="0s"
          />
          <FloatCard
            img={prod3}
            title="Photo Mug"
            price="₹349"
            className="bottom-10 -left-4 md:-left-12"
            delay="1.2s"
          />
          <FloatCard
            img={catLamps}
            title="Rose LED Lamp"
            price="₹1,299"
            className="top-1/3 -right-2 md:-right-8"
            delay="0.6s"
          />
        </div>
      </div>
    </section>
  );
}

function FloatCard({
  img, title, price, className, delay,
}: { img: string; title: string; price: string; className?: string; delay: string }) {
  return (
    <div
      className={`absolute w-44 bg-white rounded-2xl border border-[color:var(--color-gold)]/40 shadow-hover p-2 ${className}`}
      style={{ animation: "float 4s ease-in-out infinite", animationDelay: delay }}
    >
      <img src={img} alt={title} loading="lazy" className="w-full h-24 object-cover rounded-xl" />
      <div className="px-2 py-2">
        <div className="font-display font-bold text-sm text-[color:var(--color-charcoal)] truncate">{title}</div>
        <div className="font-display font-bold text-[color:var(--color-rose)]">{price}</div>
      </div>
    </div>
  );
}
