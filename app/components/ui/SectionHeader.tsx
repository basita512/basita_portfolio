interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  accent: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export default function SectionHeader({
  eyebrow,
  title,
  accent,
  description,
  align = "left",
  className = "",
}: SectionHeaderProps) {
  const centered = align === "center";

  return (
    <div className={`mb-10 md:mb-16 ${centered ? "text-center" : ""} ${className}`}>
      <p className={`flex items-center gap-4 text-[11px] uppercase tracking-[0.28em] text-white/45 ${centered ? "justify-center" : ""}`}>
        <span className="h-px w-8 bg-white/25" />
        {eyebrow}
        {centered && <span className="h-px w-8 bg-white/25" />}
      </p>
      <h2 className="mt-4 font-sans text-4xl font-semibold tracking-tight text-white md:text-5xl">
        {title}{" "}
        <span className="font-serif text-[1.08em] font-normal italic">{accent}</span>
      </h2>
      {description && (
        <p className={`mt-3 max-w-md text-base text-white/50 ${centered ? "mx-auto" : ""}`}>
          {description}
        </p>
      )}
    </div>
  );
}
