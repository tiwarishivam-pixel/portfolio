import Image from "next/image";
import Link from "next/link";
import { WebGLField } from "@/components/WebGLField";
import { projects, site } from "@/data/content";

export function Hero() {
  const featured = projects.slice(0, 3);

  return (
    <section id="top" className="hero-stage">
      <WebGLField />
      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-76px)] w-full max-w-6xl flex-col justify-between px-5 pb-8 pt-10 md:px-8 md:pt-14">
        <div className="grid items-end gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <h1 className="display max-w-3xl text-6xl leading-[0.9] text-[var(--ink)] sm:text-7xl md:text-8xl">
              {site.name}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-[var(--muted)]">
              {site.subtitle}. {site.heroBio}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a className="btn" href={`mailto:${site.email}`}>
                Let&apos;s Work Together
              </a>
              <a className="btn btn-ghost" href={site.resume} download>
                Download resume
              </a>
            </div>
          </div>
          <div className="flex justify-start lg:justify-end">
            <Image
              src={site.portrait}
              alt="Portrait of Shivam Tiwari"
              width={360}
              height={368}
              priority
              className="h-auto w-[220px] object-cover sm:w-[300px]"
            />
          </div>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {featured.map((project) => (
            <Link
              key={project.slug}
              href={`/work/${project.slug}`}
              className="border border-[var(--line)] bg-[color-mix(in_srgb,var(--bg)_82%,transparent)] p-4 no-underline"
            >
              <p className="text-sm text-[var(--muted)]">{project.category}</p>
              <h2 className="display mt-2 text-2xl text-[var(--ink)]">{project.title}</h2>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
