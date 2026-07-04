import {
  BadgeCheck,
  Headset,
  MapPinned,
  MessageSquareText,
  Network,
  ShieldCheck,
  Timer,
  Wallet,
} from "lucide-react";

import { SectionHeading } from "@/components/shared/section-heading";
import { RevealOnScroll } from "@/components/shared/reveal-on-scroll";
import { WHY_CHOOSE_US } from "@/lib/constants/why-choose-us";

const ICONS = [
  BadgeCheck,
  Network,
  Wallet,
  ShieldCheck,
  Timer,
  Headset,
  MapPinned,
  MessageSquareText,
];

export function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden bg-royal-950 py-24 sm:py-32">
      <div className="absolute inset-0 bg-royal-radial" />
      <div className="container relative">
        <SectionHeading
          eyebrow="Why Limelight"
          title="Why Choose Limelight Energy PS"
          description="Every request is handled with the care of a dedicated sourcing partner."
          theme="light"
        />

        <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_CHOOSE_US.map((item, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <RevealOnScroll key={item.title} delay={(i % 4) * 0.1}>
                <div className="h-full rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-colors hover:bg-white/10">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-500/20 text-teal-300">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-display text-base font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">
                    {item.description}
                  </p>
                </div>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
