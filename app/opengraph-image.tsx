import { ImageResponse } from "next/og";

export const alt = "Dr. Bilal Siddiqui, Dentist in North Nazimabad, Karachi";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#1f5fa8",
          color: "#ffffff",
          padding: 80,
        }}
      >
        <div style={{ display: "flex", fontSize: 32, letterSpacing: 6 }}>
          DENTIST · BDS, RDS
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 104, fontWeight: 700 }}>
            Dr. Bilal Siddiqui
          </div>
          <div style={{ display: "flex", fontSize: 40, marginTop: 24 }}>
            Calm, careful dental care for families and teenagers
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 32 }}>
          North Nazimabad, Karachi
        </div>
      </div>
    ),
    { ...size }
  );
}