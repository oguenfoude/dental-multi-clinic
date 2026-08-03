export type Locale = "en" | "ar" | "fr";

export type LocalizedString = Record<Locale, string>;

export type LocalizedRichText = Record<Locale, string[]>;

export type ClinicStat = {
  value: string;
  label: LocalizedString;
};

export type ClinicService = {
  title: LocalizedString;
  description: LocalizedString;
  icon: "heartPulse" | "smile" | "sparkles" | "activity" | "stethoscope" | "shield" | "syringe" | "scan";
};

export type ClinicTestimonial = {
  name: LocalizedString;
  role: LocalizedString;
  quote: LocalizedString;
  rating: number;
};

export type ClinicFaq = {
  question: LocalizedString;
  answer: LocalizedString;
};

export type ContactInfo = {
  phone: string;
  whatsapp: string;
  email: string;
  address: LocalizedString;
  workingHours: LocalizedString;
  mapEmbedLabel: LocalizedString;
};

export type SocialLinks = {
  facebook?: string;
  instagram?: string;
  linkedin?: string;
  x?: string;
};

export type GalleryItem = {
  src: string;
  alt: LocalizedString;
};

export type ClinicThemeColors = {
  primary: string;
  secondary: string;
  accent: string;
};

export type ClinicConfig = {
  slug: string;
  clinicName: LocalizedString;
  doctorName: LocalizedString;
  specialty: LocalizedString;
  logo: string;
  favicon: string;
  heroImage: string;
  heroContent: {
    eyebrow: LocalizedString;
    headline: LocalizedString;
    subheadline: LocalizedString;
    primaryCta: LocalizedString;
    secondaryCta: LocalizedString;
  };
  aboutContent: {
    title: LocalizedString;
    body: LocalizedRichText;
    highlights: LocalizedString[];
  };
  doctorProfile: {
    image: string;
    title: LocalizedString;
    bio: LocalizedString;
    credentials: LocalizedString[];
  };
  services: ClinicService[];
  whyChooseUs: LocalizedString[];
  stats: ClinicStat[];
  testimonials: ClinicTestimonial[];
  faqs: ClinicFaq[];
  contactInfo: ContactInfo;
  socialLinks: SocialLinks;
  gallery: GalleryItem[];
  themeColors: ClinicThemeColors;
  seo: {
    title: LocalizedString;
    description: LocalizedString;
    keywords: Record<Locale, string[]>;
  };
};
