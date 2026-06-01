import type { ClinicConfig } from "@/types/clinic";
import { drAhmedClinic } from "./dr-ahmed";

export const dentalCenterClinic: ClinicConfig = {
  ...drAhmedClinic,
  slug: "dental-center",
  clinicName: { en: "NovaCare Dental Center", ar: "نوفا كير دنتال سنتر" },
  doctorName: { en: "NovaCare Medical Team", ar: "الفريق الطبي في نوفا كير" },
  specialty: { en: "Multispecialty Dental Center", ar: "مركز أسنان متعدد التخصصات" },
  heroContent: {
    eyebrow: { en: "Family dental center", ar: "مركز أسنان للعائلة" },
    headline: { en: "Complete dental care for every generation.", ar: "رعاية أسنان شاملة لكل أفراد العائلة." },
    subheadline: { en: "A scalable clinic experience for pediatric dentistry, orthodontics, implants, endodontics, and cosmetic treatments.", ar: "تجربة عيادة متكاملة لأسنان الأطفال والتقويم والزراعة وعلاج الجذور والتجميل." },
    primaryCta: { en: "Book family visit", ar: "احجز زيارة للعائلة" },
    secondaryCta: { en: "See departments", ar: "عرض الأقسام" }
  },
  themeColors: {
    primary: "#047857",
    secondary: "#1d4ed8",
    accent: "#b45309"
  }
};
