import type { Metadata } from "next";
import { PortfolioPage } from "@/components/portfolio-page";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: "يازد الأشقر | Yazed Al-Ashkar — معرض أعمال",
  },
  description:
    "يازد الأشقر، مطور واجهات ويب وباحث عن فرصة عمل مبتدئة، ومؤلف رواية ما تتركه الأعماق وكتاب ميزان الروح. اعرف عنه وعن مشاريعه وكتبه العربية.",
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
