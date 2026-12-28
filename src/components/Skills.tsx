import { skills } from "@/data/content";

export function Skills() {
  return (
    <section id="skills" className="border-t border-[var(--line)]">
      <div className="mx-auto w-full max-w-6xl px-5 py-16 md:px-8 md:py-20">
        <h2 className="display text-4xl text-[var(--ink)]">Skills</h2>
        <div className="mt-8 flex flex-wrap gap-3">
          {skills.map((skill) => (
            <span
              key={skill}
              className="border border-[var(--line)] bg-[var(--surface)] px-4 py-2 text-sm text-[var(--ink)]"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
