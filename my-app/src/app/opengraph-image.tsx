import { ImageResponse } from "next/og";

export const alt = "Kyle Beck, Cloud & DevOps";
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
          justifyContent: "center",
          padding: 96,
          background: "#0f172a",
          color: "white",
        }}
      >
        <div style={{ fontSize: 100 }}>Kyle Beck</div>
        <div style={{ fontSize: 52, color: "#60a5fa", marginTop: 12 }}>Cloud & DevOps</div>
        <div style={{ fontSize: 34, color: "#cbd5e1", marginTop: 48 }}>
          AWS Certified | Kubernetes | Docker | Linux
        </div>
      </div>
    ),
    size,
  );
}
