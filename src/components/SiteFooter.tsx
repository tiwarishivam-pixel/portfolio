import { site } from "@/data/content";

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--line)] px-6 py-8 text-center text-sm text-[var(--muted)]">
      © {new Date().getFullYear()} {site.name}
    </footer>
  );
}
