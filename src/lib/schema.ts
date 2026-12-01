import { profile, projects } from "@/data/profile";
import { SITE_URL } from "@/lib/site";

export function getStructuredData() {
  const personId = `${SITE_URL}/#person`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: profile.name,
        alternateName: profile.nameArabic,
        jobTitle: profile.role,
        description:
          "Front-end web developer and AI solutions builder, and Software Engineering student at Computer Technology Institute, Homs University.",
        alumniOf: {
          "@type": "EducationalOrganization",
          name: "Computer Technology Institute, Homs University",
        },
        knowsAbout: ["Front-end web development", "Artificial intelligence solutions", "Software engineering"],
        sameAs: [
          profile.socials.github,
          profile.socials.instagram,
          profile.socials.linkedin,
          profile.socials.youtube,
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: `${profile.name} Portfolio`,
        inLanguage: ["en", "ar"],
        publisher: { "@id": personId },
      },
      {
        "@type": "ItemList",
        "@id": `${SITE_URL}/#featured-projects`,
        name: "Featured projects",
        itemListElement: projects.filter((project) => project.featured).map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "SoftwareApplication",
            name: project.name,
            url: project.url || `${SITE_URL}/projects/${project.slug}`,
            applicationCategory: project.category,
            creator: { "@id": personId },
          },
        })),
      },
    ],
  };
}
