import Image from "next/image";
import Link from "next/link";
import { WebGLField } from "@/components/WebGLField";
import { education, hackathons, projects, site } from "@/data/content";

export function Hero() {
  const rail = projects.slice(0, 4);

  return (
    <section id="top" className="hero-stage">
      <WebGLField />
      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-10 pt-8 md:px-8 md:pb-12 md:pt-10">
        <div className="grid items-end gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-8">
          <div className="pb-2 lg:pb-8">
            <h1 className="display max-w-3xl text-6xl leading-[0.9] text-[var(--ink)] sm:text-7xl md:text-[5.4rem]">
              {site.name}
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-[var(--muted)]">
              {site.subtitle}. {site.heroBio}
            </p>
            <div className="profile-facts">
              <span>{site.location}</span>
              <span>{education.degree}</span>
              <span>{hackathons[0].name} winner</span>
              <span>
                {hackathons[2].result} · {hackathons[2].name}
              </span>
            </div>
            <div className="mt-7 flex flex-wrap gap-3">
              <a className="btn" href={`mailto:${site.email}`}>
                Let&apos;s Work Together
              </a>
              <a className="btn btn-ghost" href={site.resume} download>
                Download resume
              </a>
              <a className="btn btn-ghost" href="#work">
                See the work
              </a>
            </div>
          </div>

          <div className="portrait-cutout">
            <Image
              src={site.portrait}
              alt="Portrait of Shivam Tiwari"
              width={1029}
              height={1100}
              priority
              className="h-auto w-full"
            />
          </div>
        </div>

        <div className="work-rail mt-8">
          {rail.map((project) => (
            <Link key={project.slug} href={`/work/${project.slug}`}>
              {project.image ? (
                <Image src={project.image} alt="" width={640} height={360} />
              ) : null}
              <span>{project.title}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
