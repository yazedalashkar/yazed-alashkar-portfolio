import type { Metadata } from "next";
import { PortfolioPage } from "@/components/portfolio-page";

export const metadata: Metadata = {
  title: {
    absolute: "Yazed Al-Ashkar | يازد الأشقر — Front-End Developer & AI Solutions",
  },
  description:
    "Yazed Al-Ashkar (يازد الأشقر) is a front-end web developer and AI solutions builder studying Software Engineering at the Computer Technology Institute, Homs University.",
};

export default function HomePage() {
  return <PortfolioPage locale="en" />;
}
