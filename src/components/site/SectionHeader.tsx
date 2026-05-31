export function SectionHeader({
  eyebrow, title, desc, align = "center",
}: { eyebrow?: string; title: string; desc?: string; align?: "center" | "left" }) {
  const isCenter = align === "center";
  return (
    <div className={isCenter ? "text-center max-w-2xl mx-auto" : "max-w-2xl"}>
      {eyebrow && (
        <p className="text-xs uppercase tracking-[0.3em] text-primary font-medium">{eyebrow}</p>
      )}
      {isCenter && <div className="gold-divider mt-4" />}
      <h2 className="mt-5 font-display text-4xl md:text-5xl text-foreground leading-tight">
        {title}
      </h2>
      {desc && <p className="mt-5 text-base md:text-lg text-muted-foreground leading-relaxed">{desc}</p>}
    </div>
  );
}
