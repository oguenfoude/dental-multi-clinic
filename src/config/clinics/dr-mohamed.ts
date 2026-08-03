import type { ClinicConfig } from "@/types/clinic";
import { drAhmedClinic } from "./dr-ahmed";

export const drMohamedClinic: ClinicConfig = {
  ...drAhmedClinic,
  slug: "dr-mohamed",
  clinicName: { en: "DermaVita Clinic", ar: "ديرما فيتا كلينك", fr: "Clinique DermaVita" },
  doctorName: { en: "Dr. Mohamed Kareem", ar: "د. محمد كريم", fr: "Dr. Mohamed Kareem" },
  specialty: { en: "Consultant Dermatologist", ar: "استشاري الجلدية والتجميل", fr: "Dermatologue consultant" },
  heroContent: {
    eyebrow: { en: "Dermatology and aesthetic medicine", ar: "الجلدية والطب التجميلي", fr: "Dermatologie et médecine esthétique" },
    headline: { en: "Healthy skin plans designed with medical precision.", ar: "خطط عناية بالبشرة بدقة طبية ونتائج طبيعية.", fr: "Plans de soins de la peau conçus avec précision médicale." },
    subheadline: { en: "Clinical dermatology, laser treatments, injectables, and skin health programs in a calm private setting.", ar: "جلدية علاجية وليزر وحقن تجميلي وبرامج صحة البشرة داخل عيادة خاصة هادئة.", fr: "Dermatologie clinique, traitements laser, injectables et programmes de santé de la peau dans un cadre privé calme." },
    primaryCta: { en: "Book skin assessment", ar: "احجز تقييم البشرة", fr: "Évaluation cutanée" },
    secondaryCta: { en: "View treatments", ar: "عرض العلاجات", fr: "Voir les traitements" }
  },
  themeColors: {
    primary: "#2563eb",
    secondary: "#0f766e",
    accent: "#d97706"
  }
};
