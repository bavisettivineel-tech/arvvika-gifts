export function Logo({ variant = "dark" }: { variant?: "dark" | "light" }) {
  const main = variant === "light" ? "text-white" : "text-[color:var(--color-rose)]";
  const sub = "text-[color:var(--color-gold)]";
  return (
    <div className="leading-none">
      <div className={`font-display font-black text-2xl md:text-[28px] tracking-tight ${main}`}>
        AARVIKA
      </div>
      <div className={`font-serif-italic text-[11px] md:text-xs tracking-[0.25em] uppercase ${sub} mt-0.5`}>
        GIFT ARTICLES
      </div>
    </div>
  );
}
