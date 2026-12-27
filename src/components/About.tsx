import { site } from "@/data/content";
import { FadeIn } from "@/components/FadeIn";

export function About() {
  return (
    <section id="about" className="border-t border-neutral-100">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-20 md:grid-cols-[0.7fr_1.3fr] md:px-8 md:py-28">
        <FadeIn>
          <p className="text-xs uppercase tracking-[0.24em] text-neutral-500">About</p>
          <h2 className="mt-3 font-serif text-4xl text-neutral-950">
            Building products from idea to production
          </h2>
        </FadeIn>
        <FadeIn delay={80} className="space-y-5 text-base leading-7 text-neutral-600">
          {site.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </FadeIn>
      </div>
    </section>
  );
}
