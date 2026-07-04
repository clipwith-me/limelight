import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import "./globals.css";

import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { FloatingContactButtons } from "@/components/layout/floating-contact-buttons";
import { BackToTop } from "@/components/layout/back-to-top";
import { ScrollProgress } from "@/components/layout/scroll-progress";
import { PHONE_TEL } from "@/lib/constants/contact";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const siteUrl = "https://limelightenergyps.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Limelight Energy PS | Premium Vehicle Sourcing",
    template: "%s | Limelight Energy PS",
  },
  description:
    "Limelight Energy PS sources luxury sedans, SUVs, trucks, commercial and electric vehicles to your exact specification — locally and internationally. Bringing Thoughts to Realities.",
  keywords: [
    "vehicle sourcing Nigeria",
    "car importation Nigeria",
    "luxury car sourcing",
    "buy imported cars Nigeria",
    "Limelight Energy PS",
  ],
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Limelight Energy PS",
    title: "Limelight Energy PS | Premium Vehicle Sourcing",
    description:
      "Tell us the vehicle you need — we source it locally or internationally and deliver it safely to your door.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1502877338535-766e1452684a?w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "Limelight Energy PS premium vehicle sourcing",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Limelight Energy PS | Premium Vehicle Sourcing",
    description:
      "Tell us the vehicle you need — we source it locally or internationally and deliver it safely to your door.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AutomotiveBusiness",
  name: "Limelight Energy PS",
  description:
    "Premium vehicle sourcing company. We source luxury, SUV, sedan, truck, commercial and electric vehicles to customer specification.",
  telephone: PHONE_TEL,
  slogan: "Bringing Thoughts to Realities",
  areaServed: "Nigeria",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Lagos",
    addressCountry: "NG",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} ${inter.variable}`}>
      <body className="flex min-h-screen flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ScrollProgress />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingContactButtons />
        <BackToTop />
      </body>
    </html>
  );
}
