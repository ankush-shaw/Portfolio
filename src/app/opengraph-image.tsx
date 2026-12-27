import { ImageResponse } from "next/og";

export const alt = "Ankush Shaw — Full-Stack Developer & Creative Engineer";
export const size = { width: 1200, height: 630 };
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
          backgroundColor: "#0f120e",
          color: "#f4f6f0",
          padding: "64px 72px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div
              style={{
                width: "56px",
                height: "56px",
                borderRadius: "999px",
                backgroundColor: "#b8f21d",
                color: "#0f120e",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 900,
                fontSize: "24px",
              }}
            >
              AS
            </div>
            <span style={{ fontSize: "24px", letterSpacing: "0.14em", opacity: 0.9 }}>
              ANKUSH.DEV
            </span>
          </div>

          <div
            style={{
              padding: "10px 22px",
              borderRadius: "999px",
              backgroundColor: "rgba(184,242,29,0.14)",
              border: "1px solid rgba(184,242,29,0.45)",
              color: "#b8f21d",
              fontSize: "18px",
              letterSpacing: "0.12em",
            }}
          >
            INTERNSHIPS · 2027
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              display: "flex",
              fontSize: "88px",
              fontWeight: 800,
              letterSpacing: "-0.04em",
              lineHeight: 0.95,
            }}
          >
            <span>ANKUSH</span>
            <span style={{ color: "#b8f21d", fontStyle: "italic", fontWeight: 400 }}>
              .shaw
            </span>
          </div>
          <div style={{ fontSize: "30px", color: "rgba(244,246,240,0.75)", maxWidth: "900px" }}>
            Full-Stack Developer &amp; Creative Engineer · React, TypeScript, Web3 &amp; IoT
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(244,246,240,0.16)",
            paddingTop: "28px",
            fontSize: "20px",
            color: "rgba(244,246,240,0.6)",
          }}
        >
          <span>West Bengal, India · B.Tech CSE (9.11 CGPA)</span>
          <span style={{ color: "#b8f21d" }}>1st Place Data Drift · Jadavpur Univ.</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
