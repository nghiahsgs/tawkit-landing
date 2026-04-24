import { SectionNumber } from "@/components/section-number";
import { LeadForm } from "@/components/lead-form";
import { copy } from "@/lib/copy/vi";

export function SectionLead() {
  return (
    <section
      id="email"
      className="relative px-6 py-24 max-w-7xl mx-auto"
      style={{ borderTop: "1px solid rgba(17,17,17,0.12)" }}
    >
      {/* Section number + eyebrow */}
      <div className="flex items-center gap-3 mb-6">
        <SectionNumber number={copy.lead.number} />
        <span
          className="font-mono text-xs uppercase text-muted"
          style={{ letterSpacing: "0.16em" }}
        >
          {copy.lead.eyebrow}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left: copy */}
        <div>
          <h2
            className="font-display font-bold text-ink mb-4"
            style={{
              fontSize: "clamp(32px, 4vw, 56px)",
              fontWeight: 700,
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
            }}
          >
            {copy.lead.h2}
          </h2>
          <p
            className="text-ink-soft"
            style={{ fontSize: "16px", lineHeight: 1.7 }}
          >
            {copy.lead.sub}
          </p>
        </div>

        {/* Right: form */}
        <div>
          <LeadForm />
        </div>
      </div>
    </section>
  );
}
