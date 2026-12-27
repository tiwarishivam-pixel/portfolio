import { openSource } from "@/data/content";
import { FadeIn } from "@/components/FadeIn";

export function OpenSource() {
  return (
    <section id="open-source" className="border-t border-neutral-100">
      <div className="mx-auto w-full max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <FadeIn>
          <p className="text-xs uppercase tracking-[0.24em] text-neutral-500">
            {openSource.heading}
          </p>
          <h2 className="mt-3 max-w-2xl font-serif text-4xl text-neutral-950">
            Contributions are starting soon
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-7 text-neutral-600">
            {openSource.body}
          </p>
          <a
            href={openSource.href}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-block text-sm tracking-wide text-neutral-950 underline underline-offset-8"
          >
            github.com/tiwarishivam-pixel
          </a>
        </FadeIn>
      </div>
    </section>
  );
}
