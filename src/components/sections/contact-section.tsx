import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";

import { SectionHeading } from "@/components/shared/section-heading";
import { RevealOnScroll } from "@/components/shared/reveal-on-scroll";
import { Button } from "@/components/ui/button";
import {
  BUSINESS_HOURS,
  EMAIL,
  PHONE_DISPLAY,
  buildTelLink,
  buildWhatsAppLink,
} from "@/lib/constants/contact";

export function ContactSection() {
  return (
    <section className="bg-surface-muted py-24 sm:py-32">
      <div className="container">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Let's Find Your Vehicle"
          description="Reach out directly — our team responds fast, every day of the week."
        />

        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          <RevealOnScroll className="overflow-hidden rounded-3xl border border-border shadow-premium">
            <iframe
              title="Limelight Energy PS location map"
              src="https://www.google.com/maps?q=Lagos,Nigeria&output=embed"
              className="h-[420px] w-full grayscale-[20%]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </RevealOnScroll>

          <RevealOnScroll delay={0.1}>
            <div className="flex h-full flex-col justify-between rounded-3xl bg-royal-950 p-8 text-white shadow-premium-lg sm:p-10">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-teal-300">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm text-white/60">Call Us</p>
                    <a href={buildTelLink()} className="font-display text-lg font-semibold">
                      {PHONE_DISPLAY}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-teal-300">
                    <MessageCircle className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm text-white/60">WhatsApp</p>
                    <a
                      href={buildWhatsAppLink("Hi Limelight Energy PS, I'd like to enquire about a vehicle.")}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-display text-lg font-semibold"
                    >
                      Chat With Us
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-teal-300">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm text-white/60">Email</p>
                    <a href={`mailto:${EMAIL}`} className="font-display text-lg font-semibold">
                      {EMAIL}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-teal-300">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm text-white/60">Location</p>
                    <p className="font-display text-lg font-semibold">Lagos, Nigeria</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-teal-300">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm text-white/60">Business Hours</p>
                    {BUSINESS_HOURS.map((h) => (
                      <p key={h.day} className="text-sm text-white/85">
                        <span className="font-medium">{h.day}:</span> {h.hours}
                      </p>
                    ))}
                  </div>
                </div>
              </div>

              <Button asChild variant="secondary" size="lg" className="mt-8 w-full sm:w-auto">
                <a href={buildTelLink()}>Call Now</a>
              </Button>
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
