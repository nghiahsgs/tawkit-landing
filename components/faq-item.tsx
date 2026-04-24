interface FaqItemProps {
  q: string;
  a: string;
}

export function FaqItem({ q, a }: FaqItemProps) {
  return (
    <details
      className="group"
      style={{ borderTop: "1px solid rgba(17,17,17,0.12)" }}
    >
      <summary
        className="flex items-center justify-between py-5 cursor-pointer list-none"
        style={{ outline: "none" }}
      >
        <span
          className="font-mono text-ink font-medium relative group-hover:after:scale-x-100"
          style={{
            fontSize: "16px",
            lineHeight: 1.5,
          }}
        >
          {q}
        </span>
        <span
          className="font-mono text-ink-soft shrink-0 ml-4 text-xl leading-none"
          style={{ width: "20px", textAlign: "center" }}
        >
          <span className="group-open:hidden">+</span>
          <span className="hidden group-open:inline">−</span>
        </span>
      </summary>
      <div
        className="pb-6"
        style={{ maxWidth: "70ch" }}
      >
        <p
          style={{
            fontSize: "15px",
            lineHeight: 1.7,
            color: "var(--ink-soft)",
          }}
        >
          {a}
        </p>
      </div>
    </details>
  );
}
