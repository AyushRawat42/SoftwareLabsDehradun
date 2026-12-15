import { ImageResponse } from 'next/og';

export const alt = 'The Software Lab — Web, Software & Digital Growth';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: 'flex',
          width: '100%',
          height: '100%',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px',
          color: '#ffffff',
          background: 'linear-gradient(135deg, #0B1B34 0%, #0F172A 65%, #1E3A8A 100%)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <div
            style={{
              display: 'flex',
              width: 64,
              height: 64,
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: 12,
              color: '#ffffff',
              background: '#2563EB',
              fontSize: 24,
              fontWeight: 800,
            }}
          >
            SL
          </div>
          <span style={{ fontSize: 28, fontWeight: 700 }}>Software Lab</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <span style={{ maxWidth: 950, fontSize: 64, fontWeight: 700, lineHeight: 1.1 }}>
            SEO &amp; AI Search (AEO) Agency
          </span>
          <span style={{ color: '#38BDF8', fontSize: 26 }}>
            Dehradun, Uttarakhand · Google, Maps, ChatGPT &amp; Perplexity
          </span>
        </div>
      </div>
    ),
    { ...size },
  );
}
