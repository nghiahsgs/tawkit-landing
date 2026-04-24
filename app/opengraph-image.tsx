import { ImageResponse } from "next/og";

export const alt = "taw-kit — Gõ một câu, ra nguyên sản phẩm";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#F4F1EA",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          padding: "72px",
          fontFamily: "serif",
          position: "relative",
        }}
      >
        {/* Grid lines */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(to right, rgba(17,17,17,0.04) 1px, transparent 1px)",
            backgroundSize: "100px 100%",
          }}
        />

        {/* BETA badge */}
        <div
          style={{
            position: "absolute",
            top: "48px",
            right: "72px",
            backgroundColor: "#D8321E",
            color: "#F4F1EA",
            padding: "4px 14px",
            fontSize: "18px",
            letterSpacing: "0.2em",
            fontFamily: "monospace",
          }}
        >
          BETA · v0.1.0
        </div>

        {/* Prompt eyebrow */}
        <div
          style={{
            color: "#C6F24E",
            fontSize: 22,
            marginBottom: 24,
            fontFamily: "monospace",
            backgroundColor: "#111111",
            padding: "8px 16px",
          }}
        >
          $ /taw làm cho tôi một sản phẩm
        </div>

        {/* H1 */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            color: "#111111",
            fontSize: 96,
            fontWeight: 900,
            lineHeight: 0.92,
            letterSpacing: "-0.03em",
            marginBottom: 32,
          }}
        >
          <span>Gõ một câu,</span>
          <span>ra nguyên sản phẩm.</span>
        </div>

        {/* Stats */}
        <div
          style={{
            display: "flex",
            gap: "48px",
            color: "#2A2A2A",
            fontSize: 20,
            fontFamily: "monospace",
          }}
        >
          <span>~50 skill</span>
          <span>·</span>
          <span>6 agent</span>
          <span>·</span>
          <span>4 hook</span>
          <span>·</span>
          <span>1 lệnh /taw</span>
        </div>

        {/* Footer */}
        <div
          style={{
            position: "absolute",
            bottom: "48px",
            left: "72px",
            right: "72px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span
            style={{
              fontFamily: "monospace",
              fontSize: 20,
              color: "#6B6B6B",
            }}
          >
            taw-kit · theagents.work
          </span>
          <span
            style={{
              fontFamily: "monospace",
              fontSize: 20,
              color: "#6B6B6B",
            }}
          >
            vi_VN
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
