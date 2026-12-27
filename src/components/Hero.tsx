import Image from "next/image";
import { site } from "@/data/content";
import { FadeIn } from "@/components/FadeIn";

export function Hero() {
  return (
    <section id="top" className="mx-auto w-full max-w-6xl px-5 pb-24 pt-10 md:px-8 md:pb-32 md:pt-16">
      <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <FadeIn className="min-w-0">
          <p className="mb-5 text-sm uppercase tracking-[0.22em] text-neutral-500">
            {site.subtitle}
          </p>
          <h1 className="max-w-full font-serif text-5xl leading-[0.95] tracking-tight text-neutral-950 sm:text-7xl md:text-8xl">
            {site.name}
          </h1>
          <p className="mt-8 max-w-xl text-base leading-7 break-words text-neutral-600 md:text-lg">
            {site.heroBio}
          </p>
          <a
            href="#work"
            className="mt-10 inline-block text-sm tracking-[0.18em] text-neutral-950 underline decoration-neutral-950 underline-offset-8"
          >
            VIEW MY WORK
          </a>
        </FadeIn>

        <div className="flex justify-center lg:justify-end">
          <Image
            src={site.portrait}
            alt="Portrait of Shivam Tiwari"
            width={320}
            height={400}
            priority
            className="h-auto w-[240px] rounded-[28px] object-cover sm:w-[320px]"
          />
        </div>
      </div>
    </section>
  );
}
