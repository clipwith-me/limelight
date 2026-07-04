import { SectionHeading } from "@/components/shared/section-heading";
import { RevealOnScroll } from "@/components/shared/reveal-on-scroll";
import { HOW_IT_WORKS } from "@/lib/constants/how-it-works";

export function HowItWorks() {
  return (
    <section className="bg-surface-muted py-24 sm:py-32">
      <div className="container">
        <SectionHeading
          eyebrow="Our Process"
          title="How It Works"
          description="A simple, transparent four-step journey from request to delivery."
        />

        <div className="relative mt-16 grid gap-8 md:grid-cols-4">
          <div className="absolute left-0 right-0 top-8 hidden h-px bg-gradient-to-r from-royal-200 via-teal-300 to-royal-200 md:block" />
          {HOW_IT_WORKS.map((item, i) => (
            <RevealOnScroll key={item.step} delay={i * 0.12} className="relative">
              <div className="flex flex-col items-center text-center md:items-start md:text-left">
                <div className="relative z-10 flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-royal-600 font-display text-2xl font-bold text-white shadow-premium">
                  {item.step}
                </div>
                <h3 className="mt-6 font-display text-lg font-semibold text-charcoal">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal-light">
                  {item.description}
                </p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
