import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { SITE_URL } from "@/lib/site";
import "../globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Yazed Al-Ashkar | يازد الأشقر — Front-End Developer & AI Solutions",
    template: "%s | Yazed Al-Ashkar (يازد الأشقر)",
  },
  description:
    "Meet Yazed Al-Ashkar (يازد الأشقر), a front-end web developer and AI solutions builder studying Software Engineering at the Computer Technology Institute, Homs University.",
  applicationName: "Yazed Al-Ashkar Portfolio",
  authors: [{ name: "Yazed Al-Ashkar", url: SITE_URL }],
  creator: "Yazed Al-Ashkar",
  verification: { google: "W0ElaeZaewWwHqaRF85e_kcWcd_L7wEsuMmNEqieJ5Y" },
  icons: { icon: "/icon.svg", shortcut: "/icon.svg", apple: "/icon.svg" },
  alternates: {
    canonical: "/",
    languages: { en: "/", ar: "/ar", "x-default": "/" },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["ar_SY"],
    url: SITE_URL,
    siteName: "Yazed Al-Ashkar",
    title: "Yazed Al-Ashkar | يازد الأشقر — Front-End Developer & AI Solutions",
    description:
      "Front-end web developer and AI solutions builder, sharing projects, technical content, and ideas.",
    images: [{ url: "/api/og?lang=en", width: 1200, height: 630, alt: "Yazed Al-Ashkar — Front-End Developer & AI Solutions" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Yazed Al-Ashkar | يازد الأشقر — Front-End Developer & AI Solutions",
    description: "Front-end web developer and AI solutions builder.",
    images: ["/api/og?lang=en"],
  },
  robots: { index: true, follow: true },
};

export default function EnglishRootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
