import { SectionHeading } from "./SectionHeading";
import { MousePointerClick, Brush, Hammer, PackageCheck } from "lucide-react";

const steps = [
  { n: "01", title: "Choose Your Gift", desc: "Browse curated collections crafted for every occasion.", Icon: MousePointerClick },
  { n: "02", title: "Personalise It", desc: "Upload photos, add names, pick colours — make it yours.", Icon: Brush },
  { n: "03", title: "We Craft It", desc: "Our artisans handcraft each piece with care & detail.", Icon: Hammer },
  { n: "04", title: "Delivered with Love", desc: "Beautifully packed & delivered Pan India to your door.", Icon: PackageCheck },
];

export function HowItWorks() {
  return (
    <section className="py-20 md:py-28 bg-[color:var(--color-cream)] relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <SectionHeading eyebrow="The Manu Process" title="From Idea to Doorstep" subtitle="Four simple steps to a gift they'll never forget." />
        <div className="grid md:grid-cols-4 gap-6 md:gap-4 relative">
          <div className="hidden md:block absolute top-12 left-[12%] right-[12%] h-px border-t-2 border-dashed border-[color:var(--color-gold)]/50" />
          {steps.map((s) => (
            <div key={s.n} className="relative bg-white rounded-2xl p-7 shadow-card hover:shadow-hover transition-shadow text-center">
              <div className="size-20 mx-auto rounded-full bg-gold-grad grid place-items-center shadow-gold relative z-10">
                <s.Icon className="size-8 text-[color:var(--color-charcoal)]" strokeWidth={1.6} />
              </div>
              <div className="font-display font-black text-5xl text-shimmer mt-4 leading-none">{s.n}</div>
              <h3 className="font-display font-bold text-xl mt-3">{s.title}</h3>
              <p className="font-body text-[color:var(--color-text-muted)] mt-2 text-base leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
