import type { ClinicConfig } from "@/types/clinic";
import { drAhmedClinic } from "./dr-ahmed";

export const drMohamedClinic: ClinicConfig = {
  ...drAhmedClinic,
  slug: "dr-mohamed",
  clinicName: { en: "DermaVita Clinic", ar: "ديرما فيتا كلينك" },
  doctorName: { en: "Dr. Mohamed Kareem", ar: "د. محمد كريم" },
  specialty: { en: "Consultant Dermatologist", ar: "استشاري الجلدية والتجميل" },
  heroContent: {
    eyebrow: { en: "Dermatology and aesthetic medicine", ar: "الجلدية والطب التجميلي" },
    headline: { en: "Healthy skin plans designed with medical precision.", ar: "خطط عناية بالبشرة بدقة طبية ونتائج طبيعية." },
    subheadline: { en: "Clinical dermatology, laser treatments, injectables, and skin health programs in a calm private setting.", ar: "جلدية علاجية وليزر وحقن تجميلي وبرامج صحة البشرة داخل عيادة خاصة هادئة." },
    primaryCta: { en: "Book skin assessment", ar: "احجز تقييم البشرة" },
    secondaryCta: { en: "View treatments", ar: "عرض العلاجات" }
  },
  themeColors: {
    primary: "#2563eb",
    secondary: "#0f766e",
    accent: "#d97706"
  }
};
