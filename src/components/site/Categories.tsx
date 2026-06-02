import { SectionHeading } from "./SectionHeading";
import frames from "@/assets/cat-frames.jpg";
import lamps from "@/assets/cat-lamps.jpg";
import balloons from "@/assets/cat-balloons.jpg";
import cushions from "@/assets/cat-cushions.jpg";
import led from "@/assets/cat-led.jpg";

const cats = [
  { name: "Photo Frames", img: frames },
  { name: "Magic Mirror Lamps", img: lamps },
  { name: "Balloon Decorations", img: balloons },
  { name: "Cushions & Mugs", img: cushions },
  { name: "LED Name Boards", img: led },
];

export function Categories() {
  return (
    <section className="py-20 md:py-28 bg-[color:var(--color-cream)]">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <SectionHeading
          eyebrow="Handcrafted with Love"
          title="Shop By Category"
          subtitle="Explore handpicked collections, personalised just for your moments."
        />
        <div className="flex gap-5 overflow-x-auto pb-4 lg:grid lg:grid-cols-5 lg:gap-6 lg:overflow-visible snap-x snap-mandatory">
          {cats.map((c) => (
            <button
              key={c.name}
              className="group snap-start shrink-0 w-[180px] lg:w-auto bg-white rounded-2xl border border-[color:var(--color-border)] overflow-hidden text-left shadow-card hover:shadow-hover hover:-translate-y-2 hover:border-[color:var(--color-gold)] transition-all duration-300"
            >
              <div className="aspect-[4/5] overflow-hidden bg-[color:var(--color-cream-deep)]">
                <img
                  src={c.img}
                  alt={c.name}
                  loading="lazy"
                  width={768}
                  height={768}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              <div className="px-4 py-4 text-center">
                <div className="font-display font-semibold text-[color:var(--color-charcoal)]">{c.name}</div>
                <div className="font-serif-italic text-xs text-[color:var(--color-gold)] mt-1 tracking-widest uppercase">
                  Shop now →
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
