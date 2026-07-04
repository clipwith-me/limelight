import type { Metadata } from "next";

import { PageHeader } from "@/components/shared/page-header";
import { VehicleRequestForm } from "@/components/forms/vehicle-request-form";
import { VEHICLE_CATEGORIES } from "@/lib/constants/categories";

export const metadata: Metadata = {
  title: "Request a Vehicle",
  description:
    "Tell Limelight Energy PS exactly what vehicle you need — brand, model, budget, and condition — and our sourcing team will find it for you.",
};

interface RequestPageProps {
  searchParams: Promise<{ category?: string }>;
}

export default async function RequestPage({ searchParams }: RequestPageProps) {
  const { category } = await searchParams;
  const matched = VEHICLE_CATEGORIES.find((c) => c.slug === category);

  return (
    <>
      <PageHeader
        eyebrow="Vehicle Request"
        title="Tell Us What You Need"
        description="The more detail you share, the faster we can find your exact match."
      />

      <section className="bg-surface-muted py-24 sm:py-32">
        <div className="container mx-auto max-w-4xl">
          <VehicleRequestForm
            initialNotes={matched ? `Interested category: ${matched.title}` : ""}
          />
        </div>
      </section>
    </>
  );
}
