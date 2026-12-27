import Image from "next/image";
import { projects } from "@/data/content";
import { FadeIn } from "@/components/FadeIn";

export function SelectedWork() {
  return (
    <section id="work" className="mx-auto w-full max-w-6xl px-5 py-20 md:px-8 md:py-28">
      <FadeIn>
        <p className="text-xs uppercase tracking-[0.24em] text-neutral-500">
          Selected Work
        </p>
        <h2 className="mt-3 font-serif text-4xl text-neutral-950 md:text-5xl">
          Recent projects
        </h2>
      </FadeIn>

      <div className="mt-12 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((project, index) => {
          const href = project.liveUrl ?? project.githubUrl ?? "#work";
          return (
            <FadeIn key={project.slug} delay={index * 60}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white opacity-100 transition duration-300 hover:-translate-y-1 hover:border-neutral-300 hover:shadow-[0_18px_40px_rgba(17,17,17,0.06)]">
                <a href={href} target="_blank" rel="noreferrer" className="block">
                  <div className="relative aspect-[16/10] overflow-hidden bg-neutral-50">
                    {project.image ? (
                      <Image
                        src={project.image}
                        alt={`${project.title} preview`}
                        fill
                        className="object-cover object-top transition duration-500 group-hover:scale-[1.03]"
                        sizes="(min-width: 1280px) 360px, (min-width: 768px) 45vw, 100vw"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-sm tracking-[0.2em] text-neutral-400">
                        {project.placeholder}
                      </div>
                    )}
                  </div>
                </a>
                <div className="flex flex-1 flex-col px-5 py-5">
                  <p className="text-xs uppercase tracking-[0.16em] text-neutral-500">
                    {project.category}
                  </p>
                  <h3 className="mt-2 text-xl font-medium text-neutral-950">{project.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-6 text-neutral-600">
                    {project.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tech.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-neutral-200 px-2.5 py-1 text-[11px] text-neutral-600"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-5 text-sm tracking-wide text-neutral-950"
                  >
                    View Case Study →
                  </a>
                </div>
              </article>
            </FadeIn>
          );
        })}
      </div>
    </section>
  );
}
