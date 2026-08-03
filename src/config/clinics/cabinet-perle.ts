import type { ClinicConfig } from "@/types/clinic";

export const cabinetPerleClinic: ClinicConfig = {
  slug: "cabinet-perle",
  clinicName: { en: "Cabinet La Perle", ar: "كابينيه لا بيرل", fr: "Cabinet La Perle" },
  doctorName: { en: "Dr. Nathalie Moreau", ar: "د. ناتالي مورو", fr: "Dr. Nathalie Moreau" },
  specialty: { en: "General Dentist", ar: "طبيب أسنان عام", fr: "Chirurgien-Dentiste" },
  logo: "/images/cabinet-perle-logo.svg",
  favicon: "/favicon.svg",
  heroImage: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=85",
  heroContent: {
    eyebrow: { en: "Gentle dental care in Le Mans", ar: "رعاية أسنان لطيفة في لو مان", fr: "Soins dentaires doux au Mans" },
    headline: { en: "Where dental health meets gentle, personalized care.", ar: "حيث تلتقي صحة الأسنان بالرعاية اللطيفة والمخصصة.", fr: "Où la santé dentaire rencontre des soins doux et personnalisés." },
    subheadline: {
      en: "A boutique dental practice offering comprehensive oral health services with a focus on patient comfort and preventive care.",
      ar: "ممارسة أسنان بوتيك توفر خدمات صحة فم شاملة مع التركيز على راحة المريض والرعاية الوقائية.",
      fr: "Un cabinet dentaire boutique offrant des services de santé bucco-dentaire complets avec un accent sur le confort du patient et les soins préventifs."
    },
    primaryCta: { en: "Make an appointment", ar: "حدد موعدا", fr: "Prendre rendez-vous" },
    secondaryCta: { en: "Learn more", ar: "اعرف المزيد", fr: "En savoir plus" }
  },
  aboutContent: {
    title: { en: "A gentle approach to lasting dental health.", ar: "نهج لطيف لصحة أسنان دائمة.", fr: "Une approche douce pour une santé dentaire durable." },
    body: {
      en: [
        "Cabinet La Perle provides personalized dental care in a calm, welcoming environment. Every treatment is tailored to individual patient needs.",
        "With a strong emphasis on prevention and education, the practice helps patients maintain healthy smiles for life through regular care and early intervention."
      ],
      ar: [
        "يوفر كابينيه لا بيرل رعاية أسنان مخصصة في بيئة هادئة ومرحبة. كل علاج مصمم حسب احتياجات المريض الفردية.",
        "مع التركيز القوي على الوقائية والتثقيف، تساعد الممارسة المرضى على الحفاظ على ابتسامات صحية من خلال العلاج المنتظم والتدخل المبكر."
      ],
      fr: [
        "Cabinet La Perle offre des soins dentaires personnalisés dans un environnement calme et accueillant. Chaque traitement est adapté aux besoins individuels du patient.",
        "Avec un accent fort sur la prévention et l'éducation, le cabinet aide les patients à maintenir des sourires en bonne santé tout au long de leur vie."
      ]
    },
    highlights: [
      { en: "Preventive care focus", ar: "تركيز على الرعاية الوقائية", fr: "Accent sur les soins préventifs" },
      { en: "Gentle, anxiety-free dentistry", ar: "أسنان لطيفة وخالية من القلق", fr: "Dentisterie douce et sans anxiété" },
      { en: "Holistic oral health approach", ar: "نهج شامل لصحة الفم", fr: "Approche holistique de la santé bucco-dentaire" }
    ]
  },
  doctorProfile: {
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=900&q=85",
    title: { en: "Compassionate care for every patient.", ar: "رعاية حنونة لكل مريض.", fr: "Soins compatissants pour chaque patient." },
    bio: {
      en: "Dr. Moreau is a caring general dentist with a passion for preventive care and creating comfortable dental experiences for patients of all ages.",
      ar: "د. مورو طبيبة أسنان عام مهتمة برعاية وقائية وخلق تجارب أسنان مريحة للمرضى من جميع الأعمار.",
      fr: "Dr. Moreau est une chirurgienne-dentiste bienveillante avec une passion pour les soins préventifs et la création d'expériences dentaires confortables pour les patients de tous âges."
    },
    credentials: [
      { en: "DDS - University of Tours", ar: "دكتوراه في طب الأسنان - جامعة تور", fr: "DDS - Université de Tours" },
      { en: "Certificate in Preventive Dentistry", ar: "شهادة في طب الأسنان الوقائي", fr: "Certificat en dentisterie préventive" },
      { en: "10+ years clinical experience", ar: "خبرة طبية أكثر من 10 سنوات", fr: "Plus de 10 ans d'expérience clinique" }
    ]
  },
  services: [
    {
      title: { en: "Preventive Dentistry", ar: "طب الأسنان الوقائي", fr: "Dentisterie préventive" },
      description: { en: "Comprehensive exams, cleanings, sealants, and fluoride treatments for optimal oral health.", ar: "فحوصات شاملة وتنظيف وختم وعلاج الفلوريد لصحة فم مثالية.", fr: "Examens complets, nettoyants, scellants et traitements au fluor pour une santé bucco-dentaire optimale." },
      icon: "heartPulse"
    },
    {
      title: { en: "Aesthetic Restorations", ar: "ترميمات جمالية", fr: "Restaurations esthétiques" },
      description: { en: "Tooth-colored fillings, porcelain inlays, and cosmetic bonding for natural-looking results.", ar: "حشوات بلون الأسنان والحشوات السيراميكية والتماس الجمالي لنتائج طبيعية.", fr: "Obturations couleur dent, inlays en porcelaine et collages cosmétiques pour des résultats naturels." },
      icon: "sparkles"
    },
    {
      title: { en: "Gum Health", ar: "صحة اللثة", fr: "Santé gingivale" },
      description: { en: "Periodontal care, gum disease treatment, and maintenance programs for healthy gums.", ar: "رعاية اللثة وعلاج أمراض اللثة وبرامج الصيانة للثة الصحية.", fr: "Soins parodontaux, traitement des maladies gingivales et programmes d'entretien pour des gencives saines." },
      icon: "stethoscope"
    },
    {
      title: { en: "Pediatric Dentistry", ar: "طب أسنان الأطفال", fr: "Dentisterie pédiatrique" },
      description: { en: "Gentle dental care for children in a friendly, comfortable environment designed to reduce anxiety.", ar: "رعاية أسنان لطيفة للأطفال في بيئة صديقة ومريحة لتقليل القلق.", fr: "Soins dentaires doux pour enfants dans un environnement amical et confortable conçu pour réduire l'anxiété." },
      icon: "smile"
    }
  ],
  whyChooseUs: [
    { en: "Calm, spa-like atmosphere", ar: "أجواء هادئة مثل السبا", fr: "Atmosphère calme, spa-like" },
    { en: "No-judgment approach to dental anxiety", ar: "نهج بدون إدانة لقلق الأسنان", fr: "Approche sans jugement de l'anxiété dentaire" },
    { en: "Thorough preventive education", ar: "تثقيف وقائي شامل", fr: "Éducation préventive approfondie" },
    { en: "Family-friendly scheduling", ar: "مواعيد صديقة للعائلة", fr: "Planification familiale" }
  ],
  stats: [
    { value: "5000+", label: { en: "happy patients", ar: "مريض سعيد", fr: "patients satisfaits" } },
    { value: "10+", label: { en: "years experience", ar: "سنوات خبرة", fr: "ans d'expérience" } },
    { value: "99%", label: { en: "return rate", ar: "معدل العودة", fr: "taux de retour" } },
    { value: "3", label: { en: "treatment rooms", ar: "غرف علاج", fr: "salles de traitement" } }
  ],
  testimonials: [
    {
      name: { en: "Céline V.", ar: "سيلين ف.", fr: "Céline V." },
      role: { en: "Regular patient", ar: "مريض منتظم", fr: "Patiente régulière" },
      quote: { en: "I used to dread dentist visits. Dr. Moreau completely changed my perspective. She's so gentle and understanding.", ar: "كنت أكره زيارات طبيب الأسنان. غيّرت د. مورو نظرتي تماما. هي لطيفة ومتفهمة.", fr: "Je redoutais les visites chez le dentiste. Dr. Moreau a complètement changé ma perspective. Elle est si douce et compréhensive." },
      rating: 5
    },
    {
      name: { en: "Marc P.", ar: "مارك ب.", fr: "Marc P." },
      role: { en: "Family patient", ar: "مريض عائلة", fr: "Patient familial" },
      quote: { en: "Both my wife and kids are patients here. The whole family feels comfortable and well cared for.", ar: "زوجتي وأطفالي مرضى هنا. العائلة بأكملها تشعر بالراحة والرعاية الجيدة.", fr: "Ma femme et mes enfants sont patients ici. Toute la famille se sent à l'aise et bien soignée." },
      rating: 5
    },
    {
      name: { en: "Anne-Marie D.", ar: "آن ماري د.", fr: "Anne-Marie D." },
      role: { en: "Preventive care patient", ar: "حالة رعاية وقائية", fr: "Patiente soins préventifs" },
      quote: { en: "The preventive approach here is outstanding. I haven't had a cavity in years thanks to their guidance.", ar: "النهج الوقائي هنا متميز. لم أعمل ترميمات منذ سنوات بفضل إرشاداتهم.", fr: "L'approche préventive est ici exceptionnelle. Je n'ai pas eu de carie depuis des années grâce à leurs conseils." },
      rating: 5
    }
  ],
  faqs: [
    {
      question: { en: "Do you treat anxious patients?", ar: "هل تعالجون المرضى القلقين?", fr: "Traitez-vous les patients anxieux ?" },
      answer: { en: "Absolutely. We specialize in caring for patients with dental anxiety. Our gentle approach, clear communication, and comfortable environment help put patients at ease.", ar: "بالطبع. نحن متخصصون في رعاية المرضى ذوي القلق من الأسنان. نهجنا اللطيف والتواصل الواضح والبيئة المريحة تساعد على راحة المرضى.", fr: "Absolument. Nous nous spécialisons dans les soins des patients souffrant d'anxiété dentaire. Notre approche douce, communication claire et environnement confortable mettent les patients à l'aise." }
    },
    {
      question: { en: "How often should I get a dental checkup?", ar: "كم مرة يجب أن أحصل على فحص أسنان?", fr: "À quelle fréquence dois-je faire un contrôle dentaire ?" },
      answer: { en: "We recommend checkups every 6 months for most patients. Those with specific concerns may benefit from more frequent visits.", ar: "نوصي بالفحوصات كل 6 أشهر لمعظم المرضى. قد يستفيد أولئك الذين لديهم مخاوف معينة من زيارات أكثر تكرارا.", fr: "Nous recommandons des contrôles tous les 6 mois pour la plupart des patients. Ceux avec des préoccupations spécifiques peuvent bénéficier de visites plus fréquentes." }
    },
    {
      question: { en: "Do you accept children?", ar: "هل تقبلون الأطفال?", fr: "Acceptez-vous les enfants ?" },
      answer: { en: "Yes, we love treating children of all ages. Our kid-friendly approach helps young patients feel comfortable and build positive dental habits early.", ar: "نعم، نسعد بعلاج الأطفال من جميع الأعمار. نهجنا الصديق للأطفال يساعد المرضى الصغار على الشعور بالراحة وبناء عادات أسنان إيجابية مبكرا.", fr: "Oui, nous adorons traiter les enfants de tous âges. Notre approche conviviale aide les jeunes patients à se sentir à l'aise et à développer de bonnes habitudes dentaires tôt." }
    }
  ],
  contactInfo: {
    phone: "+33 2 43 XX XX XX",
    whatsapp: "+33 6 XX XX XX XX",
    email: "bonjour@cabinet-perle.example",
    address: { en: "12 Rue Saint-Pavin, 72100 Le Mans, France", ar: "12 شارع سانت بافين، 72100 لو مان، فرنسا", fr: "12 Rue Saint-Pavin, 72100 Le Mans" },
    workingHours: { en: "Mon-Fri, 9:00 AM - 6:30 PM", ar: "الإثنين إلى الجمعة، 9 صباحا - 6:30 مساء", fr: "Lundi-Vendredi, 9h00 - 18h30" },
    mapEmbedLabel: { en: "Cabinet La Perle location", ar: "موقع كابينيه لا بيرل", fr: "Emplacement du Cabinet La Perle" }
  },
  socialLinks: {
    facebook: "https://facebook.com",
    instagram: "https://instagram.com"
  },
  gallery: [
    { src: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=900&q=85", alt: { en: "Welcoming dental reception", ar: "استقبال أسنان مرحب", fr: "Réception dentaire accueillante" } },
    { src: "https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&w=900&q=85", alt: { en: "Comfortable treatment room", ar: "غرفة علاج مريحة", fr: "Salle de traitement confortable" } },
    { src: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=900&q=85", alt: { en: "Gentle pediatric care", ar: "رعاية أطفال لطيفة", fr: "Soins pédiatriques doux" } }
  ],
  themeColors: {
    primary: "#0F766E",
    secondary: "#115E59",
    accent: "#C9A961"
  },
  seo: {
    title: { en: "Cabinet La Perle | Gentle Dentist in Le Mans", ar: "كابينيه لا بيرل | طبيب أسنان لطيف في لو مان", fr: "Cabinet La Perle | Dentiste doux au Mans" },
    description: { en: "Gentle dental practice in Le Mans specializing in preventive care, aesthetic restorations, gum health, and pediatric dentistry.", ar: "ممارسة أسنان لطيفة في لو مان متخصصة في الرعاية الوقائية والترميمات الجمالية وصحة اللثة وطب أسنان الأطفال.", fr: "Cabinet dentaire doux au Mans spécialisé dans les soins préventifs, restaurations esthétiques, santé gingivale et dentisterie pédiatrique." },
    keywords: {
      en: ["gentle dentist Le Mans", "family dental practice", "anxiety-free dentistry", "preventive dental care"],
      ar: ["طبيب أسنان لطيف لو مان", "ممارسة أسنان عائلية", "أسنان خالية من القلق", "رعاية أسنان وقائية"],
      fr: ["dentiste doux Le Mans", "cabinet dentaire familial", "dentisterie sans anxiété", "soins dentaires préventifs"]
    }
  }
};
