import { experience } from "@/data/content";
import { FadeIn } from "@/components/FadeIn";

export function Experience() {
  return (
    <section id="experience" className="border-t border-neutral-100">
      <div className="mx-auto w-full max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <FadeIn>
          <p className="text-xs uppercase tracking-[0.24em] text-neutral-500">
            Experience
          </p>
          <h2 className="mt-3 font-serif text-4xl text-neutral-950">
            Roles and practice
          </h2>
        </FadeIn>
        <div className="mt-12 divide-y divide-neutral-100">
          {experience.map((item, index) => (
            <FadeIn key={`${item.org}-${item.role}`} delay={index * 50}>
              <article className="grid gap-3 py-7 md:grid-cols-[1.2fr_0.8fr_1.4fr] md:items-start">
                <div>
                  <h3 className="text-lg text-neutral-950">{item.role}</h3>
                  <p className="mt-1 text-sm text-neutral-500">{item.org}</p>
                </div>
                <p className="text-sm text-neutral-500">{item.period}</p>
                <p className="text-sm leading-6 text-neutral-600">{item.detail}</p>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
