"use client";

import { copy } from "@/lib/copy/vi";

export function PricingCard() {
  const p = copy.pricing;

  return (
    <div
      className="w-full"
      style={{
        border: "2px solid var(--ink)",
        backgroundColor: "var(--paper-deep)",
        borderRadius: 0,
        padding: "clamp(24px, 4vw, 48px)",
      }}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left: price + CTA */}
        <div className="flex flex-col gap-6">
          <span
            className="font-mono text-xs uppercase text-muted"
            style={{ letterSpacing: "0.2em" }}
          >
            {p.label_price}
          </span>

          <div>
            <div
              className="font-display font-black text-ink leading-none"
              style={{ fontSize: "clamp(64px, 10vw, 128px)", fontWeight: 900 }}
            >
              {p.price_display}
            </div>
            <p
              className="font-mono text-muted mt-2"
              style={{ fontSize: "13px", letterSpacing: "0.04em" }}
            >
              {p.price_note}
            </p>
          </div>

          <a
            href={p.cta_href}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-sm font-bold uppercase inline-block px-8 py-4 w-fit"
            style={{
              letterSpacing: "0.1em",
              backgroundColor: "var(--accent-lime)",
              color: "var(--accent-lime-ink)",
              border: "2px solid var(--accent-lime-ink)",
              transition: "none",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.backgroundColor = "var(--ink)";
              (e.currentTarget as HTMLAnchorElement).style.color = "var(--accent-lime)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.backgroundColor = "var(--accent-lime)";
              (e.currentTarget as HTMLAnchorElement).style.color = "var(--accent-lime-ink)";
            }}
          >
            {p.cta}
          </a>

          <p
            className="font-mono text-muted"
            style={{ fontSize: "12px", letterSpacing: "0.02em", maxWidth: "300px" }}
          >
            {p.guarantee}
          </p>
        </div>

        {/* Right: included list */}
        <div className="flex flex-col gap-6">
          <span
            className="font-mono text-xs uppercase text-muted"
            style={{ letterSpacing: "0.2em" }}
          >
            {p.included_title}
          </span>

          <ul className="space-y-3">
            {p.included.map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <span
                  className="font-mono font-bold shrink-0 mt-0.5"
                  style={{ color: "var(--accent-lime)", fontSize: "14px" }}
                >
                  ✓
                </span>
                <span style={{ fontSize: "15px", lineHeight: 1.6, color: "var(--ink-soft)" }}>
                  {item}
                </span>
              </li>
            ))}
          </ul>

          {/* BETA badge */}
          <div className="mt-auto pt-6" style={{ borderTop: "1px solid rgba(17,17,17,0.12)" }}>
            <span
              className="font-mono font-bold uppercase inline-block"
              style={{
                backgroundColor: "var(--flag-red)",
                color: "var(--paper)",
                padding: "3px 10px",
                fontSize: "11px",
                letterSpacing: "0.2em",
                borderRadius: 0,
              }}
            >
              {p.badge}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
