import { site } from "@/data/content";
import { FadeIn } from "@/components/FadeIn";

export function Contact() {
  return (
    <section id="contact" className="border-t border-neutral-100">
      <div className="mx-auto w-full max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <FadeIn>
          <p className="text-xs uppercase tracking-[0.24em] text-neutral-500">
            Contact
          </p>
          <h2 className="mt-3 font-serif text-5xl text-neutral-950 md:text-6xl">
            Let&apos;s work together
          </h2>
          <p className="mt-6 max-w-xl text-base leading-7 text-neutral-600">
            Available for freelance product work, AI systems, and automation
            builds. Reach out on X or GitHub.
          </p>
          <div className="mt-10 flex flex-col gap-4 text-lg">
            <a
              href={site.x}
              target="_blank"
              rel="noreferrer"
              className="w-fit underline underline-offset-8"
            >
              X {site.xHandle}
            </a>
            <a
              href={site.github}
              target="_blank"
              rel="noreferrer"
              className="w-fit underline underline-offset-8"
            >
              GitHub tiwarishivam-pixel
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
