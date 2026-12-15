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
          backgroundColor: "#F7F8F5",
          color: "#111C17",
          padding: "64px 72px",
          border: "1px solid rgba(18, 56, 40, 0.16)",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
            borderBottom: "1px solid rgba(18, 56, 40, 0.16)",
            paddingBottom: "22px",
          }}
        >
          <div
            style={{
              fontSize: 28,
              letterSpacing: "0.14em",
              color: "#123828",
              border: "1px solid #123828",
              padding: "6px 24px",
            }}
          >
            GVS
          </div>
          <div
            style={{
              fontSize: 15,
              letterSpacing: "0.22em",
              color: "#495A50",
              fontFamily: "monospace",
            }}
          >
            HOTEL · TRANSPORT · SYSTEMS, WEBSITES &amp; APPS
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
              color: "#111C17",
              fontWeight: 400,
            }}
          >
            Operations organized with care.{" "}
            <span style={{ color: "#123828", fontStyle: "italic" }}>
              Systems, websites, and apps built in-house.
            </span>
          </div>
          <div
            style={{
              fontSize: 22,
              lineHeight: 1.45,
              color: "#495A50",
              fontFamily: "sans-serif",
            }}
          >
            Partner &amp; Lead Consultant Zakaria Osman · English · Svenska ·
            Nederlands · العربية
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(18, 56, 40, 0.16)",
            paddingTop: "22px",
            fontSize: 15,
            letterSpacing: "0.2em",
            color: "#123828",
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
