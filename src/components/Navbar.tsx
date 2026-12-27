"use client";

import { useState } from "react";
import { navItems, site } from "@/data/content";

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-transparent bg-white/90 backdrop-blur-sm">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 py-5 md:px-8">
        <a href="#top" className="text-sm tracking-wide text-neutral-900">
          {site.name}
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-neutral-600 transition-colors hover:text-neutral-950"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            className="rounded-full border border-neutral-900 px-4 py-2 text-sm text-neutral-900 transition-colors hover:bg-neutral-900 hover:text-white"
          >
            Let&apos;s Work Together
          </a>
        </nav>

        <button
          type="button"
          className="text-sm text-neutral-800 md:hidden"
          aria-expanded={open}
          aria-label="Toggle navigation"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open ? (
        <div className="border-t border-neutral-100 px-6 py-4 md:hidden">
          <div className="flex flex-col gap-4">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm text-neutral-700"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              className="inline-flex w-fit rounded-full border border-neutral-900 px-4 py-2 text-sm"
              onClick={() => setOpen(false)}
            >
              Let&apos;s Work Together
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
