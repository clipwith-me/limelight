import { SectionHeading } from "@/components/shared/section-heading";
import { VehicleRequestForm } from "@/components/forms/vehicle-request-form";

export function RequestFormSection() {
  return (
    <section id="request" className="bg-surface-muted py-24 sm:py-32">
      <div className="container">
        <SectionHeading
          eyebrow="Start Here"
          title="Tell Us What You're Looking For"
          description="Fill out the form below and our sourcing team will begin the search immediately."
        />
        <div className="mx-auto mt-16 max-w-4xl">
          <VehicleRequestForm />
        </div>
      </div>
    </section>
  );
}
