import { ImageResponse } from "next/og";

export const alt = "Meenakshi Pramod, AI engineer in Dubai";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const STEPS = ["Retrieve", "Reason", "Guardrail", "Human approval"];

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
          background: "#0e1513",
          color: "#e8ece6",
          padding: "64px 72px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", color: "#a3b0a8", fontSize: 26 }}>Dubai, UAE</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 104, fontWeight: 800, letterSpacing: -3, lineHeight: 1 }}>Meenakshi Pramod</div>
          <div style={{ fontSize: 40, color: "#f0a93b", marginTop: 20 }}>
            AI engineer who ships reliable, secure AI for real clients.
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center" }}>
          {STEPS.map((s, i) => (
            <div key={s} style={{ display: "flex", alignItems: "center" }}>
              <div
                style={{
                  display: "flex",
                  border: "2px solid #3b4a44",
                  background: "#141c19",
                  padding: "14px 22px",
                  fontSize: 26,
                }}
              >
                {s}
              </div>
              {i < STEPS.length - 1 ? (
                <div style={{ display: "flex", width: 36, height: 2, background: "#f0a93b" }} />
              ) : null}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
