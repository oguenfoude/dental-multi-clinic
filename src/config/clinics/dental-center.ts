import type { ClinicConfig } from "@/types/clinic";
import { drAhmedClinic } from "./dr-ahmed";

export const dentalCenterClinic: ClinicConfig = {
  ...drAhmedClinic,
  slug: "dental-center",
  clinicName: { en: "NovaCare Dental Center", ar: "نوفا كير دنتال سنتر", fr: "NovaCare Dental Center" },
  doctorName: { en: "NovaCare Medical Team", ar: "الفريق الطبي في نوفا كير", fr: "L'équipe médicale NovaCare" },
  specialty: { en: "Multispecialty Dental Center", ar: "مركز أسنان متعدد التخصصات", fr: "Centre dentaire multispecialisé" },
  heroContent: {
    eyebrow: { en: "Family dental center", ar: "مركز أسنان للعائلة", fr: "Centre dentaire familial" },
    headline: { en: "Complete dental care for every generation.", ar: "رعاية أسنان شاملة لكل أفراد العائلة.", fr: "Soins dentaires complets pour chaque génération." },
    subheadline: { en: "A scalable clinic experience for pediatric dentistry, orthodontics, implants, endodontics, and cosmetic treatments.", ar: "تجربة عيادة متكاملة لأسنان الأطفال والتقويم والزراعة وعلاج الجذور والتجميل.", fr: "Une expérience de clinique évolutive pour la dentisterie pédiatrique, l'orthodontie, les implants, l'endodontie et les traitements esthétiques." },
    primaryCta: { en: "Book family visit", ar: "احجز زيارة للعائلة", fr: "Réserver une visite familiale" },
    secondaryCta: { en: "See departments", ar: "عرض الأقسام", fr: "Voir les départements" }
  },
  themeColors: {
    primary: "#047857",
    secondary: "#1d4ed8",
    accent: "#b45309"
  }
};
