import type { ClinicConfig } from "@/types/clinic";

export const cliniqueMansCentreClinic: ClinicConfig = {
  slug: "clinique-mans-centre",
  clinicName: { en: "Clinique du Mans Centre", ar: "كلينيك لو مان سنتر", fr: "Clinique du Mans Centre" },
  doctorName: { en: "Dr. Pierre Durand", ar: "د. بيير دوران", fr: "Dr. Pierre Durand" },
  specialty: { en: "General Dentist", ar: "طبيب أسنان عام", fr: "Chirurgien-Dentiste" },
  logo: "/images/clinique-mans-centre-logo.svg",
  favicon: "/favicon.svg",
  heroImage: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=85",
  heroContent: {
    eyebrow: { en: "Dental care for the whole family", ar: "رعاية أسنان للعائلة بأكملها", fr: "Soins dentaires pour toute la famille" },
    headline: { en: "Your trusted family dental practice in the heart of Le Mans.", ar: "عيادة أسنان العائلة الموثوقة في قلب لو مان.", fr: "Votre cabinet dentaire familial de confiance au coeur du Mans." },
    subheadline: {
      en: "A warm and welcoming dental clinic providing comprehensive care for patients of all ages, from routine checkups to advanced treatments.",
      ar: "عيادة أسنان دافئة ومرحبة توفر رعاية شاملة للمرضى من جميع الأعمار.",
      fr: "Une clinique dentaire chaleureuse offrant des soins complets pour les patients de tous âges, des contrôles de routine aux traitements avancés."
    },
    primaryCta: { en: "Schedule a visit", ar: "حدد موعدا", fr: "Prendre rendez-vous" },
    secondaryCta: { en: "View our services", ar: "عرض خدماتنا", fr: "Voir nos services" }
  },
  aboutContent: {
    title: { en: "Comprehensive dental care in a family-friendly environment.", ar: "رعاية أسنان شاملة في بيئة صديقة للعائلة.", fr: "Soins dentaires complets dans un cadre familial." },
    body: {
      en: [
        "Clinique du Mans Centre has been serving the Le Mans community for over 20 years, providing reliable dental care with a personal touch.",
        "The clinic offers a full range of dental services, from preventive care and restorations to cosmetic dentistry and oral surgery."
      ],
      ar: [
        "تخدم كلينيك لو مان سنتر مجتمع لو مان لأكثر من 20 عاما، وتوفر رعاية أسنان موثوقة بلمسة شخصية.",
        "تقدم العيادة مجموعة كاملة من خدمات الأسنان من الرعاية الوقائية إلى طب الأسنان التجميلي والجراحة الفموية."
      ],
      fr: [
        "La Clinique du Mans Centre dessert la communauté mancelle depuis plus de 20 ans, offrant des soins dentaires fiables avec une touche personnelle.",
        "La clinique propose une gamme complète de services dentaires, des soins préventifs et restaurations à la dentisterie esthétique et la chirurgie bucco-dentaire."
      ]
    },
    highlights: [
      { en: "Family-friendly atmosphere", ar: "أجواء صديقة للعائلة", fr: "Ambiance familiale" },
      { en: "Emergency dental services", ar: "خدمات أسنان طوارئ", fr: "Services dentaires d'urgence" },
      { en: "Modern sterilization protocols", ar: "بروتوكولات تعقيم حديثة", fr: "Protocoles de stérilisation modernes" }
    ]
  },
  doctorProfile: {
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=900&q=85",
    title: { en: "Dedicated to family dental health for over two decades.", ar: "مكرس لصحة أسنان العائلة لأكثر من عقدين.", fr: "Dédié à la santé dentaire familiale depuis plus de deux décennies." },
    bio: {
      en: "Dr. Durand is a trusted family dentist with extensive experience in general and preventive dentistry, committed to making every visit comfortable.",
      ar: "د. دوران طبيب أسنان عائلة موثوق بخبرة واسعة في طب الأسنان العام والوقائي، ملتزم بجعل كل زيارة مريحة.",
      fr: "Dr. Durand est un dentiste familial de confiance avec une vaste expérience en médecine dentaire générale et préventive, engagé à rendre chaque visite confortable."
    },
    credentials: [
      { en: "DDS - University of Nantes", ar: "دكتوراه في طب الأسنان - جامعة نانت", fr: "DDS - Université de Nantes" },
      { en: "Member of French Dental Association", ar: "عضو في الجمعية الفرنسية لطب الأسنان", fr: "Membre de l'Association Dentaire Française" },
      { en: "20+ years clinical experience", ar: "خبرة طبية أكثر من 20 عاما", fr: "Plus de 20 ans d'expérience clinique" }
    ]
  },
  services: [
    {
      title: { en: "Preventive Care", ar: "الرعاية الوقائية", fr: "Soins préventifs" },
      description: { en: "Regular checkups, professional cleanings, fluoride treatments, and oral cancer screenings.", ar: "فحوصات منتظمة وتنظيف مهني وعلاج الفلوريد وفحص سرطان الفم.", fr: "Contrôles réguliers, nettoyages professionnels, traitements au fluor et dépistages du cancer buccal." },
      icon: "heartPulse"
    },
    {
      title: { en: "Restorative Dentistry", ar: "طب الأسنان الترميمي", fr: "Dentisterie restauratrice" },
      description: { en: "Fillings, crowns, bridges, and dentures to restore function and appearance.", ar: "حشوات وتاج وجسور وأسنان صناعية لاستعادة الوظيفة والمظهر.", fr: "Obturations, couronnes, bridges et prothèses pour restaurer la fonction et l'apparence." },
      icon: "shield"
    },
    {
      title: { en: "Root Canal Treatment", ar: "علاج عصب الأسنان", fr: "Traitement de canal" },
      description: { en: "Painless endodontic procedures to save infected teeth and relieve discomfort.", ar: "إجراءات علاج الجذور غير المؤلمة لإنقاذ الأسنان المصابة.", fr: "Procédures endodontiques indolores pour sauver les dents infectées et soulager la gêne." },
      icon: "stethoscope"
    },
    {
      title: { en: "Oral Surgery", ar: "الجراحة الفموية", fr: "Chirurgie bucco-dentaire" },
      description: { en: "Extractions, wisdom teeth removal, and minor surgical procedures performed with care.", ar: "قلع الأسنان و拔除 الأسنان العقلية وإجراءات جراحية طرفية.", fr: "Extractions, extraction des dents de sagesse et procédures chirurgicales mineures réalisées avec soin." },
      icon: "syringe"
    }
  ],
  whyChooseUs: [
    { en: "Welcoming environment for all ages", ar: "بيئة مرحبة لجميع الأعمار", fr: "Environnement accueillant pour tous les âges" },
    { en: "Flexible scheduling including evenings", ar: "مواعيد مرنة تشمل المساء", fr: "Planification flexible y compris en soirée" },
    { en: "Transparent pricing with no hidden fees", ar: "أسعار شفافة بدون رسوم مخفية", fr: "Tarification transparente sans frais cachés" },
    { en: "Modern equipment and techniques", ar: "معدات وتقنيات حديثة", fr: "Équipements et techniques modernes" }
  ],
  stats: [
    { value: "15k+", label: { en: "patients treated", ar: "مريض تم علاجه", fr: "patients traités" } },
    { value: "20+", label: { en: "years serving Le Mans", ar: "عاما تخدم لو مان", fr: "ans de service au Mans" } },
    { value: "99%", label: { en: "satisfaction rate", ar: "معدل رضا", fr: "taux de satisfaction" } },
    { value: "8", label: { en: "treatment rooms", ar: "غرف علاج", fr: "salles de traitement" } }
  ],
  testimonials: [
    {
      name: { en: "Marie-Claire F.", ar: "ماري كلير ف.", fr: "Marie-Claire F." },
      role: { en: "Regular patient", ar: "مريض منتظم", fr: "Patiente régulière" },
      quote: { en: "I've been coming here for 10 years. The team always makes me feel at ease and the care is excellent.", ar: "أأتي هنا منذ 10 سنوات. الفريق يجعلني دائما أشعر بالراحة والرعاية ممتازة.", fr: "Je viens ici depuis 10 ans. L'équipe me met toujours à l'aise et les soins sont excellents." },
      rating: 5
    },
    {
      name: { en: "Jean-Marc B.", ar: "جان مارك ب.", fr: "Jean-Marc B." },
      role: { en: "Root canal patient", ar: "حالة علاج عصب", fr: "Patient canal" },
      quote: { en: "I was terrified of root canals but Dr. Durand made it completely painless. Wonderful experience.", ar: "كنت خائفا من علاج العصب لكن د. دوران جعله غير مؤلم تماما. تجربة رائعة.", fr: "J'avais peur des canaux mais Dr. Durand a rendu l'expérience totalement indolore. Expérience merveilleuse." },
      rating: 5
    },
    {
      name: { en: "Sophie M.", ar: "صوفي م.", fr: "Sophie M." },
      role: { en: "Family patient", ar: "مريض عائلة", fr: "Patiente familiale" },
      quote: { en: "All four of my children are patients here. The staff is incredibly patient and kind with kids.", ar: "جميع أطفالي الأربعة مرضى هنا. الموظفون صبورون بشكل لا يصدق مع الأطفال.", fr: "Mes quatre enfants sont patients ici. Le personnel est incroyablement patient et gentil avec les enfants." },
      rating: 5
    }
  ],
  faqs: [
    {
      question: { en: "Do you accept new patients?", ar: "هل تقبلون مرضى جدد?", fr: "Acceptez-vous de nouveaux patients ?" },
      answer: { en: "Yes, we are always happy to welcome new patients. You can book online or call us directly.", ar: "نعم، نسعد دائما بترحيب بالمرضى الجدد. يمكنك الحجز عبر الإنترنت أو الاتصال بنا مباشرة.", fr: "Oui, nous sommes toujours heureux d'accueillir de nouveaux patients. Vous pouvez réserver en ligne ou nous appeler." }
    },
    {
      question: { en: "What payment methods do you accept?", ar: "ما هي طرق الدفع المقبولة?", fr: "Quels modes de paiement acceptez-vous ?" },
      answer: { en: "We accept cash, credit cards, and most French dental insurance plans. Payment plans are available for larger treatments.", ar: "نقبل النقد وبطاقات الائتمان ومعظم خطط التأمين dental الفرنسية. خطط الدفع متاحة للعلاجات الكبيرة.", fr: "Nous acceptons espèces, cartes bancaires et la plupart des mutuelles dentaires. Plans de paiement disponibles pour les traitements importants." }
    },
    {
      question: { en: "How often should I visit the dentist?", ar: "كم مرة يجب أن أزور طبيب الأسنان?", fr: "À quelle fréquence dois-je consulter un dentiste ?" },
      answer: { en: "We recommend a checkup and cleaning every 6 months for optimal oral health. Some patients may need more frequent visits.", ar: "نوصي بفحص وتنظيف كل 6 أشهر للحصول على صحة فم مثالية. قد يحتاج بعض المرضى إلى زيارات أكثر تكرارا.", fr: "Nous recommandons un contrôle et un nettoyage tous les 6 mois pour une santé bucco-dentaire optimale." }
    }
  ],
  contactInfo: {
    phone: "+33 2 43 XX XX XX",
    whatsapp: "+33 6 XX XX XX XX",
    email: "info@clinique-mans-centre.example",
    address: { en: "8 Boulevard René Ledoux, 72100 Le Mans, France", ar: "8 بولفارد رينيه ليدو، 72100 لو مان، فرنسا", fr: "8 Boulevard René Ledoux, 72100 Le Mans" },
    workingHours: { en: "Mon-Fri, 8:30 AM - 6:30 PM", ar: "الإثنين إلى الجمعة، 8:30 صباحا - 6:30 مساء", fr: "Lundi-Vendredi, 8h30 - 18h30" },
    mapEmbedLabel: { en: "Clinique du Mans Centre location", ar: "موقع كلينيك لو مان سنتر", fr: "Emplacement de la Clinique du Mans Centre" }
  },
  socialLinks: {
    facebook: "https://facebook.com"
  },
  gallery: [
    { src: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=900&q=85", alt: { en: "Family dental clinic waiting room", ar: "غرفة انتظار عيادة أسنان عائلية", fr: "Salle d'attente de la clinique familiale" } },
    { src: "https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&w=900&q=85", alt: { en: "Dental treatment room", ar: "غرفة علاج الأسنان", fr: "Salle de traitement dentaire" } },
    { src: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=900&q=85", alt: { en: "Modern dental equipment", ar: "معدات أسنان حديثة", fr: "Équipement dentaire moderne" } }
  ],
  themeColors: {
    primary: "#0F766E",
    secondary: "#115E59",
    accent: "#C9A961"
  },
  seo: {
    title: { en: "Clinique du Mans Centre | Family Dentist in Le Mans", ar: "كلينيك لو مان سنتر | طبيب أسنان عائلة في لو مان", fr: "Clinique du Mans Centre | Dentiste familial au Mans" },
    description: { en: "Family dental clinic in Le Mans offering comprehensive care for all ages, from preventive treatments to oral surgery.", ar: "عيادة أسنان عائلية في لو مان توفر رعاية شاملة لجميع الأعمار من العلاجات الوقائية إلى الجراحة الفموية.", fr: "Clinique dentaire familiale au Mans offrant des soins complets pour tous les âges, des traitements préventifs à la chirurgie bucco-dentaire." },
    keywords: {
      en: ["dentist Le Mans", "family dental clinic", "dental care Le Mans", "general dentist France"],
      ar: ["طبيب أسنان لو مان", "عيادة أسنان عائلية", "رعاية أسنان لو مان", "طبيب أسنان عام فرنسا"],
      fr: ["dentiste Le Mans", "clinique dentaire familiale", "soins dentaires Le Mans", "chirurgien-dentiste France"]
    }
  }
};
