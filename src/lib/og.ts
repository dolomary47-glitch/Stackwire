import sharp from 'sharp';

interface OgOptions {
  title: string;
  kicker: string;
  meta: string;
  footer?: string;
}

export const ogFooter = {
  en: 'WHAT HAPPENED  ·  WHY IT MATTERS  ·  WHAT TO WATCH',
  fr: "CE QUI S'EST PASSÉ  ·  POURQUOI ÇA COMPTE  ·  QUOI SURVEILLER",
} as const;

const escapeXml = (value: string) =>
  value.replace(/[<>&'"]/g, (character) => {
    switch (character) {
      case '<':
        return '&lt;';
      case '>':
        return '&gt;';
      case '&':
        return '&amp;';
      case "'":
        return '&apos;';
      default:
        return '&quot;';
    }
  });

const wrapTitle = (title: string, maxLength: number): string[] => {
  const words = title.split(/\s+/);
  const lines: string[] = [];
  let line = '';

  for (const word of words) {
    const candidate = line ? `${line} ${word}` : word;

    if (candidate.length > maxLength && line) {
      lines.push(line);
      line = word;
    } else {
      line = candidate;
    }
  }

  if (line) lines.push(line);
  if (lines.length <= 4) return lines;

  const clipped = lines.slice(0, 4);
  clipped[3] = `${clipped[3].replace(/[\s,.;:–—-]+$/, '')}…`;
  return clipped;
};

export function ogSvg({
  title,
  kicker,
  meta,
  footer = ogFooter.en,
}: OgOptions): string {
  const lines = wrapTitle(title, 27);
  const fontSize = lines.length >= 4 ? 48 : lines.length === 3 ? 54 : 62;
  const lineHeight = Math.round(fontSize * 1.14);
  const startY = 292;
  const titleMarkup = lines
    .map(
      (line, index) =>
        `<text x="84" y="${startY + index * lineHeight}" fill="#ffffff" font-family="'DejaVu Sans', 'Segoe UI', sans-serif" font-size="${fontSize}" font-weight="700" letter-spacing="-1.6">${escapeXml(line)}</text>`,
    )
    .join('\n  ');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <radialGradient id="glow" cx="86%" cy="0%" r="66%">
      <stop offset="0%" stop-color="#1ec1cb" stop-opacity="0.26"/>
      <stop offset="55%" stop-color="#1ec1cb" stop-opacity="0.05"/>
      <stop offset="100%" stop-color="#1ec1cb" stop-opacity="0"/>
    </radialGradient>
    <pattern id="dots" width="32" height="32" patternUnits="userSpaceOnUse">
      <circle cx="1.5" cy="1.5" r="1.5" fill="#9a9ab0" fill-opacity="0.22"/>
    </pattern>
  </defs>

  <rect width="1200" height="630" fill="#1c1c28"/>
  <rect width="1200" height="630" fill="url(#dots)"/>
  <rect width="1200" height="630" fill="url(#glow)"/>
  <rect x="40" y="40" width="1120" height="550" rx="20" fill="none" stroke="#34344a"/>

  <circle cx="86" cy="88" r="7" fill="#1ec1cb"/>
  <circle cx="86" cy="88" r="14" fill="none" stroke="#1ec1cb" stroke-opacity="0.28"/>
  <text x="116" y="98" fill="#ffffff" font-family="'DejaVu Sans', 'Segoe UI', sans-serif" font-size="30" font-weight="700" letter-spacing="-0.8">Stack<tspan fill="#1ec1cb">wire</tspan></text>

  <text x="1116" y="96" text-anchor="end" fill="#1ec1cb" font-family="'DejaVu Sans Mono', monospace" font-size="19" letter-spacing="2.4">${escapeXml(kicker.toUpperCase())}</text>

  <line x1="84" y1="150" x2="1116" y2="150" stroke="#34344a"/>

  <text x="84" y="202" fill="#b9b8cc" font-family="'DejaVu Sans Mono', monospace" font-size="20" letter-spacing="1.4">${escapeXml(meta.toUpperCase())}</text>

  ${titleMarkup}

  <line x1="84" y1="528" x2="1116" y2="528" stroke="#34344a"/>
  <circle cx="84" cy="528" r="5" fill="#1ec1cb"/>
  <circle cx="604" cy="528" r="4" fill="#9a9ab0"/>
  <circle cx="1116" cy="528" r="4" fill="#9a9ab0"/>

  <text x="84" y="574" fill="#9d9cb4" font-family="'DejaVu Sans Mono', monospace" font-size="17" letter-spacing="1.2">${escapeXml(footer)}</text>
  <text x="1116" y="574" text-anchor="end" fill="#1ec1cb" font-family="'DejaVu Sans Mono', monospace" font-size="17">stackwire.dev</text>
</svg>`;
}

export async function renderOgImage(options: OgOptions): Promise<Buffer> {
  const svg = ogSvg(options);

  return sharp(Buffer.from(svg))
    .png({ compressionLevel: 9 })
    .toBuffer();
}
