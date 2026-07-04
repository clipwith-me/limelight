import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { PageHeader } from "@/components/shared/page-header";
import { SectionHeading } from "@/components/shared/section-heading";
import { RevealOnScroll } from "@/components/shared/reveal-on-scroll";
import { AnimatedCounter } from "@/components/shared/animated-counter";
import { Button } from "@/components/ui/button";
import { WHY_CHOOSE_US } from "@/lib/constants/why-choose-us";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn how Limelight Energy PS sources vehicles to your exact specification instead of holding inventory — reliable, verified, and delivered nationwide.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Story"
        title="About Limelight Energy PS"
        description="Bringing Thoughts to Realities — one perfectly sourced vehicle at a time."
      />

      <section className="bg-white py-24 sm:py-32">
        <div className="container grid items-center gap-14 lg:grid-cols-2">
          <RevealOnScroll>
            <span className="inline-block rounded-full bg-teal-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-teal-700">
              Our Approach
            </span>
            <h2 className="mt-4 text-balance font-display text-3xl font-bold leading-tight text-charcoal sm:text-4xl">
              A Sourcing Company, Not a Dealership
            </h2>
            <div className="mt-5 space-y-4 leading-relaxed text-charcoal-light">
              <p>
                Limelight Energy PS specializes in sourcing vehicles based on
                customer requests rather than maintaining expensive inventories.
                Instead of choosing from whatever happens to be on a lot, you
                tell us exactly what you need — the make, model, year, budget,
                and condition — and our team goes to work finding it.
              </p>
              <p>
                We tap into a trusted network of local and international
                dealers, verify every vehicle&apos;s condition and
                documentation, and manage the entire process until it&apos;s
                delivered safely to your door. This approach allows our
                clients to get exactly what they want, at competitive prices,
                without compromise.
              </p>
            </div>
            <Button asChild size="lg" className="mt-8 group">
              <Link href="/request">
                Start Your Request
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </RevealOnScroll>

          <RevealOnScroll delay={0.1}>
            <div className="relative h-[420px] overflow-hidden rounded-3xl shadow-premium-lg">
              <Image
                src="https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=1200&q=80"
                alt="A Limelight Energy PS sourced luxury vehicle"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </RevealOnScroll>
        </div>
      </section>

      <section className="bg-surface-muted py-20">
        <div className="container grid grid-cols-2 gap-8 text-center md:grid-cols-4">
          {[
            { value: 500, suffix: "+", label: "Vehicles Sourced" },
            { value: 98, suffix: "%", label: "Client Satisfaction" },
            { value: 15, suffix: "+", label: "Countries Sourced From" },
            { value: 24, suffix: "hr", label: "Average Response Time" },
          ].map((stat) => (
            <RevealOnScroll key={stat.label}>
              <p className="font-display text-4xl font-bold text-royal-700">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-2 text-sm text-charcoal-light">{stat.label}</p>
            </RevealOnScroll>
          ))}
        </div>
      </section>

      <section className="bg-white py-24 sm:py-32">
        <div className="container">
          <SectionHeading
            eyebrow="Our Values"
            title="What We Stand For"
            description="The principles behind every vehicle we source."
          />
          <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_US.slice(0, 4).map((item, i) => (
              <RevealOnScroll key={item.title} delay={i * 0.1}>
                <div className="h-full rounded-2xl border border-border bg-surface-muted p-6">
                  <h3 className="font-display text-base font-semibold text-charcoal">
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
    </>
  );
}
