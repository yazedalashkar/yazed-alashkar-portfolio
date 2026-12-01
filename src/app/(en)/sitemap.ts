import type { MetadataRoute } from "next";
import { projects } from "@/data/profile";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    { url: SITE_URL, alternates: { languages: { en: SITE_URL, ar: `${SITE_URL}/ar` } } },
    { url: `${SITE_URL}/ar`, alternates: { languages: { en: SITE_URL, ar: `${SITE_URL}/ar` } } },
    ...projects.map((project) => ({ url: `${SITE_URL}/projects/${project.slug}` })),
  ];

  return pages.map((page) => ({ ...page, lastModified: new Date(), changeFrequency: "monthly", priority: page.url === SITE_URL ? 1 : 0.7 }));
}
