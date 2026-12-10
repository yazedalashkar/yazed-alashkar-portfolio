export const profile = {
  name: "Yazed Al-Ashkar",
  nameArabic: "يازد الأشقر",
  role: "Front-End Developer (React, Next.js)",
  education: "Second-year student at the Computer Technology Institute, Homs University",
  location: "Homs, Syria",
  handle: "@lia.yazed",
  book: { title: "Mezan Al-Rouh", titleArabic: "ميزان الروح" },
  email: "yazedalashkar44@gmail.com",
  socials: {
    github: "https://github.com/yazedalashkar",
    instagram: "https://instagram.com/lia.yazed",
    linkedin: "https://www.linkedin.com/in/yazed-alashkar-160621351",
    youtube: "https://youtube.com/@mus-aic?si=jm5oj3VEcrbfMLzk",
    // TODO: Replace with Yazed's verified X URL.
    x: null as string | null,
    // TODO: Replace with Yazed's verified Medium URL.
    medium: null as string | null,
    // TODO: Replace with Yazed's verified Dev.to URL.
    devto: null as string | null,
  },
} as const;

export type Project = {
  slug: string;
  name: string;
  category: string;
  categoryAr: string;
  description: string;
  descriptionAr: string;
  url?: string;
  featured: boolean;
};

export const projects: Project[] = [
  {
    slug: "untrap",
    name: "UnTrap",
    category: "Consumer web application",
    categoryAr: "تطبيق ويب للمستهلكين",
    description:
      "An Arabic-language subscription cancellation guide with direct links and steps for 50+ services, plus an in-browser legal notice PDF generator.",
    descriptionAr:
      "دليل عربي لإلغاء الاشتراكات، يوفّر روابط مباشرة وخطوات لأكثر من 50 خدمة، مع أداة لإنشاء إشعار قانوني بصيغة PDF داخل المتصفح.",
    url: "https://un-trap.vercel.app",
    featured: true,
  },
  {
    slug: "actos-campus",
    name: "Actos Campus",
    category: "AI-powered campus platform",
    categoryAr: "منصة جامعية مدعومة بالذكاء الاصطناعي",
    description:
      "A campus communication platform that turns Arabic requests into actionable cards for bookings, submissions, and announcements, using Gemini and real-time Firebase data.",
    descriptionAr:
      "منصة للتواصل الجامعي تحوّل الطلبات العربية إلى بطاقات قابلة للتنفيذ للحجوزات والتسليمات والإعلانات، باستخدام Gemini وبيانات Firebase الآنية.",
    url: "https://actos-yd.vercel.app",
    featured: true,
  },
  {
    slug: "fileready",
    name: "FileReady",
    category: "File utility",
    categoryAr: "أداة للملفات",
    description:
      "A browser-based tool for compressing PDFs and images to a chosen target size, with file processing handled on the client.",
    descriptionAr:
      "أداة تعمل في المتصفح لضغط ملفات PDF والصور إلى حجم مستهدف يحدده المستخدم، مع معالجة الملفات على جهازه.",
    url: "https://fileready.vercel.app",
    featured: true,
  },
];
