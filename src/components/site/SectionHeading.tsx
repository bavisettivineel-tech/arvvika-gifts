export function SectionHeading({
  eyebrow, title, subtitle, align = "center",
}: { eyebrow?: string; title: string; subtitle?: string; align?: "center" | "left" }) {
  const a = align === "center" ? "text-center items-center" : "text-left items-start";
  return (
    <div className={`flex flex-col ${a} mb-12`}>
      {eyebrow && (
        <span className="font-serif-italic text-[color:var(--color-gold)] tracking-[0.2em] uppercase text-xs mb-3">
          {eyebrow}
        </span>
      )}
      <h2 className="font-display font-bold text-[34px] md:text-5xl text-[color:var(--color-charcoal)] leading-tight max-w-3xl">
        {title}
      </h2>
      <div className={`gold-divider ${align === "left" ? "!mx-0" : ""}`} />
      {subtitle && (
        <p className="font-serif-italic text-lg md:text-xl text-[color:var(--color-text-muted)] max-w-2xl">
          {subtitle}
        </p>
      )}
    </div>
  );
}
