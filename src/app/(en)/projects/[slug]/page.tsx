import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { profile, projects } from "@/data/profile";
import { SITE_URL } from "@/lib/site";

type ProjectPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return {};

  return {
    title: project.name,
    description: project.description,
    alternates: { canonical: `${SITE_URL}/projects/${project.slug}` },
    openGraph: {
      type: "website",
      title: `${project.name} | ${profile.name}`,
      description: project.description,
      url: `${SITE_URL}/projects/${project.slug}`,
      images: [{ url: `/api/og?project=${encodeURIComponent(project.name)}`, width: 1200, height: 630, alt: project.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.name} | ${profile.name}`,
      description: project.description,
      images: [`/api/og?project=${encodeURIComponent(project.name)}`],
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  return (
    <main className="shell flex min-h-screen flex-col justify-center py-16">
      <Link className="mb-12 w-fit text-sm text-[var(--muted)] hover:text-white" href="/#projects">← Back to projects</Link>
      <p className="eyebrow">{project.category}</p>
      <h1 className="mt-4 text-5xl font-semibold tracking-tight sm:text-7xl">{project.name}</h1>
      <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--muted)]">{project.description}</p>
      <p className="mt-3 text-sm text-[var(--muted)]">Created by {profile.name} · {profile.nameArabic}</p>
      <div className="mt-10 flex flex-wrap gap-3">
        {project.url && (
          <a className="rounded-full bg-[var(--accent)] px-5 py-3 font-semibold text-[#11170c]" href={project.url} target="_blank" rel="noopener noreferrer">
            Visit live project <span aria-hidden="true">↗</span>
          </a>
        )}
        <Link className="rounded-full border border-white/15 px-5 py-3 font-semibold" href="/">Portfolio home</Link>
      </div>
    </main>
  );
}
