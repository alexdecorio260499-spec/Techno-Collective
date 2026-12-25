/**
 * Shared KHAOS Vector Wordmark Generator
 * Derived from references/khaos/khaos_logo_hires.png:
 * - Wide extended architectural proportions (974 x 130 units + optional subline)
 * - Pinched waist geometric K, wide H, crossbarless Λ, squircle O & S
 */

export const WORDMARK_PATHS = [
  // K (0..170) — Vertical pillar + crisp vertical stencil gap + angular chevron blades
  'M 0,0 H 28 V 130 H 0 Z M 35,54 V 78 L 130,130 H 170 L 62,65 L 170,0 H 130 Z',
  // H (196..366) — Parallel architectural stems + detached horizontal stencil crossbar
  'M 196,0 H 224 V 130 H 196 Z M 231,52 H 331 V 78 H 231 Z M 338,0 H 366 V 130 H 338 Z',
  // A (394..574) — Crossbarless sharp geometric inverted V (Lambda)
  'M 394,130 L 466,0 H 502 L 574,130 H 540 L 484,26 L 428,130 Z',
  // O (600..772) — Extended octagonal chamfered exterior with squared-off inner counter
  'M 625,0 H 747 L 772,25 V 105 L 747,130 H 625 L 600,105 V 25 Z M 635,25 L 628,32 V 98 L 635,105 H 737 L 744,98 V 32 L 737,25 Z',
  // S (800..972) — Matching heavy extended chamfered block S
  'M 825,0 H 966 L 972,6 V 25 H 835 L 828,32 V 45 L 835,52 H 947 L 972,77 V 105 L 947,130 H 806 L 800,124 V 105 H 937 L 944,98 V 84 L 937,77 H 825 L 800,52 V 25 Z'
];

export function getWordmarkDefs(prefix = 'wm') {
  return `
    <linearGradient id="${prefix}ChromeMain" x1="12%" y1="0%" x2="88%" y2="100%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="20%" stop-color="#DCE2EB"/>
      <stop offset="44%" stop-color="#767E8B"/>
      <stop offset="56%" stop-color="#F8FAFC"/>
      <stop offset="76%" stop-color="#9CA4B2"/>
      <stop offset="100%" stop-color="#E7ECF3"/>
    </linearGradient>
    <linearGradient id="${prefix}ChromeSheen" x1="0%" y1="0%" x2="100%" y2="30%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.95"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#B8C0CE" stop-opacity="0.72"/>
    </linearGradient>
  `;
}

/**
 * Renders the custom KHAOS vector wordmark inside an SVG <g>.
 * variant: 'chrome' | 'white' | 'outline' | 'silver'
 * subline: optional uppercase subtitle below wordmark (e.g. 'TECHNO COLLECTIVE')
 */
export function renderWordmarkGroup({
  x = 0,
  y = 0,
  width = 500,
  variant = 'chrome',
  align = 'left', // 'left' | 'center' | 'right'
  subline = '',
  sublineTracking = 14,
  sublineSize = 18,
  prefix = 'wm',
  opacity = 1
} = {}) {
  const scale = width / 972;
  let tx = x;
  if (align === 'center') tx = x - width / 2;
  else if (align === 'right') tx = x - width;

  let fillAttr = `url(#${prefix}ChromeMain)`;
  let strokeAttr = `url(#${prefix}ChromeSheen)`;
  let strokeWidthAttr = '1.1';

  if (variant === 'white') {
    fillAttr = '#FFFFFF';
    strokeAttr = 'none';
    strokeWidthAttr = '0';
  } else if (variant === 'silver') {
    fillAttr = '#CFD5DF';
    strokeAttr = 'none';
    strokeWidthAttr = '0';
  } else if (variant === 'outline') {
    fillAttr = 'none';
    strokeAttr = '#DCE2EB';
    strokeWidthAttr = '2.6';
  }

  const paths = WORDMARK_PATHS.map(
    (d) => `<path d="${d}" fill-rule="evenodd"/>`
  ).join('\n        ');

  const sublineMarkup = subline
    ? `<text x="486" y="176" text-anchor="middle" fill="#C9D0DA" font-family="Montserrat, Helvetica Neue, sans-serif" font-weight="300" font-size="${sublineSize / scale}" letter-spacing="${sublineTracking / scale}">${escapeXml(subline)}</text>`
    : '';

  return `
    <g id="layer-wordmark" opacity="${opacity}" transform="translate(${tx.toFixed(2)}, ${y.toFixed(2)}) scale(${scale.toFixed(6)})">
      <g fill="${fillAttr}" stroke="${strokeAttr}" stroke-width="${strokeWidthAttr}" stroke-linejoin="miter">
        ${paths}
      </g>
      ${sublineMarkup}
    </g>
  `;
}

export function buildStandaloneWordmarkSvg(variant = 'chrome', subline = 'TECHNO COLLECTIVE') {
  const height = subline ? 196 : 134;
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="-4 -4 980 ${height}" width="980" height="${height}">
  <defs>
    ${getWordmarkDefs('standalone')}
  </defs>
  ${renderWordmarkGroup({
    x: 0,
    y: 0,
    width: 972,
    variant,
    align: 'left',
    subline,
    sublineTracking: 16,
    sublineSize: 18,
    prefix: 'standalone'
  })}
</svg>
`;
}

export function escapeXml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}
