import { ImageResponse } from "next/og";
import type { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const title = (
    searchParams.get("title") || "Android Apps & Next.js Web Engineering"
  ).slice(0, 90);
  const silo = (searchParams.get("silo") || "AndroidWebDev").slice(0, 32);

  return new ImageResponse(
    (
      <div
        style={{
          width: "1200px",
          height: "630px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          background:
            "radial-gradient(circle at 20% 20%, #0f2922 0%, #070b14 55%, #050811 100%)",
          color: "#f8fafc",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "10px 20px",
              borderRadius: "999px",
              border: "1px solid rgba(61, 220, 132, 0.45)",
              background: "rgba(61, 220, 132, 0.14)",
              color: "#6ee7b7",
              fontSize: "22px",
              fontWeight: 700,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
            }}
          >
            {silo}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            fontSize: "58px",
            fontWeight: 800,
            lineHeight: 1.12,
            letterSpacing: "-0.03em",
            maxWidth: "1020px",
          }}
        >
          {title}
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(148, 163, 184, 0.22)",
            paddingTop: "28px",
            fontSize: "24px",
            color: "#94a3b8",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <span style={{ color: "#3ddc84", fontWeight: 800 }}>&lt;/&gt;</span>
            <span style={{ color: "#f8fafc", fontWeight: 700 }}>
              AndroidWebDev
            </span>
          </div>
          <span>androidwebdev.com</span>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
