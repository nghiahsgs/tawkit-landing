import Link from "next/link";
import { copy } from "@/lib/copy/vi";

export function SiteFooter() {
  const buildTime = new Date().toISOString();
  const commitHash =
    process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7) ?? "a1f4c92";
  const deployTarget =
    process.env.VERCEL ? "vercel/edge" : "local";

  const meta = [
    `version: 0.1.0`,
    `commit: ${commitHash}`,
    `built: ${buildTime}`,
    `deploy: ${deployTarget}`,
  ];

  return (
    <footer
      className="px-6 pt-16 pb-8"
      style={{
        backgroundColor: "var(--ink)",
        color: "var(--code-fg)",
      }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-12">
          {/* Brand block */}
          <div className="md:col-span-4">
            <p
              className="font-mono font-bold text-xl mb-2"
              style={{ color: "var(--code-fg)" }}
            >
              {copy.footer.brand}
            </p>
            <p
              className="font-mono text-sm"
              style={{ color: "var(--code-comment)" }}
            >
              {copy.footer.tag}
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-4">
            <p
              className="font-mono text-xs uppercase mb-4"
              style={{ color: "var(--code-comment)", letterSpacing: "0.2em" }}
            >
              {copy.footer.nav_title}
            </p>
            <ul className="space-y-2">
              {copy.footer.nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-sm relative group"
                    style={{ color: "var(--code-fg)", textDecoration: "none" }}
                  >
                    {item.label}
                    <span
                      className="absolute bottom-0 left-0 right-0 h-px scale-x-0 group-hover:scale-x-100"
                      style={{
                        backgroundColor: "var(--accent-lime)",
                        transformOrigin: "left",
                        transition: "transform 120ms cubic-bezier(0.2,0.8,0.2,1)",
                      }}
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Build meta */}
          <div className="md:col-span-4">
            <p
              className="font-mono text-xs uppercase mb-4"
              style={{ color: "var(--code-comment)", letterSpacing: "0.2em" }}
            >
              {copy.footer.meta_title}
            </p>
            <ul className="space-y-1">
              {meta.map((line, i) => (
                <li
                  key={i}
                  className="font-mono text-xs"
                  style={{ color: "var(--code-comment)" }}
                >
                  {line}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Signature line */}
        <div
          className="pt-6"
          style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}
        >
          <p className="font-mono text-sm" style={{ color: "var(--code-comment)" }}>
            {copy.footer.signature}
            <span
              className="inline-block ml-1"
              style={{
                width: "8px",
                height: "12px",
                backgroundColor: "var(--accent-lime)",
                verticalAlign: "middle",
                animationName: "blink",
                animationDuration: "1s",
                animationTimingFunction: "steps(1)",
                animationIterationCount: "infinite",
              }}
            />
          </p>
        </div>
      </div>
    </footer>
  );
}
