import Image from "next/image";
import { Star } from "lucide-react";

import { SectionHeading } from "@/components/shared/section-heading";
import { RevealOnScroll } from "@/components/shared/reveal-on-scroll";
import { Card, CardContent } from "@/components/ui/card";
import { TESTIMONIALS } from "@/lib/constants/testimonials";

export function Testimonials() {
  return (
    <section className="bg-surface-muted py-24 sm:py-32">
      <div className="container">
        <SectionHeading
          eyebrow="Client Stories"
          title="What Our Clients Say"
          description="Real experiences from clients who found their exact vehicle through Limelight."
        />

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <RevealOnScroll key={t.name} delay={i * 0.1}>
              <Card className="h-full">
                <CardContent className="flex h-full flex-col p-8">
                  <div className="flex gap-1 text-gold">
                    {Array.from({ length: t.rating }).map((_, idx) => (
                      <Star key={idx} className="h-4 w-4 fill-gold" />
                    ))}
                  </div>
                  <p className="mt-5 flex-1 text-sm leading-relaxed text-charcoal-light">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div className="mt-6 flex items-center gap-3">
                    <Image
                      src={t.avatar}
                      alt={t.name}
                      width={44}
                      height={44}
                      className="rounded-full"
                    />
                    <div>
                      <p className="text-sm font-semibold text-charcoal">{t.name}</p>
                      <p className="text-xs text-charcoal-light">{t.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
