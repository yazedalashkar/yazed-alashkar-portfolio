import type { Metadata } from "next";
import { PortfolioPage } from "@/components/portfolio-page";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: "يازد الأشقر | Yazed Al-Ashkar — React & Next.js Developer",
  },
  description:
    "Yazed Al-Ashkar (يازد الأشقر) is a second-year Computer Technology Institute student at Homs University in Syria, seeking entry-level front-end and software development opportunities. Builds with React and Next.js.",
  alternates: {
    canonical: SITE_URL,
    languages: {
      ar: `${SITE_URL}/ar`,
      en: SITE_URL,
    },
  },
  openGraph: {
    title: "يازد الأشقر | Yazed Al-Ashkar — React & Next.js Developer",
    description:
      "Second-year student at Homs University in Syria, seeking entry-level front-end and software development opportunities.",
    locale: "en_US",
    alternateLocale: "ar_SY",
    type: "profile",
    url: SITE_URL,
  },
};

export default function HomePage() {
  return <PortfolioPage locale="en" />;
}
