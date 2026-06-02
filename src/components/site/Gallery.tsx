import { SectionHeading } from "./SectionHeading";
import p1 from "@/assets/prod-1.jpg";
import p2 from "@/assets/prod-2.jpg";
import p3 from "@/assets/prod-3.jpg";
import p4 from "@/assets/prod-4.jpg";

const images = [p1, p2, p3, p4, p1, p2];

export function Gallery() {
  return (
    <section className="py-20 md:py-28 bg-[color:var(--color-cream-deep)]/30">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <SectionHeading title="Our Craft in Action" subtitle="See the transformation" />
        <div className="columns-2 md:columns-3 gap-4 space-y-4">
          {images.map((img, i) => (
            <div key={i} className="break-inside-avoid rounded-xl overflow-hidden shadow-card hover:shadow-hover transition-all">
              <img src={img} alt="Gallery" loading="lazy" className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
