import { experience } from "@/data/content";

export function Experience() {
  return (
    <section id="experience" className="border-t border-[var(--line)] bg-[var(--bg-wash)]">
      <div className="mx-auto w-full max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <h2 className="display text-4xl text-[var(--ink)]">Experience</h2>
        <div className="mt-10 divide-y divide-[var(--line)]">
          {experience.map((item) => (
            <article key={`${item.org}-${item.role}`} className="grid gap-3 py-7 md:grid-cols-[1.2fr_0.8fr_1.4fr]">
              <div>
                <h3 className="text-lg text-[var(--ink)]">{item.role}</h3>
                <p className="mt-1 text-sm text-[var(--muted)]">{item.org}</p>
              </div>
              <p className="text-sm text-[var(--muted)]">{item.period}</p>
              <p className="text-sm leading-6 text-[var(--muted)]">{item.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
