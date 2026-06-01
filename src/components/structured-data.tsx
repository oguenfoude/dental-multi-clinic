import type { ClinicConfig, Locale } from "@/types/clinic";

export function StructuredData({ clinic, locale }: { clinic: ClinicConfig; locale: Locale }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    name: clinic.clinicName[locale],
    medicalSpecialty: clinic.specialty[locale],
    image: clinic.heroImage,
    telephone: clinic.contactInfo.phone,
    email: clinic.contactInfo.email,
    address: clinic.contactInfo.address[locale],
    openingHours: clinic.contactInfo.workingHours[locale],
    url: `/${clinic.slug}`,
    physician: {
      "@type": "Physician",
      name: clinic.doctorName[locale],
      medicalSpecialty: clinic.specialty[locale]
    },
    sameAs: Object.values(clinic.socialLinks).filter(Boolean)
  };

  return (
    <script
      type="application/ld+json"
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
