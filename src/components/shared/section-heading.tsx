import { cn } from "@/lib/utils";
import { RevealOnScroll } from "@/components/shared/reveal-on-scroll";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
  theme?: "dark" | "light";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  theme = "dark",
  className,
}: SectionHeadingProps) {
  const isCenter = align === "center";
  const titleColor = theme === "light" ? "text-white" : "text-charcoal";
  const descColor = theme === "light" ? "text-white/75" : "text-charcoal-light";

  return (
    <RevealOnScroll
      className={cn("max-w-2xl", isCenter && "mx-auto text-center", className)}
    >
      {eyebrow && (
        <span className="inline-block rounded-full bg-teal-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-teal-700">
          {eyebrow}
        </span>
      )}
      <h2 className={cn("mt-4 text-balance font-display text-3xl font-bold leading-tight sm:text-4xl md:text-5xl", titleColor)}>
        {title}
      </h2>
      {description && (
        <p className={cn("mt-4 text-balance text-base leading-relaxed sm:text-lg", descColor)}>
          {description}
        </p>
      )}
    </RevealOnScroll>
  );
}
