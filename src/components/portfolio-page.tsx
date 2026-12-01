import Image from "next/image";
import { profile, projects } from "@/data/profile";
import { getStructuredData } from "@/lib/schema";

type Locale = "en" | "ar";

const copyrightYear = new Date().getFullYear();

const copy = {
  en: {
    availability: "Building thoughtful digital experiences",
    navAbout: "About",
    navProjects: "Projects",
    navWriting: "Writing",
    navContact: "Contact",
    role: "Front-end developer · AI solutions builder",
    intro: "I turn ideas into useful, considered digital products.",
    bio: "I'm a Software Engineering student at the Computer Technology Institute, Homs University. I enjoy building clear, responsive web experiences and exploring practical ways to bring AI into everyday products.",
    cta: "Explore my work",
    contactCta: "Get in touch",
    aboutLabel: "A little about me",
    aboutTitle: "Curiosity, craft, and a bias for making.",
    aboutText: "My work lives where thoughtful interface design meets useful technology. I build on the web, learn by shipping, and share what I discover along the way.",
    education: "Currently studying",
    educationText: "Software Engineering · Computer Technology Institute, Homs University",
    projectsLabel: "Selected work",
    projectsTitle: "A few things I've been building.",
    viewProject: "View project",
    openProject: "Visit live project",
    details: "Project details",
    writingLabel: "Beyond the screen",
    writingTitle: "Ideas worth sharing.",
    writingText: "I share technical content as @codewhiz.1 and am working on a book titled Mezan Al-Rouh (ميزان الروح).",
    writingLink: "Find me on Instagram",
    contactLabel: "Have a good one in mind?",
    contactTitle: "Let's make it real.",
    contactText: "For collaborations, ideas, or a friendly hello, reach out by email or find me on GitHub, Instagram, LinkedIn, and YouTube.",
    email: "Email me",
    footer: "Designed and built with care.",
    language: "العربية",
  },
  ar: {
    availability: "أبني تجارب رقمية مدروسة",
    navAbout: "نبذة",
    navProjects: "المشاريع",
    navWriting: "المحتوى",
    navContact: "تواصل",
    role: "مطور واجهات أمامية · بانٍ لحلول الذكاء الاصطناعي",
    intro: "أحوّل الأفكار إلى منتجات رقمية مفيدة ومدروسة.",
    bio: "أنا طالب هندسة برمجيات في المعهد التقاني للحاسوب بجامعة حمص. أحب بناء تجارب ويب واضحة ومتجاوبة، واستكشاف طرق عملية لإضافة الذكاء الاصطناعي إلى المنتجات اليومية.",
    cta: "اكتشف أعمالي",
    contactCta: "تواصل معي",
    aboutLabel: "نبذة عني",
    aboutTitle: "فضول، وإتقان، وشغف بصناعة الأشياء.",
    aboutText: "تجمع أعمالي بين تصميم الواجهات المدروس والتقنيات المفيدة. أبني على الويب، وأتعلم من خلال التنفيذ، وأشارك ما أكتشفه في الطريق.",
    education: "أدرس حالياً",
    educationText: "هندسة البرمجيات · المعهد التقاني للحاسوب، جامعة حمص",
    projectsLabel: "أعمال مختارة",
    projectsTitle: "بعض المشاريع التي أعمل عليها.",
    viewProject: "عرض المشروع",
    openProject: "زيارة المشروع",
    details: "تفاصيل المشروع",
    writingLabel: "أفكار خارج الشاشة",
    writingTitle: "أفكار تستحق المشاركة.",
    writingText: "أشارك محتوى تقنياً عبر @codewhiz.1 وأعمل على كتاب بعنوان ميزان الروح (Mezan Al-Rouh).",
    writingLink: "تابعني على إنستغرام",
    contactLabel: "هل لديك فكرة جميلة؟",
    contactTitle: "لنجعلها واقعاً.",
    contactText: "للتعاون أو تبادل الأفكار أو حتى إلقاء التحية، راسلني أو تابعني على GitHub وإنستغرام ولينكدإن ويوتيوب.",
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
              {profile.name}
              <span className="mt-2 block text-[var(--muted)]" lang="ar" dir="rtl">{profile.nameArabic}</span>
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
          <div className="glass relative mx-auto flex aspect-square w-full max-w-[340px] items-center justify-center overflow-hidden rounded-[2rem]">
            <div className="absolute inset-5 rounded-[1.5rem] border border-white/10" />
            <div className="absolute size-48 rounded-full bg-[var(--accent)] opacity-10 blur-3xl" />
            <Image
              src="/profile-avatar.jpg"
              alt={profile.name}
              width={460}
              height={460}
              sizes="(max-width: 768px) 192px, 220px"
              loading="eager"
              className="relative z-10 size-48 rounded-full border border-white/15 object-cover shadow-2xl"
            />
            <span className="absolute bottom-8 text-xs tracking-[0.3em] text-white/45">HOMS · SYRIA</span>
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
              <a className="hover:text-white" href={profile.socials.instagram} target="_blank" rel="noopener noreferrer">Instagram <Arrow diagonal /></a>
              <a className="hover:text-white" href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <Arrow diagonal /></a>
              <a className="hover:text-white" href={profile.socials.youtube} target="_blank" rel="noopener noreferrer">YouTube <Arrow diagonal /></a>
              <span className="text-white/35">{profile.handle}</span>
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
