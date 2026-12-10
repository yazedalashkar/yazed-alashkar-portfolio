import type { Metadata } from "next";
import { PortfolioPage } from "@/components/portfolio-page";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: "يازد الأشقر | مطور React وNext.js يبحث عن فرصة عمل",
  },
  description:
    "يازد الأشقر، طالب سنة ثانية في المعهد التقاني للحاسوب بجامعة حمص، سوريا. مطور واجهات ويب باستخدام React وNext.js، يبحث عن فرصة عمل مبتدئة في البرمجيات وتطوير الويب.",
  alternates: {
    canonical: `${SITE_URL}/ar`,
    languages: {
      ar: `${SITE_URL}/ar`,
      en: SITE_URL,
    },
  },
  openGraph: {
    title: "يازد الأشقر | مطور React وNext.js يبحث عن فرصة عمل",
    description:
      "طالب سنة ثانية في المعهد التقاني للحاسوب بجامعة حمص، متاح لفرص مبتدئة في تطوير البرمجيات والويب.",
    locale: "ar_SY",
    alternateLocale: "en_US",
    type: "profile",
    url: `${SITE_URL}/ar`,
  },
};

export default function ArabicHomePage() {
  return <PortfolioPage locale="ar" />;
}
