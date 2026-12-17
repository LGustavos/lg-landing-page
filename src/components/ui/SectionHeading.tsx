import { Reveal } from "./Reveal";

type SectionHeadingProps = {
  index: string;
  label: string;
  title: string;
  accent: string;
  tone?: "light" | "dark";
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  index,
  label,
  title,
  accent,
  tone = "light",
  align = "center",
  className,
}: SectionHeadingProps) {
  const dark = tone === "dark";
  return (
    <header className={`${align === "center" ? "text-center" : "text-left"} ${className ?? ""}`}>
      <Reveal
        as="p"
        className={`font-mono text-[10.5px] uppercase tracking-[0.34em] ${dark ? "text-gold-soft/80" : "text-gold"}`}
      >
        N° {index} <span className="mx-2 opacity-60">—</span> {label}
      </Reveal>
      <Reveal as="h2" delay={0.1} className="mt-5">
        <span
          className={`font-soft block text-[clamp(2.2rem,9vw,4.4rem)] font-light leading-[1.02] tracking-[-0.02em] ${dark ? "text-cream" : "text-cocoa"}`}
        >
          {title}
        </span>
        <span
          className={`-mt-1 block font-script text-[clamp(2.8rem,12vw,5.6rem)] leading-[1.05] ${dark ? "text-blush" : "text-wine"}`}
        >
          {accent}
        </span>
      </Reveal>
    </header>
  );
}
