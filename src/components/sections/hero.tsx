"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { PHONE_DISPLAY, buildTelLink } from "@/lib/constants/contact";

export function Hero() {
  return (
    <section className="relative flex min-h-[92vh] items-center overflow-hidden bg-royal-950">
      <motion.div
        initial={{ scale: 1.12 }}
        animate={{ scale: 1 }}
        transition={{ duration: 3.5, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0"
      >
        <Image
          src="https://images.unsplash.com/photo-1502877338535-766e1452684a?w=1920&q=80"
          alt="Dark luxury vehicle on an open road at dusk"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-royal-950 via-royal-950/80 to-royal-950/40" />
      <div className="absolute inset-0 bg-royal-radial" />

      <div className="container relative z-10 pt-28">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-white/90 backdrop-blur-sm">
            Trusted Vehicle Sourcing
          </span>
          <h1 className="mt-6 text-balance font-display text-4xl font-bold leading-[1.1] text-white sm:text-5xl md:text-6xl lg:text-7xl">
            Premium Vehicle Sourcing Made Easy
          </h1>
          <p className="mt-6 max-w-2xl text-balance text-lg leading-relaxed text-white/80 sm:text-xl">
            Whether you&apos;re looking for a luxury sedan, SUV, truck, commercial
            vehicle, or a budget-friendly car, Limelight Energy PS will source the
            exact vehicle that fits your needs.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Button asChild size="lg" className="group">
              <Link href="/request">
                Get My Car
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="white">
              <Link href="/contact">Contact Us</Link>
            </Button>
          </div>
          <a
            href={buildTelLink()}
            className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-white/70 hover:text-white"
          >
            <Phone className="h-4 w-4" />
            Or call us directly at {PHONE_DISPLAY}
          </a>
        </motion.div>
      </div>
    </section>
  );
}
