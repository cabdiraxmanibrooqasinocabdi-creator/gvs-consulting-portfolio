import { ImageResponse } from "next/og";

export const runtime = "edge";

export const alt = "GVS Consulting — Private Consulting & Executive Advisory";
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
          backgroundColor: "#0A0A0A",
          color: "#F4F1EA",
          padding: "64px 72px",
          border: "1px solid rgba(229, 200, 120, 0.25)",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
          }}
        >
          <div
            style={{
              fontSize: 28,
              letterSpacing: "0.24em",
              color: "#E5C878",
              border: "1px solid rgba(229, 200, 120, 0.4)",
              padding: "10px 22px",
            }}
          >
            GVS
          </div>
          <div
            style={{
              fontSize: 16,
              letterSpacing: "0.26em",
              color: "#9A968E",
              fontFamily: "monospace",
            }}
          >
            PRIVATE CONSULTING · EXECUTIVE ADVISORY
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "24px",
            maxWidth: "940px",
          }}
        >
          <div
            style={{
              fontSize: 64,
              lineHeight: 1.08,
              color: "#F4F1EA",
              fontWeight: 500,
            }}
          >
            When Demand Outpaces Capacity,{" "}
            <span style={{ color: "#E5C878" }}>We Build the Path Forward.</span>
          </div>
          <div
            style={{
              fontSize: 22,
              lineHeight: 1.45,
              color: "#9A968E",
              fontFamily: "sans-serif",
            }}
          >
            Project-based consulting and strategic advisory. Traditional judgment paired with
            modern workflows.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(229, 200, 120, 0.2)",
            paddingTop: "24px",
            fontSize: 15,
            letterSpacing: "0.24em",
            color: "#E5C878",
            fontFamily: "monospace",
          }}
        >
          <span>GVS CONSULTING</span>
          <span style={{ color: "#9A968E" }}>TRADITIONAL × MODERN SOLUTIONS</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
