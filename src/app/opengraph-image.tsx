import { ImageResponse } from "next/og";

export const runtime = "edge";

export const alt =
  "GVS Consulting — Hotel, Transport & Software Systems Advisory";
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
          backgroundColor: "#FAFBF9",
          color: "#111C17",
          padding: "64px 72px",
          border: "1px solid rgba(18, 56, 40, 0.14)",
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
              display: "flex",
              alignItems: "center",
              gap: "16px",
              fontSize: 28,
              letterSpacing: "0.18em",
              color: "#123828",
              backgroundColor: "#E4EFE9",
              border: "1px solid rgba(18, 56, 40, 0.22)",
              borderRadius: "999px",
              padding: "10px 26px",
              fontWeight: 600,
            }}
          >
            GVS CONSULTING
          </div>
          <div
            style={{
              fontSize: 16,
              letterSpacing: "0.22em",
              color: "#4B5D53",
              fontFamily: "monospace",
            }}
          >
            HOTEL · TRANSPORT · SOFTWARE SYSTEMS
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
              lineHeight: 1.08,
              color: "#111C17",
              fontWeight: 500,
            }}
          >
            Clear paths to growth —{" "}
            <span style={{ color: "#123828" }}>built for real operations.</span>
          </div>
          <div
            style={{
              fontSize: 24,
              lineHeight: 1.45,
              color: "#4B5D53",
              fontFamily: "sans-serif",
            }}
          >
            Partner &amp; Lead Consultant Zakaria Osman. Strategic advisory and
            custom systems, websites, and apps across EN · SV · NL · AR.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(18, 56, 40, 0.16)",
            paddingTop: "24px",
            fontSize: 16,
            letterSpacing: "0.2em",
            color: "#1D563E",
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
