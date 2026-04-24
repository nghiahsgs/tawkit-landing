import { SectionNumber } from "@/components/section-number";
import { FeatureRow } from "@/components/feature-row";
import { copy } from "@/lib/copy/vi";

export function SectionFeatures() {
  return (
    <section
      id="features"
      className="relative px-6 py-24 max-w-7xl mx-auto"
      style={{ borderTop: "1px solid rgba(17,17,17,0.12)" }}
    >
      {/* Section number + eyebrow */}
      <div className="flex items-center gap-3 mb-6">
        <SectionNumber number={copy.features.number} />
        <span
          className="font-mono text-xs uppercase text-muted"
          style={{ letterSpacing: "0.16em" }}
        >
          {copy.features.eyebrow}
        </span>
      </div>

      {/* H2 */}
      <h2
        className="font-display font-bold text-ink mb-12"
        style={{
          fontSize: "clamp(36px, 5vw, 64px)",
          fontWeight: 700,
          lineHeight: 1.05,
          letterSpacing: "-0.02em",
          maxWidth: "700px",
        }}
      >
        {copy.features.h2}
      </h2>

      {/* Rows */}
      <div>
        {copy.features.rows.map((row) => (
          <FeatureRow key={row.n} {...row} />
        ))}
      </div>
    </section>
  );
}
