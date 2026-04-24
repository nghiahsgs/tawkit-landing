"use client";

import { copy } from "@/lib/copy/vi";

export function Ticker() {
  const items = [...copy.ticker, ...copy.ticker]; // duplicate for seamless loop

  return (
    <div
      className="relative overflow-hidden py-4 border-y"
      style={{
        backgroundColor: "var(--ink)",
        borderColor: "var(--ink)",
        transform: "rotate(-3deg)",
        marginLeft: "-5vw",
        marginRight: "-5vw",
        width: "110vw",
      }}
    >
      <div
        className="marquee-track flex gap-0 whitespace-nowrap"
        style={{
          animation: "marquee-translate 40s linear infinite",
        }}
      >
        {items.map((item, i) => (
          <span key={i} className="flex items-center shrink-0">
            <span
              className="font-mono text-base text-code-fg px-4"
              style={{ color: "var(--code-fg)", fontSize: "15px" }}
            >
              {item}
            </span>
            <span
              className="font-mono text-sm"
              style={{ color: "var(--accent-lime)" }}
            >
              •
            </span>
          </span>
        ))}
      </div>
      <style jsx>{`
        @keyframes marquee-translate {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        @media (prefers-reduced-motion: reduce) {
          .marquee-track {
            animation-play-state: paused !important;
          }
        }
      `}</style>
    </div>
  );
}
