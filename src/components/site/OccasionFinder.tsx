import { SectionHeading } from "./SectionHeading";
import p1 from "@/assets/prod-1.jpg";
import p2 from "@/assets/prod-2.jpg";
import p3 from "@/assets/prod-3.jpg";
import p4 from "@/assets/prod-4.jpg";

const occasions = [
  { name: "Birthday", img: p1 },
  { name: "Anniversary", img: p2 },
  { name: "Wedding", img: p3 },
  { name: "House Warming", img: p4 },
  { name: "Valentine's Day", img: p1 },
];

export function OccasionFinder() {
  return (
    <section className="py-20 md:py-28 bg-[color:var(--color-cream)]">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <SectionHeading title="Find the Perfect Gift" subtitle="Shop by Occasion" />
        <div className="flex gap-4 overflow-x-auto pb-4 md:grid md:grid-cols-5 md:gap-5 snap-x snap-mandatory">
          {occasions.map((occ, i) => (
            <button
              key={`${occ.name}-${i}`}
              className="group snap-start shrink-0 w-[160px] md:w-auto relative aspect-[4/5] rounded-2xl overflow-hidden shadow-card"
            >
              <img
                src={occ.img}
                alt={occ.name}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-5 left-0 right-0 text-center">
                <span className="font-display font-semibold text-white text-lg group-hover:text-[color:var(--color-gold-light)] transition-colors">
                  {occ.name}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
