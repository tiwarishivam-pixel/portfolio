"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { projects, type ProjectCategory } from "@/data/content";

const filters: Array<"All" | ProjectCategory> = [
  "All",
  "AI / RAG / Automation",
  "Full-Stack SaaS",
  "Tools & Utilities",
];

export function SelectedWork() {
  const [active, setActive] = useState<(typeof filters)[number]>("All");
  const visible =
    active === "All" ? projects : projects.filter((project) => project.category === active);

  return (
    <section id="work" className="mx-auto w-full max-w-6xl px-5 py-16 md:px-8 md:py-20">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="display text-4xl text-[var(--ink)] md:text-5xl">Selected work</h2>
          <p className="mt-3 max-w-2xl text-base leading-7 text-[var(--muted)]">
            Eight projects across AI systems, SaaS products, and tools. Open one for the full page.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              className={`theme-toggle ${active === filter ? "bg-[var(--ink)] text-[var(--bg)]" : ""}`}
              onClick={() => setActive(filter)}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {visible.map((project) => (
          <article key={project.slug} className="group overflow-hidden border border-[var(--line)] bg-[var(--surface)]">
            <Link href={`/work/${project.slug}`} className="block no-underline">
              <div className="project-media">
                {project.image ? (
                  <Image
                    src={project.image}
                    alt={`${project.title} thumbnail`}
                    fill
                    className="object-cover object-center transition duration-500 group-hover:scale-[1.04]"
                    sizes="(min-width: 1280px) 360px, (min-width: 768px) 45vw, 100vw"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-sm text-[var(--muted)]">
                    {project.placeholder}
                  </div>
                )}
              </div>
              <div className="px-4 py-4">
                <p className="text-sm text-[var(--muted)]">{project.category}</p>
                <h3 className="display mt-1 text-2xl text-[var(--ink)]">{project.title}</h3>
                <p className="mt-2 line-clamp-3 text-sm leading-6 text-[var(--muted)]">{project.description}</p>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
