import { hackathons } from "@/data/content";

export function Hackathons() {
  return (
    <section id="hackathons" className="border-t border-[var(--line)]">
      <div className="mx-auto w-full max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <h2 className="display text-4xl text-[var(--ink)]">Hackathons</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {hackathons.map((item) => (
            <article key={item.name} className="border border-[var(--line)] bg-[var(--surface)] p-6">
              <p className="text-sm text-[var(--accent)]">{item.result}</p>
              <h3 className="display mt-3 text-2xl text-[var(--ink)]">{item.name}</h3>
              <p className="mt-2 text-sm text-[var(--muted)]">
                {item.date ? `${item.place} · ${item.date}` : item.place}
              </p>
              <p className="mt-4 text-sm leading-6 text-[var(--muted)]">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
