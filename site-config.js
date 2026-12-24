/* ============================================================================
 * Centralized Site Configuration — PT. Selim Aktan Bio-Link Hub
 *
 * Adding a new social platform later is a 1-line edit: paste its full https://
 * URL below. Any entry left with url: "" is automatically omitted from the DOM
 * so zero dead "#" buttons ever appear on the live page.
 * ============================================================================ */

window.SITE_CONFIG = {
  defaultLang: "en",

  avatar: {
    // Daylight photo asset copied to `bio-site/assets/avatar.jpeg`.
    src: "assets/avatar.jpeg",
    alt: "PT. Selim Aktan",
    monogram: "SA"
  },

  identity: {
    en: {
      pageTitle: "PT. Selim Aktan | Physiotherapist — Istanbul & Global Online",
      statusPill: "Istanbul • Global Online",
      credentialTag: "BSc Physiotherapy",
      name: "PT. Selim Aktan",
      subtitle: "Evidence-Based Physiotherapy & Sports Rehabilitation",
      specialties: [
        "Orthopedic & Spine",
        "Sports Rehab",
        "Post-Op",
        "Pediatric Motor Rehab"
      ],
      bookSectionHeading: "Book a Session",
      contactSectionHeading: "Direct Contact",
      socialHeading: "Connect",
      footerDisclaimer:
        "Physiotherapy services in Türkiye are provided following physician diagnosis and referral (Hekim tanısı ve yönlendirmesi doğrultusunda).",
      footerSubnote: "Arabic (Native) • English (Medical Fluency) • Istanbul, Türkiye"
    },
    ar: {
      pageTitle: "أخصائي العلاج الطبيعي سليم أكتان | إسطنبول وأونلاين",
      statusPill: "إسطنبول • أونلاين دولياً",
      credentialTag: "بكالوريوس علاج طبيعي",
      name: "أخصائي العلاج الطبيعي سليم أكتان",
      subtitle: "علاج طبيعي مبني على الدليل العلمي وتأهيل رياضي",
      specialties: [
        "عظام وعمود فقري",
        "إصابات ملاعب",
        "ما بعد العمليات",
        "التأهيل الحركي للأطفال"
      ],
      bookSectionHeading: "حجز جلسة",
      contactSectionHeading: "تواصل مباشر",
      socialHeading: "حسابات التواصل",
      footerDisclaimer:
        "تُقدَّم خدمات العلاج الطبيعي في تركيا وفقاً لتشخيص وتحويل الطبيب المختص (Hekim tanısı ve yönlendirmesi doğrultusunda).",
      footerSubnote: "العربية • الإنجليزية • إسطنبول، تركيا"
    }
  },

  bookingActions: [
    {
      id: "home-visit",
      url: "https://cal.com/pt-selimaktan/home-visit-pt-assessment",
      variant: "featured",
      icon: "home",
      en: {
        title: "Home Visit PT Assessment",
        subtitle: "European Istanbul • Physician-referred",
        badge: "60 min"
      },
      ar: {
        title: "تقييم علاج طبيعي منزلي",
        subtitle: "إسطنبول الأوروبية • بتحويل طبيب",
        badge: "60 دقيقة"
      }
    },
    {
      id: "in-clinic",
      url: "https://cal.com/pt-selimaktan/in-clinic-pt-session",
      variant: "default",
      icon: "clinic",
      en: {
        title: "Private In-Clinic Session",
        subtitle: "European Istanbul • By appointment",
        badge: "60 min"
      },
      ar: {
        title: "جلسة علاج طبيعي بالعيادة",
        subtitle: "إسطنبول الأوروبية • بموعد مسبق",
        badge: "60 دقيقة"
      }
    },
    {
      id: "online-rehab",
      url: "https://cal.com/pt-selimaktan/online-rehab-guidance",
      variant: "default",
      icon: "globe",
      en: {
        title: "Online Rehab Guidance",
        subtitle: "Global video session & exercise plan",
        badge: "EN / AR"
      },
      ar: {
        title: "إرشاد وتأهيل أونلاين",
        subtitle: "تقييم فيديو دولي وخطة تمارين",
        badge: "EN / AR"
      }
    }
  ],

  allBookingLink: {
    id: "all-booking",
    url: "https://cal.com/pt-selimaktan",
    en: {
      label: "All Booking Options (Cal.com)"
    },
    ar: {
      label: "جميع خيارات الحجز (Cal.com)"
    }
  },

  directContactActions: [
    {
      id: "whatsapp",
      url: "https://wa.me/message/S54ETQSHMQWGC1",
      variant: "whatsapp",
      icon: "whatsapp",
      whatsappText: {
        en: "Hello PT. Selim, I would like to inquire about a physiotherapy assessment (Home Visit / In-Clinic / Online).",
        ar: "مرحباً أخصائي سليم، أود الاستفسار عن جلسة تقييم علاج طبيعي (زيارة منزلية / عيادة / أونلاين)."
      },
      en: {
        title: "WhatsApp Clinical Triage",
        subtitle: "Private 1-on-1 inquiry & scheduling",
        badge: "Direct"
      },
      ar: {
        title: "تواصل مباشر عبر واتساب",
        subtitle: "استفسار خاص وتنسيق المواعيد",
        badge: "مباشر"
      }
    }
  ],

  // Pre-wired future social icon dock. Leave `url: ""` until each profile is live;
  // script.js automatically hides empty entries so zero dead links ever render.
  socials: [
    {
      id: "linkedin",
      label: { en: "LinkedIn", ar: "لينكدإن" },
      url: ""
    },
    {
      id: "maps",
      label: { en: "Google Business & Reviews", ar: "خرائط جوجل والتقييمات" },
      url: ""
    },
    {
      id: "instagram",
      label: { en: "Instagram", ar: "إنستغرام" },
      url: ""
    },
    {
      id: "facebook",
      label: { en: "Facebook", ar: "فيسبوك" },
      url: "https://www.facebook.com/pt.selimaktan/"
    },
    {
      id: "x",
      label: { en: "X (Twitter)", ar: "إكس" },
      url: ""
    },
    {
      id: "website",
      label: { en: "Website", ar: "الموقع الإلكتروني" },
      url: ""
    }
  ]
};
