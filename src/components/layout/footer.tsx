import Link from "next/link";
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";

import { Logo } from "@/components/shared/logo";
import { NAV_LINKS } from "@/lib/constants/nav";
import { VEHICLE_CATEGORIES } from "@/lib/constants/categories";
import { PHONE_DISPLAY, EMAIL, buildTelLink } from "@/lib/constants/contact";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-royal-950 text-white/80">
      <div className="container grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <Logo theme="light" />
          <p className="max-w-xs text-sm leading-relaxed text-white/60">
            Premium vehicle sourcing, done to your exact specification — locally
            and internationally.
          </p>
          <div className="flex gap-3 pt-2">
            {[Facebook, Instagram, Linkedin].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="Social media link"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-teal-500"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
            Quick Links
          </h3>
          <ul className="mt-5 space-y-3">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-sm text-white/60 hover:text-teal-400">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
            Services
          </h3>
          <ul className="mt-5 space-y-3">
            {VEHICLE_CATEGORIES.slice(0, 5).map((c) => (
              <li key={c.slug}>
                <Link href="/request" className="text-sm text-white/60 hover:text-teal-400">
                  {c.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
            Contact
          </h3>
          <ul className="mt-5 space-y-3 text-sm text-white/60">
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 shrink-0 text-teal-400" />
              <a href={buildTelLink()} className="hover:text-teal-400">
                {PHONE_DISPLAY}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 shrink-0 text-teal-400" />
              <a href={`mailto:${EMAIL}`} className="hover:text-teal-400">
                {EMAIL}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="h-4 w-4 shrink-0 text-teal-400" />
              Lagos, Nigeria
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container flex flex-col items-center justify-between gap-3 py-6 text-xs text-white/50 sm:flex-row">
          <p>© {year} Limelight Energy PS. All rights reserved.</p>
          <p>Bringing Thoughts to Realities</p>
        </div>
      </div>
    </footer>
  );
}
