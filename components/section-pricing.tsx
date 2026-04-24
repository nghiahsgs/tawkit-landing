import { SectionNumber } from "@/components/section-number";
import { PricingCard } from "@/components/pricing-card";
import { copy } from "@/lib/copy/vi";

export function SectionPricing() {
  return (
    <section
      id="pricing"
      className="relative px-6 py-24 max-w-7xl mx-auto"
      style={{ borderTop: "1px solid rgba(17,17,17,0.12)" }}
    >
      {/* Section number + eyebrow */}
      <div className="flex items-center gap-3 mb-6">
        <SectionNumber number={copy.pricing.number} />
        <span
          className="font-mono text-xs uppercase text-muted"
          style={{ letterSpacing: "0.16em" }}
        >
          {copy.pricing.eyebrow}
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
        }}
      >
        {copy.pricing.h2}
      </h2>

      <PricingCard />
    </section>
  );
}
