import { skills } from "@/data/content";
import { FadeIn } from "@/components/FadeIn";

export function Skills() {
  return (
    <section id="skills" className="border-t border-neutral-100">
      <div className="mx-auto w-full max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <FadeIn>
          <p className="text-xs uppercase tracking-[0.24em] text-neutral-500">Skills</p>
          <h2 className="mt-3 font-serif text-4xl text-neutral-950">
            Tools I use to ship
          </h2>
        </FadeIn>
        <FadeIn delay={80} className="mt-10 flex flex-wrap gap-3">
          {skills.map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-neutral-200 px-4 py-2 text-sm text-neutral-700"
            >
              {skill}
            </span>
          ))}
        </FadeIn>
      </div>
    </section>
  );
}
