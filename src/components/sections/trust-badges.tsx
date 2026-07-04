import {
  BadgeCheck,
  Globe2,
  ShieldCheck,
  Truck,
  Wallet,
  Zap,
} from "lucide-react";

import { RevealOnScroll } from "@/components/shared/reveal-on-scroll";
import { TRUST_POINTS } from "@/lib/constants/trust";

const ICONS = [ShieldCheck, BadgeCheck, Wallet, Truck, Globe2, Zap];

export function TrustBadges() {
  return (
    <section className="border-b border-border bg-white py-10">
      <div className="container">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {TRUST_POINTS.map((point, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <RevealOnScroll key={point.label} delay={i * 0.05}>
                <div className="flex flex-col items-center gap-2 rounded-2xl px-3 py-5 text-center transition-colors hover:bg-surface-muted">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-teal-50 text-teal-600">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-sm font-semibold text-charcoal">{point.label}</span>
                </div>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
