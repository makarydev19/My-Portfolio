import { ImageResponse } from 'next/og';

export const alt = 'Makary Yasser — Front-end developer (MAKEND)';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

/** Loads Archivo Expanded Bold (only the glyphs used) from Google Fonts at build time. */
async function archivo(text: string): Promise<ArrayBuffer | null> {
  try {
    const css = await (
      await fetch(`https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@125,700&text=${encodeURIComponent(text)}`)
    ).text();
    const url = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1];
    if (!url) return null;
    return await (await fetch(url)).arrayBuffer();
  } catch {
    return null;
  }
}

/** Site OG image (DESIGN.md §3.5): ink, lilac < >, MAKARY YASSER, mono role line. */
export default async function OpengraphImage() {
  const font = await archivo('MAKARY YASSER MAKEND — PORTFOLIO 2026 FRONT-END DEVELOPER');
  const chevron = (d: string) => (
    <svg width='52' height='104' viewBox='0 0 26 52'>
      <path d={d} stroke='#CBACF9' strokeWidth='2.4' fill='none' strokeLinecap='square' />
    </svg>
  );
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          backgroundImage: 'radial-gradient(circle at 80% 28%, rgba(203,172,249,0.20), rgba(11,11,13,0) 42%)',
          backgroundColor: '#0B0B0D',
          color: '#EDEAF2',
        }}
      >
        <div style={{ display: 'flex', fontSize: 22, letterSpacing: 3, color: '#A19EAB', fontFamily: font ? 'Archivo' : 'sans-serif', fontWeight: 700 }}>
          MAKEND — PORTFOLIO 2026
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
          {chevron('M24 2 L2 26 L24 50')}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              fontFamily: font ? 'Archivo' : 'sans-serif',
              fontWeight: 700,
              fontSize: 112,
              lineHeight: 0.9,
              letterSpacing: -3,
            }}
          >
            <span>MAKARY</span>
            <span>YASSER</span>
          </div>
          {chevron('M2 2 L24 26 L2 50')}
        </div>
        <div style={{ display: 'flex', fontSize: 24, letterSpacing: 3, color: '#CBACF9', fontFamily: font ? 'Archivo' : 'sans-serif', fontWeight: 700 }}>
          FRONT-END DEVELOPER — MAKEND
        </div>
      </div>
    ),
    { ...size, fonts: font ? [{ name: 'Archivo', data: font, weight: 700, style: 'normal' }] : undefined },
  );
}
