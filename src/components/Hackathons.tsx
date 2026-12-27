import { hackathons } from "@/data/content";
import { FadeIn } from "@/components/FadeIn";

export function Hackathons() {
  return (
    <section id="hackathons" className="border-t border-neutral-100">
      <div className="mx-auto w-full max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <FadeIn>
          <p className="text-xs uppercase tracking-[0.24em] text-neutral-500">
            Hackathons
          </p>
          <h2 className="mt-3 font-serif text-4xl text-neutral-950">
            Building under a clock
          </h2>
        </FadeIn>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {hackathons.map((item, index) => (
            <FadeIn key={item.name} delay={index * 70}>
              <article className="rounded-2xl border border-neutral-200 p-6">
                <p className="text-xs uppercase tracking-[0.16em] text-neutral-500">
                  {item.result} · {item.date}
                </p>
                <h3 className="mt-3 text-xl text-neutral-950">{item.name}</h3>
                <p className="mt-1 text-sm text-neutral-500">{item.place}</p>
                <p className="mt-4 text-sm leading-6 text-neutral-600">
                  {item.description}
                </p>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
