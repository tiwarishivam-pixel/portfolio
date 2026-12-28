import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { SiteFooter } from "@/components/SiteFooter";
import { getProject, projects } from "@/data/content";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  return {
    title: project ? `${project.title} — Shivam Tiwari` : "Project — Shivam Tiwari",
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const hasVideo = Boolean(project.video);

  return (
    <div className="site-shell">
      <Navbar />
      <main className="mx-auto w-full max-w-5xl px-5 py-12 md:px-8 md:py-16">
        <Link href="/#work" className="text-sm text-[var(--muted)] underline underline-offset-4">
          Back to work
        </Link>
        <p className="mt-8 text-sm text-[var(--muted)]">{project.category}</p>
        <h1 className="display mt-3 text-5xl text-[var(--ink)] md:text-6xl">{project.title}</h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-[var(--muted)]">{project.description}</p>

        <div className="project-media mt-10 border border-[var(--line)]">
          {hasVideo ? (
            <video controls playsInline preload="metadata" poster={project.image}>
              <source src={project.video} />
            </video>
          ) : project.image ? (
            <Image
              src={project.image}
              alt={`${project.title} preview`}
              fill
              className="object-cover object-top"
              sizes="(min-width: 768px) 900px, 100vw"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-sm tracking-[0.16em] text-[var(--muted)]">
              {project.placeholder}
            </div>
          )}
        </div>
        {!hasVideo ? (
          <p className="mt-3 text-sm text-[var(--muted)]">Demo video coming soon.</p>
        ) : null}

        <div className="mt-10 max-w-3xl space-y-4 text-base leading-7 text-[var(--muted)]">
          {project.detail.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {project.tech.map((item) => (
            <span key={item} className="border border-[var(--line)] px-3 py-1 text-sm text-[var(--ink)]">
              {item}
            </span>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          {project.liveUrl ? (
            <a className="btn" href={project.liveUrl} target="_blank" rel="noreferrer">
              Open live demo
            </a>
          ) : null}
          {project.githubUrl ? (
            <a className="btn btn-ghost" href={project.githubUrl} target="_blank" rel="noreferrer">
              View GitHub
            </a>
          ) : null}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
