import { SectionHeading } from "./SectionHeading";
import { Star, Quote } from "lucide-react";

const reviews = [
  { name: "Priya Sharma", city: "Hyderabad", text: "The rotating photo lamp I ordered for my mom's birthday left her in tears. Quality and packaging — both stunning!", initials: "PS" },
  { name: "Rohit Verma", city: "Bangalore", text: "Got a personalised cushion for my wife on our anniversary. The print quality is outstanding and delivery was super fast.", initials: "RV" },
  { name: "Ananya Reddy", city: "Chennai", text: "Aarvika Gift Articles's LED name board is the centrepiece of our living room now. Worth every rupee!", initials: "AR" },
];

export function Testimonials() {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <SectionHeading eyebrow="Words from happy hearts" title="Loved by 500+ Families" subtitle="Real stories from people who gifted with us." />
        <div className="grid md:grid-cols-3 gap-6 md:gap-7">
          {reviews.map((r) => (
            <div key={r.name} className="bg-[color:var(--color-cream)] rounded-2xl p-7 border-l-4 border-[color:var(--color-gold)] shadow-card hover:shadow-hover transition-shadow relative">
              <Quote className="absolute top-5 right-5 size-10 text-[color:var(--color-rose-pale)]" />
              <div className="flex gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-4 fill-[color:var(--color-gold)] text-[color:var(--color-gold)]" />
                ))}
              </div>
              <p className="font-serif italic text-lg text-[color:var(--color-charcoal)] leading-relaxed">"{r.text}"</p>
              <div className="mt-5 flex items-center gap-3">
                <div className="size-12 rounded-full bg-rose-gold text-white grid place-items-center font-display font-bold">
                  {r.initials}
                </div>
                <div>
                  <div className="font-display font-semibold">{r.name}</div>
                  <div className="font-serif-italic text-sm text-[color:var(--color-text-muted)]">{r.city}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
