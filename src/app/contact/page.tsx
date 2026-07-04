import type { Metadata } from "next";

import { PageHeader } from "@/components/shared/page-header";
import { ContactSection } from "@/components/sections/contact-section";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Limelight Energy PS by phone, WhatsApp, or email. We respond fast to every vehicle sourcing enquiry.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="We're Here to Help"
        description="Call, message, or visit — however you prefer, we're ready to talk about your next vehicle."
      />
      <ContactSection />
    </>
  );
}
