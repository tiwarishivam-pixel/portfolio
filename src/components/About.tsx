import { education, site } from "@/data/content";

export function About() {
  return (
    <section id="about" className="border-t border-[var(--line)] bg-[var(--bg-wash)]">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-20 md:grid-cols-[0.8fr_1.2fr] md:px-8 md:py-28">
        <div>
          <h2 className="display text-4xl text-[var(--ink)]">About</h2>
          <p className="mt-4 text-sm leading-6 text-[var(--muted)]">
            {education.degree}
            <br />
            {education.school}
            <br />
            {education.period} · {education.detail}
          </p>
        </div>
        <div className="space-y-5 text-base leading-7 text-[var(--muted)]">
          {site.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
