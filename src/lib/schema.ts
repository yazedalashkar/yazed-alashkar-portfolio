import { books, profile, projects } from "@/data/profile";
import { SITE_URL } from "@/lib/site";

export function getStructuredData() {
  const personId = `${SITE_URL}/#person`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: profile.nameArabic,
        alternateName: profile.name,
        image: `${SITE_URL}/profile-avatar.jpg`,
        jobTitle: profile.role,
        description:
          "طالب سنة ثانية في المعهد التقاني للحاسوب بجامعة حمص في سوريا، ومطور واجهات ويب باستخدام React وNext.js يبحث عن فرصة عمل مبتدئة.",
        homeLocation: {
          "@type": "Place",
          name: profile.location,
        },
        affiliation: {
          "@type": "EducationalOrganization",
          name: "Computer Technology Institute, Homs University",
        },
        knowsAbout: ["React", "Next.js", "Front-end web development"],
        sameAs: [
          profile.socials.github,
          profile.socials.instagram,
          profile.socials.facebook,
          profile.socials.linkedin,
          profile.socials.youtube,
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: `${profile.nameArabic} | ${profile.name} Portfolio`,
        inLanguage: ["en", "ar"],
        publisher: { "@id": personId },
      },
      {
        "@type": "ItemList",
        "@id": `${SITE_URL}/#featured-projects`,
        name: "مشاريع يازد الأشقر المختارة",
        itemListElement: projects.filter((project) => project.featured).map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "SoftwareApplication",
            name: project.name,
            url: project.url || `${SITE_URL}/projects/${project.slug}`,
            applicationCategory: project.category,
            description: project.description,
            creator: { "@id": personId },
          },
        })),
      },
      {
        "@type": "ItemList",
        "@id": `${SITE_URL}/#featured-books`,
        name: "كتب يازد الأشقر",
        itemListElement: books.map((book, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "Book",
            name: book.titleAr,
            alternateName: book.titleEn,
            inLanguage: "ar",
            numberOfPages: book.pages,
            datePublished: String(book.year),
            image: `${SITE_URL}${book.cover}`,
            description: book.descriptionAr,
            genre: book.categoriesAr,
            author: { "@id": personId },
            url: `${SITE_URL}/books/${book.slug}`,
            sameAs: [book.kutobatiUrl, book.noorUrl],
          },
        })),
      },
    ],
  };
}
