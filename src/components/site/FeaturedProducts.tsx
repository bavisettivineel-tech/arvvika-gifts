import { useState } from "react";
import { Heart, Star, ShoppingBag, Tag, Check } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { useCart } from "@/lib/CartContext";
import { toast } from "sonner";
import p1 from "@/assets/prod-1.jpg";
import p2 from "@/assets/prod-2.jpg";
import p3 from "@/assets/prod-3.jpg";
import p4 from "@/assets/prod-4.jpg";
import frames from "@/assets/cat-frames.jpg";
import lamps from "@/assets/cat-lamps.jpg";
import led from "@/assets/cat-led.jpg";
import cushions from "@/assets/cat-cushions.jpg";

type P = { id: string; name: string; tag: string; price: number; mrp?: number; img: string; cat: string; rating: number; reviews: number; sale?: boolean };

const products: P[] = [
  { id: "1", name: "Engraved Memory Plaque", tag: "Photo Frames", price: 899, mrp: 1299, img: p1, cat: "frames", rating: 4.9, reviews: 128, sale: true },
  { id: "2", name: "Crystal Photo LED Lamp", tag: "Lamps", price: 1499, mrp: 1999, img: p2, cat: "lamps", rating: 4.8, reviews: 96, sale: true },
  { id: "3", name: "Personalised Photo Mug", tag: "Cushions & Mugs", price: 349, img: p3, cat: "mugs", rating: 4.9, reviews: 312 },
  { id: "4", name: "Rose Bloom Cushion", tag: "Cushions & Mugs", price: 599, mrp: 799, img: p4, cat: "mugs", rating: 4.7, reviews: 84, sale: true },
  { id: "5", name: "Floral Wood Photo Frame", tag: "Photo Frames", price: 749, img: frames, cat: "frames", rating: 4.8, reviews: 154 },
  { id: "6", name: "Rose Magic Mirror Lamp", tag: "Lamps", price: 1299, mrp: 1699, img: lamps, cat: "lamps", rating: 4.9, reviews: 201, sale: true },
  { id: "7", name: "Custom Neon Name Board", tag: "LED Boards", price: 2499, img: led, cat: "led", rating: 5.0, reviews: 47 },
  { id: "8", name: "Couple Photo Cushion", tag: "Cushions & Mugs", price: 649, img: cushions, cat: "mugs", rating: 4.8, reviews: 178 },
];

const tabs = [
  { id: "all", label: "All" },
  { id: "frames", label: "Photo Frames" },
  { id: "lamps", label: "Lamps" },
  { id: "mugs", label: "Cushions & Mugs" },
  { id: "led", label: "LED Boards" },
];

export function FeaturedProducts() {
  const [active, setActive] = useState("all");
  const list = active === "all" ? products : products.filter((p) => p.cat === active);
  return (
    <section className="py-20 md:py-28 bg-[color:var(--color-cream-deep)]/40">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <SectionHeading eyebrow="Loved by hundreds" title="Our Bestsellers" subtitle="Designs our customers can't stop gifting." />
        <div className="flex flex-wrap gap-3 justify-center mb-10">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setActive(t.id)}
              className={`px-5 py-2 rounded-full text-sm font-serif font-semibold tracking-widest uppercase transition-all ${
                active === t.id
                  ? "bg-[color:var(--color-rose)] text-white shadow-card"
                  : "bg-white text-[color:var(--color-rose)] border border-[color:var(--color-border)] hover:border-[color:var(--color-rose)]"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 md:gap-7">
          {list.map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
        </div>
        <div className="text-center mt-12">
          <button className="border-2 border-[color:var(--color-rose)] text-[color:var(--color-rose)] px-8 py-3.5 rounded-full font-serif font-semibold tracking-[0.18em] uppercase text-sm hover:bg-[color:var(--color-rose)] hover:text-white transition-all">
            View All Products
          </button>
        </div>
      </div>
    </section>
  );
}

function ProductCard({ p }: { p: P }) {
  const [liked, setLiked] = useState(false);
  const { addToCart } = useCart();
  
  const handleAddToCart = () => {
    addToCart({ id: p.id, name: p.name, price: p.price, img: p.img });
    toast.success(`${p.name} added to cart`);
  };

  return (
    <article className="group bg-white rounded-2xl shadow-card hover:shadow-hover transition-all duration-300 overflow-hidden border border-transparent hover:border-[color:var(--color-gold)]/40 hover:-translate-y-1.5">
      <div className="relative aspect-square overflow-hidden bg-[color:var(--color-cream-deep)]">
        <img src={p.img} alt={p.name} loading="lazy" width={768} height={768}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
        {p.sale && (
          <span className="absolute top-3 left-3 bg-[color:var(--color-rose)] text-white text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-full shadow-card">
            Sale
          </span>
        )}
        <button
          onClick={() => setLiked((v) => !v)}
          aria-label="Add to wishlist"
          className="absolute top-3 right-3 size-9 grid place-items-center bg-white/90 backdrop-blur rounded-full shadow-card hover:scale-110 transition-transform"
        >
          <Heart className={`size-4 ${liked ? "fill-[color:var(--color-rose)] text-[color:var(--color-rose)]" : "text-[color:var(--color-charcoal)]"}`} />
        </button>
      </div>
      <div className="p-4 md:p-5">
        <span className="inline-block bg-[color:var(--color-gold-shimmer)] text-[color:var(--color-charcoal)] text-[10px] font-serif font-semibold tracking-widest uppercase px-2 py-0.5 rounded-full">
          {p.tag}
        </span>
        <h3 className="font-display font-semibold text-[15px] md:text-base mt-2 line-clamp-2 min-h-[2.6rem] text-[color:var(--color-charcoal)]">
          {p.name}
        </h3>
        <div className="flex items-center gap-1 mt-2 text-xs text-[color:var(--color-text-muted)]">
          <Star className="size-3.5 fill-[color:var(--color-gold)] text-[color:var(--color-gold)]" />
          <span className="font-semibold text-[color:var(--color-charcoal)]">{p.rating}</span>
          <span>({p.reviews})</span>
        </div>
        <div className="flex items-baseline gap-2 mt-3">
          <span className="font-display font-bold text-xl text-[color:var(--color-rose)]">₹{p.price}</span>
          {p.mrp && <span className="text-sm line-through text-[color:var(--color-text-muted)]">₹{p.mrp}</span>}
        </div>
        <div className="flex items-center gap-1 mt-1 text-[11px] text-[color:var(--color-gold)] font-serif">
          <Tag className="size-3" /> Earn {Math.round(p.price / 50)} reward points
        </div>
        <button 
          onClick={handleAddToCart}
          className="mt-4 w-full inline-flex items-center justify-center gap-2 bg-[color:var(--color-rose)] text-white py-2.5 rounded-full font-serif font-semibold text-xs tracking-[0.18em] uppercase hover:bg-[color:var(--color-rose-light)] transition-colors">
          <ShoppingBag className="size-4" /> Add to Cart
        </button>
      </div>
    </article>
  );
}
