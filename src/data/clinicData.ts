import { Language } from '../utils/booking';

export interface ClinicPhoto {
  id: string;
  src: string;
  title: Record<Language, string>;
  caption: Record<Language, string>;
  area: Record<Language, string>;
  aspectClass?: string;
}

export interface ServiceCardItem {
  id: string;
  number: string;
  title: Record<Language, string>;
  statusNote: Record<Language, string>;
  description: Record<Language, string>;
  verified: boolean;
  bookingKey: string;
}

export interface OpeningHourRow {
  day: Record<Language, string>;
  hours: Record<Language, string>;
  isClosed?: boolean;
}

export const CLINIC_INFO = {
  logoSrc: '/assets/aistudio/IMG_20261129_114022_82b20a8a.jpg',
  name: {
    ar: 'سيتي سمايل لطب الأسنان',
    en: 'City Smile for Dentistry',
  },
  shortName: {
    ar: 'سيتي سمايل',
    en: 'City Smile',
  },
  address: {
    ar: 'أمام مطعم الخطيب، شارع الستين، صنعاء، اليمن',
    en: 'In front of Al-Khatib Restaurant, 60 Meters Rd, Sana’a, Yemen',
  },
  plusCode: '954F+2X Sanaa, Yemen',
  coordinates: {
    lat: 15.3550669,
    lng: 44.1749338,
  },
  phoneDisplay: '+967 780 250 505',
  phoneHref: 'tel:+967780250505',
  whatsappHref: 'https://wa.me/967780250505',
  instagramHref: 'https://www.instagram.com/city_smile_and__queens_clinic/',
  instagramHandle: '@city_smile_and__queens_clinic',
  googleMapsUrl:
    'https://www.google.com/maps/place/city+smile+for+dentistry/@15.3550669,44.1749338,17z/data=!3m1!4b1!4m6!3m5!1s0x1603db006216b819:0xb174d24dca51c8dd!8m2!3d15.3550669!4d44.1749338',
  googleMapsEmbedUrl:
    'https://www.google.com/maps?q=15.3550669,44.1749338&hl=ar&z=17&output=embed',
};

export const OPENING_HOURS: OpeningHourRow[] = [
  {
    day: { ar: 'السبت – الأربعاء', en: 'Saturday – Wednesday' },
    hours: { ar: '9:00 ص – 1:00 م  |  4:00 م – 8:00 م', en: '9:00 AM – 1:00 PM  |  4:00 PM – 8:00 PM' },
  },
  {
    day: { ar: 'الخميس', en: 'Thursday' },
    hours: { ar: '9:00 ص – 1:00 م', en: '9:00 AM – 1:00 PM' },
  },
  {
    day: { ar: 'الجمعة', en: 'Friday' },
    hours: { ar: 'مغلق', en: 'Closed' },
    isClosed: true,
  },
];

export const REAL_CLINIC_PHOTOS: ClinicPhoto[] = [
  {
    id: 'reception',
    src: '/images/clinic/reception.jpg',
    title: {
      ar: 'صالة الاستقبال الرئيسية',
      en: 'Main Reception Hall',
    },
    caption: {
      ar: 'مكتب الاستقبال ومنطقة الانتظار الداخلية في عيادة سيتي سمايل لطب الأسنان.',
      en: 'Welcome reception desk and indoor patient lounge at City Smile for Dentistry.',
    },
    area: {
      ar: 'الاستقبال · صورة موثقة من خرائط Google',
      en: 'Reception · Verified Google Maps Photo',
    },
  },
  {
    id: 'entrance',
    src: '/images/clinic/entrance.jpg',
    title: {
      ar: 'مدخل العيادة وصالة الانتظار',
      en: 'Clinic Entrance & Waiting Area',
    },
    caption: {
      ar: 'المدخل الزجاجي للعيادة في شارع الستين مع مقاعد انتظار مريحة.',
      en: 'Street-level glass entrance on 60 Meters Road with comfortable waiting seating.',
    },
    area: {
      ar: 'المدخل · صورة موثقة من خرائط Google',
      en: 'Entrance · Verified Google Maps Photo',
    },
  },
  {
    id: 'treatment-room',
    src: '/images/clinic/treatment-room.jpg',
    title: {
      ar: 'غرفة الفحص والعلاج',
      en: 'Examination & Treatment Suite',
    },
    caption: {
      ar: 'غرفة علاج مجهزة بوحدة طب الأسنان وإضاءة هادئة تجمع بين العصرية والطابع الصنعاني.',
      en: 'Treatment suite equipped with a dental unit in a calm setting with Sana’ani architectural arches.',
    },
    area: {
      ar: 'غرفة العلاج · صورة موثقة من خرائط Google',
      en: 'Treatment Suite · Verified Google Maps Photo',
    },
  },
];

export const VERIFIED_SERVICES: ServiceCardItem[] = [
  {
    id: 'oral-dental-medicine',
    number: '01',
    title: {
      ar: 'طب وجراحة الفم والأسنان',
      en: 'Oral & Dental Medicine and Surgery',
    },
    statusNote: {
      ar: 'التخصص المعتمد في العيادة',
      en: 'Verified Clinic Scope',
    },
    description: {
      ar: 'تشخيص شامل لصحة الفم والأسنان، ووضع خطة علاجية واضحة تراعي راحة المريض قبل البدء بأي إجراء.',
      en: 'Comprehensive oral and dental diagnosis with a clear care plan focused on patient comfort before every procedure.',
    },
    verified: true,
    bookingKey: 'oral_dental_care',
  },
  {
    id: 'consultation-checkup',
    number: '02',
    title: {
      ar: 'الكشف الدوري والاستشارة الأولية',
      en: 'Routine Checkups & Initial Consultation',
    },
    statusNote: {
      ar: 'متاح بالحجز المباشر',
      en: 'Direct Appointment Booking',
    },
    description: {
      ar: 'فحص أولي لتقييم حالة الأسنان واللثة، والإجابة على جميع استفساراتكم قبل تحديد الجلسات المناسبة.',
      en: 'Thorough initial evaluation of teeth and gums with clear answers to all your questions before scheduling treatment.',
    },
    verified: true,
    bookingKey: 'consultation',
  },
  {
    id: 'treatment-plan-followup',
    number: '03',
    title: {
      ar: 'متابعة الحالات والخطط العلاجية',
      en: 'Follow-up Visits & Care Coordination',
    },
    statusNote: {
      ar: 'مواعيد صباحية ومسائية',
      en: 'Morning & Evening Slots',
    },
    description: {
      ar: 'تنسيق مواعيد المتابعة الدورية خلال الفترتين الصباحية والمسائية بما يتناسب مع جدول المريض.',
      en: 'Coordinated follow-up scheduling across morning and evening hours to fit your daily routine.',
    },
    verified: true,
    bookingKey: 'followup',
  },
  {
    id: 'specialized-inquiry',
    number: '04',
    title: {
      ar: 'استفسار عن الخدمات التخصصية',
      en: 'Specialized Dental Care Inquiries',
    },
    statusNote: {
      ar: 'يُؤكد توفرها عبر واتساب العيادة',
      en: 'Confirm Availability via WhatsApp',
    },
    description: {
      ar: 'للاستفسار عن تفاصيل الإجراءات التجميلية أو التركيبات أو التقويم وتوفرها الحالي، تواصل معنا مباشرة عبر واتساب.',
      en: 'To confirm current availability for specific cosmetic, restorative, or orthodontic procedures, reach our desk directly on WhatsApp.',
    },
    verified: false,
    bookingKey: 'treatment_plan',
  },
];

export const VERIFIED_REVIEW = {
  author: 'Ggutg Ggyyd',
  rating: 5,
  totalReviewsCount: 1,
  dateLabel: {
    ar: 'تقييم موثق على خرائط Google',
    en: 'Verified Google Maps Review',
  },
  text: {
    ar: 'مركز ممتاز عمل نضيف',
    en: 'Excellent center, clean work',
  },
};

export const WHY_CHOOSE_ITEMS = [
  {
    number: '01',
    title: {
      ar: 'موقع واضح وميسّر في شارع الستين',
      en: 'Accessible 60 Meters Road Location',
    },
    description: {
      ar: 'تقع العيادة في موقع يسهل الوصول إليه أمام مطعم الخطيب بشارع الستين في صنعاء.',
      en: 'Conveniently situated directly opposite Al-Khatib Restaurant on 60 Meters Road in Sana’a.',
    },
  },
  {
    number: '02',
    title: {
      ar: 'فترتا عمل صباحية ومسائية',
      en: 'Morning & Evening Clinic Hours',
    },
    description: {
      ar: 'نستقبلكم من السبت إلى الأربعاء صباحاً (9–1) ومساءً (4–8)، والخميس صباحاً (9–1).',
      en: 'Open Saturday through Wednesday from 9 AM–1 PM and 4 PM–8 PM, plus Thursday mornings.',
    },
  },
  {
    number: '03',
    title: {
      ar: 'بيئة هادئة ونظيفة',
      en: 'Calm, Clean Clinical Setting',
    },
    description: {
      ar: 'تصميم داخلي مريح يجمع بين النظافة والهدوء لتخفيف توتر زيارة طبيب الأسنان.',
      en: 'A tidy, reassuring environment designed to make every dental visit calm and comfortable.',
    },
  },
  {
    number: '04',
    title: {
      ar: 'تواصل وحجز فوري عبر واتساب',
      en: 'Direct WhatsApp Scheduling',
    },
    description: {
      ar: 'احجز موعدك أو استفسر مباشرة مع فريق الاستقبال عبر الهاتف أو واتساب دون تعقيد.',
      en: 'Book your visit or ask the reception desk directly via phone or WhatsApp with zero friction.',
    },
  },
];

export const TRANSLATIONS = {
  ar: {
    nav: {
      about: 'من نحن',
      services: 'خدماتنا',
      gallery: 'المعرض',
      reviews: 'آراء العملاء',
      contact: 'موقعنا',
      bookNow: 'احجز موعدك',
      switchLang: 'EN',
      switchLangLabel: 'Switch to English',
    },
    hero: {
      kicker: 'أمام مطعم الخطيب · شارع الستين · صنعاء',
      headline: 'ابتسامتك تستحق عناية هادئة وموثوقة',
      subheadline:
        'في عيادة سيتي سمايل لطب الأسنان نجمع بين الرعاية الطبية الدقيقة والبيئة المريحة، لتكون زيارتك لعيادة الأسنان تجربة مطمئنة وواضحة من اللحظة الأولى.',
      primaryCta: 'احجز موعدك عبر واتساب',
      secondaryCta: 'تواصل معنا مباشرة',
      hoursLabel: 'ساعات العمل اليومية',
      hoursSummary: 'السبت – الأربعاء: 9 ص – 1 م  |  4 م – 8 م',
      ratingSummary: 'تقييم 5.0 على خرائط Google',
      photoBadge: 'صورة حقيقية من صالة الاستقبال بالعيادة',
    },
    about: {
      kicker: 'من نحن',
      title: 'عيادة سيتي سمايل لطب الأسنان في قلب شارع الستين',
      p1: 'تمثل عيادة سيتي سمايل لطب الأسنان (City Smile for Dentistry) مركزاً طبياً متخصصاً في طب وجراحة الفم والأسنان في العاصمة صنعاء، أمام مطعم الخطيب بشارع الستين.',
      p2: 'نحرص في العيادة على استقبال مراجعينا في مساحة نظيفة ومنظمة تمنح الأولوية للراحة والوضوح في الفحص والتواصل، مع فترتي عمل صباحية ومسائية تلائم مختلف الأوقات.',
      factLocationLabel: 'الموقع',
      factLocationValue: 'شارع الستين، أمام مطعم الخطيب، صنعاء',
      factScopeLabel: 'التخصص',
      factScopeValue: 'طب وجراحة الفم والأسنان',
      factContactLabel: 'التواصل المباشر',
    },
    services: {
      kicker: 'خدماتنا',
      title: 'رعاية واضحة لصحة الفم والأسنان',
      subtitle:
        'نلتزم بالشفافية الطبية الكاملة؛ تعرض هذه البطاقات نطاق الرعاية المؤكد في العيادة، مع إمكانية الاستفسار المباشر عن تفاصيل الإجراءات العلاجية المتوفرة.',
      bookService: 'احجز أو استفسر',
    },
    gallery: {
      kicker: 'معرض الصور',
      title: 'جولة حقيقية داخل عيادة سيتي سمايل',
      subtitle:
        'جميع الصور المعروضة أدناه هي صور حقيقية للعيادة من ملفها الرسمي على خرائط Google، دون أي صور مولدة بالذكاء الاصطناعي.',
      expandHint: 'اضغط للتكبير',
      upcomingTitle: 'مساحة مخصصة لصور إضافية من العيادة',
      upcomingDesc:
        'مجهزة لإضافة صور الأجهزة الحديثة والفريق الطبي فور تزويدنا بها رسمياً من إدارة العيادة.',
      closeModal: 'إغلاق',
      prevPhoto: 'الصورة السابقة',
      nextPhoto: 'الصورة التالية',
    },
    whyUs: {
      kicker: 'لماذا تختار سيتي سمايل؟',
      title: 'تجربة علاجية تقوم على الوضوح والراحة',
      subtitle:
        'نركز على المزايا الواقعية التي يلمسها المراجع عند زيارته للعيادة في شارع الستين.',
    },
    booking: {
      kicker: 'حجز المواعيد',
      title: 'احجز موعدك أو استفسر عبر واتساب',
      subtitle:
        'املأ البيانات التالية وسيتم تجهيز رسالة الحجز وإرسالها مباشرة إلى رقم واتساب العيادة المعتمد (+967 780 250 505).',
      nameLabel: 'الاسم الكامل *',
      namePlaceholder: 'مثال: عبد الله محمد',
      phoneLabel: 'رقم الهاتف *',
      phonePlaceholder: 'مثال: 771234567',
      serviceLabel: 'الخدمة المطلوبة *',
      servicePlaceholder: 'اختر الخدمة أو سبب الزيارة',
      dateLabel: 'التاريخ المفضل',
      notesLabel: 'رسالة إضافية',
      notesPlaceholder: 'اكتب أي تفاصيل أو وقت مفضل (صباحاً أو مساءً)...',
      submitCta: 'إرسال طلب الحجز عبر واتساب',
      confirmedTitle: 'تم تجهيز طلب الحجز بنجاح',
      confirmedDesc:
        'يمكنك الآن متابعة الإرسال مباشرة في نافذة واتساب أو الضغط على الزر أدناه لفتح المحادثة.',
      openWhatsAppAgain: 'فتح واتساب لإرسال الرسالة',
      resetForm: 'حجز موعد آخر',
    },
    reviews: {
      kicker: 'آراء العملاء',
      title: 'تقييمات المراجعين الحقيقية',
      subtitle:
        'نعرض التقييمات الحقيقية المنشورة على ملف العيادة الرسمي في خرائط Google كما هي دون أي تعديل أو إضافة.',
      viewOnMaps: 'عرض الملف والتقييمات على خرائط Google',
      writeReview: 'أضف تقييمك على Google',
      scoreLabel: 'من 5.0',
    },
    contact: {
      kicker: 'موقعنا والتواصل',
      title: 'تفضّل بزيارتنا في شارع الستين',
      subtitle:
        'يسعدنا استقبالكم وتلقي استفساراتكم عبر الاتصال المباشر أو واتساب أو صفحتنا الرسمية على إنستغرام.',
      addressTitle: 'العنوان',
      phoneTitle: 'الهاتف وواتساب',
      hoursTitle: 'أوقات الدوام',
      socialTitle: 'الحساب الرسمي',
      callNow: 'اتصال مباشر',
      whatsappNow: 'مراسلة واتساب',
      directionsBtn: 'الاتجاهات عبر خرائط Google',
      instagramBtn: 'حساب إنستغرام الرسمي',
    },
    footer: {
      rights: '© 2026 سيتي سمايل لطب الأسنان (City Smile for Dentistry). جميع الحقوق محفوظة.',
      linksTitle: 'أقسام الموقع',
      contactTitle: 'بيانات التواصل',
      logoNotice: 'الهوية البصرية متوافقة مع شعار العيادة الرسمي',
    },
  },
  en: {
    nav: {
      about: 'About',
      services: 'Services',
      gallery: 'Gallery',
      reviews: 'Reviews',
      contact: 'Location',
      bookNow: 'Book Visit',
      switchLang: 'عربي',
      switchLangLabel: 'التبديل إلى العربية',
    },
    hero: {
      kicker: 'In front of Al-Khatib Restaurant · 60 Meters Rd · Sana’a',
      headline: 'Thoughtful, Reliable Dental Care for Your Smile',
      subheadline:
        'At City Smile for Dentistry, we pair attentive oral and dental care with a calm, clean setting so every visit feels clear and reassuring from the moment you arrive.',
      primaryCta: 'Book via WhatsApp',
      secondaryCta: 'Contact Clinic',
      hoursLabel: 'Clinic Hours',
      hoursSummary: 'Sat – Wed: 9 AM – 1 PM  |  4 PM – 8 PM',
      ratingSummary: '5.0 Rating on Google Maps',
      photoBadge: 'Actual photo of the clinic reception',
    },
    about: {
      kicker: 'About Us',
      title: 'City Smile for Dentistry on 60 Meters Road, Sana’a',
      p1: 'City Smile for Dentistry is a dedicated oral and dental care clinic located in Sana’a, Yemen, directly opposite Al-Khatib Restaurant on 60 Meters Road.',
      p2: 'We welcome patients into an organized, clean environment built around comfort and clear communication, offering both morning and evening hours throughout the week.',
      factLocationLabel: 'Location',
      factLocationValue: '60 Meters Rd, opposite Al-Khatib Restaurant, Sana’a',
      factScopeLabel: 'Practice Focus',
      factScopeValue: 'Oral & Dental Medicine and Surgery',
      factContactLabel: 'Direct Line',
    },
    services: {
      kicker: 'Our Services',
      title: 'Clear, Patient-First Dental Care',
      subtitle:
        'We present only verified clinic information. The cards below reflect the confirmed scope of dental care, with direct WhatsApp coordination for specific treatment inquiries.',
      bookService: 'Book or Inquire',
    },
    gallery: {
      kicker: 'Photo Gallery',
      title: 'Inside City Smile for Dentistry',
      subtitle:
        'Every photograph below is an authentic image from the clinic’s official Google Maps profile—no stock or AI-generated imagery.',
      expandHint: 'Click to enlarge',
      upcomingTitle: 'Dedicated Slot for Additional Clinic Photos',
      upcomingDesc:
        'Reserved for additional equipment and clinical team photography once provided directly by the clinic.',
      closeModal: 'Close',
      prevPhoto: 'Previous photo',
      nextPhoto: 'Next photo',
    },
    whyUs: {
      kicker: 'Why Choose City Smile',
      title: 'Care Built Around Clarity and Comfort',
      subtitle:
        'Practical, verifiable standards you can count on when visiting our clinic on 60 Meters Road.',
    },
    booking: {
      kicker: 'Appointments',
      title: 'Request an Appointment via WhatsApp',
      subtitle:
        'Complete this short form to prepare your appointment details and send them directly to our clinic WhatsApp (+967 780 250 505).',
      nameLabel: 'Full Name *',
      namePlaceholder: 'e.g. Abdullah Mohammed',
      phoneLabel: 'Phone Number *',
      phonePlaceholder: 'e.g. 771234567',
      serviceLabel: 'Requested Service *',
      servicePlaceholder: 'Select a service or visit type',
      dateLabel: 'Preferred Date',
      notesLabel: 'Additional Notes',
      notesPlaceholder: 'Share preferred time (morning or evening) or any notes...',
      submitCta: 'Send Request via WhatsApp',
      confirmedTitle: 'Appointment Request Ready',
      confirmedDesc:
        'Your formatted booking message is ready. Use the button below if WhatsApp did not open automatically.',
      openWhatsAppAgain: 'Open WhatsApp Chat',
      resetForm: 'Schedule Another Request',
    },
    reviews: {
      kicker: 'Patient Reviews',
      title: 'Verified Feedback from Google Maps',
      subtitle:
        'We display only authentic patient reviews published on our official Google Maps profile, without fabricated testimonials.',
      viewOnMaps: 'View Profile on Google Maps',
      writeReview: 'Leave a Review on Google',
      scoreLabel: 'out of 5.0',
    },
    contact: {
      kicker: 'Location & Contact',
      title: 'Visit Us on 60 Meters Road',
      subtitle:
        'Reach our reception desk directly by phone, WhatsApp, or through our official Instagram page.',
      addressTitle: 'Address',
      phoneTitle: 'Phone & WhatsApp',
      hoursTitle: 'Opening Hours',
      socialTitle: 'Official Social',
      callNow: 'Call Clinic',
      whatsappNow: 'Message on WhatsApp',
      directionsBtn: 'Get Directions on Google Maps',
      instagramBtn: 'Official Instagram',
    },
    footer: {
      rights: '© 2026 City Smile for Dentistry. All rights reserved.',
      linksTitle: 'Navigation',
      contactTitle: 'Contact Details',
      logoNotice: 'Visual identity inspired by the official clinic branding',
    },
  },
} as const;
