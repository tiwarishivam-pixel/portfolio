import Image from "next/image";
import { education, site } from "@/data/content";

export function About() {
  return (
    <section id="about" className="border-t border-[var(--line)] bg-[var(--bg-wash)]">
      <div className="mx-auto grid w-full max-w-6xl items-end gap-10 px-5 py-16 md:grid-cols-[280px_1fr] md:px-8 md:py-20">
        <div className="portrait-cutout portrait-cutout-about">
          <Image
            src={site.portrait}
            alt="Portrait of Shivam Tiwari"
            width={1029}
            height={1100}
            className="h-auto w-full"
          />
          <p className="mt-4 text-sm leading-6 text-[var(--muted)]">
            {education.degree}
            <br />
            {education.school}
            <br />
            {education.period} · {education.detail}
          </p>
        </div>
        <div className="md:pb-6">
          <h2 className="display text-4xl text-[var(--ink)]">About</h2>
          <div className="mt-5 space-y-4 text-base leading-7 text-[var(--muted)]">
            {site.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
