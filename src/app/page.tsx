import { getClinic } from "@/config/clinics";
import { LandingPage } from "@/components/landing-page";
import type { Metadata } from "next";

export function generateMetadata(): Metadata {
  const clinic = getClinic();

  return {
    title: clinic.seo.title.en,
    description: clinic.seo.description.en,
    keywords: clinic.seo.keywords.en,
    icons: {
      icon: clinic.favicon
    },
    openGraph: {
      title: clinic.seo.title.en,
      description: clinic.seo.description.en,
      type: "website",
      images: [clinic.heroImage]
    },
    twitter: {
      card: "summary_large_image",
      title: clinic.seo.title.en,
      description: clinic.seo.description.en,
      images: [clinic.heroImage]
    }
  };
}

export default function HomePage() {
  return <LandingPage clinic={getClinic()} />;
}
