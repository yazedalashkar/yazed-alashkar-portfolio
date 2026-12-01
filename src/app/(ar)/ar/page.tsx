import type { Metadata } from "next";
import { PortfolioPage } from "@/components/portfolio-page";

export const metadata: Metadata = {
  title: "يازد الأشقر | Yazed Al-Ashkar — مطور واجهات وحلول ذكاء اصطناعي",
  description:
    "يازد الأشقر مطور واجهات ويب وبانٍ لحلول الذكاء الاصطناعي، وطالب هندسة البرمجيات في المعهد التقاني للحاسوب بجامعة حمص.",
};

export default function ArabicHomePage() {
  return <PortfolioPage locale="ar" />;
}
