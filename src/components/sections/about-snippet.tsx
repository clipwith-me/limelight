import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { RevealOnScroll } from "@/components/shared/reveal-on-scroll";
import { AnimatedCounter } from "@/components/shared/animated-counter";
import { Button } from "@/components/ui/button";

export function AboutSnippet() {
  return (
    <section className="bg-white py-24 sm:py-32">
      <div className="container grid items-center gap-14 lg:grid-cols-2">
        <RevealOnScroll>
          <div className="relative h-[420px] overflow-hidden rounded-3xl shadow-premium-lg">
            <Image
              src="https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=1200&q=80"
              alt="Limelight Energy PS sourced vehicle"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </RevealOnScroll>

        <RevealOnScroll delay={0.1}>
          <span className="inline-block rounded-full bg-teal-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-teal-700">
            About Limelight
          </span>
          <h2 className="mt-4 text-balance font-display text-3xl font-bold leading-tight text-charcoal sm:text-4xl">
            We Source. You Drive.
          </h2>
          <p className="mt-5 text-balance leading-relaxed text-charcoal-light">
            Limelight Energy PS specializes in sourcing vehicles based on customer
            requests rather than maintaining expensive inventories. This allows
            clients to get exactly what they want, at competitive prices, without
            compromise.
          </p>

          <div className="mt-8 grid grid-cols-3 gap-6 border-y border-border py-6">
            <div>
              <p className="font-display text-3xl font-bold text-royal-700">
                <AnimatedCounter value={500} suffix="+" />
              </p>
              <p className="mt-1 text-xs text-charcoal-light">Vehicles Sourced</p>
            </div>
            <div>
              <p className="font-display text-3xl font-bold text-royal-700">
                <AnimatedCounter value={98} suffix="%" />
              </p>
              <p className="mt-1 text-xs text-charcoal-light">Client Satisfaction</p>
            </div>
            <div>
              <p className="font-display text-3xl font-bold text-royal-700">
                <AnimatedCounter value={15} suffix="+" />
              </p>
              <p className="mt-1 text-xs text-charcoal-light">Countries Sourced From</p>
            </div>
          </div>

          <Button asChild size="lg" className="mt-8 group">
            <Link href="/about">
              Learn More About Us
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </RevealOnScroll>
      </div>
    </section>
  );
}
