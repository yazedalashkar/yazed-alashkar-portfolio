import type { Metadata } from "next";
import { IBM_Plex_Sans_Arabic, Inter } from "next/font/google";
import { SITE_URL } from "@/lib/site";
import "../globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const arabic = IBM_Plex_Sans_Arabic({
  variable: "--font-arabic",
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "يازد الأشقر | Yazed Al-Ashkar — مطور واجهات وحلول ذكاء اصطناعي",
    template: "%s | Yazed Al-Ashkar (يازد الأشقر)",
  },
  description:
    "تعرّف على يازد الأشقر، مطور واجهات ويب وبانٍ لحلول الذكاء الاصطناعي وطالب هندسة البرمجيات في المعهد التقاني للحاسوب بجامعة حمص.",
  applicationName: "معرض أعمال يازد الأشقر",
  authors: [{ name: "Yazed Al-Ashkar", url: SITE_URL }],
  creator: "Yazed Al-Ashkar",
  verification: { google: "W0ElaeZaewWwHqaRF85e_kcWcd_L7wEsuMmNEqieJ5Y" },
  icons: { icon: "/icon.svg", shortcut: "/icon.svg", apple: "/icon.svg" },
  alternates: {
    canonical: "/ar",
    languages: { en: "/", ar: "/ar", "x-default": "/" },
  },
  openGraph: {
    type: "website",
    locale: "ar_SY",
    alternateLocale: ["en_US"],
    url: `${SITE_URL}/ar`,
    siteName: "Yazed Al-Ashkar",
    title: "يازد الأشقر | Yazed Al-Ashkar — مطور واجهات وحلول ذكاء اصطناعي",
    description: "مطور واجهات ويب وبانٍ لحلول الذكاء الاصطناعي. طالب هندسة برمجيات.",
    images: [{ url: "/api/og?lang=ar", width: 1200, height: 630, alt: "يازد الأشقر — مطور واجهات وحلول ذكاء اصطناعي" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "يازد الأشقر | Yazed Al-Ashkar",
    description: "مطور واجهات ويب وبانٍ لحلول الذكاء الاصطناعي.",
    images: ["/api/og?lang=ar"],
  },
  robots: { index: true, follow: true },
};

export default function ArabicRootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl" className={`${inter.variable} ${arabic.variable}`}>
      <body>{children}</body>
    </html>
  );
}
