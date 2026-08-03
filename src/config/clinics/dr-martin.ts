import type { ClinicConfig } from "@/types/clinic";

export const drMartinClinic: ClinicConfig = {
  slug: "dr-martin",
  clinicName: { en: "Cabinet Dr. Martin", ar: "كابينيه د. مارتن", fr: "Cabinet Dr. Martin" },
  doctorName: { en: "Dr. Antoine Martin", ar: "د. أنطوان مارتن", fr: "Dr. Antoine Martin" },
  specialty: { en: "Surgeon Dentist", ar: "جراح أسنان", fr: "Chirurgien-Dentiste" },
  logo: "/images/dr-martin-logo.svg",
  favicon: "/favicon.svg",
  heroImage: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=85",
  heroContent: {
    eyebrow: { en: "Specialized dental surgery in Le Mans", ar: "جراحة أسنان متخصصة في لو مان", fr: "Chirurgie dentaire spécialisée au Mans" },
    headline: { en: "Advanced surgical care for complex dental needs.", ar: "رعاية جراحية متقدمة لاحتياجات الأسنان المعقدة.", fr: "Soins chirurgicaux avancés pour les besoins dentaires complexes." },
    subheadline: {
      en: "Expert dental surgical services including implant placement, bone grafting, and wisdom tooth removal in a modern surgical suite.",
      ar: "خدمات جراحية أسنان متخصصة تشمل زراعة الأسنان وتجريد العظام و拔除 الأسنان العقلية في غرفة عمليات حديثة.",
      fr: "Services chirurgicaux dentaires experts comprenant la pose d'implants, les greffes osseuses et l'extraction des dents de sagesse dans une salle d'opération moderne."
    },
    primaryCta: { en: "Consult Dr. Martin", ar: "استشارة د. مارتن", fr: "Consulter Dr. Martin" },
    secondaryCta: { en: "View surgical services", ar: "عرض الخدمات الجراحية", fr: "Voir les services chirurgicaux" }
  },
  aboutContent: {
    title: { en: "Precision surgery for lasting dental health.", ar: "جراحة دقيقة لصحة أسنان دائمة.", fr: "Chirurgie de précision pour une santé dentaire durable." },
    body: {
      en: [
        "Dr. Martin's surgical practice combines advanced techniques with meticulous planning to deliver safe, effective dental surgical care.",
        "Using guided surgery and digital imaging, each procedure is planned to minimize recovery time and maximize long-term outcomes."
      ],
      ar: [
        "يجمع practitionerie الجراحية لد. مارتن بين التقنيات المتقدمة والتخطيط الدقيق لتقديم رعاية جراحية أسنان آمنة وفعالة.",
        "باستخدام الجراحة الموجهة والتصوير الرقمي، يتم تخطيط كل إجراء لتقليل وقت التعافي وتعظيم النتائج طويلة الأمد."
      ],
      fr: [
        "La pratique chirurgicale du Dr. Martin allie techniques avancées et planification méticuleuse pour des soins chirurgicaux dentaires sûrs et efficaces.",
        "Grâce à la chirurgie guidée et à l'imagerie numérique, chaque procédure est planifiée pour minimiser le temps de récupération et maximiser les résultats à long terme."
      ]
    },
    highlights: [
      { en: "Guided implant surgery", ar: "جراحة زراعة موجهة", fr: "Chirurgie d'implant guidée" },
      { en: "3D digital planning", ar: "تخطيط رقمي ثلاثي الأبعاد", fr: "Planification numérique 3D" },
      { en: "Minimally invasive approach", ar: "نهج الحد الأدنى من التدخل", fr: "Approche mini-invasive" }
    ]
  },
  doctorProfile: {
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=900&q=85",
    title: { en: "Precision and expertise in dental surgery.", ar: "الدقة والخبرة في جراحة الأسنان.", fr: "Précision et expertise en chirurgie dentaire." },
    bio: {
      en: "Dr. Martin is a skilled dental surgeon specializing in implantology, oral surgery, and bone regeneration procedures with over 18 years of experience.",
      ar: "د. مارتن جراح أسنان ماهر متخصص في زراعة الأسنان والجراحة الفموية وإجراءات تجديد العظام مع أكثر من 18 عاما من الخبرة.",
      fr: "Dr. Martin est un chirurgien-dentiste qualifié spécialisé en implantologie, chirurgie bucco-dentaire et procédures de régénération osseuse avec plus de 18 ans d'expérience."
    },
    credentials: [
      { en: "DDS - University of Lyon", ar: "دكتوراه في طب الأسنان - جامعة ليون", fr: "DDS - Université de Lyon" },
      { en: "MSc Implantology - Paris", ar: "ماجستير زراعة الأسنان - باريس", fr: "MSc Implantologie - Paris" },
      { en: "18+ years surgical experience", ar: "خبرة جراحية أكثر من 18 عاما", fr: "Plus de 18 ans d'expérience chirurgicale" }
    ]
  },
  services: [
    {
      title: { en: "Dental Implants", ar: "زراعة الأسنان", fr: "Implants dentaires" },
      description: { en: "Single and multiple implant placements using guided surgery for optimal positioning and longevity.", ar: "زراعة فردية ومتعددة باستخدام الجراحة الموجهة لموضع مثالي وعمر طويل.", fr: "Pose d'implants simples et multiples utilisant la chirurgie guidée pour un positionnement optimal." },
      icon: "shield"
    },
    {
      title: { en: "Bone Grafting", ar: "تجريد العظام", fr: "Greffe osseuse" },
      description: { en: "Bone regeneration procedures to rebuild jawbone volume for successful implant placement.", ar: "إجراءات تجديد العظام لإعادة بناء حجم عظم الفك للزراعة الناجحة.", fr: "Procédures de régénération osseuse pour reconstruire le volume de l'os maxillaire." },
      icon: "scan"
    },
    {
      title: { en: "Wisdom Tooth Extraction", ar: "拔除 الأسنان العقلية", fr: "Extraction des dents de sagesse" },
      description: { en: "Safe removal of impacted and erupted wisdom teeth with proper pain management.", ar: "قلع آمن للأسنان العقلية المدفونة والظاهرة مع إدارة ألم مناسبة.", fr: "Extraction sûre des dents de sagesse incluses et éruptées avec gestion de la douleur appropriée." },
      icon: "syringe"
    },
    {
      title: { en: "Surgical Endodontics", ar: "جراحة علاج الجذور", fr: "Endodontie chirurgicale" },
      description: { en: "Advanced root tip surgeries and apicoectomy procedures when conventional treatment is insufficient.", ar: "جراحات متطورة لطرق الجذور وإزالة رأس الجذر عندما لا يكون العلاج التقليدي كافيا.", fr: "Chirurgies avancées des apex et apicectomies lorsque le traitement conventionnel est insuffisant." },
      icon: "activity"
    }
  ],
  whyChooseUs: [
    { en: "State-of-the-art surgical suite", ar: "غرفة عمليات بأحدث التقنيات", fr: "Salle d'opération ultramoderne" },
    { en: "Computer-guided implant planning", ar: "تخطيط زراعة موجه بالحاسوب", fr: "Planification d'implant guidée par ordinateur" },
    { en: "Sedation options for anxious patients", ar: "خيارات تهدئة للمرضى القلقين", fr: "Options de sédation pour les patients anxieux" },
    { en: "Comprehensive post-surgical follow-up", ar: "متابعة شاملة بعد الجراحة", fr: "Suivi post-chirurgical complet" }
  ],
  stats: [
    { value: "5000+", label: { en: "implants placed", ar: "زراعة تم زرعها", fr: "implants posés" } },
    { value: "18+", label: { en: "years surgical experience", ar: "سنة خبرة جراحية", fr: "ans d'expérience chirurgicale" } },
    { value: "99%", label: { en: "implant success rate", ar: "معدل نجاح الزراعة", fr: "taux de réussite des implants" } },
    { value: "2000+", label: { en: "wisdom teeth removed", ar: "سن حكيمة تم قلعها", fr: "dents de sagesse extraites" } }
  ],
  testimonials: [
    {
      name: { en: "Philippe G.", ar: "فيليب ج.", fr: "Philippe G." },
      role: { en: "Implant patient", ar: "حالة زراعة", fr: "Patient implants" },
      quote: { en: "Dr. Martin placed two implants for me. The guided surgery was incredibly precise and recovery was faster than expected.", ar: "وضع د. مارتن زرعتين لي. كانت الجراحة الموجهة دقيقة بشكل لا يصدق والتعافي أسرع مما توقعت.", fr: "Dr. Martin m'a posé deux implants. La chirurgie guidée était incroyablement précise et la récupération plus rapide que prévu." },
      rating: 5
    },
    {
      name: { en: "Isabelle C.", ar: "إيزابيل س.", fr: "Isabelle C." },
      role: { en: "Bone grafting patient", ar: "حالة تجريد عظام", fr: "Patiente greffe osseuse" },
      quote: { en: "I needed bone grafting before implants. The procedure was smooth and Dr. Martin explained everything clearly.", ar: "كنت أحتاج تجريد العظام قبل الزراعة. كانت الإجراءات سلسة ود. مارتن شرح كل شيء بوضوح.", fr: "J'avais besoin d'une greffe osseuse avant les implants. La procédure s'est bien passée et Dr. Martin a tout expliqué clairement." },
      rating: 5
    },
    {
      name: { en: "Laurent M.", ar: "لوران م.", fr: "Laurent M." },
      role: { en: "Wisdom tooth patient", ar: "حالة سن حكيمة", fr: "Patient dent de sagesse" },
      quote: { en: "My wisdom tooth extraction was quick and virtually painless. Excellent surgical care.", ar: "كان قلع سن الحكيمة سريعا وشبه غير مؤلم. رعاية جراحية ممتازة.", fr: "Mon extraction de dent de sagesse a été rapide et pratiquement indolore. Soins chirurgicaux excellents." },
      rating: 5
    }
  ],
  faqs: [
    {
      question: { en: "How long does implant surgery take?", ar: "كم تستغرق جراحة الزراعة?", fr: "Combien de temps dure la chirurgie d'implant ?" },
      answer: { en: "A single implant typically takes 30-60 minutes. More complex cases involving bone grafting may take longer. You'll receive a detailed timeline during consultation.", ar: "تستغرق الزراعة الواحدة عادة 30-60 دقيقة. قد تستغرق الحالات المعقدة وقتا أطول. ستحصل على جدول زمني مفصل أثناء الاستشارة.", fr: "Un implant simple dure généralement 30 à 60 minutes. Les cas plus complexes impliquant une greffe osseuse peuvent prendre plus de temps." }
    },
    {
      question: { en: "Is implant surgery painful?", ar: "هل جراحة الزراعة مؤلمة?", fr: "La chirurgie d'implant est-elle douloureuse ?" },
      answer: { en: "The procedure is performed under local anesthesia and is generally comfortable. Sedation options are available for patients who prefer them.", ar: "تتم الإجراءات تحت التخدير الموضعي و تكون مريحة عموما. خيارات التهدئة متاحة للمرضى الذين يفضلونها.", fr: "La procédure est réalisée sous anesthésie locale et est généralement confortable. Des options de sédation sont disponibles." }
    },
    {
      question: { en: "What is the recovery time after implant surgery?", ar: "ما هو وقت التعافي بعد جراحة الزراعة?", fr: "Quel est le temps de récupération après une chirurgie d'implant ?" },
      answer: { en: "Initial healing takes 1-2 weeks. Full integration of the implant with the bone takes 3-6 months. Most patients return to normal activities within a few days.", ar: "الشفاء الأولي يستغرق 1-2 أسبوعا. التكامل الكامل للزراعة مع العظام يستغرق 3-6 أشهر. يعود معظم المرضى لأنشطتهم الطبيعية في غضون أيام قليلة.", fr: "La cicatrisation initiale prend 1 à 2 semaines. L'intégration complète de l'implant avec l'os prend 3 à 6 mois." }
    }
  ],
  contactInfo: {
    phone: "+33 2 43 XX XX XX",
    whatsapp: "+33 6 XX XX XX XX",
    email: "chirurgie@dr-martin.example",
    address: { en: "22 Rue de la République, 72100 Le Mans, France", ar: "22 شارع الجمهورية، 72100 لو مان، فرنسا", fr: "22 Rue de la République, 72100 Le Mans" },
    workingHours: { en: "Mon-Fri, 9:00 AM - 6:00 PM", ar: "الإثنين إلى الجمعة، 9 صباحا - 6 مساء", fr: "Lundi-Vendredi, 9h00 - 18h00" },
    mapEmbedLabel: { en: "Cabinet Dr. Martin location", ar: "موقع كابينيه د. مارتن", fr: "Emplacement du Cabinet Dr. Martin" }
  },
  socialLinks: {
    facebook: "https://facebook.com",
    linkedin: "https://linkedin.com"
  },
  gallery: [
    { src: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=900&q=85", alt: { en: "Surgical suite", ar: "غرفة عمليات", fr: "Salle d'opération" } },
    { src: "https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&w=900&q=85", alt: { en: "Implant planning consultation", ar: "استشارة تخطيط الزراعة", fr: "Consultation de planification d'implant" } },
    { src: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=900&q=85", alt: { en: "Modern surgical equipment", ar: "معدات جراحية حديثة", fr: "Équipement chirurgical moderne" } }
  ],
  themeColors: {
    primary: "#0F766E",
    secondary: "#115E59",
    accent: "#C9A961"
  },
  seo: {
    title: { en: "Dr. Martin | Dental Surgeon in Le Mans", ar: "د. مارتن | جراح أسنان في لو مان", fr: "Dr. Martin | Chirurgien-dentiste au Mans" },
    description: { en: "Expert dental surgeon in Le Mans specializing in implants, bone grafting, wisdom tooth extraction, and surgical endodontics.", ar: "جراح أسنان خبير في لو مان متخصص في الزراعة وتجريد العظام و拔除 الأسنان العقلية وجراحة علاج الجذور.", fr: "Chirurgien-dentiste expert au Mans spécialisé en implants, greffes osseuses, extractions de dents de sagesse et endodontie chirurgicale." },
    keywords: {
      en: ["dental surgeon Le Mans", "dental implants", "bone grafting", "wisdom tooth extraction Le Mans"],
      ar: ["جراح أسنان لو مان", "زراعة الأسنان", "تجريد العظام", "قلع الأسنان العقلية لو مان"],
      fr: ["chirurgien-dentiste Le Mans", "implants dentaires", "greffe osseuse", "extraction dent de sagesse Le Mans"]
    }
  }
};
