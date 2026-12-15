import Image from "next/image";
import { books, profile, projects } from "@/data/profile";
import { getStructuredData } from "@/lib/schema";

type Locale = "en" | "ar";

const copyrightYear = new Date().getFullYear();

const copy = {
  en: {
    availability: "Open to entry-level opportunities",
    navAbout: "About",
    navProjects: "Projects",
    navWriting: "Writing",
    navBooks: "Books",
    navContact: "Contact",
    role: "React & Next.js developer · seeking an opportunity",
    intro: "I’m looking for an opportunity to grow by building useful software.",
    bio: "I’m a second-year student at the Computer Technology Institute, Homs University, in Homs, Syria. I build responsive web interfaces with React and Next.js and am looking for an entry-level role. I’m also open to opportunities around software, interface design, and AI-powered products.",
    cta: "Explore my work",
    contactCta: "Get in touch",
    aboutLabel: "A little about me",
    aboutTitle: "Curiosity, craft, and a bias for making.",
    aboutText: "My current hands-on work focuses on React and Next.js interfaces. I’m open to roles across software and programming, with room to grow into interface design and AI-powered products.",
    education: "Currently studying",
    educationText: "Second year · Computer Technology Institute, Homs University · Homs, Syria",
    projectsLabel: "Selected work",
    projectsTitle: "A few things I've been building.",
    viewProject: "View project",
    openProject: "Visit live project",
    details: "Project details",
    writingLabel: "Beyond the screen",
    writingTitle: "Ideas worth sharing.",
    writingText: "I share updates on Instagram and keep building software projects on GitHub.",
    booksLabel: "Published writing",
    booksTitle: "Two books, two journeys inward.",
    booksText: "Arabic fiction and reflective writing exploring memory, hope, identity, and renewal.",
    bookAuthor: "Author",
    bookPages: "pages",
    readKutobati: "Read on Kutobati",
    readNoor: "Read on Noor Book",
    library: "Library",
    bookDetails: "Book details",
    writingLink: "Follow Yazed on Instagram",
    contactLabel: "Have a good one in mind?",
    contactTitle: "Let's make it real.",
    contactText: "For junior software development opportunities or related projects, email me or connect on Instagram and GitHub.",
    email: "Email me",
    footer: "Designed and built with care.",
    language: "العربية",
  },
  ar: {
    availability: "أبحث حالياً عن فرصة عمل مبتدئة",
    navAbout: "نبذة",
    navProjects: "المشاريع",
    navWriting: "المحتوى",
    navBooks: "الكتب",
    navContact: "تواصل",
    role: "مطور واجهات ويب بـ React وNext.js · متاح لفرص عمل مبتدئة",
    intro: "أبحث عن فرصة أبدأ من خلالها مسيرتي في تطوير البرمجيات.",
    bio: "أنا طالب سنة ثانية في المعهد التقاني للحاسوب بجامعة حمص، في حمص، سوريا. أطور واجهات ويب باستخدام React وNext.js، وأبحث عن فرص مبتدئة في البرمجة وتطوير الويب، ومنفتح على فرص مرتبطة بتصميم الواجهات ومنتجات الذكاء الاصطناعي.",
    cta: "اكتشف أعمالي",
    contactCta: "تواصل معي",
    aboutLabel: "نبذة عني",
    aboutTitle: "فضول، وإتقان، وشغف بصناعة الأشياء.",
    aboutText: "أركز في مشاريعي الحالية على تطوير الواجهات باستخدام React وNext.js. أبحث عن فرصة مناسبة في البرمجيات والبرمجة، ومنفتح على فرص مرتبطة بتصميم الواجهات والمنتجات المدعومة بالذكاء الاصطناعي.",
    education: "أدرس حالياً",
    educationText: "السنة الثانية · المعهد التقاني للحاسوب، جامعة حمص · حمص، سوريا",
    projectsLabel: "أعمال مختارة",
    projectsTitle: "بعض المشاريع التي أعمل عليها.",
    viewProject: "عرض المشروع",
    openProject: "زيارة المشروع",
    details: "تفاصيل المشروع",
    writingLabel: "أفكار خارج الشاشة",
    writingTitle: "أفكار تستحق المشاركة.",
    writingText: "أشارك تحديثاتي عبر إنستغرام وأطوّر مشاريعي البرمجية على GitHub.",
    booksLabel: "إصداراتي الأدبية",
    booksTitle: "كتابان، ورحلتان نحو الداخل.",
    booksText: "أعمال عربية في الرواية والتأمل، تبحث في الذاكرة والأمل والهوية وملكات التجدد.",
    bookAuthor: "المؤلف",
    bookPages: "صفحات",
    readKutobati: "اقرأ في كتوباتي",
    readNoor: "اقرأ في مكتبة نور",
    library: "المكتبة",
    bookDetails: "تفاصيل الكتاب",
    writingLink: "تابع يازد على إنستغرام",
    contactLabel: "هل لديك فكرة جميلة؟",
    contactTitle: "لنجعلها واقعاً.",
    contactText: "لفرص العمل المبتدئة في تطوير البرمجيات أو المشاريع ذات الصلة، راسلني أو تواصل معي على إنستغرام وGitHub.",
    email: "راسلني",
    footer: "صُمم ونُفذ بعناية.",
    language: "English",
  },
} as const;

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <span aria-hidden="true">{diagonal ? "↗" : "→"}</span>;
}

export function PortfolioPage({ locale }: { locale: Locale }) {
  const text = copy[locale];
  const isArabic = locale === "ar";

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(getStructuredData()).replace(/</g, "\\u003c") }}
      />
      <header className="shell flex items-center justify-between py-6">
        <a className="font-semibold tracking-tight" href={isArabic ? "/ar" : "/"} aria-label={profile.name}>
          <span className="text-[var(--accent)]">YA</span>
          <span className="ms-2 hidden sm:inline">/ {profile.name}</span>
        </a>
        <nav aria-label={isArabic ? "التنقل الرئيسي" : "Main navigation"} className="flex items-center gap-5 text-sm text-[var(--muted)] max-sm:gap-3">
          <a className="hidden transition hover:text-white sm:inline" href="#about">{text.navAbout}</a>
          <a className="hidden transition hover:text-white sm:inline" href="#projects">{text.navProjects}</a>
          <a className="hidden transition hover:text-white sm:inline" href="#books">{text.navBooks}</a>
          <a className="hidden transition hover:text-white sm:inline" href="#writing">{text.navWriting}</a>
          <a className="hidden transition hover:text-white sm:inline" href="#contact">{text.navContact}</a>
          <a
            href={isArabic ? "/" : "/ar"}
            lang={isArabic ? "en" : "ar"}
            dir={isArabic ? "ltr" : "rtl"}
            className="rounded-full border border-white/10 px-3 py-2 text-[var(--foreground)] transition hover:border-[var(--accent)]"
            aria-label={isArabic ? "Switch language to English" : "تغيير اللغة إلى العربية"}
          >
            {text.language}
          </a>
        </nav>
      </header>

      <main className="shell">
        <section className="grid min-h-[76vh] items-center gap-12 py-16 md:grid-cols-[1.3fr_0.7fr] md:py-24" aria-labelledby="hero-title">
          <div>
            <p className="eyebrow mb-7 flex items-center gap-2">
              <span className="inline-block size-2 rounded-full bg-[var(--accent)] shadow-[0_0_16px_var(--accent)]" />
              {text.availability}
            </p>
            <h1 id="hero-title" className="max-w-3xl text-4xl font-semibold leading-[1.08] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
              {isArabic ? (
                <>
                  <span lang="ar" dir="rtl">{profile.nameArabic}</span>
                  <span className="mt-2 block text-[var(--muted)]" lang="en" dir="ltr">{profile.name}</span>
                </>
              ) : (
                <>
                  {profile.name}
                  <span className="mt-2 block text-[var(--muted)]" lang="ar" dir="rtl">{profile.nameArabic}</span>
                </>
              )}
            </h1>
            <p className="mt-7 text-sm font-medium text-[var(--accent)] sm:text-base">{text.role}</p>
            <p className="mt-3 max-w-2xl text-xl leading-relaxed text-white/90 sm:text-2xl">{text.intro}</p>
            <p className="mt-5 max-w-xl leading-7 text-[var(--muted)]">{text.bio}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a className="inline-flex items-center gap-3 rounded-full bg-[var(--accent)] px-5 py-3 font-semibold text-[#11170c] transition hover:brightness-110" href="#projects">
                {text.cta} <Arrow diagonal />
              </a>
              <a className="inline-flex items-center gap-3 rounded-full border border-white/15 px-5 py-3 font-semibold transition hover:border-white/40" href="#contact">
                {text.contactCta} <Arrow diagonal />
              </a>
            </div>
          </div>
          <div className="glass relative mx-auto flex aspect-[4/5] w-full max-w-[320px] items-center justify-center overflow-hidden rounded-[2rem]">
            <div className="absolute size-48 rounded-full bg-[var(--accent)] opacity-10 blur-3xl" />
            <Image
              src="/profile-avatar.jpg"
              alt={isArabic ? "يازد الأشقر يظهر في صورة شخصية، بملامح واضحة من الوجه وجزء من الجسد العلوي" : "Yazed Al-Ashkar in a portrait showing his face and upper body"}
              width={941}
              height={1255}
              sizes="(max-width: 768px) 280px, 320px"
              loading="eager"
              className="relative z-10 size-full object-contain"
            />
          </div>
        </section>

        <section id="about" className="section-anchor border-t border-white/10 py-20" aria-labelledby="about-title">
          <div className="grid gap-8 md:grid-cols-[0.7fr_1.3fr]">
            <div><p className="eyebrow">{text.aboutLabel}</p></div>
            <div>
              <h2 id="about-title" className="max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">{text.aboutTitle}</h2>
              <p className="mt-5 max-w-2xl leading-7 text-[var(--muted)]">{text.aboutText}</p>
              <div className="glass mt-8 max-w-2xl rounded-2xl p-5">
                <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">{text.education}</p>
                <p className="mt-2 leading-6">{text.educationText}</p>
              </div>
            </div>
          </div>
        </section>

        <section id="projects" className="section-anchor border-t border-white/10 py-20" aria-labelledby="projects-title">
          <div className="mb-9 flex flex-wrap items-end justify-between gap-5">
            <div><p className="eyebrow">{text.projectsLabel}</p><h2 id="projects-title" className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{text.projectsTitle}</h2></div>
            <span className="text-sm text-[var(--muted)]">0{projects.length} / {isArabic ? "مشاريع" : "projects"}</span>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {projects.filter((project) => project.featured).map((project, index) => (
              <article key={project.slug} className="glass group flex min-w-0 min-h-56 flex-col justify-between rounded-2xl p-6 transition duration-300 hover:-translate-y-1 hover:border-white/20">
                <div className="flex items-start justify-between gap-4">
                  <span className="text-xs font-semibold tracking-widest text-[var(--accent)]">0{index + 1}</span>
                  <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-[var(--muted)]">{isArabic ? project.categoryAr : project.category}</span>
                </div>
                <div className="mt-10 flex items-end justify-between gap-4">
                  <div className="min-w-0">
                    <h3 className="text-2xl font-semibold tracking-tight">{project.name}</h3>
                    <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{isArabic ? project.descriptionAr : project.description}</p>
                  </div>
                  <a
                    className="flex size-11 shrink-0 items-center justify-center rounded-full border border-white/10 transition group-hover:border-[var(--accent)] group-hover:text-[var(--accent)]"
                    href={`/projects/${project.slug}`}
                    aria-label={`${text.viewProject}: ${project.name}`}
                  >
                    <Arrow diagonal />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="books" className="section-anchor border-t border-white/10 py-20" aria-labelledby="books-title">
          <div className="mb-9 flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="eyebrow">{text.booksLabel}</p>
              <h2 id="books-title" className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">{text.booksTitle}</h2>
              <p className="mt-4 max-w-2xl leading-7 text-[var(--muted)]">{text.booksText}</p>
            </div>
            <span className="text-sm text-[var(--muted)]">0{books.length} / {isArabic ? "كتب" : "books"}</span>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {books.map((book, index) => (
              <article key={book.slug} className="glass grid min-w-0 gap-6 rounded-3xl p-5 sm:grid-cols-[180px_1fr] sm:p-6">
                <a
                  className="group relative mx-auto block w-full max-w-[180px] overflow-hidden rounded-2xl border border-white/10 bg-black/20"
                  href={`/books/${book.slug}`}
                  aria-label={`${text.bookDetails}: ${isArabic ? book.titleAr : book.titleEn}`}
                >
                  <span className="absolute start-3 top-3 z-10 rounded-full border border-white/10 bg-black/60 px-2.5 py-1 text-xs font-semibold text-[var(--accent)] backdrop-blur">0{index + 1}</span>
                  <Image
                    src={book.cover}
                    alt={isArabic ? book.coverAltAr : book.coverAltEn}
                    width={720}
                    height={1080}
                    sizes="(max-width: 640px) calc(100vw - 64px), 180px"
                    className="aspect-[2/3] size-full object-cover transition duration-300 group-hover:scale-[1.03]"
                  />
                </a>
                <div className="flex min-w-0 flex-col">
                  <div className="flex flex-wrap gap-2">
                    {(isArabic ? book.categoriesAr : book.categoriesEn).map((category) => (
                      <span key={category} className="rounded-full border border-white/10 px-3 py-1 text-xs text-[var(--muted)]">{category}</span>
                    ))}
                  </div>
                  <h3 className="mt-4 text-2xl font-semibold leading-tight tracking-tight">
                    {isArabic ? book.titleAr : book.titleEn}
                  </h3>
                  <p className="mt-2 text-sm text-[var(--accent)]">{text.bookAuthor}: {profile.nameArabic}</p>
                  <p className="mt-4 text-sm leading-6 text-[var(--muted)]">{isArabic ? book.descriptionAr : book.descriptionEn}</p>
                  <dl className="mt-4 grid grid-cols-3 gap-2 text-xs text-[var(--muted)]">
                    <div><dt>{isArabic ? "الإصدار" : "Published"}</dt><dd className="mt-1 font-semibold text-white">{book.year}</dd></div>
                    <div><dt>{isArabic ? "الصفحات" : "Length"}</dt><dd className="mt-1 font-semibold text-white">{book.pages} {text.bookPages}</dd></div>
                    <div><dt>{isArabic ? "اللغة" : "Language"}</dt><dd className="mt-1 font-semibold text-white">{isArabic ? "العربية" : "Arabic"}</dd></div>
                  </dl>
                  <div className="mt-5 grid gap-2">
                    <a
                      className="inline-flex items-center justify-between rounded-full bg-[var(--accent)] px-4 py-3 text-sm font-semibold text-[#11170c] transition hover:brightness-110"
                      href={book.kutobatiUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${text.readKutobati}: ${isArabic ? book.titleAr : book.titleEn} — Kutobati`}
                    >
                      <span>{text.readKutobati}</span><span aria-hidden="true">↗</span>
                    </a>
                    <a
                      className="inline-flex items-center justify-between rounded-full border border-white/15 px-4 py-3 text-sm font-semibold transition hover:border-[var(--accent)]"
                      href={book.noorUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${text.readNoor}: ${isArabic ? book.titleAr : book.titleEn} — Noor Book`}
                    >
                      <span>{text.readNoor}</span><span aria-hidden="true">↗</span>
                    </a>
                  </div>
                  <p className="mt-3 text-xs text-[var(--muted)]">{text.library}: Kutobati · مكتبة نور</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="writing" className="section-anchor border-t border-white/10 py-20" aria-labelledby="writing-title">
          <div className="grid gap-8 md:grid-cols-[0.7fr_1.3fr]">
            <p className="eyebrow">{text.writingLabel}</p>
            <div>
              <h2 id="writing-title" className="text-3xl font-semibold tracking-tight sm:text-4xl">{text.writingTitle}</h2>
              <p className="mt-5 max-w-2xl leading-7 text-[var(--muted)]">{text.writingText}</p>
              <a className="mt-6 inline-flex items-center gap-2 font-semibold text-[var(--accent)] hover:underline" href={profile.socials.instagram} target="_blank" rel="noopener noreferrer">
                {text.writingLink} <Arrow diagonal />
              </a>
            </div>
          </div>
        </section>

        <section id="contact" className="section-anchor py-12 pb-24" aria-labelledby="contact-title">
          <div className="glass overflow-hidden rounded-3xl p-8 sm:p-12">
            <p className="eyebrow">{text.contactLabel}</p>
            <div className="mt-4 flex flex-wrap items-end justify-between gap-8">
              <div>
                <h2 id="contact-title" className="text-4xl font-semibold tracking-tight sm:text-5xl">{text.contactTitle}</h2>
                <p className="mt-4 max-w-xl leading-7 text-[var(--muted)]">{text.contactText}</p>
              </div>
              <a className="inline-flex items-center gap-3 rounded-full bg-[var(--accent)] px-5 py-3 font-semibold text-[#11170c] transition hover:brightness-110" href={`mailto:${profile.email}`}>
                {text.email} <Arrow diagonal />
              </a>
            </div>
            <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-white/10 pt-6 text-sm text-[var(--muted)]">
              <a className="hover:text-white" href={profile.socials.github} target="_blank" rel="noopener noreferrer">GitHub <Arrow diagonal /></a>
              <a className="hover:text-white" href={profile.socials.instagram} target="_blank" rel="noopener noreferrer">Instagram · {profile.handle} <Arrow diagonal /></a>
              <a className="hover:text-white" href={profile.socials.facebook} target="_blank" rel="noopener noreferrer" aria-label={isArabic ? "صفحة يازد الأشقر الشخصية على فيسبوك" : "Yazed Al-Ashkar's Facebook profile"}>Facebook · {isArabic ? "الصفحة الشخصية" : "Yazed Al-Ashkar"} <Arrow diagonal /></a>
              <a className="hover:text-white" href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <Arrow diagonal /></a>
              <a className="hover:text-white" href={profile.socials.youtube} target="_blank" rel="noopener noreferrer">YouTube <Arrow diagonal /></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="shell flex flex-wrap items-center justify-between gap-3 border-t border-white/10 py-6 text-xs text-[var(--muted)]">
        <span>© {copyrightYear} {profile.name} · {profile.nameArabic}</span>
        <span>{text.footer}</span>
      </footer>
    </>
  );
}
