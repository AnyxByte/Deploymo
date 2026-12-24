import { ImageResponse } from "next/og";

const mark = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 150"><g fill="#FDBA74"><ellipse cx="58" cy="44" rx="15" ry="19"/><path d="M26 136C26 96 40 80 58 78C76 80 90 96 90 136Z"/><ellipse cx="142" cy="44" rx="15" ry="19"/><path d="M110 136C110 96 124 80 142 78C160 80 174 96 174 136Z"/></g><g fill="#F97316" stroke="#0B0F19" stroke-width="10" paint-order="stroke"><ellipse cx="100" cy="50" rx="19" ry="23"/><path d="M60 148C60 104 77 87 100 85C123 87 140 104 140 148Z"/></g><path d="M86 88L100 116L114 88C110 86 105 85 100 85C95 85 90 86 86 88Z" fill="#FFF4EC"/><path d="M96 93H104L106 100L102 130L100 134L98 130L94 100Z" fill="#0B0F19"/></svg>`;
const markSrc = `data:image/svg+xml;base64,${Buffer.from(mark).toString("base64")}`;

// The preview image shown when the link is shared on WhatsApp, LinkedIn, X etc.
export const alt =
  "Deploymo – Event Staffing Agency in Mumbai. 500 staff in a day, urgent staff ready in 30 minutes.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        background: "#0B0F19",
        color: "#FFFFFF",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <img src={markSrc} width={80} height={60} alt="" />
        <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: 4 }}>
          DEPLOYMO
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <div style={{ fontSize: 72, fontWeight: 700, lineHeight: 1.05 }}>
          Event Staffing Agency in Mumbai
        </div>
        <div style={{ fontSize: 40, color: "#FB923C", fontWeight: 600 }}>
          500 staff in a day. Urgent staff ready in 30 minutes.
        </div>
      </div>
      <div style={{ fontSize: 26, color: "#CBD2DD" }}>
        Promoters · Hostesses · Anchors · Volunteers · Bouncers · deploymo.com
      </div>
    </div>,
    size,
  );
}
