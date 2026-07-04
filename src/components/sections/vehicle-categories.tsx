import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { SectionHeading } from "@/components/shared/section-heading";
import { RevealOnScroll } from "@/components/shared/reveal-on-scroll";
import { VEHICLE_CATEGORIES } from "@/lib/constants/categories";

export function VehicleCategories() {
  return (
    <section className="bg-white py-24 sm:py-32">
      <div className="container">
        <SectionHeading
          eyebrow="What We Source"
          title="Featured Vehicle Categories"
          description="We don't keep inventory — tell us the category and specification, and we'll find it."
        />

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {VEHICLE_CATEGORIES.map((category, i) => (
            <RevealOnScroll key={category.slug} delay={(i % 3) * 0.1}>
              <Link
                href={{ pathname: "/request", query: { category: category.slug } }}
                className="group relative flex h-80 flex-col justify-end overflow-hidden rounded-3xl shadow-premium transition-shadow hover:shadow-premium-lg"
              >
                <Image
                  src={category.image}
                  alt={category.title}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/30 to-transparent" />
                <div className="relative z-10 p-6">
                  <h3 className="font-display text-xl font-bold text-white">
                    {category.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-white/75 line-clamp-2">
                    {category.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-300">
                    Request Vehicle
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </Link>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
