import { SectionNumber } from "@/components/section-number";
import { FaqItem } from "@/components/faq-item";
import { copy } from "@/lib/copy/vi";

export function SectionFaq() {
  return (
    <section
      id="faq"
      className="relative px-6 py-24 max-w-7xl mx-auto"
      style={{ borderTop: "1px solid rgba(17,17,17,0.12)" }}
    >
      {/* Section number + eyebrow */}
      <div className="flex items-center gap-3 mb-6">
        <SectionNumber number={copy.faq.number} />
        <span
          className="font-mono text-xs uppercase text-muted"
          style={{ letterSpacing: "0.16em" }}
        >
          {copy.faq.eyebrow}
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
        {copy.faq.h2}
      </h2>

      {/* FAQ items */}
      <div className="max-w-3xl" style={{ borderBottom: "1px solid rgba(17,17,17,0.12)" }}>
        {copy.faq.items.map((item, i) => (
          <FaqItem key={i} q={item.q} a={item.a} />
        ))}
      </div>
    </section>
  );
}
