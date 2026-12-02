export const profile = {
  name: "Yazed Al-Ashkar",
  nameArabic: "يازد الأشقر",
  role: "Front-End Web Developer / AI Solutions Builder",
  education: "Software Engineering student at Computer Technology Institute, Homs University",
  handle: "@codewhiz.1",
  book: { title: "Mezan Al-Rouh", titleArabic: "ميزان الروح" },
  email: "yazedalashkar44@gmail.com",
  socials: {
    github: "https://github.com/yazedalashkar",
    instagram: "https://www.instagram.com/codewhiz.1",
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
    category: "Web application",
    categoryAr: "تطبيق ويب",
    description: "A web project by Yazed Al-Ashkar.",
    descriptionAr: "مشروع ويب من تطوير يازد الأشقر.",
    url: "https://un-trap.vercel.app",
    featured: true,
  },
  {
    slug: "actos-campus",
    name: "Actos Campus",
    category: "Web application",
    categoryAr: "تطبيق ويب",
    description: "A web project by Yazed Al-Ashkar.",
    descriptionAr: "مشروع ويب من تطوير يازد الأشقر.",
    url: "https://actos-yd.vercel.app",
    featured: true,
  },
  {
    slug: "fileready",
    name: "FileReady",
    category: "Web application",
    categoryAr: "تطبيق ويب",
    description: "A web project by Yazed Al-Ashkar.",
    descriptionAr: "مشروع ويب من تطوير يازد الأشقر.",
    url: "https://fileready.vercel.app",
    featured: true,
  },
  {
    slug: "cvcheaker",
    name: "CVCheaker",
    category: "Project",
    categoryAr: "مشروع",
    description: "A project by Yazed Al-Ashkar. More details will be added soon.",
    descriptionAr: "مشروع من تطوير يازد الأشقر. ستُضاف التفاصيل لاحقاً.",
    featured: true,
  },
  {
    slug: "codewhiz1",
    name: "CodeWhiz.1",
    category: "Code archive",
    categoryAr: "أرشيف أكواد",
    description:
      "An Arabic-language archive of CodeWhiz.1 projects, with source code available to download as ZIP files.",
    descriptionAr:
      "أرشيف لمشاريع codewhiz.1 باللغة العربية، يتيح تحميل الأكواد المصدرية جاهزة بصيغة ZIP.",
    url: "https://codewhiz1.vercel.app",
    featured: true,
  },
];
