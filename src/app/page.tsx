import { Hero } from "@/components/sections/hero";
import { TrustBadges } from "@/components/sections/trust-badges";
import { HowItWorks } from "@/components/sections/how-it-works";
import { VehicleCategories } from "@/components/sections/vehicle-categories";
import { WhyChooseUs } from "@/components/sections/why-choose-us";
import { RequestFormSection } from "@/components/sections/request-form-section";
import { AboutSnippet } from "@/components/sections/about-snippet";
import { Testimonials } from "@/components/sections/testimonials";
import { FAQ } from "@/components/sections/faq";
import { ContactSection } from "@/components/sections/contact-section";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustBadges />
      <HowItWorks />
      <VehicleCategories />
      <WhyChooseUs />
      <RequestFormSection />
      <AboutSnippet />
      <Testimonials />
      <FAQ />
      <ContactSection />
    </>
  );
}
