import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { PageHeader } from "@/components/shared/page-header";
import { SectionHeading } from "@/components/shared/section-heading";
import { RevealOnScroll } from "@/components/shared/reveal-on-scroll";
import { Button } from "@/components/ui/button";
import { HOW_IT_WORKS } from "@/lib/constants/how-it-works";
import { VEHICLE_CATEGORIES } from "@/lib/constants/categories";

export const metadata: Metadata = {
  title: "Services",
  description:
    "See how Limelight Energy PS sources, inspects, and delivers vehicles across every category — luxury, SUV, sedan, truck, commercial, and electric.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Services"
        title="How Our Sourcing Process Works"
        description="From your first request to delivery at your door — here's exactly what to expect."
      />

      <section className="bg-white py-24 sm:py-32">
        <div className="container">
          <div className="relative grid gap-8 md:grid-cols-4">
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

      <section className="bg-surface-muted py-24 sm:py-32">
        <div className="container">
          <SectionHeading
            eyebrow="What We Cover"
            title="Vehicle Categories We Source"
            description="No matter the category, our process stays the same: verified, transparent, and fast."
          />
          <div className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {VEHICLE_CATEGORIES.map((category, i) => (
              <RevealOnScroll key={category.slug} delay={(i % 5) * 0.08}>
                <Link
                  href={{ pathname: "/request", query: { category: category.slug } }}
                  className="flex h-full flex-col justify-between rounded-2xl border border-border bg-white p-5 shadow-premium transition-all hover:-translate-y-1 hover:shadow-premium-lg"
                >
                  <h3 className="font-display text-sm font-semibold text-charcoal">
                    {category.title}
                  </h3>
                  <span className="mt-4 text-xs font-semibold text-royal-600">Request →</span>
                </Link>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-24 text-center">
        <div className="container">
          <SectionHeading
            title="Ready to Start Sourcing?"
            description="Tell us what you're looking for and we'll begin the search today."
          />
          <Button asChild size="lg" className="mt-8 group">
            <Link href="/request">
              Request a Vehicle
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
