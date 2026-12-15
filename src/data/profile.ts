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
    facebook: "https://www.facebook.com/lia.yazed",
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

export type Book = {
  slug: string;
  titleAr: string;
  titleEn: string;
  cover: string;
  coverAltAr: string;
  coverAltEn: string;
  year: number;
  pages: number;
  language: "Arabic";
  categoriesAr: string[];
  categoriesEn: string[];
  descriptionAr: string;
  descriptionEn: string;
  kutobatiUrl: string;
  noorUrl: string;
};

export const books: Book[] = [
  {
    slug: "ma-tatruku-al-aamaq",
    titleAr: "رواية ما تتركه الأعماق",
    titleEn: "What the Depths Leave Behind",
    cover: "/ma-tatruku-al-aamaq.jpg",
    coverAltAr: "غلاف رواية ما تتركه الأعماق",
    coverAltEn: "Cover of the novel What the Depths Leave Behind",
    year: 2026,
    pages: 11,
    language: "Arabic",
    categoriesAr: ["روايات"],
    categoriesEn: ["Novel"],
    descriptionAr:
      "رواية تتأمل الأعماق الداخلية وما لا يستطيع الإنسان قوله أو نسيانه، عبر رحلة جيل يعيش على هامش زمن قاسٍ ويواجه ضيق الواقع وملامح الندوب دون أن تتحول إلى قيود. والحب فيها اختيار ومسؤولية وصون لما نحب، لا مهرباً ولا وعداً بحياة بلا تعب.",
    descriptionEn:
      "A novel reflecting on inner depths and what people leave unspoken or unforgettable. It follows a generation at the margins of a harsh era, the tension between hope and disappointment, and a search for self-understanding through scars, love, memory, and responsibility.",
    kutobatiUrl: "https://www.ktobati.com/book/رواية-ما-تتركه-الأعماق",
    noorUrl: "https://noor-book.com/abfx4he",
  },
  {
    slug: "mizan-al-ruh",
    titleAr: "ميزان الروح",
    titleEn: "The Balance of the Soul",
    cover: "/mizan-al-ruh.jpg",
    coverAltAr: "غلاف كتاب ميزان الروح",
    coverAltEn: "Cover of The Balance of the Soul",
    year: 2025,
    pages: 11,
    language: "Arabic",
    categoriesAr: ["الفلسفة والفكر", "روايات فلسفية"],
    categoriesEn: ["Philosophy and Thought", "Philosophical Fiction"],
    descriptionAr:
      "تأملات في الأعباء والصراعات الخفية داخل الإنسان، والمسافة بين ما نحن عليه وما نحاول أن نصير إليه. يدعو الكتاب إلى المعرفة بالنفس والصبر والتخلي والتصالح مع الماضي، واكتشاف معنى جديد وإمكان للبدايات من وسط المشقة.",
    descriptionEn:
      "Reflections on the unseen burdens and struggles within people, and the distance between who we are and who we hope to become. The book explores self-knowledge, patience, letting go, reconciliation with the past, and finding meaning and renewal through hardship.",
    kutobatiUrl: "https://www.ktobati.com/book/كتاب-ميزان-الروح",
    noorUrl: "https://noor-book.com/4twqzmy",
  },
];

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
