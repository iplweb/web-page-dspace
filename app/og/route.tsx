import { ImageResponse } from "next/og"

// Link preview image (Open Graph, 1200×630): the page title on the site's
// colours, signed IPL. No DSpace logo: the site is not affiliated with LYRASIS.
export const runtime = "edge"

export function GET(request: Request) {
  const params = new URL(request.url).searchParams
  const title = (params.get("title") ?? "DSpace").slice(0, 140)
  const subtitle = (params.get("subtitle") ?? "").slice(0, 200)
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#f7f9fc",
          borderTop: "16px solid #0b57d0",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 64, fontWeight: 700, color: "#111827", lineHeight: 1.1 }}>{title}</div>
          {subtitle && <div style={{ marginTop: 28, fontSize: 30, color: "#4b5563", lineHeight: 1.35 }}>{subtitle}</div>}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28, color: "#0b57d0" }}>
          <span>dspace.iplweb.pl</span>
          <span style={{ color: "#4b5563" }}>IPL Michał Pasternak</span>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  )
}
