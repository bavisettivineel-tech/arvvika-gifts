import { SectionHeading } from "./SectionHeading";
import { Instagram } from "lucide-react";
import p1 from "@/assets/prod-1.jpg";
import p2 from "@/assets/prod-2.jpg";
import p3 from "@/assets/prod-3.jpg";
import p4 from "@/assets/prod-4.jpg";

const feed = [p1, p2, p3, p4, p1, p2];

export function InstagramFeed() {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="mx-auto max-w-7xl px-4 md:px-8 text-center">
        <SectionHeading title="Follow Our Journey" subtitle="@aarvikagiiftarticles" />
        <div className="grid grid-cols-2 md:grid-cols-3 gap-1 md:gap-4 mb-10">
          {feed.map((img, i) => (
            <a key={i} href="https://instagram.com/aarvikagiiftarticles" target="_blank" rel="noopener noreferrer" className="relative aspect-square group overflow-hidden bg-[color:var(--color-cream)] md:rounded-xl">
              <img src={img} alt="Instagram post" loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-[color:var(--color-rose)]/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center text-white gap-2">
                <Instagram className="size-8" />
                <span className="font-serif font-semibold tracking-widest uppercase text-xs">View Post</span>
              </div>
            </a>
          ))}
        </div>
        <a href="https://instagram.com/aarvikagiiftarticles" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 border-2 border-[color:var(--color-rose)] text-[color:var(--color-rose)] px-8 py-3.5 rounded-full font-serif font-semibold tracking-[0.18em] uppercase text-sm hover:bg-[color:var(--color-rose)] hover:text-white transition-all shadow-card hover:shadow-hover">
          <Instagram className="size-4" /> Follow Us on Instagram
        </a>
      </div>
    </section>
  );
}
