import type { ClinicConfig } from "@/types/clinic";

export const drAhmedClinic: ClinicConfig = {
  slug: "dr-ahmed",
  clinicName: { en: "Aurelia Dental Studio", ar: "أوريليا دنتال ستوديو", fr: "Cabinet Aurelia" },
  doctorName: { en: "Dr. Ahmed Hassan", ar: "د. أحمد حسن", fr: "Dr. Ahmed Hassan" },
  specialty: { en: "Consultant Cosmetic Dentist", ar: "استشاري تجميل وزراعة الأسنان", fr: "Dentiste esthétique consultant" },
  logo: "/images/aurelia-logo.svg",
  favicon: "/favicon.svg",
  heroImage: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=85",
  heroContent: {
    eyebrow: { en: "Premium dental care in Cairo", ar: "رعاية أسنان فاخرة في القاهرة", fr: "Soins dentaires premium au Caire" },
    headline: { en: "Confident smiles shaped with precision, comfort, and artistry.", ar: "ابتسامات واثقة بتقنيات دقيقة وراحة وتجربة راقية.", fr: "Des sourires assurés façonnés avec précision, confort et artistique." },
    subheadline: {
      en: "A modern private dental studio for cosmetic dentistry, implants, aligners, and preventive care delivered with calm hospitality.",
      ar: "مركز أسنان خاص يجمع بين تجميل الأسنان والزراعة والتقويم الشفاف والرعاية الوقائية في تجربة هادئة ومريحة.",
      fr: "Un studio dentaire privé moderne pour la dentisterie esthétique, les implants, les aligneurs et les soins préventifs avec une hospitalité sereine."
    },
    primaryCta: { en: "Book your consultation", ar: "احجز استشارتك", fr: "Réserver votre consultation" },
    secondaryCta: { en: "Explore treatments", ar: "اكتشف العلاجات", fr: "Découvrir les traitements" }
  },
  aboutContent: {
    title: { en: "Designed around clinical excellence and patient calm.", ar: "تجربة مصممة للتميز الطبي وراحة المريض.", fr: "Conçu autour de l'excellence clinique et du calme du patient." },
    body: {
      en: [
        "Aurelia Dental Studio blends evidence-based dentistry with a boutique patient experience. Every visit is planned around clarity, minimal waiting, and treatment options patients can understand.",
        "From digital smile design to guided implant planning, the clinic uses modern workflows to make complex treatments more predictable and comfortable."
      ],
      ar: [
        "يجمع أوريليا دنتال ستوديو بين طب الأسنان المبني على الدليل وتجربة مريض راقية. يتم تنظيم كل زيارة بوضوح ووقت انتظار أقل وخيارات علاج مفهومة.",
        "من تصميم الابتسامة الرقمي إلى تخطيط الزراعة الموجه، تعتمد العيادة على أساليب حديثة تجعل العلاجات المعقدة أكثر دقة وراحة."
      ],
      fr: [
        "Aurelia Dental Studio allie dentisterie basée sur les preuves et une expérience patient haut de gamme. Chaque visite est planifiée autour de la clarté, du temps d'attente minimal et des options de traitement compréhensibles.",
        "Du design numérique du sourire à la planification guidée des implants, la clinique utilise des flux de travail modernes pour rendre les traitements complexes plus prévisibles et confortables."
      ]
    },
    highlights: [
      { en: "Digital smile analysis", ar: "تحليل رقمي للابتسامة", fr: "Analyse numérique du sourire" },
      { en: "Pain-conscious protocols", ar: "بروتوكولات تراعي الراحة", fr: "Protocoles anticonceptionnels" },
      { en: "Transparent treatment plans", ar: "خطط علاج واضحة", fr: "Plans de traitement transparents" }
    ]
  },
  doctorProfile: {
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=900&q=85",
    title: { en: "Aesthetic dentistry with a conservative clinical philosophy.", ar: "تجميل أسنان بمنهج طبي محافظ ودقيق.", fr: "Dentisterie esthétique avec une philosophie clinique conservatrice." },
    bio: {
      en: "Dr. Ahmed focuses on smile rehabilitation, implants, veneers, and minimally invasive restorative dentistry for patients who want long-lasting, natural results.",
      ar: "يركز د. أحمد على إعادة تأهيل الابتسامة والزراعة والفينير وترميم الأسنان بأقل تدخل ممكن للوصول إلى نتائج طبيعية طويلة الأمد.",
      fr: "Dr. Ahmed se concentre sur la réhabilitation du sourire, les implants, les facettes et la dentisterie restauratrice mini-invasive pour des résultats naturels et durables."
    },
    credentials: [
      { en: "MSc Restorative Dentistry", ar: "ماجستير طب الأسنان الترميمي", fr: "MSc Dentisterie restauratrice" },
      { en: "Digital Smile Design Certified", ar: "معتمد في تصميم الابتسامة الرقمي", fr: "Certifié en design numérique du sourire" },
      { en: "12+ years clinical experience", ar: "خبرة طبية أكثر من 12 عاما", fr: "Plus de 12 ans d'expérience clinique" }
    ]
  },
  services: [
    {
      title: { en: "Smile Makeovers", ar: "تجميل الابتسامة", fr: "Rénovation du sourire" },
      description: { en: "Veneers, whitening, contouring, and restorative planning for natural-looking results.", ar: "فينير وتبييض وتنسيق وترميم للحصول على ابتسامة طبيعية.", fr: "Facettes, blanchiment, contour et planification restauratrice pour des résultats naturels." },
      icon: "sparkles"
    },
    {
      title: { en: "Dental Implants", ar: "زراعة الأسنان", fr: "Implants dentaires" },
      description: { en: "Guided implant workflows built around stability, function, and long-term maintenance.", ar: "زراعة موجهة تركز على الثبات والوظيفة والمتابعة طويلة الأمد.", fr: "Flux de travail d'implant guidés centrés sur la stabilité, la fonction et l'entretien à long terme." },
      icon: "shield"
    },
    {
      title: { en: "Clear Aligners", ar: "التقويم الشفاف", fr: "Aligneurs transparents" },
      description: { en: "Discreet orthodontic plans for adults and teens with digital progress monitoring.", ar: "تقويم غير ظاهر للبالغين والشباب مع متابعة رقمية للتقدم.", fr: "Plans orthodontiques discrets pour adultes et adolescents avec suivi numérique des progrès." },
      icon: "smile"
    },
    {
      title: { en: "Preventive Dentistry", ar: "رعاية وقائية", fr: "Dentisterie préventive" },
      description: { en: "Routine checkups, hygiene visits, gum care, and early intervention programs.", ar: "فحوصات دورية وتنظيف وعناية باللثة وبرامج تدخل مبكر.", fr: "Contrôles de routine, visites d'hygiène, soins des gencives et programmes d'intervention précoce." },
      icon: "heartPulse"
    }
  ],
  whyChooseUs: [
    { en: "Private consultation rooms and calm scheduling", ar: "غرف استشارة خاصة ومواعيد منظمة", fr: "Salles de consultation privées et planification sereine" },
    { en: "Digital diagnostics before treatment starts", ar: "تشخيص رقمي قبل بدء العلاج", fr: "Diagnostics numériques avant le début du traitement" },
    { en: "Bilingual team for local and international patients", ar: "فريق ثنائي اللغة للمرضى المحليين والدوليين", fr: "Équipe bilingue pour patients locaux et internationaux" },
    { en: "Follow-up pathways after every major procedure", ar: "متابعة منظمة بعد كل إجراء مهم", fr: "Parcours de suivi après chaque procédure majeure" }
  ],
  stats: [
    { value: "18k+", label: { en: "treated patients", ar: "مريض تم علاجه", fr: "patients traités" } },
    { value: "12+", label: { en: "years experience", ar: "سنوات خبرة", fr: "ans d'expérience" } },
    { value: "97%", label: { en: "satisfaction rate", ar: "معدل رضا", fr: "taux de satisfaction" } },
    { value: "35k+", label: { en: "consultations", ar: "استشارة", fr: "consultations" } }
  ],
  testimonials: [
    {
      name: { en: "Mariam N.", ar: "مريم ن.", fr: "Mariam N." },
      role: { en: "Veneers patient", ar: "حالة فينير", fr: "Patiente facettes" },
      quote: { en: "The plan was explained clearly and the final smile looks natural, not overdone.", ar: "تم شرح الخطة بوضوح والابتسامة النهائية طبيعية جدا.", fr: "Le plan a été clairement expliqué et le sourire final semble naturel, pas excessif." },
      rating: 5
    },
    {
      name: { en: "Omar S.", ar: "عمر س.", fr: "Omar S." },
      role: { en: "Implant patient", ar: "حالة زراعة", fr: "Patient implants" },
      quote: { en: "Professional timing, clean rooms, and excellent follow-up after surgery.", ar: "التزام بالمواعيد ونظافة ممتازة ومتابعة رائعة بعد الجراحة.", fr: "Timing professionnel, salles propres et excellent suivi après la chirurgie." },
      rating: 5
    },
    {
      name: { en: "Lina K.", ar: "لينا ك.", fr: "Lina K." },
      role: { en: "Aligners patient", ar: "حالة تقويم شفاف", fr: "Patiente aligneurs" },
      quote: { en: "I always knew the next step. The team made every visit feel easy.", ar: "كنت أعرف كل خطوة قادمة، والفريق جعل الزيارات سهلة ومريحة.", fr: "Je connaissais toujours la prochaine étape. L'équipe a rendu chaque visite facile." },
      rating: 5
    }
  ],
  faqs: [
    {
      question: { en: "How do I know which treatment I need?", ar: "كيف أعرف العلاج المناسب لحالتي؟", fr: "Comment savoir quel traitement me faut-il ?" },
      answer: { en: "The first visit includes a clinical examination, digital imaging when needed, and a written treatment plan with options.", ar: "تشمل الزيارة الأولى فحصا طبيا وتصويرا رقميا عند الحاجة وخطة مكتوبة بالخيارات المتاحة.", fr: "La première visite comprend un examen clinique, une imagerie numérique si nécessaire et un plan de traitement écrit avec les options." }
    },
    {
      question: { en: "Can I book through WhatsApp?", ar: "هل يمكن الحجز عبر واتساب؟", fr: "Puis-je réserver par WhatsApp ?" },
      answer: { en: "Yes. The clinic team can confirm available slots and prepare your first visit details through WhatsApp.", ar: "نعم، يمكن للفريق تأكيد المواعيد المتاحة وتجهيز تفاصيل الزيارة الأولى عبر واتساب.", fr: "Oui. L'équipe de la clinique peut confirmer les créneaux disponibles et préparer les détails de votre première visite via WhatsApp." }
    },
    {
      question: { en: "Do you support emergency appointments?", ar: "هل توجد مواعيد طوارئ؟", fr: "Prenez-vous les rendez-vous d'urgence ?" },
      answer: { en: "Emergency requests are prioritized during working hours based on doctor availability.", ar: "يتم إعطاء أولوية لحالات الطوارئ خلال ساعات العمل حسب توفر الطبيب.", fr: "Les demandes d'urgence sont prioritaires pendant les heures de travail selon la disponibilité du médecin." }
    }
  ],
  contactInfo: {
    phone: "+20 100 222 3344",
    whatsapp: "+20 100 222 3344",
    email: "care@aureliadental.example",
    address: { en: "New Cairo Medical District, Cairo, Egypt", ar: "منطقة القاهرة الجديدة الطبية، القاهرة، مصر", fr: "Nouveau district médical du Caire, Le Caire, Égypte" },
    workingHours: { en: "Sat-Thu, 10:00 AM - 9:00 PM", ar: "السبت إلى الخميس، 10 صباحا - 9 مساء", fr: "Sam-Jeu, 10h00 - 21h00" },
    mapEmbedLabel: { en: "Aurelia Dental Studio location", ar: "موقع أوريليا دنتال ستوديو", fr: "Emplacement d'Aurelia Dental Studio" }
  },
  socialLinks: {
    facebook: "https://facebook.com",
    instagram: "https://instagram.com",
    linkedin: "https://linkedin.com"
  },
  gallery: [
    { src: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=900&q=85", alt: { en: "Modern dental treatment room", ar: "غرفة علاج أسنان حديثة", fr: "Salle de traitement dentaire moderne" } },
    { src: "https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&w=900&q=85", alt: { en: "Dental consultation suite", ar: "غرفة استشارة أسنان", fr: "Suite de consultation dentaire" } },
    { src: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=900&q=85", alt: { en: "Premium dental chair", ar: "كرسي أسنان حديث", fr: "Fauteuil dentaire haut de gamme" } }
  ],
  themeColors: {
    primary: "#0f766e",
    secondary: "#155e75",
    accent: "#c0842d"
  },
  seo: {
    title: { en: "Aurelia Dental Studio | Cosmetic Dentist in Cairo", ar: "أوريليا دنتال ستوديو | تجميل الأسنان في القاهرة", fr: "Aurelia Dental Studio | Dentiste esthétique au Caire" },
    description: { en: "Premium dental clinic landing page for cosmetic dentistry, implants, clear aligners, and preventive care.", ar: "صفحة عيادة أسنان فاخرة لتجميل الأسنان والزراعة والتقويم الشفاف والرعاية الوقائية.", fr: "Page d'accueil de clinique dentaire premium pour la dentisterie esthétique, les implants, les aligneurs transparents et les soins préventifs." },
    keywords: {
      en: ["dentist Cairo", "cosmetic dentistry", "dental implants", "veneers", "clear aligners"],
      ar: ["طبيب أسنان القاهرة", "تجميل الأسنان", "زراعة الأسنان", "فينير", "تقويم شفاف"],
      fr: ["dentiste Le Caire", "dentisterie esthétique", "implants dentaires", "facettes", "aligneurs transparents"]
    }
  }
};
