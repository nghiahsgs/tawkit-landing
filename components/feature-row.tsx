"use client";

import { useState } from "react";

interface FeatureRowProps {
  n: string;
  title: string;
  desc: string;
  meta: string;
}

export function FeatureRow({ n, title, desc, meta }: FeatureRowProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="relative py-8 cursor-default"
      style={{
        borderTop: hovered
          ? "2px solid var(--accent-lime)"
          : "1px solid var(--ink-soft)",
        transition: "none",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="grid grid-cols-12 gap-4 items-start">
        {/* Number */}
        <div className="col-span-1">
          <span
            className="font-mono text-ink block"
            style={{ fontSize: "clamp(28px, 3vw, 48px)", fontWeight: 400, lineHeight: 1 }}
          >
            {n}
          </span>
        </div>

        {/* Title */}
        <div className="col-span-12 sm:col-span-4">
          <h3
            className="font-display font-semibold text-ink relative inline"
            style={{ fontSize: "22px", lineHeight: 1.3 }}
          >
            {title}
            {hovered && (
              <span
                className="absolute bottom-0 left-0 right-0 h-px"
                style={{
                  backgroundColor: "var(--accent-lime)",
                  transformOrigin: "left",
                  animation: "swipe-in 120ms cubic-bezier(0.2,0.8,0.2,1) forwards",
                }}
              />
            )}
          </h3>
        </div>

        {/* Desc */}
        <div className="col-span-12 sm:col-span-5">
          <p
            className="text-ink-soft"
            style={{ fontSize: "15px", lineHeight: 1.7 }}
          >
            {desc}
          </p>
        </div>

        {/* Meta */}
        <div className="col-span-12 sm:col-span-2">
          <span
            className="font-mono text-muted block"
            style={{ fontSize: "11px", lineHeight: 1.5, letterSpacing: "0.04em" }}
          >
            {meta}
          </span>
        </div>
      </div>
    </div>
  );
}
