import { SectionHeading } from "./SectionHeading";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/CartContext";
import { toast } from "sonner";
import p1 from "@/assets/prod-1.jpg";
import p2 from "@/assets/prod-2.jpg";
import p3 from "@/assets/prod-3.jpg";

const combos = [
  {
    id: "c1",
    name: "The Anniversary Special",
    price: 1999,
    worth: 2498,
    images: [p1, p2],
    savings: 499,
  },
  {
    id: "c2",
    name: "Ultimate Birthday Box",
    price: 1499,
    worth: 1898,
    images: [p3, p1],
    savings: 399,
  },
  {
    id: "c3",
    name: "Romantic Glow Set",
    price: 2499,
    worth: 3298,
    images: [p2, p3, p1],
    savings: 799,
  },
];

export function ComboDeals() {
  const { addToCart } = useCart();
  return (
    <section className="py-20 md:py-28 bg-[color:var(--color-rose-pale)]">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <SectionHeading
          title="Special Combo Offers"
          subtitle="Save more when you gift more"
        />
        <div className="flex gap-5 overflow-x-auto pb-4 md:grid md:grid-cols-3 md:gap-7 snap-x snap-mandatory">
          {combos.map((combo) => (
            <div
              key={combo.id}
              className="group snap-start shrink-0 w-[280px] md:w-auto bg-white rounded-2xl shadow-card border border-[color:var(--color-border)] p-5 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 bg-gold-grad text-[color:var(--color-charcoal)] text-[10px] font-serif font-bold tracking-[0.2em] uppercase px-3 py-1.5 rounded-bl-xl z-10 shadow-gold">
                Combo Deal
              </div>
              <div className="relative h-48 mb-6 mt-2 ml-4">
                {combo.images.map((img, i) => (
                  <img
                    key={i}
                    src={img}
                    alt=""
                    className="absolute rounded-xl shadow-md border-[3px] border-white object-cover transition-transform group-hover:scale-105"
                    style={{
                      width: '65%',
                      height: '80%',
                      top: `${i * 12}%`,
                      left: `${i * 18}%`,
                      zIndex: 3 - i,
                    }}
                  />
                ))}
              </div>
              <h3 className="font-display font-semibold text-lg text-[color:var(--color-charcoal)]">
                {combo.name}
              </h3>
              <div className="mt-2 text-sm text-[color:var(--color-text-muted)]">
                Worth ₹{combo.worth} — <span className="font-bold text-[color:var(--color-rose)]">Get it for ₹{combo.price}</span>
              </div>
              <div className="mt-1 text-xs font-serif-italic text-[color:var(--color-rose)] font-semibold">
                Save ₹{combo.savings}
              </div>
              <button
                onClick={() => {
                  addToCart({ id: combo.id, name: combo.name, price: combo.price, img: combo.images[0] });
                  toast.success(`${combo.name} added to cart`);
                }}
                className="mt-5 w-full inline-flex items-center justify-center gap-2 bg-[color:var(--color-rose)] text-white py-2.5 rounded-full font-serif font-semibold text-xs tracking-[0.18em] uppercase hover:bg-[color:var(--color-rose-light)] transition-colors"
              >
                <ShoppingBag className="size-4" /> Add Combo to Cart
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
