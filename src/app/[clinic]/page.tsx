import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getClinic, getClinicSlugs } from "@/config/clinics";
import { LandingPage } from "@/components/landing-page";
import type { Locale } from "@/types/clinic";

type ClinicPageProps = {
  params: Promise<{ clinic: string }>;
};

export function generateStaticParams() {
  return getClinicSlugs().map((clinic) => ({ clinic }));
}

export async function generateMetadata({ params }: ClinicPageProps): Promise<Metadata> {
  const { clinic: slug } = await params;
  const clinic = getClinic(slug);
  const locale: Locale = "en";

  if (clinic.slug !== slug) {
    return {};
  }

  return {
    title: clinic.seo.title[locale],
    description: clinic.seo.description[locale],
    keywords: clinic.seo.keywords[locale],
    icons: {
      icon: clinic.favicon
    },
    openGraph: {
      title: clinic.seo.title[locale],
      description: clinic.seo.description[locale],
      type: "website",
      images: [clinic.heroImage]
    },
    twitter: {
      card: "summary_large_image",
      title: clinic.seo.title[locale],
      description: clinic.seo.description[locale],
      images: [clinic.heroImage]
    }
  };
}

export default async function ClinicPage({ params }: ClinicPageProps) {
  const { clinic: slug } = await params;
  const clinic = getClinic(slug);

  if (clinic.slug !== slug) {
    notFound();
  }

  return <LandingPage clinic={clinic} />;
}
