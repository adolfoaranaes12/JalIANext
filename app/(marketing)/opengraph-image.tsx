import { ImageResponse } from "next/og";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function OG() {
  return new ImageResponse(
    (<div style={{ fontSize: 72, background: "#0b0b12", color: "white", width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800 }}>AI FrontDesk — Beyond the chatbot</div>), { ...size }
  );
}
