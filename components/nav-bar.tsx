import Link from "next/link";
import { copy } from "@/lib/copy/vi";

export function NavBar() {
  return (
    <header
      className="fixed top-0 left-0 right-0 z-50"
      style={{
        backgroundColor: "var(--paper)",
        borderBottom: "1px solid rgba(17,17,17,0.12)",
      }}
    >
      <nav className="max-w-7xl mx-auto px-6 flex items-center justify-between h-14">
        {/* Brand */}
        <Link
          href="/"
          className="font-mono text-sm font-bold tracking-widest-2 text-ink hover:text-ink"
          style={{ letterSpacing: "0.12em" }}
        >
          {copy.nav.brand}
        </Link>

        {/* Links */}
        <div className="hidden md:flex items-center gap-8">
          {copy.nav.links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-sans text-sm text-ink-soft hover:text-ink transition-colors relative group"
            >
              {link.label}
              <span
                className="absolute bottom-0 left-0 right-0 h-px bg-accent-lime scale-x-0 group-hover:scale-x-100 transition-transform duration-[120ms] origin-left"
                style={{ backgroundColor: "var(--accent-lime)" }}
              />
            </Link>
          ))}
        </div>

        {/* CTA */}
        <a
          href={copy.nav.cta_href}
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-xs font-bold uppercase tracking-widest-2 px-4 py-2 border border-ink text-ink hover:bg-ink hover:text-paper transition-none"
          style={{
            letterSpacing: "0.1em",
            backgroundColor: "var(--accent-lime)",
            color: "var(--accent-lime-ink)",
            borderColor: "var(--accent-lime-ink)",
          }}
        >
          {copy.nav.cta}
        </a>
      </nav>
    </header>
  );
}
