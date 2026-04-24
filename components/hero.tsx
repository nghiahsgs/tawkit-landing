"use client";

import Link from "next/link";
import { copy } from "@/lib/copy/vi";

export function Hero() {
  const { n1, n2, n3 } = copy.hero.sub_nums;
  const subParts = copy.hero.sub
    .replace("{n1}", "§N1§")
    .replace("{n2}", "§N2§")
    .replace("{n3}", "§N3§")
    .split("§");

  return (
    <section
      id="hero"
      className="relative pt-32 pb-16 px-6 max-w-7xl mx-auto"
      style={{ minHeight: "90vh" }}
    >
      {/* Eyebrow */}
      <div className="mb-8">
        <span
          className="font-mono text-xs uppercase tracking-widest-2 text-muted"
          style={{ letterSpacing: "0.16em" }}
        >
          {copy.hero.eyebrow}
        </span>
      </div>

      {/* H1 */}
      <h1
        className="font-display font-black text-ink leading-none mb-8 max-w-5xl"
        style={{
          fontSize: "clamp(56px, 9vw, 140px)",
          fontWeight: 900,
          lineHeight: 0.9,
          letterSpacing: "-0.03em",
        }}
      >
        {copy.hero.h1_before}{" "}
        <mark
          style={{
            background:
              "linear-gradient(transparent 62%, var(--accent-lime) 62% 92%, transparent 92%)",
            WebkitBackgroundClip: "unset",
            backgroundColor: "transparent",
            padding: "0 2px",
          }}
        >
          {copy.hero.h1_mark}
        </mark>
        {copy.hero.h1_after}
        <span
          className="inline-block w-[3px] ml-1 animate-blink"
          style={{
            backgroundColor: "var(--accent-lime)",
            height: "0.85em",
            verticalAlign: "middle",
            animationName: "blink",
            animationDuration: "1s",
            animationTimingFunction: "steps(1)",
            animationIterationCount: "infinite",
          }}
        />
      </h1>

      {/* Sub */}
      <p
        className="max-w-2xl mb-10 text-ink-soft leading-relaxed"
        style={{ fontSize: "17px" }}
      >
        {subParts.map((part, i) => {
          if (part === "N1")
            return (
              <strong key={i} className="font-mono font-bold text-ink">
                {n1}
              </strong>
            );
          if (part === "N2")
            return (
              <strong key={i} className="font-mono font-bold text-ink">
                {n2}
              </strong>
            );
          if (part === "N3")
            return (
              <strong key={i} className="font-mono font-bold text-ink">
                {n3}
              </strong>
            );
          return <span key={i}>{part}</span>;
        })}
      </p>

      {/* CTAs */}
      <div className="flex flex-col sm:flex-row gap-4 items-start">
        {/* Primary */}
        <a
          href={copy.hero.cta_primary_href}
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-sm font-bold uppercase px-6 py-4 inline-block"
          style={{
            letterSpacing: "0.08em",
            backgroundColor: "var(--accent-lime)",
            color: "var(--accent-lime-ink)",
            border: "2px solid var(--accent-lime-ink)",
            transition: "none",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLAnchorElement).style.backgroundColor =
              "var(--ink)";
            (e.currentTarget as HTMLAnchorElement).style.color =
              "var(--accent-lime)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLAnchorElement).style.backgroundColor =
              "var(--accent-lime)";
            (e.currentTarget as HTMLAnchorElement).style.color =
              "var(--accent-lime-ink)";
          }}
        >
          {copy.hero.cta_primary}
        </a>

        {/* Ghost */}
        <Link
          href={copy.hero.cta_ghost_href}
          className="font-sans text-base text-ink-soft inline-block relative group py-4"
        >
          {copy.hero.cta_ghost}
          <span
            className="absolute bottom-3 left-0 right-0 h-px scale-x-0 group-hover:scale-x-100"
            style={{
              backgroundColor: "var(--accent-lime)",
              transformOrigin: "left",
              transition: "transform 120ms cubic-bezier(0.2,0.8,0.2,1)",
            }}
          />
        </Link>
      </div>

      {/* Section 00 watermark */}
      <div
        className="absolute right-8 top-32 font-display text-ink select-none hidden xl:block"
        style={{
          fontSize: "240px",
          fontWeight: 900,
          opacity: 0.03,
          lineHeight: 1,
          color: "var(--ink)",
          pointerEvents: "none",
        }}
      >
        00.
      </div>
    </section>
  );
}
