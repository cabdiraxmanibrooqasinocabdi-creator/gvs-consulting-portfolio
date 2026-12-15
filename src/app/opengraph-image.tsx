import { ImageResponse } from "next/og";

export const runtime = "edge";

export const alt =
  "GVS Consulting — Business Advisory, Strategic Growth & Operational Development";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#F6F6F4",
          color: "#0D0E10",
          padding: "64px 72px",
          border: "1px solid rgba(13, 14, 16, 0.14)",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
            borderBottom: "1px solid rgba(13, 14, 16, 0.14)",
            paddingBottom: "22px",
          }}
        >
          <div
            style={{
              fontSize: 28,
              letterSpacing: "0.14em",
              color: "#0D0E10",
              border: "1px solid #0D0E10",
              padding: "6px 24px",
            }}
          >
            GVS
          </div>
          <div
            style={{
              fontSize: 15,
              letterSpacing: "0.22em",
              color: "#4E525A",
              fontFamily: "monospace",
            }}
          >
            BUSINESS ADVISORY · STRATEGY · OPERATIONS · PROBLEM SOLVING
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "24px",
            maxWidth: "960px",
          }}
        >
          <div
            style={{
              fontSize: 64,
              lineHeight: 1.06,
              color: "#0D0E10",
              fontWeight: 400,
            }}
          >
            Strategic Thinking. Practical Solutions.{" "}
            <span style={{ color: "#1E2024", fontStyle: "italic" }}>
              Sustainable Growth.
            </span>
          </div>
          <div
            style={{
              fontSize: 22,
              lineHeight: 1.45,
              color: "#4E525A",
              fontFamily: "sans-serif",
            }}
          >
            Independent Business Advisory · English · Svenska · Nederlands · العربية
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(13, 14, 16, 0.14)",
            paddingTop: "22px",
            fontSize: 15,
            letterSpacing: "0.2em",
            color: "#0D0E10",
            fontFamily: "monospace",
          }}
        >
          <span>GVS CONSULTING</span>
          <span>EN · SV · NL · AR</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
