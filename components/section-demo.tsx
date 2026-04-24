import { SectionNumber } from "@/components/section-number";
import { TerminalBlock } from "@/components/terminal-block";
import { copy } from "@/lib/copy/vi";

export function SectionDemo() {
  return (
    <section
      id="demo"
      className="relative px-6 py-24 max-w-7xl mx-auto"
      style={{ borderTop: "1px solid rgba(17,17,17,0.12)" }}
    >
      {/* Section number + eyebrow */}
      <div className="flex items-center gap-3 mb-6">
        <SectionNumber number={copy.demo.number} />
        <span
          className="font-mono text-xs uppercase tracking-widest-2 text-muted"
          style={{ letterSpacing: "0.16em" }}
        >
          {copy.demo.eyebrow}
        </span>
      </div>

      {/* H2 */}
      <h2
        className="font-display font-bold text-ink mb-6"
        style={{
          fontSize: "clamp(36px, 5vw, 64px)",
          fontWeight: 700,
          lineHeight: 1.05,
          letterSpacing: "-0.02em",
          maxWidth: "700px",
        }}
      >
        {copy.demo.h2}
      </h2>

      {/* Sub */}
      <p
        className="text-ink-soft mb-12 max-w-2xl"
        style={{ fontSize: "17px", lineHeight: 1.7 }}
      >
        {copy.demo.sub}
      </p>

      {/* Terminal */}
      <div className="max-w-3xl">
        <TerminalBlock lines={copy.demo.terminal} />
      </div>

      {/* Footnote */}
      <p
        className="font-mono text-xs mt-6"
        style={{ color: "var(--muted)", letterSpacing: "0.02em" }}
      >
        {"// "}{copy.demo.footnote}
      </p>
    </section>
  );
}
