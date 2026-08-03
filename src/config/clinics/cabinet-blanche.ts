import type { ClinicConfig } from "@/types/clinic";

export const cabinetBlancheClinic: ClinicConfig = {
  slug: "cabinet-blanche",
  clinicName: { en: "Cabinet Blanche Orthodontie", ar: "كابينيه بلانش أورثودونسي", fr: "Cabinet Blanche Orthodontie" },
  doctorName: { en: "Dr. Sophie Blanche", ar: "د. صوفي بلانش", fr: "Dr. Sophie Blanche" },
  specialty: { en: "Orthodontist", ar: "أخصائي تقويم الأسنان", fr: "Orthodontiste" },
  logo: "/images/cabinet-blanche-logo.svg",
  favicon: "/favicon.svg",
  heroImage: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=85",
  heroContent: {
    eyebrow: { en: "Modern orthodontics in Le Mans", ar: "تقويم أسنان حديث في لو مان", fr: "Orthodontie moderne au Mans" },
    headline: { en: "A radiant smile, designed with precision and technology.", ar: "ابتسامة مشرقة بتصميم دقيق وتقنيات حديثة", fr: "Un sourire éclatant, conçu avec précision et technologie." },
    subheadline: {
      en: "Cabinet Blanche offers personalized orthodontic treatments for children and adults, combining aesthetics and comfort.",
      ar: "يقدم كابينيه بلانش علاجات تقويم مخصصة للأطفال والبالغين تجمع بين الجمالية والراحة.",
      fr: "Cabinet Blanche propose des traitements orthodontiques personnalisés pour enfants et adultes, alliant esthétique et confort."
    },
    primaryCta: { en: "Book your appointment", ar: "احجز موعدك", fr: "Prendre rendez-vous" },
    secondaryCta: { en: "Discover our treatments", ar: "اكتشف علاجاتنا", fr: "Découvrir nos traitements" }
  },
  aboutContent: {
    title: { en: "Excellence in orthodontics, tailored to you.", ar: "التميز في تقويم الأسنان بتصميم خاص بك", fr: "L'excellence en orthodontie, adaptée à vous." },
    body: {
      en: [
        "Cabinet Blanche combines cutting-edge orthodontic techniques with a warm, patient-centered approach. Each treatment plan is carefully tailored to individual needs.",
        "Using digital scanning and 3D planning, the clinic delivers precise, comfortable treatments with predictable outcomes."
      ],
      ar: [
        "يجمع كابينيه بلانش بين تقنيات التقويم المتطورة ونهج دافئ يركّز على المريض. يتم تصميم كل خطة علاج بعناية لتلبية الاحتياجات الفردية.",
        "باستخدام الفحص الرقمي والتخطيط ثلاثي الأبعاد، تقدم العيادة علاجات دقيقة ومريحة بنتائج متوقعة."
      ],
      fr: [
        "Cabinet Blanche allie techniques orthodontiques de pointe et approche chaleureuse centrée sur le patient. Chaque plan de traitement est soigneusement adapté aux besoins individuels.",
        "Grâce à la numérisation 3D et la planification numérique, la clinique offre des traitements précis et confortables avec des résultats prévisibles."
      ]
    },
    highlights: [
      { en: "Digital 3D treatment planning", ar: "تخطيط علاج رقمي ثلاثي الأبعاد", fr: "Planification de traitement numérique 3D" },
      { en: "Invisible aligner options", ar: "خيارات التقويم الشفاف", fr: "Options d'aligneurs invisibles" },
      { en: "Pediatric and adult orthodontics", ar: "تقويم الأسنان للأطفال والبالغين", fr: "Orthodontie pédiatrique et adulte" }
    ]
  },
  doctorProfile: {
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=900&q=85",
    title: { en: "Passionate about creating perfect smiles.", ar: "شغوفة بإنشاء ابتسامات مثالية.", fr: "Passionnée par la création de sourires parfaits." },
    bio: {
      en: "Dr. Blanche specializes in modern orthodontic solutions including invisible aligners, self-ligating brackets, and early interceptive treatments for children.",
      ar: "تتخصص د. بلانش في حلول التقويم الحديثة بما في ذلك التقويم الشفاف وال Bracket ذاتي التثبيت والعلاجات التدخلية المبكرة للأطفال.",
      fr: "Dr. Blanche se spécialise dans les solutions orthodontiques modernes, notamment les aligneurs invisibles, les bagues auto-ligaturantes et les traitements précoces pour enfants."
    },
    credentials: [
      { en: "DDS - University of Paris", ar: "دكتوراه في طب الأسنان - جامعة باريس", fr: "DDS - Université de Paris" },
      { en: "Board Certified Orthodontist", ar: "أخصائي تقويم معتمد", fr: "Orthodontiste certifié" },
      { en: "15+ years clinical experience", ar: "خبرة طبية أكثر من 15 عاما", fr: "Plus de 15 ans d'expérience clinique" }
    ]
  },
  services: [
    {
      title: { en: "Invisible Aligners", ar: "التقويم الشفاف", fr: "Aligneurs invisibles" },
      description: { en: "Discreet, removable aligners for adults and teens seeking aesthetic orthodontic solutions.", ar: "تقويم شفاف قابل للإزالة للبالغين والشباب الباحثين عن حلول تقويم جمالية.", fr: "Aligneurs discrets et amovibles pour adultes et adolescents recherchant des solutions esthétiques." },
      icon: "smile"
    },
    {
      title: { en: "Traditional Braces", ar: "تقويم الأسنان التقليدي", fr: "Bagues classiques" },
      description: { en: "Modern bracket systems for complex orthodontic cases with predictable results.", ar: "أنظمة Bracket حديثة للحالات المعقدة مع نتائج متوقعة.", fr: "Systèmes de bagues modernes pour les cas orthodontiques complexes avec des résultats prévisibles." },
      icon: "activity"
    },
    {
      title: { en: "Early Interceptive Treatment", ar: "العلاج التدخل المبكر", fr: "Traitement précoce interceptif" },
      description: { en: "Guided growth and alignment correction for children to prevent future complications.", ar: "تصحيح النمو والتوجيه للأطفال لمنع المضاعفات المستقبلية.", fr: "Correction de la croissance et de l'alignement pour les enfants afin de prévenir les complications futures." },
      icon: "heartPulse"
    },
    {
      title: { en: "Retainer & Follow-up", ar: "الاحتفاظ والمتابعة", fr: "Rétention et suivi" },
      description: { en: "Post-treatment retainers and monitoring to maintain your new smile for life.", ar: "احتفاظ ما بعد العلاج ومراقبة للحفاظ على ابتسامتك الجديدة.", fr: "Rétention post-traitement et suivi pour maintenir votre nouveau sourire." },
      icon: "shield"
    }
  ],
  whyChooseUs: [
    { en: "Digital treatment simulation before starting", ar: "محاكاة رقمية للعلاج قبل البدء", fr: "Simulation de traitement numérique avant de commencer" },
    { en: "Comfortable, modern clinic environment", ar: "بيئة عيادة مريحة وحديثة", fr: "Environnement de clinique moderne et confortable" },
    { en: "Flexible payment plans available", ar: "خطط دفع مرنة متاحة", fr: "Plans de paiement flexibles disponibles" },
    { en: "Personalized treatment timeline", ar: "جدول علاج مخصص", fr: "Calendrier de traitement personnalisé" }
  ],
  stats: [
    { value: "3000+", label: { en: "smiles transformed", ar: "ابتسامة تم تغييرها", fr: "sourires transformés" } },
    { value: "15+", label: { en: "years experience", ar: "سنوات خبرة", fr: "ans d'expérience" } },
    { value: "98%", label: { en: "patient satisfaction", ar: "رضا المرضى", fr: "satisfaction patient" } },
    { value: "50+", label: { en: "cases per month", ar: "حالة شهريا", fr: "cas par mois" } }
  ],
  testimonials: [
    {
      name: { en: "Camille D.", ar: "كامييل د.", fr: "Camille D." },
      role: { en: "Aligners patient", ar: "حالة تقويم شفاف", fr: "Patiente aligneurs" },
      quote: { en: "The treatment was smooth and the results exceeded my expectations. I barely noticed the aligners.", ar: "كان العلاج سلسا والنتائج فاقت توقعاتني بالكاد لاحظت التقويم.", fr: "Le traitement s'est déroulé parfaitement et les résultats ont dépassé mes attentes. J'ai à peine remarqué les aligneurs." },
      rating: 5
    },
    {
      name: { en: "Thomas L.", ar: "توماس ل.", fr: "Thomas L." },
      role: { en: "Braces patient", ar: "حالة تقويم", fr: "Patient bagues" },
      quote: { en: "Professional team, clear communication, and beautiful results. Highly recommended!", ar: "فريق محترف وتواصل واضح ونتائج جميلة. أنصح بشدة!", fr: "Équipe professionnelle, communication claire et résultats magnifiques. Hautement recommandé !" },
      rating: 5
    },
    {
      name: { en: "Émilie R.", ar: "إيميلي ر.", fr: "Émilie R." },
      role: { en: "Parent of patient", ar: "والد مريض", fr: "Parent d'un patient" },
      quote: { en: "My son's teeth are perfectly aligned now. The early treatment was the best decision we made.", ar: "أسنان ابني مصطفاة بشكل مثالي الآن. العلاج المبكر كان أفضل قرار اتخذناه.", fr: "Les dents de mon fils sont parfaitement alignées maintenant. Le traitement précoce a été la meilleure décision." },
      rating: 5
    }
  ],
  faqs: [
    {
      question: { en: "At what age should my child start orthodontic treatment?", ar: "في أي عمر يجب أن يبدأ طفلي علاج التقويم?", fr: "À quel âge mon enfant devrait-il commencer un traitement orthodontique ?" },
      answer: { en: "We recommend an initial evaluation around age 7. Early detection allows for simpler, more effective interventions.", ar: "نوصي بتقييم أولي في سن السابعة. الكشف المبكر يسمح بتدخلات أبسط وأكثر فعالية.", fr: "Nous recommandons une première évaluation vers 7 ans. La détection précoce permet des interventions plus simples et efficaces." }
    },
    {
      question: { en: "Are invisible aligners as effective as braces?", ar: "هل التقويم الشفاف بنفس فعالية التقويم التقليدي?", fr: "Les aligneurs invisibles sont-ils aussi efficaces que les bagues ?" },
      answer: { en: "For most cases, yes. Dr. Blanche will assess your specific needs and recommend the best option.", ar: "في معظم الحالات نعم. ستقوم د. بلانش بتقييم احتياجاتك والتوصية بالخيار الأفضل.", fr: "Pour la plupart des cas, oui. Dr. Blanche évaluera vos besoins spécifiques et recommandera la meilleure option." }
    },
    {
      question: { en: "How long does orthodontic treatment typically take?", ar: "كم يستغرق علاج التقويم عادة?", fr: "Combien de temps dure généralement un traitement orthodontique ?" },
      answer: { en: "Treatment duration varies from 6 months to 3 years depending on complexity. We provide a detailed timeline at your consultation.", ar: "تختلف مدة العلاج من 6 أشهر إلى 3 سنوات حسب التعقيد. نقدم جدولا زمنيا مفصلا في استشارتك.", fr: "La durée du traitement varie de 6 mois à 3 ans selon la complexité. Nous fournissons un calendrier détaillé lors de votre consultation." }
    }
  ],
  contactInfo: {
    phone: "+33 2 43 XX XX XX",
    whatsapp: "+33 6 XX XX XX XX",
    email: "contact@cabinet-blanche.example",
    address: { en: "15 Rue des Halles, 72100 Le Mans, France", ar: "15 شارع دو أليس، 72100 لو مان، فرنسا", fr: "15 Rue des Halles, 72100 Le Mans" },
    workingHours: { en: "Mon-Fri, 9:00 AM - 7:00 PM", ar: "الإثنين إلى الجمعة، 9 صباحا - 7 مساء", fr: "Lundi-Vendredi, 9h00 - 19h00" },
    mapEmbedLabel: { en: "Cabinet Blanche location", ar: "موقع كابينيه بلانش", fr: "Emplacement de Cabinet Blanche" }
  },
  socialLinks: {
    facebook: "https://facebook.com",
    instagram: "https://instagram.com"
  },
  gallery: [
    { src: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=900&q=85", alt: { en: "Modern orthodontic treatment room", ar: "غرفة علاج تقويم حديثة", fr: "Salle de traitement orthodontique moderne" } },
    { src: "https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&w=900&q=85", alt: { en: "Orthodontic consultation", ar: "استشارة تقويم", fr: "Consultation orthodontique" } },
    { src: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=900&q=85", alt: { en: "Dental clinic reception", ar: "استقبال عيادة الأسنان", fr: "Réception de la clinique" } }
  ],
  themeColors: {
    primary: "#0F766E",
    secondary: "#115E59",
    accent: "#C9A961"
  },
  seo: {
    title: { en: "Cabinet Blanche | Orthodontist in Le Mans", ar: "كابينيه بلانش | أخصائي تقويم في لو مان", fr: "Cabinet Blanche | Orthodontiste au Mans" },
    description: { en: "Modern orthodontic clinic in Le Mans offering invisible aligners, braces, and early interceptive treatments.", ar: "عيادة تقويم حديثة في لو مان تقدم التقويم الشفاف والتقويم التقليدي والعلاجات المبكرة.", fr: "Clinique orthodontique moderne au Mans offrant aligneurs invisibles, bagues et traitements précoces." },
    keywords: {
      en: ["orthodontist Le Mans", "invisible aligners", "braces Le Mans", "dental orthodontics"],
      ar: ["أخصائي تقويم لو مان", "تقويم شفاف", "تقويم أسنان لو مان", "تقويم الأسنان"],
      fr: ["orthodontiste Le Mans", "aligneurs invisibles", "bagues Le Mans", "orthodontie dentaire"]
    }
  }
};
