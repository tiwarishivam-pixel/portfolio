import { openSource } from "@/data/content";

export function OpenSource() {
  return (
    <section id="open-source" className="border-t border-[var(--line)] bg-[var(--bg-wash)]">
      <div className="mx-auto w-full max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <h2 className="display text-4xl text-[var(--ink)]">{openSource.heading}</h2>
        <p className="mt-6 max-w-2xl text-base leading-7 text-[var(--muted)]">{openSource.body}</p>
        <a
          href={openSource.href}
          target="_blank"
          rel="noreferrer"
          className="mt-8 inline-block text-[var(--ink)] underline underline-offset-8"
        >
          github.com/tiwarishivam-pixel
        </a>
      </div>
    </section>
  );
}
