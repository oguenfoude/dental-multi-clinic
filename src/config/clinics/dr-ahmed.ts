import type { ClinicConfig } from "@/types/clinic";

export const drAhmedClinic: ClinicConfig = {
  slug: "dr-ahmed",
  clinicName: { en: "Aurelia Dental Studio", ar: "أوريليا دنتال ستوديو" },
  doctorName: { en: "Dr. Ahmed Hassan", ar: "د. أحمد حسن" },
  specialty: { en: "Consultant Cosmetic Dentist", ar: "استشاري تجميل وزراعة الأسنان" },
  logo: "/images/aurelia-logo.svg",
  favicon: "/favicon.svg",
  heroImage: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=85",
  heroContent: {
    eyebrow: { en: "Premium dental care in Cairo", ar: "رعاية أسنان فاخرة في القاهرة" },
    headline: { en: "Confident smiles shaped with precision, comfort, and artistry.", ar: "ابتسامات واثقة بتقنيات دقيقة وراحة وتجربة راقية." },
    subheadline: {
      en: "A modern private dental studio for cosmetic dentistry, implants, aligners, and preventive care delivered with calm hospitality.",
      ar: "مركز أسنان خاص يجمع بين تجميل الأسنان والزراعة والتقويم الشفاف والرعاية الوقائية في تجربة هادئة ومريحة."
    },
    primaryCta: { en: "Book your consultation", ar: "احجز استشارتك" },
    secondaryCta: { en: "Explore treatments", ar: "اكتشف العلاجات" }
  },
  aboutContent: {
    title: { en: "Designed around clinical excellence and patient calm.", ar: "تجربة مصممة للتميز الطبي وراحة المريض." },
    body: {
      en: [
        "Aurelia Dental Studio blends evidence-based dentistry with a boutique patient experience. Every visit is planned around clarity, minimal waiting, and treatment options patients can understand.",
        "From digital smile design to guided implant planning, the clinic uses modern workflows to make complex treatments more predictable and comfortable."
      ],
      ar: [
        "يجمع أوريليا دنتال ستوديو بين طب الأسنان المبني على الدليل وتجربة مريض راقية. يتم تنظيم كل زيارة بوضوح ووقت انتظار أقل وخيارات علاج مفهومة.",
        "من تصميم الابتسامة الرقمي إلى تخطيط الزراعة الموجه، تعتمد العيادة على أساليب حديثة تجعل العلاجات المعقدة أكثر دقة وراحة."
      ]
    },
    highlights: [
      { en: "Digital smile analysis", ar: "تحليل رقمي للابتسامة" },
      { en: "Pain-conscious protocols", ar: "بروتوكولات تراعي الراحة" },
      { en: "Transparent treatment plans", ar: "خطط علاج واضحة" }
    ]
  },
  doctorProfile: {
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=900&q=85",
    title: { en: "Aesthetic dentistry with a conservative clinical philosophy.", ar: "تجميل أسنان بمنهج طبي محافظ ودقيق." },
    bio: {
      en: "Dr. Ahmed focuses on smile rehabilitation, implants, veneers, and minimally invasive restorative dentistry for patients who want long-lasting, natural results.",
      ar: "يركز د. أحمد على إعادة تأهيل الابتسامة والزراعة والفينير وترميم الأسنان بأقل تدخل ممكن للوصول إلى نتائج طبيعية طويلة الأمد."
    },
    credentials: [
      { en: "MSc Restorative Dentistry", ar: "ماجستير طب الأسنان الترميمي" },
      { en: "Digital Smile Design Certified", ar: "معتمد في تصميم الابتسامة الرقمي" },
      { en: "12+ years clinical experience", ar: "خبرة طبية أكثر من 12 عاما" }
    ]
  },
  services: [
    {
      title: { en: "Smile Makeovers", ar: "تجميل الابتسامة" },
      description: { en: "Veneers, whitening, contouring, and restorative planning for natural-looking results.", ar: "فينير وتبييض وتنسيق وترميم للحصول على ابتسامة طبيعية." },
      icon: "sparkles"
    },
    {
      title: { en: "Dental Implants", ar: "زراعة الأسنان" },
      description: { en: "Guided implant workflows built around stability, function, and long-term maintenance.", ar: "زراعة موجهة تركز على الثبات والوظيفة والمتابعة طويلة الأمد." },
      icon: "shield"
    },
    {
      title: { en: "Clear Aligners", ar: "التقويم الشفاف" },
      description: { en: "Discreet orthodontic plans for adults and teens with digital progress monitoring.", ar: "تقويم غير ظاهر للبالغين والشباب مع متابعة رقمية للتقدم." },
      icon: "smile"
    },
    {
      title: { en: "Preventive Dentistry", ar: "رعاية وقائية" },
      description: { en: "Routine checkups, hygiene visits, gum care, and early intervention programs.", ar: "فحوصات دورية وتنظيف وعناية باللثة وبرامج تدخل مبكر." },
      icon: "heartPulse"
    }
  ],
  whyChooseUs: [
    { en: "Private consultation rooms and calm scheduling", ar: "غرف استشارة خاصة ومواعيد منظمة" },
    { en: "Digital diagnostics before treatment starts", ar: "تشخيص رقمي قبل بدء العلاج" },
    { en: "Bilingual team for local and international patients", ar: "فريق ثنائي اللغة للمرضى المحليين والدوليين" },
    { en: "Follow-up pathways after every major procedure", ar: "متابعة منظمة بعد كل إجراء مهم" }
  ],
  stats: [
    { value: "18k+", label: { en: "treated patients", ar: "مريض تم علاجه" } },
    { value: "12+", label: { en: "years experience", ar: "سنوات خبرة" } },
    { value: "97%", label: { en: "satisfaction rate", ar: "معدل رضا" } },
    { value: "35k+", label: { en: "consultations", ar: "استشارة" } }
  ],
  testimonials: [
    {
      name: { en: "Mariam N.", ar: "مريم ن." },
      role: { en: "Veneers patient", ar: "حالة فينير" },
      quote: { en: "The plan was explained clearly and the final smile looks natural, not overdone.", ar: "تم شرح الخطة بوضوح والابتسامة النهائية طبيعية جدا." },
      rating: 5
    },
    {
      name: { en: "Omar S.", ar: "عمر س." },
      role: { en: "Implant patient", ar: "حالة زراعة" },
      quote: { en: "Professional timing, clean rooms, and excellent follow-up after surgery.", ar: "التزام بالمواعيد ونظافة ممتازة ومتابعة رائعة بعد الجراحة." },
      rating: 5
    },
    {
      name: { en: "Lina K.", ar: "لينا ك." },
      role: { en: "Aligners patient", ar: "حالة تقويم شفاف" },
      quote: { en: "I always knew the next step. The team made every visit feel easy.", ar: "كنت أعرف كل خطوة قادمة، والفريق جعل الزيارات سهلة ومريحة." },
      rating: 5
    }
  ],
  faqs: [
    {
      question: { en: "How do I know which treatment I need?", ar: "كيف أعرف العلاج المناسب لحالتي؟" },
      answer: { en: "The first visit includes a clinical examination, digital imaging when needed, and a written treatment plan with options.", ar: "تشمل الزيارة الأولى فحصا طبيا وتصويرا رقميا عند الحاجة وخطة مكتوبة بالخيارات المتاحة." }
    },
    {
      question: { en: "Can I book through WhatsApp?", ar: "هل يمكن الحجز عبر واتساب؟" },
      answer: { en: "Yes. The clinic team can confirm available slots and prepare your first visit details through WhatsApp.", ar: "نعم، يمكن للفريق تأكيد المواعيد المتاحة وتجهيز تفاصيل الزيارة الأولى عبر واتساب." }
    },
    {
      question: { en: "Do you support emergency appointments?", ar: "هل توجد مواعيد طوارئ؟" },
      answer: { en: "Emergency requests are prioritized during working hours based on doctor availability.", ar: "يتم إعطاء أولوية لحالات الطوارئ خلال ساعات العمل حسب توفر الطبيب." }
    }
  ],
  contactInfo: {
    phone: "+20 100 222 3344",
    whatsapp: "+20 100 222 3344",
    email: "care@aureliadental.example",
    address: { en: "New Cairo Medical District, Cairo, Egypt", ar: "منطقة القاهرة الجديدة الطبية، القاهرة، مصر" },
    workingHours: { en: "Sat-Thu, 10:00 AM - 9:00 PM", ar: "السبت إلى الخميس، 10 صباحا - 9 مساء" },
    mapEmbedLabel: { en: "Aurelia Dental Studio location", ar: "موقع أوريليا دنتال ستوديو" }
  },
  socialLinks: {
    facebook: "https://facebook.com",
    instagram: "https://instagram.com",
    linkedin: "https://linkedin.com"
  },
  gallery: [
    { src: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=900&q=85", alt: { en: "Modern dental treatment room", ar: "غرفة علاج أسنان حديثة" } },
    { src: "https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&w=900&q=85", alt: { en: "Dental consultation suite", ar: "غرفة استشارة أسنان" } },
    { src: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=900&q=85", alt: { en: "Premium dental chair", ar: "كرسي أسنان حديث" } }
  ],
  themeColors: {
    primary: "#0f766e",
    secondary: "#155e75",
    accent: "#c0842d"
  },
  seo: {
    title: { en: "Aurelia Dental Studio | Cosmetic Dentist in Cairo", ar: "أوريليا دنتال ستوديو | تجميل الأسنان في القاهرة" },
    description: { en: "Premium dental clinic landing page for cosmetic dentistry, implants, clear aligners, and preventive care.", ar: "صفحة عيادة أسنان فاخرة لتجميل الأسنان والزراعة والتقويم الشفاف والرعاية الوقائية." },
    keywords: {
      en: ["dentist Cairo", "cosmetic dentistry", "dental implants", "veneers", "clear aligners"],
      ar: ["طبيب أسنان القاهرة", "تجميل الأسنان", "زراعة الأسنان", "فينير", "تقويم شفاف"]
    }
  }
};
