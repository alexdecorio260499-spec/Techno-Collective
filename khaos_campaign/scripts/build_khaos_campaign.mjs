#!/usr/bin/env node
/**
 * KHAOS COLLECTIVE — Editable SVG/HTML Campaign Builder & Headless Chrome PNG Exporter
 *
 * Generates:
 *   - 3 Standalone Vector KHAOS Wordmarks (assets/*.svg)
 *   - 5 Editable Master Templates (templates/Template_{A..E}_*.svg + .html)
 *   - 20 Individual Editable Layered Compositions (editable/svg/KHAOS_POST_01..20.svg + html)
 *   - 20 Final 1080x1350 PNG Exports (exports/png/KHAOS_01..20_*.png)
 *
 * Usage:
 *   node build_khaos_campaign.mjs                  # Build everything + export all 20 PNGs
 *   node build_khaos_campaign.mjs --post 01,11,13  # Rebuild & export specific posts after editing campaign_config.json
 *   node build_khaos_campaign.mjs --no-png         # Regenerate SVGs/HTMLs/templates only
 *   node build_khaos_campaign.mjs --from-svg 11    # Export PNG directly from an edited editable/svg/KHAOS_POST_11.svg
 */

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import {
  WORDMARK_PATHS,
  getWordmarkDefs,
  renderWordmarkGroup,
  buildStandaloneWordmarkSvg,
  escapeXml
} from './wordmark.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const CAMPAIGN_DIR = path.resolve(__dirname, '..');
const ROOT_DIR = path.resolve(CAMPAIGN_DIR, '..');

const CHROME_BIN = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const CONFIG_PATH = path.join(CAMPAIGN_DIR, 'data', 'campaign_config.json');

const DIRS = {
  assets: path.join(CAMPAIGN_DIR, 'assets'),
  templates: path.join(CAMPAIGN_DIR, 'templates'),
  editableSvg: path.join(CAMPAIGN_DIR, 'editable', 'svg'),
  editableHtml: path.join(CAMPAIGN_DIR, 'editable', 'html'),
  exportsPng: path.join(CAMPAIGN_DIR, 'exports', 'png'),
  docs: path.join(CAMPAIGN_DIR, 'docs'),
  overview: path.join(CAMPAIGN_DIR, 'overview')
};

for (const d of Object.values(DIRS)) {
  fs.mkdirSync(d, { recursive: true });
}

function getFontCss(relPrefix = '../../../public/fonts') {
  return `
    @font-face {
      font-family: 'KHAOS Display';
      font-style: normal;
      font-weight: 400;
      src: url('${relPrefix}/KHAOS-Display.ttf') format('truetype');
    }
    @font-face {
      font-family: 'Montserrat';
      font-style: normal;
      font-weight: 300;
      src: url('${relPrefix}/Montserrat-300.ttf') format('truetype');
    }
    @font-face {
      font-family: 'Montserrat';
      font-style: normal;
      font-weight: 400;
      src: url('${relPrefix}/Montserrat-400.ttf') format('truetype');
    }
    @font-face {
      font-family: 'Montserrat';
      font-style: normal;
      font-weight: 500;
      src: url('${relPrefix}/Montserrat-500.ttf') format('truetype');
    }
    @font-face {
      font-family: 'Montserrat';
      font-style: normal;
      font-weight: 600;
      src: url('${relPrefix}/Montserrat-600.ttf') format('truetype');
    }
  `;
}

function buildGradientDefs(prefix, scrims = []) {
  const parts = [
    getWordmarkDefs(prefix),
    `
    <linearGradient id="${prefix}DisplayChrome" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="35%" stop-color="#DDE3EC"/>
      <stop offset="68%" stop-color="#8B93A2"/>
      <stop offset="100%" stop-color="#EEF2F7"/>
    </linearGradient>
    <linearGradient id="${prefix}DisplaySilver" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="100%" stop-color="#AEB6C4"/>
    </linearGradient>
    `
  ];

  scrims.forEach((s, idx) => {
    const op = s.opacity ?? 0.65;
    const holdPct = s.hold ? `${Math.round(s.hold * 100)}%` : null;
    const midTop = holdPct ? `<stop offset="${holdPct}" stop-color="#000000" stop-opacity="${(op * 0.94).toFixed(2)}"/>` : `<stop offset="62%" stop-color="#000000" stop-opacity="${(op * 0.65).toFixed(2)}"/>`;
    const midBot = holdPct ? `<stop offset="${holdPct}" stop-color="#000000" stop-opacity="${(op * 0.94).toFixed(2)}"/>` : `<stop offset="60%" stop-color="#000000" stop-opacity="${(op * 0.65).toFixed(2)}"/>`;
    const midSide = holdPct ? `<stop offset="${holdPct}" stop-color="#000000" stop-opacity="${(op * 0.9).toFixed(2)}"/>` : `<stop offset="70%" stop-color="#000000" stop-opacity="${(op * 0.45).toFixed(2)}"/>`;
    if (s.type === 'top') {
      parts.push(`
      <linearGradient id="${prefix}Scrim${idx}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#000000" stop-opacity="${op}"/>
        ${midTop}
        <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
      </linearGradient>`);
    } else if (s.type === 'bottom') {
      parts.push(`
      <linearGradient id="${prefix}Scrim${idx}" x1="0" y1="1" x2="0" y2="0">
        <stop offset="0%" stop-color="#000000" stop-opacity="${op}"/>
        ${midBot}
        <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
      </linearGradient>`);
    } else if (s.type === 'left') {
      parts.push(`
      <linearGradient id="${prefix}Scrim${idx}" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#000000" stop-opacity="${op}"/>
        ${midSide}
        <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
      </linearGradient>`);
    } else if (s.type === 'right') {
      parts.push(`
      <linearGradient id="${prefix}Scrim${idx}" x1="1" y1="0" x2="0" y2="0">
        <stop offset="0%" stop-color="#000000" stop-opacity="${op}"/>
        ${midSide}
        <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
      </linearGradient>`);
    } else if (s.type === 'radial') {
      parts.push(`
      <radialGradient id="${prefix}Scrim${idx}" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#000000" stop-opacity="${op}"/>
        <stop offset="68%" stop-color="#000000" stop-opacity="${(op * 0.45).toFixed(2)}"/>
        <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
      </radialGradient>`);
    }
  });

  // Feather gradients for letterbox edges (solid 22% outer lip + smooth 44px fade eliminates 16:9 edge slivers)
  parts.push(`
    <linearGradient id="${prefix}LetterTopFeather" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#000000" stop-opacity="1"/>
      <stop offset="22%" stop-color="#000000" stop-opacity="1"/>
      <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="${prefix}LetterBotFeather" x1="0" y1="1" x2="0" y2="0">
      <stop offset="0%" stop-color="#000000" stop-opacity="1"/>
      <stop offset="22%" stop-color="#000000" stop-opacity="1"/>
      <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
    </linearGradient>
  `);

  return parts.join('\n');
}

function renderArtworkLayer(post, relRootPrefix = '../../..') {
  if (!post.artwork) {
    // Master template placeholder canvas
    return `
      <g id="layer-artwork" data-editable-slot="artwork">
        <rect x="0" y="0" width="1080" height="1350" fill="#07080A"/>
        <rect x="48" y="48" width="984" height="1254" fill="none" stroke="#22262E" stroke-width="1" stroke-dasharray="8 8"/>
        <text x="540" y="675" text-anchor="middle" fill="#3B424F" font-family="Montserrat, sans-serif" font-weight="300" font-size="18" letter-spacing="8">[ ARTWORK DROP ZONE — DO NOT STRETCH ]</text>
      </g>
    `;
  }

  const href = `${relRootPrefix}/${post.artwork}`;
  if (post.artworkFit === 'letterbox-center') {
    const ly = post.letterboxY ?? 374;
    const lh = post.letterboxH ?? 603;
    const lPar = post.letterboxPar || 'xMidYMid meet';
    return `
      <g id="layer-artwork" data-artwork="${escapeXml(post.artwork)}">
        <rect x="0" y="0" width="1080" height="1350" fill="#000000"/>
        <image href="${escapeXml(href)}" x="0" y="${ly}" width="1080" height="${lh}" preserveAspectRatio="${escapeXml(lPar)}"/>
        <rect x="0" y="${ly}" width="1080" height="44" fill="url(#p${post.id}LetterTopFeather)"/>
        <rect x="0" y="${ly + lh - 44}" width="1080" height="44" fill="url(#p${post.id}LetterBotFeather)"/>
      </g>
    `;
  }

  const par = post.artworkFit || 'xMidYMid slice';
  return `
    <g id="layer-artwork" data-artwork="${escapeXml(post.artwork)}">
      <rect x="0" y="0" width="1080" height="1350" fill="#000000"/>
      <image href="${escapeXml(href)}" x="0" y="0" width="1080" height="1350" preserveAspectRatio="${escapeXml(par)}"/>
    </g>
  `;
}

function renderScrimLayer(prefix, scrims = []) {
  if (!scrims.length) return '';
  const shapes = scrims.map((s, idx) => {
    const fill = `url(#${prefix}Scrim${idx})`;
    if (s.type === 'top') return `<rect x="0" y="0" width="1080" height="${s.height || 360}" fill="${fill}"/>`;
    if (s.type === 'bottom') {
      const h = s.height || 360;
      return `<rect x="0" y="${1350 - h}" width="1080" height="${h}" fill="${fill}"/>`;
    }
    if (s.type === 'left') return `<rect x="0" y="0" width="${s.width || 420}" height="1350" fill="${fill}"/>`;
    if (s.type === 'right') {
      const w = s.width || 420;
      return `<rect x="${1080 - w}" y="0" width="${w}" height="1350" fill="${fill}"/>`;
    }
    if (s.type === 'radial') {
      const r = s.r || 260;
      return `<circle cx="${s.cx || 540}" cy="${s.cy || 675}" r="${r}" fill="${fill}"/>`;
    }
    return '';
  });
  return `<g id="layer-scrim">${shapes.join('\n        ')}</g>`;
}

function renderCornerMicroLayer(post) {
  const tl = (post.cornerTL || ['KHAOS', 'COLLECTIVE'])
    .map(
      (line, i) =>
        `<text x="64" y="${64 + i * 21}" text-anchor="start" fill="#E6EBF3" font-family="Montserrat, Helvetica Neue, sans-serif" font-weight="${i === 0 ? 500 : 300}" font-size="14" letter-spacing="5">${escapeXml(line)}</text>`
    )
    .join('\n        ');

  const tr = (post.cornerTR || ['', ''])
    .filter(Boolean)
    .map(
      (line, i) =>
        `<text x="1016" y="${64 + i * 21}" text-anchor="end" fill="#C2CAD6" font-family="Montserrat, Helvetica Neue, sans-serif" font-weight="${i === 0 ? 400 : 300}" font-size="14" letter-spacing="5">${escapeXml(line)}</text>`
    )
    .join('\n        ');

  return `<g id="layer-micro-corners" data-editable-group="corners">${tl}\n        ${tr}</g>`;
}

function renderHudLayer(post) {
  const lines = (post.hairlines || []).map(
    (l) =>
      `<line x1="${l.x1}" y1="${l.y1}" x2="${l.x2}" y2="${l.y2}" stroke="#DDE3EC" stroke-opacity="${l.opacity ?? 0.3}" stroke-width="1"/>`
  );

  const cross = (post.crosshairs || []).map(([cx, cy]) => {
    const s = 9;
    return `<g stroke="#A8B0BE" stroke-opacity="0.65" stroke-width="1">
        <line x1="${cx - s}" y1="${cy}" x2="${cx + s}" y2="${cy}"/>
        <line x1="${cx}" y1="${cy - s}" x2="${cx}" y2="${cy + s}"/>
      </g>`;
  });

  const glitch = (post.glitchBars || []).map((g) => {
    return `<g opacity="0.72">
        <rect x="${g.x}" y="${g.y}" width="${g.w}" height="${g.h}" fill="#FFFFFF"/>
        <rect x="${g.x + 18}" y="${g.y + 4}" width="${Math.round(g.w * 0.58)}" height="${Math.max(1, g.h - 0.5)}" fill="#7D8594"/>
      </g>`;
  });

  return `<g id="layer-frame-hud">${[...lines, ...cross, ...glitch].join('\n        ')}</g>`;
}

function resolveAnchor(align) {
  if (align === 'center') return 'middle';
  if (align === 'right') return 'end';
  return 'start';
}

function resolveDisplayFill(prefix, fillMode) {
  if (fillMode === 'chrome') return `url(#${prefix}DisplayChrome)`;
  if (fillMode === 'silver') return `url(#${prefix}DisplaySilver)`;
  return '#FFFFFF';
}

function renderPrimaryDisplayLayer(prefix, post) {
  const nodes = [];
  if (post.splitDisplay) {
    const s = post.splitDisplay;
    const fill = resolveDisplayFill(prefix, s.fill || 'white');
    nodes.push(
      `<text data-field="split-left" x="${s.leftX}" y="${s.y}" text-anchor="end" fill="${fill}" font-family="KHAOS Display, sans-serif" font-weight="400" font-size="${s.size}" letter-spacing="3">${escapeXml(s.leftText)}</text>`,
      `<text data-field="split-right" x="${s.rightX}" y="${s.y}" text-anchor="start" fill="${fill}" font-family="KHAOS Display, sans-serif" font-weight="400" font-size="${s.size}" letter-spacing="3">${escapeXml(s.rightText)}</text>`
    );
  }

  if (post.displayLines && post.displayLines.length) {
    const st = post.displayStyle;
    const anchor = resolveAnchor(st.align);
    const fill = resolveDisplayFill(prefix, st.fill || 'white');
    post.displayLines.forEach((line, i) => {
      nodes.push(
        `<text data-field="display-line-${i + 1}" x="${st.x}" y="${st.y + i * st.lineHeight}" text-anchor="${anchor}" fill="${fill}" font-family="KHAOS Display, sans-serif" font-weight="400" font-size="${st.size}" letter-spacing="${st.tracking ?? 2}">${escapeXml(line)}</text>`
      );
    });
  }

  return nodes.length ? `<g id="layer-primary-display">${nodes.join('\n        ')}</g>` : '';
}

function renderSecondaryEditorialLayer(post) {
  if (!post.editorialLines || !post.editorialLines.length || !post.editorialStyle) return '';
  const st = post.editorialStyle;
  const anchor = resolveAnchor(st.align);
  const nodes = post.editorialLines.map(
    (line, i) =>
      `<text data-field="editorial-line-${i + 1}" x="${st.x}" y="${st.y + i * st.lineHeight}" text-anchor="${anchor}" fill="${st.color || '#E5E9F0'}" font-family="Montserrat, Helvetica Neue, sans-serif" font-weight="${st.weight ?? 300}" font-size="${st.size}" letter-spacing="${st.tracking ?? 8}">${escapeXml(line)}</text>`
  );
  return `<g id="layer-secondary-editorial">${nodes.join('\n        ')}</g>`;
}

function renderEditableDetailsLayer(post) {
  const nodes = [];

  if (post.techRows && post.techRows.length) {
    const baseY = post.techRowsY ?? 1060;
    const rowH = 38;
    post.techRows.forEach((row, idx) => {
      const ry = baseY + idx * rowH;
      nodes.push(
        `<line x1="64" y1="${ry - 18}" x2="1016" y2="${ry - 18}" stroke="#313640" stroke-width="1"/>`,
        `<text data-field="tech-label-${idx + 1}" x="64" y="${ry + 6}" text-anchor="start" fill="#8C95A4" font-family="Montserrat, Helvetica Neue, sans-serif" font-weight="400" font-size="14" letter-spacing="4.5">${escapeXml(row.label)}</text>`,
        `<text data-field="tech-value-${idx + 1}" x="1016" y="${ry + 6}" text-anchor="end" fill="#F2F5FA" font-family="Montserrat, Helvetica Neue, sans-serif" font-weight="400" font-size="15" letter-spacing="4">${escapeXml(row.value)}</text>`
      );
    });
    const lastY = baseY + (post.techRows.length - 1) * rowH + 22;
    nodes.push(`<line x1="64" y1="${lastY}" x2="1016" y2="${lastY}" stroke="#313640" stroke-width="1"/>`);
  }

  if (post.lineupGrid && post.lineupGrid.length) {
    const baseY = post.lineupGridY ?? 1020;
    post.lineupGrid.forEach((item, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const bx = col === 0 ? 64 : 556;
      const bw = 460;
      const by = baseY + row * 102;
      nodes.push(
        `<rect x="${bx}" y="${by}" width="${bw}" height="82" fill="#050608" fill-opacity="0.72" stroke="#363C47" stroke-width="1"/>`,
        `<text data-field="lineup-slot-${idx + 1}" x="${bx + 20}" y="${by + 27}" text-anchor="start" fill="#8A93A2" font-family="Montserrat, Helvetica Neue, sans-serif" font-weight="400" font-size="12" letter-spacing="4">${escapeXml(item.slot)}</text>`,
        `<text data-field="lineup-artist-${idx + 1}" x="${bx + 20}" y="${by + 61}" text-anchor="start" fill="#FFFFFF" font-family="KHAOS Display, sans-serif" font-weight="400" font-size="19" letter-spacing="1.5">${escapeXml(item.artist)}</text>`
      );
    });
  }

  if (post.detailsBlock && post.detailsBlock.items?.length) {
    const d = post.detailsBlock;
    const anchor = resolveAnchor(d.align);
    d.items.forEach((line, idx) => {
      nodes.push(
        `<text data-field="detail-${idx + 1}" x="${d.x}" y="${d.y + idx * 24}" text-anchor="${anchor}" fill="#AEB7C4" font-family="Montserrat, Helvetica Neue, sans-serif" font-weight="400" font-size="14" letter-spacing="4.5">${escapeXml(line)}</text>`
      );
    });
  }

  if (post.footerRight) {
    nodes.push(
      `<text data-field="footer-right" x="1016" y="1268" text-anchor="end" fill="#8B93A1" font-family="Montserrat, Helvetica Neue, sans-serif" font-weight="300" font-size="13" letter-spacing="4.5">${escapeXml(post.footerRight)}</text>`
    );
  }

  return nodes.length ? `<g id="layer-editable-details" data-editable-group="event-details">${nodes.join('\n        ')}</g>` : '';
}

function buildPostSvg(post, { relRootPrefix = '../../..', fontPrefix = '../../../public/fonts', includeXmlHeader = true } = {}) {
  const prefix = `p${post.id}`;
  const defs = buildGradientDefs(prefix, post.scrims || []);
  const wm = post.wordmark?.enabled
    ? renderWordmarkGroup({ ...post.wordmark, prefix })
    : '';

  const body = `
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 1080 1350" width="1080" height="1350" data-post-id="${escapeXml(post.id)}" data-template="${escapeXml(post.template)}">
  <defs>
    <style type="text/css"><![CDATA[
${getFontCss(fontPrefix)}
    ]]></style>
${defs}
  </defs>
  ${renderArtworkLayer(post, relRootPrefix)}
  ${renderScrimLayer(prefix, post.scrims || [])}
  ${renderHudLayer(post)}
  ${renderCornerMicroLayer(post)}
  ${wm}
  ${renderPrimaryDisplayLayer(prefix, post)}
  ${renderSecondaryEditorialLayer(post)}
  ${renderEditableDetailsLayer(post)}
</svg>
`.trim();

  return includeXmlHeader ? `<?xml version="1.0" encoding="UTF-8"?>\n${body}\n` : body;
}

function buildPostHtml(svgContent, title = 'KHAOS COLLECTIVE') {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=1080, initial-scale=1">
  <title>${escapeXml(title)}</title>
  <style>
    html, body {
      margin: 0;
      padding: 0;
      width: 1080px;
      height: 1350px;
      background: #000000;
      overflow: hidden;
    }
    svg {
      display: block;
      width: 1080px;
      height: 1350px;
    }
  </style>
</head>
<body>
${svgContent}
</body>
</html>
`;
}

function renderHtmlToPng(htmlPath, pngPath) {
  execFileSync(
    CHROME_BIN,
    [
      '--headless=new',
      '--allow-file-access-from-files',
      '--force-device-scale-factor=1',
      '--window-size=1080,1350',
      '--hide-scrollbars',
      '--virtual-time-budget=1200',
      `--screenshot=${pngPath}`,
      `file://${htmlPath}`
    ],
    { stdio: 'pipe' }
  );
}

const MASTER_TEMPLATES = [
    {
      filename: 'Template_A_Minimal_Editorial',
      post: {
        id: 'TemplateA',
        template: 'A',
        artwork: '',
        cornerTL: ['KHAOS', 'COLLECTIVE'],
        cornerTR: ['[PHASE / TAG]', 'MAURITIUS'],
        scrims: [{ type: 'bottom', height: 280, opacity: 0.45 }],
        wordmark: { enabled: true, variant: 'white', x: 64, y: 1226, width: 178, align: 'left', subline: '' },
        displayLines: [],
        editorialLines: ['[EDITORIAL LINE 01]', '[EDITORIAL LINE 02]', '[EDITORIAL LINE 03]'],
        editorialStyle: { x: 64, y: 580, size: 32, lineHeight: 46, tracking: 8, align: 'left', weight: 300, color: '#FFFFFF' },
        detailsBlock: { x: 64, y: 760, align: 'left', items: ['[SUB-SPEC / DATE TBC]'] },
        footerRight: '[TAG / INDEX]',
        crosshairs: [[64, 520], [1016, 1252]],
        hairlines: [{ x1: 64, y1: 734, x2: 290, y2: 734, opacity: 0.35 }],
        glitchBars: []
      }
    },
    {
      filename: 'Template_B_Oversized_Typography',
      post: {
        id: 'TemplateB',
        template: 'B',
        artwork: '',
        cornerTL: ['KHAOS', 'COLLECTIVE'],
        cornerTR: ['EDITION // TBC', 'MAURITIUS'],
        scrims: [{ type: 'top', height: 420, opacity: 0.55 }],
        wordmark: { enabled: true, variant: 'chrome', x: 540, y: 185, width: 780, align: 'center', subline: 'TECHNO COLLECTIVE', sublineSize: 18, sublineTracking: 16 },
        displayLines: ['[DISPLAY STATEMENT]'],
        displayStyle: { x: 540, y: 425, size: 54, lineHeight: 68, tracking: 4, align: 'center', fill: 'chrome' },
        editorialLines: ['[SUPPORTING SUBHEADLINE]'],
        editorialStyle: { x: 540, y: 492, size: 22, lineHeight: 32, tracking: 10, align: 'center', weight: 300, color: '#C9D0DA' },
        detailsBlock: { x: 64, y: 1258, align: 'left', items: ['[DATE TBC]  //  [VENUE / MAURITIUS]'] },
        footerRight: '4:5 // MASTER TEMPLATE B',
        crosshairs: [[64, 152], [1016, 152]],
        hairlines: [{ x1: 64, y1: 152, x2: 1016, y2: 152, opacity: 0.25 }],
        glitchBars: [{ x: 64, y: 1218, w: 220, h: 1.5 }]
      }
    },
    {
      filename: 'Template_C_Asymmetric_Layout',
      post: {
        id: 'TemplateC',
        template: 'C',
        artwork: '',
        cornerTL: ['KHAOS', 'COLLECTIVE'],
        cornerTR: ['ASYMMETRIC // C', 'MAURITIUS'],
        scrims: [{ type: 'left', width: 420, opacity: 0.45 }],
        wordmark: { enabled: true, variant: 'white', x: 1016, y: 1226, width: 176, align: 'right', subline: '' },
        displayLines: ['[HEADLINE', 'STACK]'],
        displayStyle: { x: 64, y: 245, size: 46, lineHeight: 60, tracking: 3, align: 'left', fill: 'white' },
        editorialLines: ['[OPPOSITE CORNER', 'EDITORIAL STATEMENT]'],
        editorialStyle: { x: 64, y: 1070, size: 22, lineHeight: 34, tracking: 8, align: 'left', weight: 300, color: '#D4DBE5' },
        detailsBlock: { x: 64, y: 1244, align: 'left', items: ['[EDITABLE METADATA // TBC]'] },
        footerRight: '',
        crosshairs: [[64, 180], [64, 1020]],
        hairlines: [{ x1: 64, y1: 392, x2: 340, y2: 392, opacity: 0.35 }],
        glitchBars: []
      }
    },
    {
      filename: 'Template_D_Central_Typography',
      post: {
        id: 'TemplateD',
        template: 'D',
        artwork: '',
        cornerTL: ['KHAOS', 'COLLECTIVE'],
        cornerTR: ['AXIS // D', 'MAURITIUS'],
        scrims: [{ type: 'radial', cx: 540, cy: 675, r: 290, opacity: 0.55 }],
        wordmark: { enabled: true, variant: 'chrome', x: 540, y: 548, width: 480, align: 'center', subline: 'TECHNO COLLECTIVE', sublineSize: 16, sublineTracking: 14 },
        displayLines: ['[CENTER STATEMENT]'],
        displayStyle: { x: 540, y: 745, size: 42, lineHeight: 54, tracking: 6, align: 'center', fill: 'white' },
        editorialLines: ['[DATE TBC]  ·  [VENUE / MAURITIUS]'],
        editorialStyle: { x: 540, y: 805, size: 18, lineHeight: 26, tracking: 8, align: 'center', weight: 300, color: '#C9D0DA' },
        detailsBlock: { x: 540, y: 1244, align: 'center', items: ['SYMMETRICAL RITUAL LOCKUP'] },
        footerRight: '',
        crosshairs: [[540, 460], [540, 880]],
        hairlines: [{ x1: 260, y1: 1188, x2: 820, y2: 1188, opacity: 0.25 }],
        glitchBars: []
      }
    },
    {
      filename: 'Template_E_Technical_Poster',
      post: {
        id: 'TemplateE',
        template: 'E',
        artwork: '',
        cornerTL: ['KHAOS', 'COLLECTIVE'],
        cornerTR: ['[DATE TBC]', '[VENUE TBC]'],
        scrims: [],
        wordmark: { enabled: true, variant: 'white', x: 1016, y: 244, width: 200, align: 'right', subline: '' },
        displayLines: ['[DOSSIER TITLE]'],
        displayStyle: { x: 64, y: 268, size: 52, lineHeight: 62, tracking: 3, align: 'left', fill: 'chrome' },
        editorialLines: ['[TECHNICAL SUB-HEADER / FREQUENCY]'],
        editorialStyle: { x: 64, y: 318, size: 17, lineHeight: 24, tracking: 6, align: 'left', weight: 400, color: '#9DA6B4' },
        lineupGrid: [
          { slot: '01 // HEADLINER', artist: '[ARTIST 01]' },
          { slot: '02 // GUEST', artist: '[ARTIST 02]' },
          { slot: '03 // LIVE / HYBRID', artist: '[ARTIST 03]' },
          { slot: '04 // RESIDENT', artist: '[ARTIST 04]' }
        ],
        lineupGridY: 1015,
        detailsBlock: { x: 64, y: 1268, align: 'left', items: ['DOORS: [XX:XX]  //  TICKETS: [TBC]'] },
        footerRight: 'TEMPLATE E // TECH SPEC',
        crosshairs: [[64, 360], [1016, 360], [64, 960], [1016, 960]],
        hairlines: [
          { x1: 64, y1: 360, x2: 1016, y2: 360, opacity: 0.35 },
          { x1: 64, y1: 960, x2: 1016, y2: 960, opacity: 0.35 }
        ],
        glitchBars: [{ x: 64, y: 204, w: 180, h: 1.5 }]
      }
    }
  ];

function buildMasterTemplates() {
  for (const t of MASTER_TEMPLATES) {
    const svgXml = buildPostSvg(t.post, {
      relRootPrefix: '../..',
      fontPrefix: '../../public/fonts',
      includeXmlHeader: true
    });
    const svgInline = buildPostSvg(t.post, {
      relRootPrefix: '../..',
      fontPrefix: '../../public/fonts',
      includeXmlHeader: false
    });
    const svgPath = path.join(DIRS.templates, `${t.filename}.svg`);
    const htmlPath = path.join(DIRS.templates, `${t.filename}.html`);
    fs.writeFileSync(svgPath, svgXml, 'utf8');
    fs.writeFileSync(htmlPath, buildPostHtml(svgInline, t.filename), 'utf8');
  }
  console.log(`Built 5 editable master templates in ${DIRS.templates}`);
}

function collectArtworkCatalog(cfg) {
  const seen = new Set();
  const list = [];

  for (const post of cfg.posts) {
    if (post.artwork && !seen.has(post.artwork)) {
      seen.add(post.artwork);
      list.push({
        path: post.artwork,
        label: `${post.id} · ${path.basename(post.artwork, '.jpg')} (${post.artworkDims || '896x1200'})`,
        dims: post.artworkDims || '',
        usedIn: post.id
      });
    }
  }
  return list;
}

function buildOverviewBundle(cfg) {
  const bundle = {
    generatedAt: new Date().toISOString(),
    campaign: cfg.campaign,
    posts: cfg.posts,
    masterTemplates: MASTER_TEMPLATES,
    wordmarkPaths: WORDMARK_PATHS,
    artworks: collectArtworkCatalog(cfg)
  };
  const outPath = path.join(DIRS.overview, 'campaign_data.js');
  const content = `/* Auto-generated by build_khaos_campaign.mjs — synced with data/campaign_config.json */\nwindow.KHAOS_CAMPAIGN_DATA = ${JSON.stringify(bundle, null, 2)};\n`;
  fs.writeFileSync(outPath, content, 'utf8');
  console.log(`Synced overview data bundle -> ${outPath}`);
}

function buildStandaloneWordmarks() {
  for (const variant of ['chrome', 'white', 'outline']) {
    const svg = buildStandaloneWordmarkSvg(variant, 'TECHNO COLLECTIVE');
    fs.writeFileSync(path.join(DIRS.assets, `khaos_wordmark_${variant}.svg`), svg, 'utf8');
  }
  console.log(`Built 3 standalone vector KHAOS wordmarks in ${DIRS.assets}`);
}

function main() {
  const args = process.argv.slice(2);
  const noPng = args.includes('--no-png');
  const postIdx = args.indexOf('--post');
  const onlyIds = postIdx !== -1 && args[postIdx + 1]
    ? new Set(args[postIdx + 1].split(',').map((s) => s.trim().padStart(2, '0')))
    : null;

  const fromSvgIdx = args.indexOf('--from-svg');
  if (fromSvgIdx !== -1 && args[fromSvgIdx + 1]) {
    const id = args[fromSvgIdx + 1].trim().padStart(2, '0');
    const cfg = JSON.parse(fs.readFileSync(CONFIG_PATH, 'utf8'));
    const post = cfg.posts.find((p) => p.id === id);
    if (!post) throw new Error(`Post ${id} not found in campaign_config.json`);
    const svgPath = path.join(DIRS.editableSvg, `KHAOS_POST_${id}.svg`);
    const svgRaw = fs.readFileSync(svgPath, 'utf8').replace(/^<\?xml[^>]*\?>\s*/i, '');
    const htmlPath = path.join(DIRS.editableHtml, `KHAOS_POST_${id}.html`);
    const pngPath = path.join(DIRS.exportsPng, `${post.slug}.png`);
    fs.writeFileSync(htmlPath, buildPostHtml(svgRaw, post.slug), 'utf8');
    renderHtmlToPng(htmlPath, pngPath);
    console.log(`Re-exported Post ${id} directly from edited SVG -> ${pngPath}`);
    return;
  }

  buildStandaloneWordmarks();
  buildMasterTemplates();

  const cfg = JSON.parse(fs.readFileSync(CONFIG_PATH, 'utf8'));
  buildOverviewBundle(cfg);
  if (args.includes('--overview-only')) {
    return;
  }
  const targetPosts = onlyIds
    ? cfg.posts.filter((p) => onlyIds.has(p.id))
    : cfg.posts;

  for (const post of targetPosts) {
    const svgXml = buildPostSvg(post, {
      relRootPrefix: '../../..',
      fontPrefix: '../../../public/fonts',
      includeXmlHeader: true
    });
    const svgInline = buildPostSvg(post, {
      relRootPrefix: '../../..',
      fontPrefix: '../../../public/fonts',
      includeXmlHeader: false
    });
    const svgPath = path.join(DIRS.editableSvg, `KHAOS_POST_${post.id}.svg`);
    const htmlPath = path.join(DIRS.editableHtml, `KHAOS_POST_${post.id}.html`);
    const pngPath = path.join(DIRS.exportsPng, `${post.slug}.png`);

    fs.writeFileSync(svgPath, svgXml, 'utf8');
    fs.writeFileSync(htmlPath, buildPostHtml(svgInline, post.slug), 'utf8');

    if (!noPng) {
      renderHtmlToPng(htmlPath, pngPath);
      console.log(`[OK] ${post.id} (${post.templateName}) -> ${path.basename(pngPath)}`);
    } else {
      console.log(`[SVG/HTML] ${post.id} (${post.templateName})`);
    }
  }
}

export { buildPostSvg, buildPostHtml, renderHtmlToPng };

if (process.argv[1] === __filename) {
  main();
}
