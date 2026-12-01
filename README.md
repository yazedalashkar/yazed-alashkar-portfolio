# Yazed Al-Ashkar — Portfolio

A bilingual, SEO-first personal portfolio built with Next.js App Router, TypeScript, and Tailwind CSS. The English homepage is `/`; the Arabic, right-to-left version is `/ar`. Project detail pages are statically generated at `/projects/[slug]`.

## Run locally

```bash
npm install
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000). Create a `.env.local` file to configure the canonical site URL:

```env
NEXT_PUBLIC_SITE_URL=https://your-domain.example
```

The default is `https://yazed-alashkar.vercel.app`. Keep the value consistent with the production domain. Build and run the production version with:

```bash
npm run build
npm start
```

## Personalize before launch

Update the centralized profile in `src/data/profile.ts` and replace these placeholders with verified details:

- `hello@example.com` with Yazed's preferred public contact email.
- The GitHub-sourced profile photo in `public/profile-avatar.jpg` if Yazed prefers a different image.
- The `x`, `medium`, and `devto` entries with verified social profile URLs. Keep unavailable profiles unset; they are intentionally excluded from structured-data `sameAs`.
- The GitHub and Instagram URLs in `src/data/profile.ts` if either account changes.
- `NEXT_PUBLIC_SITE_URL` with the final custom domain (or leave the provided Vercel URL).
- Project descriptions and CVCheaker's live URL when verified details are available.

The LinkedIn and YouTube URLs are the profiles supplied for this deployment. X, Medium, and Dev.to remain intentionally unset and marked with TODOs. No unverified project detail or contact address is presented as fact.

## Deploy to Vercel

1. Import `yazedalashkar/yazed-alashkar-portfolio` into Vercel and keep the detected Next.js build settings.
2. Set `NEXT_PUBLIC_SITE_URL` in the Vercel project's Production environment to the canonical production URL, without a trailing slash. Add the same value to Preview/Development environments if you need canonical metadata there.
3. Deploy. Attach the custom domain in **Project Settings → Domains**, configure the DNS records Vercel provides, then update `NEXT_PUBLIC_SITE_URL` to that domain and redeploy.
4. Confirm `/`, `/ar`, `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest`, `/api/og?lang=en`, and `/api/og?lang=ar` load on the deployed site.

## Google Search Console

1. Add and verify the production domain in [Google Search Console](https://search.google.com/search-console/) using a Domain property (DNS verification) or a URL-prefix property.
2. Open **Sitemaps**, enter `sitemap.xml` (or the full `https://your-domain.example/sitemap.xml` URL), and submit it.
3. Use URL Inspection to request indexing for the English homepage, Arabic homepage, and project pages after deployment. Search indexing and appearance are determined by Google; structured data does not guarantee a Knowledge Panel or ranking.

## SEO and accessibility

- Server-rendered, statically generated English and Arabic content with language alternates, canonical URLs, and Arabic RTL document semantics.
- Per-page metadata, social share cards, a generated bilingual Open Graph image endpoint, a JSON-LD `Person` / `WebSite` / featured-project `ItemList` graph, dynamic sitemap and robots routes, and a web app manifest.
- Semantic page landmarks, a single bilingual-name homepage heading, keyboard-visible focus, reduced-motion support, and a labeled language switch.
- Profile and project facts are maintained in `src/data/profile.ts`; canonical URL configuration is centralized in `src/lib/site.ts`.
