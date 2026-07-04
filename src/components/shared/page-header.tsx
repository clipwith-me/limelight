import { RevealOnScroll } from "@/components/shared/reveal-on-scroll";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
}

export function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-royal-950 pb-20 pt-40">
      <div className="absolute inset-0 bg-royal-radial" />
      <div className="container relative text-center">
        <RevealOnScroll>
          <span className="inline-block rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-white/90 backdrop-blur-sm">
            {eyebrow}
          </span>
          <h1 className="mx-auto mt-6 max-w-2xl text-balance font-display text-4xl font-bold text-white sm:text-5xl">
            {title}
          </h1>
          {description && (
            <p className="mx-auto mt-4 max-w-xl text-balance text-white/75">{description}</p>
          )}
        </RevealOnScroll>
      </div>
    </section>
  );
}
