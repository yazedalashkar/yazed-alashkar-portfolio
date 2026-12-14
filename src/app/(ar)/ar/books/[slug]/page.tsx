import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { books, profile } from "@/data/profile";
import { SITE_URL } from "@/lib/site";

type BookPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return books.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: BookPageProps): Promise<Metadata> {
  const { slug } = await params;
  const book = books.find((item) => item.slug === slug);
  if (!book) return {};

  return {
    title: `${book.titleAr} — للكاتب يازد الأشقر`,
    description: book.descriptionAr,
    alternates: {
      canonical: `${SITE_URL}/ar/books/${book.slug}`,
      languages: {
        ar: `${SITE_URL}/ar/books/${book.slug}`,
        en: `${SITE_URL}/books/${book.slug}`,
      },
    },
    openGraph: {
      type: "book",
      title: `${book.titleAr} — يازد الأشقر`,
      description: book.descriptionAr,
      url: `${SITE_URL}/ar/books/${book.slug}`,
      locale: "ar_SY",
      alternateLocale: "en_US",
      images: [{ url: book.cover, width: 720, height: 1080, alt: book.coverAltAr }],
    },
  };
}

export default async function ArabicBookPage({ params }: BookPageProps) {
  const { slug } = await params;
  const book = books.find((item) => item.slug === slug);
  if (!book) notFound();

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Book",
    name: book.titleAr,
    alternateName: book.titleEn,
    inLanguage: "ar",
    numberOfPages: book.pages,
    datePublished: String(book.year),
    genre: book.categoriesAr,
    image: `${SITE_URL}${book.cover}`,
    description: book.descriptionAr,
    author: {
      "@type": "Person",
      name: profile.nameArabic,
      alternateName: profile.name,
    },
    sameAs: [book.kutobatiUrl, book.noorUrl],
  };

  return (
    <main className="shell min-h-screen py-16" dir="rtl">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <div className="flex flex-wrap justify-between gap-4">
        <Link className="text-sm text-[var(--muted)] hover:text-white" href="/ar#books">← العودة إلى الكتب</Link>
        <Link className="text-sm text-[var(--muted)] hover:text-white" href={`/books/${book.slug}`} lang="en" dir="ltr">English ↗</Link>
      </div>
      <article className="mt-10 grid items-start gap-10 md:grid-cols-[320px_1fr]">
        <div className="glass mx-auto w-full max-w-[320px] overflow-hidden rounded-3xl p-3">
          <Image src={book.cover} alt={book.coverAltAr} width={720} height={1080} sizes="(max-width: 768px) calc(100vw - 64px), 320px" className="aspect-[2/3] size-full rounded-2xl object-cover" priority />
        </div>
        <div>
          <p className="eyebrow">{book.categoriesAr.join(" · ")}</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-6xl">{book.titleAr}</h1>
          <p className="mt-3 text-xl text-[var(--muted)]" lang="en" dir="ltr">{book.titleEn}</p>
          <p className="mt-6 text-sm text-[var(--accent)]">المؤلف: {profile.nameArabic} · {profile.name}</p>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--muted)]">{book.descriptionAr}</p>
          <dl className="mt-8 grid max-w-xl grid-cols-3 gap-3">
            <div className="glass rounded-2xl p-4"><dt className="text-xs text-[var(--muted)]">الإصدار</dt><dd className="mt-2 font-semibold">{book.year}</dd></div>
            <div className="glass rounded-2xl p-4"><dt className="text-xs text-[var(--muted)]">الصفحات</dt><dd className="mt-2 font-semibold">{book.pages}</dd></div>
            <div className="glass rounded-2xl p-4"><dt className="text-xs text-[var(--muted)]">اللغة</dt><dd className="mt-2 font-semibold">العربية</dd></div>
          </dl>
          <div className="mt-8 flex flex-wrap gap-3">
            <a className="rounded-full bg-[var(--accent)] px-5 py-3 font-semibold text-[#11170c]" href={book.kutobatiUrl} target="_blank" rel="noopener noreferrer">اقرأ في كتوباتي ↗</a>
            <a className="rounded-full border border-white/15 px-5 py-3 font-semibold" href={book.noorUrl} target="_blank" rel="noopener noreferrer">اقرأ في مكتبة نور ↗</a>
          </div>
          <p className="mt-5 text-sm text-[var(--muted)]">توضيح المكتبة: كتوباتي · مكتبة نور</p>
        </div>
      </article>
    </main>
  );
}
