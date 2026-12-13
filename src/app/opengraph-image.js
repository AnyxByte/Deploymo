import { ImageResponse } from 'next/og';

// The preview image shown when the link is shared on WhatsApp, LinkedIn, X etc.
export const alt = 'Deploymo – Event Staffing Agency in Mumbai. 500 staff in a day, urgent staff in 30 minutes.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', background: '#0B0F19', color: '#FFFFFF', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 72, fontFamily: 'sans-serif' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ width: 48, height: 48, borderRadius: 10, background: '#F97316' }} />
          <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: 4 }}>DEPLOYMO</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div style={{ fontSize: 72, fontWeight: 700, lineHeight: 1.05 }}>Event Staffing Agency in Mumbai</div>
          <div style={{ fontSize: 40, color: '#FB923C', fontWeight: 600 }}>500 staff in a day. Urgent staff in 30 minutes.</div>
        </div>
        <div style={{ fontSize: 26, color: '#CBD2DD' }}>Promoters · Hostesses · Anchors · Volunteers · Bouncers · deploymo.com</div>
      </div>
    ),
    size
  );
}
