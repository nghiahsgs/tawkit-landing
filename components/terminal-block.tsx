interface TerminalLine {
  type: "cmd" | "out";
  text: string;
}

interface TerminalBlockProps {
  lines: TerminalLine[];
}

export function TerminalBlock({ lines }: TerminalBlockProps) {
  return (
    <div
      className="overflow-hidden"
      style={{
        backgroundColor: "var(--code-bg)",
        borderRadius: 0,
      }}
    >
      {/* Traffic-light header */}
      <div
        className="flex items-center gap-2 px-5 py-3"
        style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}
      >
        <span className="h-3 w-3 rounded-full" style={{ backgroundColor: "#FF5F57" }} />
        <span className="h-3 w-3 rounded-full" style={{ backgroundColor: "#FFBD2E" }} />
        <span className="h-3 w-3 rounded-full" style={{ backgroundColor: "#28C840" }} />
        <span
          className="ml-3 font-mono text-xs"
          style={{ color: "var(--code-comment)" }}
        >
          claude — /taw
        </span>
      </div>

      {/* Lines */}
      <div className="p-6 font-mono text-sm space-y-2" style={{ lineHeight: 1.7 }}>
        {lines.map((line, i) => (
          <div key={i} className="flex items-start gap-3">
            {/* Line number */}
            <span
              className="select-none shrink-0 w-5 text-right"
              style={{ color: "var(--code-comment)", fontSize: "12px", paddingTop: "2px" }}
            >
              {String(i + 1).padStart(2, "0")}
            </span>

            {/* Content */}
            {line.type === "cmd" ? (
              <div className="flex items-start gap-2">
                <span style={{ color: "var(--code-lime)" }}>$</span>
                <span style={{ color: "var(--code-fg)" }}>{line.text}</span>
              </div>
            ) : (
              <span style={{ color: "var(--code-comment)", paddingLeft: "18px" }}>
                {line.text}
              </span>
            )}
          </div>
        ))}

        {/* Blinking cursor */}
        <div className="flex items-start gap-3">
          <span
            className="select-none shrink-0 w-5 text-right"
            style={{ color: "var(--code-comment)", fontSize: "12px", paddingTop: "2px" }}
          >
            {String(lines.length + 1).padStart(2, "0")}
          </span>
          <div className="flex items-center gap-2">
            <span style={{ color: "var(--code-lime)" }}>$</span>
            <span
              className="inline-block"
              style={{
                width: "8px",
                height: "14px",
                backgroundColor: "var(--code-lime)",
                animationName: "blink",
                animationDuration: "1s",
                animationTimingFunction: "steps(1)",
                animationIterationCount: "infinite",
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
