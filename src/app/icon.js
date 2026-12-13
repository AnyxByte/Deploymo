import { ImageResponse } from 'next/og';

// TODO: replace with the real logo (save it as src/app/icon.png and delete this file).
export const size = { width: 64, height: 64 };
export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', background: '#F97316', borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#0B0F19', fontSize: 40, fontWeight: 800 }}>
        D
      </div>
    ),
    size
  );
}
