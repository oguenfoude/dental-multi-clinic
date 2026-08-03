import type { ClinicConfig } from "@/types/clinic";

export const orthodontieModerneClinic: ClinicConfig = {
  slug: "orthodontie-moderne",
  clinicName: { en: "Orthodontie Moderne Le Mans", ar: "أورثوديرني Moderne لو مان", fr: "Orthodontie Moderne Le Mans" },
  doctorName: { en: "Dr. Claire Lefèvre", ar: "د. كلير ليفيفر", fr: "Dr. Claire Lefèvre" },
  specialty: { en: "Orthodontist", ar: "أخصائي تقويم الأسنان", fr: "Orthodontiste" },
  logo: "/images/orthodontie-moderne-logo.svg",
  favicon: "/favicon.svg",
  heroImage: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=85",
  heroContent: {
    eyebrow: { en: "Cutting-edge orthodontic solutions", ar: "حلول تقويم متطورة", fr: "Solutions orthodontiques de pointe" },
    headline: { en: "Transform your smile with modern orthodontic technology.", ar: "غيّر ابتسامتك بتقنيات التقويم الحديثة.", fr: "Transformez votre sourire grâce à la technologie orthodontique moderne." },
    subheadline: {
      en: "From invisible aligners to accelerated orthodontics, discover innovative treatments tailored to your lifestyle.",
      ar: "من التقويم الشفاف إلى التقويم المسرّع، اكتشف علاجات مبتكرة مصممة لنمط حياتك.",
      fr: "Des aligneurs invisibles à l'orthodontie accélérée, découvrez des traitements innovants adaptés à votre mode de vie."
    },
    primaryCta: { en: "Book free consultation", ar: "احجز استشارة مجانية", fr: "Consultation gratuite" },
    secondaryCta: { en: "Explore treatments", ar: "اكتشف العلاجات", fr: "Découvrir les traitements" }
  },
  aboutContent: {
    title: { en: "Innovation meets orthodontic excellence.", ar: "الابتكار يلتقي بتميز التقويم.", fr: "L'innovation au service de l'excellence orthodontique." },
    body: {
      en: [
        "Orthodontie Moderne Le Mans brings the latest advances in orthodontic technology to patients of all ages in the Le Mans region.",
        "The clinic specializes in aesthetic orthodontic solutions that fit seamlessly into your daily life, with shorter treatment times and fewer appointments."
      ],
      ar: [
        "Orthodontie Moderne Le Mans يجلب أحدث التطورات في تكنولوجيا التقويم إلى مرضى جميع الأعمار في منطقة لو مان.",
        "تتخصص العيادة في حلول التقويم الجمالية التي تندمج بسلاسة في حياتك اليومية مع أوقات علاج أقصر ومواعيد أقل."
      ],
      fr: [
        "Orthodontie Moderne Le Mans apporte les dernières avancées technologiques en orthodontie aux patients de tous âges dans la région du Mans.",
        "La clinique se spécialise dans les solutions orthodontiques esthétiques qui s'intègrent parfaitement à votre vie quotidienne, avec des durées de traitement réduites et moins de rendez-vous."
      ]
    },
    highlights: [
      { en: "3D digital smile simulation", ar: "محاكاة رقمية ثلاثية الأبعاد للابتسامة", fr: "Simulation numérique 3D du sourire" },
      { en: "Accelerated treatment protocols", ar: "بروتوكولات علاج مسرّعة", fr: "Protocoles de traitement accélérés" },
      { en: "Aesthetic-first approach", ar: "نهج الجمالية أولا", fr: "Approche esthétique en priorité" }
    ]
  },
  doctorProfile: {
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=900&q=85",
    title: { en: "Pioneering aesthetic orthodontics.", ar: "رائدة في تقويم الأسنان الجمالي.", fr: "Pionnière de l'orthodontie esthétique." },
    bio: {
      en: "Dr. Lefèvre is a highly trained orthodontist focused on delivering beautiful results using the most advanced, comfortable techniques available.",
      ar: "د. ليفيفر أخصائية تقويم مدربة بشكل عالي تركيزها على تقديم نتائج جميلة باستخدام أحدث التقنيات المريحة المتاحة.",
      fr: "Dr. Lefèvre est une orthodontiste hautement qualifiée qui se concentre sur l'obtention de résultats magnifiques grâce aux techniques les plus avancées et confortables."
    },
    credentials: [
      { en: "DDS - University of Bordeaux", ar: "دكتوراه في طب الأسنان - جامعة بوردو", fr: "DDS - Université de Bordeaux" },
      { en: "MSc Orthodontics - Strasbourg", ar: "ماجستير تقويم الأسنان - ستراسبورغ", fr: "MSc Orthodontie - Strasbourg" },
      { en: "Invisalign Diamond Provider", ar: "مزود Invisalign الماسي", fr: "Prestataire Invisalign Diamant" }
    ]
  },
  services: [
    {
      title: { en: "Invisalign & Clear Aligners", ar: "إنفيسالاين والتقويم الشفاف", fr: "Invisalign et aligneurs transparents" },
      description: { en: "Custom clear aligners for teens and adults, with the Invisalign Diamond provider expertise.", ar: "تقويم شفاف مخصص للشباب والبالغين مع خبرة مزود Invisalign الماسي.", fr: "Aligneurs transparents sur mesure pour adolescents et adultes, avec l'expertise d'un prestataire Invisalign Diamant." },
      icon: "smile"
    },
    {
      title: { en: "Self-Ligating Braces", ar: "تقويم ذاتي التثبيت", fr: "Bagues auto-ligaturantes" },
      description: { en: "Advanced bracket systems that reduce friction, treatment time, and appointment frequency.", ar: "أنظمة Bracket متقدمة تقلل الاحتكاك ووقت العلاج وتكرار المواعيد.", fr: "Systèmes de bagues avancés réduisant la friction, la durée du traitement et la fréquence des rendez-vous." },
      icon: "activity"
    },
    {
      title: { en: "Accelerated Orthodontics", ar: "التقويم المسرّع", fr: "Orthodontie accélérée" },
      description: { en: "Techniques to speed up tooth movement and reduce overall treatment duration by up to 50%.", ar: "تقنيات لتسريع حركة الأسنان وتقليل مدة العلاج الإجمالية بنسبة تصل إلى 50%.", fr: "Techniques pour accélérer le déplacement des dents et réduire la durée globale du traitement de jusqu'à 50%." },
      icon: "sparkles"
    },
    {
      title: { en: "Retention & Long-term Care", ar: "الاحتفاظ والرعاية طويلة الأمد", fr: "Rétention et soins à long terme" },
      description: { en: "Custom retainers and monitoring programs to maintain your beautiful results for life.", ar: "احتفاظ مخصص وبرامج مراقبة للحفاظ على نتائجك الجميلة مدى الحياة.", fr: "Rétention sur mesure et programmes de suivi pour maintenir vos résultats magnifiques toute la vie." },
      icon: "shield"
    }
  ],
  whyChooseUs: [
    { en: "Invisalign Diamond Provider status", ar: "=status مزود Invisalign الماسي", fr: "Statut de prestataire Invisalign Diamant" },
    { en: "3D smile preview before treatment", ar: "معاينة ابتسامة ثلاثية الأبعاد قبل العلاج", fr: "Aperçu du sourire en 3D avant le traitement" },
    { en: "Flexible evening appointments available", ar: "مواعيد مسائية مرنة متاحة", fr: "Rendez-vous en soirée flexibles disponibles" },
    { en: "Interest-free payment plans", ar: "خطط دفع بدون فوائد", fr: "Plans de paiement sans intérêt" }
  ],
  stats: [
    { value: "4000+", label: { en: "smiles transformed", ar: "ابتسامة تم تغييرها", fr: "sourires transformés" } },
    { value: "12+", label: { en: "years experience", ar: "سنوات خبرة", fr: "ans d'expérience" } },
    { value: "98%", label: { en: "patient satisfaction", ar: "رضا المرضى", fr: "satisfaction patient" } },
    { value: "1000+", label: { en: "Invisalign cases", ar: "حالة Invisalign", fr: "cas Invisalign" } }
  ],
  testimonials: [
    {
      name: { en: "Julie T.", ar: "جولي ت.", fr: "Julie T." },
      role: { en: "Invisalign patient", ar: "حالة Invisalign", fr: "Patiente Invisalign" },
      quote: { en: "The 3D preview convinced me. I could see my future smile before even starting treatment. Amazing experience!", ar: "المحاكاة ثلاثية الأبعاد أقنعتني. رأيت ابتسامتي المستقبلية قبل بدء العلاج. تجربة مذهلة!", fr: "L'aperçu 3D m'a convaincue. J'ai pu voir mon futur sourire avant même de commencer le traitement. Expérience incroyable !" },
      rating: 5
    },
    {
      name: { en: "Antoine R.", ar: "أنطوان ر.", fr: "Antoine R." },
      role: { en: "Adult braces patient", ar: "حالة تقويم بالغ", fr: "Patient bagues adulte" },
      quote: { en: "I'm an adult with braces and the self-ligating system is so much more comfortable than I expected. Almost done!", ar: "أنا بالغ أرتدي تقويم ونظام التثبيت الذاتي أكثر راحة مما توقعت. على وشك الانتهاء!", fr: "Je suis un adulte avec des bagues et le système auto-ligaturant est bien plus confortable que prévu. Presque fini !" },
      rating: 5
    },
    {
      name: { en: "Margaux L.", ar: "مارغو ل.", fr: "Margaux L." },
      role: { en: "Teen aligners patient", ar: "حالة تقويم شفاف للشباب", fr: "Patiente adolescent aligneurs" },
      quote: { en: "My friends barely noticed I was wearing aligners. The treatment was quick and the results are incredible.", ar: "أصدقائي بالكاد لاحظوا أنني أرتدي تقويم شفاف. كان العلاج سريعا والنتائج لا تصدق.", fr: "Mes amis ont à peine remarqué que je portais des aligneurs. Le traitement était rapide et les résultats sont incroyables." },
      rating: 5
    }
  ],
  faqs: [
    {
      question: { en: "Am I too old for orthodontic treatment?", ar: "هل أنا كبير جدا لعلاج التقويم?", fr: "Suis-je trop âgé(e) pour un traitement orthodontique ?" },
      answer: { en: "It's never too late! We treat patients from age 7 to 70+. Modern techniques make adult orthodontics more comfortable and discreet than ever.", ar: "أبدا لن يكون متأخرا! نعالج المرضى من سن 7 إلى 70+. التقنيات الحديثة تجعل تقويم البالغين أكثر راحة وخصوصية من أي وقت مضى.", fr: "Il n'est jamais trop tard ! Nous traitons les patients de 7 à 70+ ans. Les techniques modernes rendent l'orthodontie adulte plus confortable et discrète que jamais." }
    },
    {
      question: { en: "How does accelerated orthodontics work?", ar: "كيف يعمل التقويم المسرّع?", fr: "Comment fonctionne l'orthodontie accélérée ?" },
      answer: { en: "We use advanced techniques and devices that stimulate bone remodeling, allowing teeth to move faster. This can reduce treatment time by 30-50%.", ar: "نستخدم تقنيات وأجهزة متقدمة تحفز تجديد العظام مما يسمح للأسنان بالتحرك أسرع. يمكن أن تقلل مدة العلاج بنسبة 30-50%.", fr: "Nous utilisons des techniques et appareils avancés qui stimulent le remodelage osseux, permettant aux dents de se déplacer plus rapidement. Cela peut réduire la durée du traitement de 30 à 50%." }
    },
    {
      question: { en: "What is the Invisalign Diamond Provider status?", ar: "ما هو وضع مزود Invisalign الماسي?", fr: "Qu'est-ce que le statut de prestataire Invisalign Diamant ?" },
      answer: { en: "This is the highest tier recognition from Invisalign, awarded to orthodontists who have treated a large number of cases with excellent outcomes. Dr. Lefèvre has achieved this distinction.", ar: "هذا هو أعلى مستوى من التقدير من Invisalign، يُمنح لأخصائيي التقويم الذين عالجوا أكبر عدد من الحالات بنتائج ممتازة. حققت د. ليفيفر هذا التمييز.", fr: "C'est la plus haute distinction d'Invisalign, attribuée aux orthodontistes ayant traité un grand nombre de cas avec d'excellents résultats. Dr. Lefèvre a obtenu cette distinction." }
    }
  ],
  contactInfo: {
    phone: "+33 2 43 XX XX XX",
    whatsapp: "+33 6 XX XX XX XX",
    email: "info@orthodontie-moderne.example",
    address: { en: "35 Avenue du Général Leclerc, 72100 Le Mans, France", ar: "35 شارع الجنرال لوكليرك، 72100 لو مان، فرنسا", fr: "35 Avenue du Général Leclerc, 72100 Le Mans" },
    workingHours: { en: "Mon-Fri, 9:00 AM - 7:00 PM", ar: "الإثنين إلى الجمعة، 9 صباحا - 7 مساء", fr: "Lundi-Vendredi, 9h00 - 19h00" },
    mapEmbedLabel: { en: "Orthodontie Moderne Le Mans location", ar: "موقع أورثوديرني Moderne لو مان", fr: "Emplacement d'Orthodontie Moderne Le Mans" }
  },
  socialLinks: {
    facebook: "https://facebook.com",
    instagram: "https://instagram.com",
    linkedin: "https://linkedin.com"
  },
  gallery: [
    { src: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=900&q=85", alt: { en: "Modern orthodontic clinic", ar: "عيادة تقويم حديثة", fr: "Clinique orthodontique moderne" } },
    { src: "https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&w=900&q=85", alt: { en: "3D smile simulation", ar: "محاكاة ابتسامة ثلاثية الأبعاد", fr: "Simulation 3D du sourire" } },
    { src: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=900&q=85", alt: { en: "Invisalign treatment", ar: "علاج Invisalign", fr: "Traitement Invisalign" } }
  ],
  themeColors: {
    primary: "#0F766E",
    secondary: "#115E59",
    accent: "#C9A961"
  },
  seo: {
    title: { en: "Orthodontie Moderne Le Mans | Invisalign & Braces", ar: "أورثوديرني Moderne لو مان | Invisalign وتقويم", fr: "Orthodontie Moderne Le Mans | Invisalign et bagues" },
    description: { en: "Advanced orthodontic clinic in Le Mans offering Invisalign, self-ligating braces, accelerated orthodontics, and aesthetic treatments.", ar: "عيادة تقويم حديثة في لو مان تقدم Invisalign والتقويم الذاتي والتقويم المسرّع والعلاجات الجمالية.", fr: "Clinique orthodontique avancée au Mans offrant Invisalign, bagues auto-ligaturantes, orthodontie accélérée et traitements esthétiques." },
    keywords: {
      en: ["orthodontist Le Mans", "Invisalign Le Mans", "invisible braces", "accelerated orthodontics"],
      ar: ["أخصائي تقويم لو مان", "Invisalign لو مان", "تقويم شفاف", "تقويم مسرّع"],
      fr: ["orthodontiste Le Mans", "Invisalign Le Mans", "bagues invisibles", "orthodontie accélérée"]
    }
  }
};
