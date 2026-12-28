import { site } from "@/data/content";

export function Contact() {
  return (
    <section id="contact" className="border-t border-[var(--line)]">
      <div className="mx-auto w-full max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <h2 className="display text-5xl text-[var(--ink)] md:text-6xl">Let&apos;s work together</h2>
        <p className="mt-6 max-w-xl text-base leading-7 text-[var(--muted)]">
          Available for product work, AI systems, and automation builds. Email is the fastest way to start.
        </p>
        <div className="mt-10 flex flex-col gap-4 text-lg">
          <a href={`mailto:${site.email}`} className="w-fit underline underline-offset-8">
            {site.email}
          </a>
          <a href={site.linkedin} target="_blank" rel="noreferrer" className="w-fit underline underline-offset-8">
            LinkedIn shivamtiwaridev
          </a>
          <a href={site.x} target="_blank" rel="noreferrer" className="w-fit underline underline-offset-8">
            X {site.xHandle}
          </a>
          <a href={site.github} target="_blank" rel="noreferrer" className="w-fit underline underline-offset-8">
            GitHub tiwarishivam-pixel
          </a>
          <a href={site.resume} download className="btn mt-4 w-fit">
            Download resume
          </a>
        </div>
      </div>
    </section>
  );
}
