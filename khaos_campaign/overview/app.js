(() => {
  'use strict';

  const DATA = window.KHAOS_CAMPAIGN_DATA;
  if (!DATA || !Array.isArray(DATA.posts)) {
    document.getElementById('main-content').innerHTML =
      '<div class="empty-state">Missing campaign_data.js bundle. Run: node khaos_campaign/scripts/build_khaos_campaign.mjs --overview-only</div>';
    return;
  }

  const STORAGE_KEY = 'khaos_campaign_edits_v1';
  const WORDMARK_PATHS = DATA.wordmarkPaths || [];

  const PHASE_DESCRIPTIONS = {
    '01': 'Teasing / Intrigue — Abstract liquid chrome emergence & cryptic signal hooks',
    '02': 'Manifesto / Identity — Core collective philosophy & brutalist rhythm statements',
    '03': 'Event & Lineup Reveal — Chapter announcement, technical posters & 2×2 artist grid',
    '04': 'Countdown / Practical / Drop — Final tickets, protocol specs & tonight portal arrival'
  };

  const TEMPLATE_NOTES = {
    A: 'Minimal editorial void alignment with subtle top/bottom corner micro-signatures and clean lower badge.',
    B: 'Oversized hero typography pairing extended KHAOS chrome wordmark with custom KHAOS Display centerpiece.',
    C: 'Asymmetric sculptural balance opposing primary display stack against clean void pocket editorial.',
    D: 'Sacred symmetry radial portal framing logo + statement directly along focal axis.',
    E: 'Technical blueprint dossier framing 16:9 widescreen chrome sculptures with spec tables or 2×2 lineup.'
  };

  const state = {
    view: 'ig',
    phase: 'ALL',
    template: 'ALL',
    search: '',
    crop: '4:5',
    order: 'desc',
    showLabels: false,
    edits: loadEdits(),
    activePostId: null,
    activeTemplateFilename: null,
    stageMode: 'png'
  };

  const assetDataUrlCache = new Map();

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function escapeXml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&apos;');
  }

  function escapeHtml(str) {
    return escapeXml(str);
  }

  function loadEdits() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch {
      return {};
    }
  }

  function saveEdits() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.edits));
    } catch {
      // Ignore storage quota errors in restricted environments
    }
    updateTelemetry();
  }

  function isPostEdited(postId) {
    return Boolean(state.edits[postId]);
  }

  function getEffectivePost(postId) {
    const base = DATA.posts.find((p) => p.id === postId);
    if (!base) return null;
    if (!state.edits[postId]) return deepClone(base);
    return deepClone(state.edits[postId]);
  }

  function getHeadlinePreview(post) {
    if (post.splitDisplay) {
      return `${post.splitDisplay.left} ${post.splitDisplay.right}`.trim();
    }
    if (post.displayLines && post.displayLines.length) {
      return post.displayLines.join(' ');
    }
    if (post.editorialLines && post.editorialLines.length) {
      return post.editorialLines.join(' ');
    }
    return post.slug;
  }

  function getPostSearchText(post) {
    const parts = [
      post.id,
      post.slug,
      post.phaseName,
      post.template,
      post.templateName,
      post.artwork,
      ...(post.cornerTL || []),
      ...(post.cornerTR || []),
      ...(post.displayLines || []),
      ...(post.editorialLines || []),
      post.footerRight || '',
      post.detailsBlock?.items?.join(' ') || '',
      post.splitDisplay ? `${post.splitDisplay.left} ${post.splitDisplay.right}` : '',
      ...(post.techRows || []).map((r) => `${r.label} ${r.value}`),
      ...(post.lineupGrid || []).map((g) => `${g.slot} ${g.artist}`)
    ];
    return parts.join(' ').toLowerCase();
  }

  /* ---------- SVG RENDERER (PARITY WITH scripts/build_khaos_campaign.mjs) ---------- */

  function getFontCss(fontPrefix = '../../public/fonts', fontDataUrls = null) {
    if (fontDataUrls) {
      const entries = [
        { fam: 'KHAOS Display', w: 400, url: fontDataUrls['KHAOS-Display.ttf'] },
        { fam: 'Montserrat', w: 300, url: fontDataUrls['Montserrat-300.ttf'] },
        { fam: 'Montserrat', w: 400, url: fontDataUrls['Montserrat-400.ttf'] },
        { fam: 'Montserrat', w: 500, url: fontDataUrls['Montserrat-500.ttf'] },
        { fam: 'Montserrat', w: 600, url: fontDataUrls['Montserrat-600.ttf'] || fontDataUrls['Montserrat-500.ttf'] }
      ];
      return entries
        .filter((e) => Boolean(e.url))
        .map(
          (e) =>
            `@font-face { font-family: '${e.fam}'; font-style: normal; font-weight: ${e.w}; src: url('${e.url}') format('truetype'); }`
        )
        .join('\n');
    }
    return `
      @font-face { font-family: 'KHAOS Display'; font-style: normal; font-weight: 400; src: url('${fontPrefix}/KHAOS-Display.ttf') format('truetype'); }
      @font-face { font-family: 'Montserrat'; font-style: normal; font-weight: 300; src: url('${fontPrefix}/Montserrat-300.ttf') format('truetype'); }
      @font-face { font-family: 'Montserrat'; font-style: normal; font-weight: 400; src: url('${fontPrefix}/Montserrat-400.ttf') format('truetype'); }
      @font-face { font-family: 'Montserrat'; font-style: normal; font-weight: 500; src: url('${fontPrefix}/Montserrat-500.ttf') format('truetype'); }
      @font-face { font-family: 'Montserrat'; font-style: normal; font-weight: 600; src: url('${fontPrefix}/Montserrat-600.ttf') format('truetype'); }
    `;
  }

  function getWordmarkDefs(prefix) {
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

  function buildGradientDefs(prefix, scrims = [], scrimScale = 1) {
    const scrimDefs = scrims
      .map((s, idx) => {
        const op = Math.min(1, Math.max(0, (s.opacity ?? 0.65) * scrimScale));
        const holdStop = s.hold ? `<stop offset="${Math.round(s.hold * 100)}%" stop-color="#000000" stop-opacity="${(op * 0.94).toFixed(2)}"/>` : '';
        const midTop = holdStop || `<stop offset="62%" stop-color="#000000" stop-opacity="${(op * 0.65).toFixed(2)}"/>`;
        const midBot = holdStop || `<stop offset="60%" stop-color="#000000" stop-opacity="${(op * 0.65).toFixed(2)}"/>`;
        const midSide = holdStop || `<stop offset="60%" stop-color="#000000" stop-opacity="${(op * 0.6).toFixed(2)}"/>`;

        if (s.type === 'top') {
          return `<linearGradient id="${prefix}Scrim${idx}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#000000" stop-opacity="${op.toFixed(2)}"/>
            ${midTop}
            <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
          </linearGradient>`;
        }
        if (s.type === 'bottom') {
          return `<linearGradient id="${prefix}Scrim${idx}" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stop-color="#000000" stop-opacity="${op.toFixed(2)}"/>
            ${midBot}
            <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
          </linearGradient>`;
        }
        if (s.type === 'left') {
          return `<linearGradient id="${prefix}Scrim${idx}" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#000000" stop-opacity="${op.toFixed(2)}"/>
            ${midSide}
            <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
          </linearGradient>`;
        }
        if (s.type === 'right') {
          return `<linearGradient id="${prefix}Scrim${idx}" x1="1" y1="0" x2="0" y2="0">
            <stop offset="0%" stop-color="#000000" stop-opacity="${op.toFixed(2)}"/>
            ${midSide}
            <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
          </linearGradient>`;
        }
        if (s.type === 'radial') {
          return `<radialGradient id="${prefix}Scrim${idx}" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#000000" stop-opacity="${op.toFixed(2)}"/>
            <stop offset="55%" stop-color="#000000" stop-opacity="${(op * 0.7).toFixed(2)}"/>
            <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
          </radialGradient>`;
        }
        return '';
      })
      .join('\n');

    return `
      ${getWordmarkDefs(prefix)}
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
      ${scrimDefs}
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
    `;
  }

  function renderArtworkLayer(post, relRootPrefix, artworkHrefOverride = null) {
    if (!post.artwork) {
      return `
        <g id="layer-artwork" data-artwork="placeholder">
          <rect x="0" y="0" width="1080" height="1350" fill="#050506"/>
          <rect x="64" y="390" width="952" height="570" fill="#090A0D" stroke="#22262E" stroke-width="1" stroke-dasharray="6 6"/>
          <text x="540" y="668" text-anchor="middle" fill="#636B78" font-family="Montserrat, Helvetica Neue, sans-serif" font-weight="300" font-size="16" letter-spacing="5">[ ARTWORK PLACEHOLDER ZONE ]</text>
        </g>
      `;
    }
    const href = artworkHrefOverride || `${relRootPrefix}/${post.artwork}`;
    if (post.artworkFit === 'letterbox-center') {
      const ly = post.letterboxY ?? 374;
      const lh = post.letterboxH ?? 603;
      const feather = 44;
      return `
        <g id="layer-artwork" data-artwork="${escapeXml(post.artwork)}">
          <rect x="0" y="0" width="1080" height="1350" fill="#000000"/>
          <image href="${escapeXml(href)}" x="0" y="${ly}" width="1080" height="${lh}" preserveAspectRatio="xMidYMid meet"/>
          <rect x="0" y="${ly}" width="1080" height="${feather}" fill="url(#${post._svgPrefix}LetterTopFeather)"/>
          <rect x="0" y="${ly + lh - feather}" width="1080" height="${feather}" fill="url(#${post._svgPrefix}LetterBotFeather)"/>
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
    const rects = scrims
      .map((s, idx) => {
        if (s.type === 'top') return `<rect x="0" y="0" width="1080" height="${s.height}" fill="url(#${prefix}Scrim${idx})"/>`;
        if (s.type === 'bottom') return `<rect x="0" y="${1350 - s.height}" width="1080" height="${s.height}" fill="url(#${prefix}Scrim${idx})"/>`;
        if (s.type === 'left') return `<rect x="0" y="0" width="${s.width}" height="1350" fill="url(#${prefix}Scrim${idx})"/>`;
        if (s.type === 'right') return `<rect x="${1080 - s.width}" y="0" width="${s.width}" height="1350" fill="url(#${prefix}Scrim${idx})"/>`;
        if (s.type === 'radial') return `<circle cx="${s.cx}" cy="${s.cy}" r="${s.r}" fill="url(#${prefix}Scrim${idx})"/>`;
        return '';
      })
      .join('\n');
    return `<g id="layer-scrim">${rects}</g>`;
  }

  function renderHudLayer(post) {
    const parts = [];
    if (post.hairlines) {
      for (const h of post.hairlines) {
        parts.push(`<line x1="${h.x1}" y1="${h.y1}" x2="${h.x2}" y2="${h.y2}" stroke="#DDE3EC" stroke-opacity="${h.opacity ?? 0.3}" stroke-width="1"/>`);
      }
    }
    if (post.crosshairs) {
      for (const [cx, cy] of post.crosshairs) {
        parts.push(`<g stroke="#A8B0BE" stroke-opacity="0.65" stroke-width="1">
          <line x1="${cx - 9}" y1="${cy}" x2="${cx + 9}" y2="${cy}"/>
          <line x1="${cx}" y1="${cy - 9}" x2="${cx}" y2="${cy + 9}"/>
        </g>`);
      }
    }
    if (post.glitchBars) {
      for (const g of post.glitchBars) {
        parts.push(`<g opacity="0.72">
          <rect x="${g.x}" y="${g.y}" width="${g.w}" height="${g.h ?? 2}" fill="#FFFFFF"/>
          <rect x="${g.x + 18}" y="${g.y + 4}" width="${Math.round(g.w * 0.58)}" height="${Math.max(1, (g.h ?? 2) - 0.5)}" fill="#7D8594"/>
        </g>`);
      }
    }
    return parts.length ? `<g id="layer-frame-hud">${parts.join('\n')}</g>` : '';
  }

  function renderCornerMicroLayer(post) {
    const tl = post.cornerTL || ['KHAOS', 'COLLECTIVE'];
    const tr = post.cornerTR || ['', 'MAURITIUS'];
    return `<g id="layer-micro-corners" data-editable-group="corners">
      <text x="64" y="64" text-anchor="start" fill="#E6EBF3" font-family="Montserrat, Helvetica Neue, sans-serif" font-weight="500" font-size="14" letter-spacing="5">${escapeXml(tl[0] || '')}</text>
      <text x="64" y="85" text-anchor="start" fill="#E6EBF3" font-family="Montserrat, Helvetica Neue, sans-serif" font-weight="300" font-size="14" letter-spacing="5">${escapeXml(tl[1] || '')}</text>
      <text x="1016" y="64" text-anchor="end" fill="#C2CAD6" font-family="Montserrat, Helvetica Neue, sans-serif" font-weight="400" font-size="14" letter-spacing="5">${escapeXml(tr[0] || '')}</text>
      <text x="1016" y="85" text-anchor="end" fill="#C2CAD6" font-family="Montserrat, Helvetica Neue, sans-serif" font-weight="300" font-size="14" letter-spacing="5">${escapeXml(tr[1] || '')}</text>
    </g>`;
  }

  function renderWordmarkGroup(wm) {
    const width = wm.width || 500;
    const scale = width / 972;
    let tx = wm.x || 0;
    if (wm.align === 'center') tx -= width / 2;
    else if (wm.align === 'right') tx -= width;

    let fillAttr = `url(#${wm.prefix}ChromeMain)`;
    let strokeAttr = `url(#${wm.prefix}ChromeSheen)`;
    let strokeWidthAttr = '1.1';

    if (wm.variant === 'white') {
      fillAttr = '#FFFFFF';
      strokeAttr = 'none';
      strokeWidthAttr = '0';
    } else if (wm.variant === 'silver') {
      fillAttr = '#CFD5DF';
      strokeAttr = 'none';
      strokeWidthAttr = '0';
    } else if (wm.variant === 'outline') {
      fillAttr = 'none';
      strokeAttr = '#DCE2EB';
      strokeWidthAttr = '2.6';
    }

    const paths = WORDMARK_PATHS.map((d) => `<path d="${d}" fill-rule="evenodd"/>`).join('\n');
    const sublineMarkup = wm.subline
      ? `<text x="486" y="176" text-anchor="middle" fill="#C9D0DA" font-family="Montserrat, Helvetica Neue, sans-serif" font-weight="300" font-size="${(wm.sublineSize || 18) / scale}" letter-spacing="${(wm.sublineTracking ?? 14) / scale}">${escapeXml(wm.subline)}</text>`
      : '';

    return `<g id="layer-wordmark" opacity="${wm.opacity ?? 1}" transform="translate(${tx.toFixed(2)}, ${(wm.y || 0).toFixed(2)}) scale(${scale.toFixed(6)})">
      <g fill="${fillAttr}" stroke="${strokeAttr}" stroke-width="${strokeWidthAttr}" stroke-linejoin="miter">${paths}</g>
      ${sublineMarkup}
    </g>`;
  }

  function resolveAnchor(align = 'left') {
    if (align === 'center') return 'middle';
    if (align === 'right') return 'end';
    return 'start';
  }

  function resolveDisplayFill(prefix, fillMode = 'white') {
    if (fillMode === 'chrome') return `url(#${prefix}DisplayChrome)`;
    if (fillMode === 'silver') return `url(#${prefix}DisplaySilver)`;
    return fillMode;
  }

  function renderPrimaryDisplayLayer(prefix, post) {
    const nodes = [];
    if (post.splitDisplay) {
      const sd = post.splitDisplay;
      const fill = resolveDisplayFill(prefix, sd.fill || 'white');
      nodes.push(
        `<text data-field="split-left" x="${sd.leftX}" y="${sd.y}" text-anchor="end" fill="${fill}" font-family="KHAOS Display, sans-serif" font-weight="400" font-size="${sd.size}" letter-spacing="${sd.tracking ?? 3}">${escapeXml(sd.leftText ?? sd.left)}</text>`,
        `<text data-field="split-right" x="${sd.rightX}" y="${sd.y}" text-anchor="start" fill="${fill}" font-family="KHAOS Display, sans-serif" font-weight="400" font-size="${sd.size}" letter-spacing="${sd.tracking ?? 3}">${escapeXml(sd.rightText ?? sd.right)}</text>`
      );
    }
    if (post.displayLines && post.displayLines.length && post.displayStyle) {
      const st = post.displayStyle;
      const anchor = resolveAnchor(st.align);
      const fill = resolveDisplayFill(prefix, st.fill || 'white');
      post.displayLines.forEach((line, i) => {
        nodes.push(
          `<text data-field="display-line-${i + 1}" x="${st.x}" y="${st.y + i * st.lineHeight}" text-anchor="${anchor}" fill="${fill}" font-family="KHAOS Display, sans-serif" font-weight="400" font-size="${st.size}" letter-spacing="${st.tracking ?? 2}">${escapeXml(line)}</text>`
        );
      });
    }
    return nodes.length ? `<g id="layer-primary-display">${nodes.join('\n')}</g>` : '';
  }

  function renderSecondaryEditorialLayer(post) {
    if (!post.editorialLines || !post.editorialLines.length || !post.editorialStyle) return '';
    const st = post.editorialStyle;
    const anchor = resolveAnchor(st.align);
    const nodes = post.editorialLines.map(
      (line, i) =>
        `<text data-field="editorial-line-${i + 1}" x="${st.x}" y="${st.y + i * st.lineHeight}" text-anchor="${anchor}" fill="${st.color || '#E5E9F0'}" font-family="Montserrat, Helvetica Neue, sans-serif" font-weight="${st.weight ?? 300}" font-size="${st.size}" letter-spacing="${st.tracking ?? 8}">${escapeXml(line)}</text>`
    );
    return `<g id="layer-secondary-editorial">${nodes.join('\n')}</g>`;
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
        const by = baseY + row * 102;
        nodes.push(
          `<rect x="${bx}" y="${by}" width="460" height="82" fill="#050608" fill-opacity="0.72" stroke="#363C47" stroke-width="1"/>`,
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

    return nodes.length ? `<g id="layer-editable-details" data-editable-group="event-details">${nodes.join('\n')}</g>` : '';
  }

  function buildPostSvg(post, { prefix = 'live', relRootPrefix = '../..', fontPrefix = '../../public/fonts', includeXmlHeader = false, preserveAspectRatioAttr = '', fontDataUrls = null, artworkHrefOverride = null } = {}) {
    const scoped = { ...post, _svgPrefix: prefix };
    const defs = buildGradientDefs(prefix, scoped.scrims || [], scoped._scrimScale ?? 1);
    const wm = scoped.wordmark?.enabled ? renderWordmarkGroup({ ...scoped.wordmark, prefix }) : '';
    const parAttr = preserveAspectRatioAttr ? ` preserveAspectRatio="${escapeXml(preserveAspectRatioAttr)}"` : '';
    const styleBlock = fontDataUrls || includeXmlHeader
      ? `<style type="text/css"><![CDATA[\n${getFontCss(fontPrefix, fontDataUrls)}\n]]></style>`
      : '';

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 1080 1350"${includeXmlHeader ? ' width="1080" height="1350"' : ''}${parAttr} data-post-id="${escapeXml(scoped.id)}" data-template="${escapeXml(scoped.template)}">
      <defs>
        ${styleBlock}
        ${defs}
      </defs>
      ${renderArtworkLayer(scoped, relRootPrefix, artworkHrefOverride)}
      ${renderScrimLayer(prefix, scoped.scrims || [])}
      ${renderHudLayer(scoped)}
      ${renderCornerMicroLayer(scoped)}
      ${wm}
      ${renderPrimaryDisplayLayer(prefix, scoped)}
      ${renderSecondaryEditorialLayer(scoped)}
      ${renderEditableDetailsLayer(scoped)}
    </svg>`;

    return includeXmlHeader ? `<?xml version="1.0" encoding="UTF-8"?>\n${svg}\n` : svg;
  }

  /* ---------- RENDERING CAMPAIGN VIEWS ---------- */

  function getFilteredPosts() {
    const q = state.search.trim().toLowerCase();
    const list = DATA.posts
      .map((p) => getEffectivePost(p.id))
      .filter((p) => {
        if (state.phase !== 'ALL' && p.phase !== state.phase) return false;
        if (state.template !== 'ALL' && p.template !== state.template) return false;
        if (q && !getPostSearchText(p).includes(q)) return false;
        return true;
      });
    return state.order === 'desc' ? [...list].reverse() : list;
  }

  function renderPostThumbnailVisual(post, prefixKey) {
    if (isPostEdited(post.id)) {
      return buildPostSvg(post, {
        prefix: prefixKey,
        relRootPrefix: '../..',
        includeXmlHeader: false,
        preserveAspectRatioAttr: 'xMidYMid slice'
      });
    }
    return `<img class="post-card__img" src="../exports/png/${escapeHtml(post.slug)}.png" alt="Post ${escapeHtml(post.id)}: ${escapeHtml(getHeadlinePreview(post))}" loading="lazy" decoding="async">`;
  }

  function createPostCardElement(post, mode = 'ig') {
    const edited = isPostEdited(post.id);
    const article = document.createElement('article');
    article.className = 'post-card';
    article.dataset.postId = post.id;

    const headline = getHeadlinePreview(post);
    const stageHtml = renderPostThumbnailVisual(post, `${mode}${post.id}`);

    const metaHtml = mode === 'sequence'
      ? `<div class="post-card__meta">
          <div class="post-card__head">
            <span class="post-card__id">POST ${escapeHtml(post.id)}</span>
            <span class="post-card__template">TEMPLATE ${escapeHtml(post.template)}</span>
          </div>
          <h3 class="post-card__headline">${escapeHtml(headline)}</h3>
          <p class="post-card__note">${escapeHtml(post.phaseName)} · ${escapeHtml((post.artwork || '').split('/').pop())}</p>
          <div class="post-card__footer">
            <div class="post-card__actions">
              <button type="button" class="btn btn--sm" data-open-post="${escapeHtml(post.id)}">Customize</button>
              <a class="btn btn--sm btn--ghost" href="../editable/svg/KHAOS_POST_${escapeHtml(post.id)}.svg" download="KHAOS_POST_${escapeHtml(post.id)}.svg">SVG</a>
            </div>
            ${edited ? '<span class="chip chip--edited">Edited</span>' : ''}
          </div>
        </div>`
      : '';

    article.innerHTML = `
      <button type="button" class="post-card__trigger" data-open-post="${escapeHtml(post.id)}" aria-label="Inspect and customize Post ${escapeHtml(post.id)}: ${escapeHtml(headline)}">
        <div class="post-card__stage">
          ${stageHtml}
          <div class="post-card__overlay">
            <div class="overlay-row">
              <span class="chip">${escapeHtml(post.id)} · T-${escapeHtml(post.template)}</span>
              ${edited ? '<span class="chip chip--edited">EDITED</span>' : `<span class="chip">PH ${escapeHtml(post.phase)}</span>`}
            </div>
            <div class="overlay-row">
              <span class="chip">${escapeHtml(headline.slice(0, 28))}</span>
            </div>
          </div>
        </div>
      </button>
      ${metaHtml}
    `;

    return article;
  }

  function renderIgGrid() {
    const grid = document.getElementById('ig-grid');
    const posts = getFilteredPosts();
    document.getElementById('ig-visible-count').textContent = String(posts.length);

    if (!posts.length) {
      grid.innerHTML = '<div class="empty-state" style="grid-column: 1 / -1;">No campaign posts match the current filter.</div>';
      return;
    }

    const frag = document.createDocumentFragment();
    for (const post of posts) {
      frag.appendChild(createPostCardElement(post, 'ig'));
    }
    grid.replaceChildren(frag);
  }

  function renderSequenceView() {
    const container = document.getElementById('sequence-container');
    const filtered = getFilteredPosts();
    const chronological = [...filtered].sort((a, b) => Number(a.id) - Number(b.id));

    if (!chronological.length) {
      container.innerHTML = '<div class="empty-state">No campaign posts match the current filter.</div>';
      return;
    }

    const phases = ['01', '02', '03', '04'];
    const frag = document.createDocumentFragment();

    for (const ph of phases) {
      const items = chronological.filter((p) => p.phase === ph);
      if (!items.length) continue;

      const section = document.createElement('section');
      section.className = 'phase-section';
      section.innerHTML = `
        <div class="phase-header">
          <h2 class="phase-header__title">PHASE ${ph} // ${escapeHtml(items[0].phaseName)}</h2>
          <p class="phase-header__note">${escapeHtml(PHASE_DESCRIPTIONS[ph] || '')}</p>
        </div>
        <div class="feed-grid--sequence"></div>
      `;

      const grid = section.querySelector('.feed-grid--sequence');
      for (const post of items) {
        grid.appendChild(createPostCardElement(post, 'sequence'));
      }
      frag.appendChild(section);
    }
    container.replaceChildren(frag);
  }

  function renderMasterTemplates() {
    const grid = document.getElementById('templates-grid');
    const frag = document.createDocumentFragment();

    for (const tpl of DATA.masterTemplates) {
      const code = tpl.post.template;
      const card = document.createElement('article');
      card.className = 'template-card';
      const svgMarkup = buildPostSvg(tpl.post, {
        prefix: `tpl${code}`,
        relRootPrefix: '../..',
        includeXmlHeader: false
      });

      card.innerHTML = `
        <div class="template-card__stage">${svgMarkup}</div>
        <div class="template-card__body">
          <h3 class="template-card__title">${escapeHtml(tpl.filename.replace(/_/g, ' '))}</h3>
          <p class="template-card__desc">${escapeHtml(TEMPLATE_NOTES[code] || '')}</p>
          <div class="template-card__actions">
            <button type="button" class="btn btn--sm" data-open-template="${escapeHtml(tpl.filename)}">Inspect / Test Copy</button>
            <a class="btn btn--sm btn--ghost" href="../templates/${escapeHtml(tpl.filename)}.svg" download="${escapeHtml(tpl.filename)}.svg">Download .SVG</a>
          </div>
        </div>
      `;
      frag.appendChild(card);
    }
    grid.replaceChildren(frag);
  }

  function renderSpecsView() {
    const wmGrid = document.getElementById('wordmark-grid');
    const variants = [
      { id: 'chrome', label: 'Chrome Specular (Hero / Portal)' },
      { id: 'white', label: 'Pure White (Minimal Footer Badge)' },
      { id: 'outline', label: 'Wireframe Outline (Technical Overlay)' }
    ];

    wmGrid.innerHTML = variants
      .map((v) => {
        const preview = `
          <svg viewBox="-4 -4 980 196" width="320" height="64" aria-label="KHAOS ${escapeHtml(v.id)} wordmark">
            <defs>${getWordmarkDefs(`spec${v.id}`)}</defs>
            ${renderWordmarkGroup({ x: 0, y: 0, width: 972, variant: v.id, align: 'left', subline: 'TECHNO COLLECTIVE', sublineTracking: 16, sublineSize: 18, prefix: `spec${v.id}` })}
          </svg>
        `;
        return `
          <div class="wordmark-tile">
            <div class="wordmark-tile__preview">${preview}</div>
            <div class="wordmark-tile__foot">
              <span class="wordmark-tile__name">${escapeHtml(v.label)}</span>
              <a class="btn btn--sm" href="../assets/khaos_wordmark_${escapeHtml(v.id)}.svg" download="khaos_wordmark_${escapeHtml(v.id)}.svg">.SVG</a>
            </div>
          </div>
        `;
      })
      .join('');

    const swatchGrid = document.getElementById('swatch-grid');
    const palette = Object.entries(DATA.campaign.palette || {});
    swatchGrid.innerHTML = palette
      .map(
        ([name, hex]) => `
        <button type="button" class="swatch-btn" data-copy-hex="${escapeHtml(hex)}">
          <span class="swatch-btn__chip" style="background:${escapeHtml(hex)};"></span>
          <span class="swatch-btn__label">${escapeHtml(name.replace(/([A-Z])/g, ' $1'))}</span>
          <span class="swatch-btn__hex">${escapeHtml(hex)}</span>
        </button>
      `
      )
      .join('');
  }

  function renderActiveView() {
    if (state.view === 'ig') renderIgGrid();
    else if (state.view === 'sequence') renderSequenceView();
    else if (state.view === 'templates') renderMasterTemplates();
    else if (state.view === 'specs') renderSpecsView();
  }

  function updateTelemetry() {
    const editedCount = Object.keys(state.edits).length;
    document.getElementById('stat-edited').textContent = `${editedCount} MODIFIED`;
    document.getElementById('btn-reset-all').hidden = editedCount === 0;
  }

  /* ---------- POST INSPECTOR & LIVE CUSTOMIZER DIALOG ---------- */

  const inspectorDialog = document.getElementById('post-inspector');

  function getActiveInspectionObject() {
    if (state.activePostId) return getEffectivePost(state.activePostId);
    if (state.activeTemplateFilename) {
      const tpl = DATA.masterTemplates.find((t) => t.filename === state.activeTemplateFilename);
      return tpl ? deepClone(tpl.post) : null;
    }
    return null;
  }

  function saveInspectorObject(updated) {
    if (state.activePostId) {
      state.edits[state.activePostId] = deepClone(updated);
      saveEdits();
      renderActiveView();
    } else if (state.activeTemplateFilename) {
      const tpl = DATA.masterTemplates.find((t) => t.filename === state.activeTemplateFilename);
      if (tpl) tpl.post = deepClone(updated);
      if (state.view === 'templates') renderMasterTemplates();
    }
  }

  function renderStagePreview() {
    const post = getActiveInspectionObject();
    if (!post) return;

    const frame = document.getElementById('stage-frame');
    const canShowStatic = Boolean(state.activePostId && !isPostEdited(state.activePostId) && state.stageMode === 'png');

    document.getElementById('mode-static-btn').setAttribute('aria-pressed', String(canShowStatic));
    document.getElementById('mode-svg-btn').setAttribute('aria-pressed', String(!canShowStatic));

    if (canShowStatic) {
      frame.innerHTML = `<img src="../exports/png/${escapeHtml(post.slug)}.png" alt="Post ${escapeHtml(post.id)} final PNG export">`;
    } else {
      frame.innerHTML = buildPostSvg(post, {
        prefix: `inspector${post.id}`,
        relRootPrefix: '../..',
        includeXmlHeader: false
      });
    }
  }

  function populateInspectorForm() {
    const post = getActiveInspectionObject();
    if (!post) return;

    const form = document.getElementById('inspector-form');
    const fields = [];

    const tl = post.cornerTL || ['', ''];
    const tr = post.cornerTR || ['', ''];
    fields.push(`
      <div class="form-group">
        <h3 class="form-group__title">Corner Framing Signatures</h3>
        <div class="field-grid-2">
          <div class="field-row">
            <label class="field-label" for="inp-tl0">Top Left Line 1</label>
            <input class="field-input" id="inp-tl0" data-bind="cornerTL.0" value="${escapeHtml(tl[0] || '')}">
          </div>
          <div class="field-row">
            <label class="field-label" for="inp-tl1">Top Left Line 2</label>
            <input class="field-input" id="inp-tl1" data-bind="cornerTL.1" value="${escapeHtml(tl[1] || '')}">
          </div>
          <div class="field-row">
            <label class="field-label" for="inp-tr0">Top Right Line 1</label>
            <input class="field-input" id="inp-tr0" data-bind="cornerTR.0" value="${escapeHtml(tr[0] || '')}">
          </div>
          <div class="field-row">
            <label class="field-label" for="inp-tr1">Top Right Line 2</label>
            <input class="field-input" id="inp-tr1" data-bind="cornerTR.1" value="${escapeHtml(tr[1] || '')}">
          </div>
        </div>
      </div>
    `);

    if (post.splitDisplay) {
      fields.push(`
        <div class="form-group">
          <h3 class="form-group__title">Primary Split Display (KHAOS Display)</h3>
          <div class="field-grid-2">
            <div class="field-row">
              <label class="field-label" for="inp-split-l">Left Display Token</label>
              <input class="field-input" id="inp-split-l" data-bind="splitDisplay.left" value="${escapeHtml(post.splitDisplay.left)}">
            </div>
            <div class="field-row">
              <label class="field-label" for="inp-split-r">Right Display Token</label>
              <input class="field-input" id="inp-split-r" data-bind="splitDisplay.right" value="${escapeHtml(post.splitDisplay.right)}">
            </div>
          </div>
        </div>
      `);
    }

    if (post.displayLines && post.displayLines.length) {
      const inputs = post.displayLines
        .map(
          (line, idx) => `
          <div class="field-row">
            <label class="field-label" for="inp-disp-${idx}">Headline Line ${idx + 1}</label>
            <input class="field-input" id="inp-disp-${idx}" data-bind="displayLines.${idx}" value="${escapeHtml(line)}">
          </div>
        `
        )
        .join('');
      fields.push(`<div class="form-group"><h3 class="form-group__title">Primary Display Headlines (KHAOS Display)</h3>${inputs}</div>`);
    }

    if (post.editorialLines && post.editorialLines.length) {
      const inputs = post.editorialLines
        .map(
          (line, idx) => `
          <div class="field-row">
            <label class="field-label" for="inp-ed-${idx}">Editorial Line ${idx + 1}</label>
            <input class="field-input" id="inp-ed-${idx}" data-bind="editorialLines.${idx}" value="${escapeHtml(line)}">
          </div>
        `
        )
        .join('');
      fields.push(`<div class="form-group"><h3 class="form-group__title">Secondary Editorial Copy (Montserrat Light)</h3>${inputs}</div>`);
    }

    if (post.techRows && post.techRows.length) {
      const rowsHtml = post.techRows
        .map(
          (row, idx) => `
          <div class="field-grid-2">
            <div class="field-row">
              <label class="field-label" for="inp-trl-${idx}">Row ${idx + 1} Key</label>
              <input class="field-input" id="inp-trl-${idx}" data-bind="techRows.${idx}.label" value="${escapeHtml(row.label)}">
            </div>
            <div class="field-row">
              <label class="field-label" for="inp-trv-${idx}">Row ${idx + 1} Value</label>
              <input class="field-input" id="inp-trv-${idx}" data-bind="techRows.${idx}.value" value="${escapeHtml(row.value)}">
            </div>
          </div>
        `
        )
        .join('');
      fields.push(`<div class="form-group"><h3 class="form-group__title">Technical Table Rows</h3>${rowsHtml}</div>`);
    }

    if (post.lineupGrid && post.lineupGrid.length) {
      const gridHtml = post.lineupGrid
        .map(
          (item, idx) => `
          <div class="field-grid-2">
            <div class="field-row">
              <label class="field-label" for="inp-ls-${idx}">Card ${idx + 1} Slot</label>
              <input class="field-input" id="inp-ls-${idx}" data-bind="lineupGrid.${idx}.slot" value="${escapeHtml(item.slot)}">
            </div>
            <div class="field-row">
              <label class="field-label" for="inp-la-${idx}">Card ${idx + 1} Artist</label>
              <input class="field-input" id="inp-la-${idx}" data-bind="lineupGrid.${idx}.artist" value="${escapeHtml(item.artist)}">
            </div>
          </div>
        `
        )
        .join('');
      fields.push(`<div class="form-group"><h3 class="form-group__title">2×2 Lineup Artist Matrix</h3>${gridHtml}</div>`);
    }

    if ((post.detailsBlock && post.detailsBlock.items?.length) || post.footerRight !== undefined) {
      const detailInputs = (post.detailsBlock?.items || [])
        .map(
          (item, idx) => `
          <div class="field-row">
            <label class="field-label" for="inp-det-${idx}">Detail Line ${idx + 1}</label>
            <input class="field-input" id="inp-det-${idx}" data-bind="detailsBlock.items.${idx}" value="${escapeHtml(item)}">
          </div>
        `
        )
        .join('');
      const footerInput = `
        <div class="field-row">
          <label class="field-label" for="inp-foot">Footer Right Signature</label>
          <input class="field-input" id="inp-foot" data-bind="footerRight" value="${escapeHtml(post.footerRight || '')}">
        </div>
      `;
      fields.push(`<div class="form-group"><h3 class="form-group__title">Metadata &amp; Footer</h3>${detailInputs}${footerInput}</div>`);
    }

    const wm = post.wordmark || { enabled: false, variant: 'white', subline: '' };
    const wmVariant = wm.enabled ? (wm.variant || 'chrome') : 'off';
    const artworkOptions = [
      `<option value=""${!post.artwork ? ' selected' : ''}>[ None — Template Placeholder Frame ]</option>`,
      ...(DATA.artworks || []).map(
        (art) => `<option value="${escapeHtml(art.path)}"${post.artwork === art.path ? ' selected' : ''}>${escapeHtml(art.label)}</option>`
      )
    ].join('');

    fields.push(`
      <div class="form-group">
        <h3 class="form-group__title">Wordmark, Sculpture &amp; Scrim Atmosphere</h3>
        <div class="field-grid-2">
          <div class="field-row">
            <label class="field-label" for="inp-wm-var">KHAOS Wordmark Finish</label>
            <select class="field-select" id="inp-wm-var" data-special="wordmarkVariant">
              <option value="off"${wmVariant === 'off' ? ' selected' : ''}>Hidden</option>
              <option value="chrome"${wmVariant === 'chrome' ? ' selected' : ''}>Metallic Chrome</option>
              <option value="white"${wmVariant === 'white' ? ' selected' : ''}>Pure White</option>
              <option value="silver"${wmVariant === 'silver' ? ' selected' : ''}>Muted Silver</option>
              <option value="outline"${wmVariant === 'outline' ? ' selected' : ''}>Wireframe Outline</option>
            </select>
          </div>
          <div class="field-row">
            <label class="field-label" for="inp-wm-sub">Wordmark Subline</label>
            <input class="field-input" id="inp-wm-sub" data-special="wordmarkSubline" value="${escapeHtml(wm.subline || '')}" placeholder="e.g. TECHNO COLLECTIVE">
          </div>
        </div>
        <div class="field-row">
          <label class="field-label" for="inp-art">Liquid Chrome 3D Artwork</label>
          <select class="field-select" id="inp-art" data-bind="artwork">${artworkOptions}</select>
        </div>
        <div class="field-row">
          <label class="field-label" for="inp-scrim">Contrast Scrim Density (${Math.round((post._scrimScale ?? 1) * 100)}%)</label>
          <input type="range" id="inp-scrim" min="0.4" max="1.5" step="0.05" value="${post._scrimScale ?? 1}" data-special="scrimScale">
        </div>
      </div>
    `);

    form.innerHTML = fields.join('');
  }

  function applyFieldPath(target, dotPath, value) {
    const keys = dotPath.split('.');
    let cursor = target;
    for (let i = 0; i < keys.length - 1; i++) {
      const k = Number.isNaN(Number(keys[i])) ? keys[i] : Number(keys[i]);
      if (cursor[k] === undefined) cursor[k] = {};
      cursor = cursor[k];
    }
    const last = Number.isNaN(Number(keys[keys.length - 1])) ? keys[keys.length - 1] : Number(keys[keys.length - 1]);
    cursor[last] = value;
  }

  function updateInspectorHeader() {
    const obj = getActiveInspectionObject();
    if (!obj) return;
    if (state.activePostId) {
      document.getElementById('inspector-eyebrow').textContent = `POST ${obj.id} // PHASE ${obj.phase} · ${obj.templateName}`;
      document.getElementById('inspector-title').textContent = obj.slug;
      document.getElementById('btn-prev-post').hidden = false;
      document.getElementById('btn-next-post').hidden = false;
      document.getElementById('btn-reset-post').hidden = false;
      document.getElementById('mode-static-btn').hidden = false;
    } else {
      document.getElementById('inspector-eyebrow').textContent = `MASTER TEMPLATE // 1080 × 1350 VECTOR`;
      document.getElementById('inspector-title').textContent = state.activeTemplateFilename;
      document.getElementById('btn-prev-post').hidden = true;
      document.getElementById('btn-next-post').hidden = true;
      document.getElementById('btn-reset-post').hidden = true;
      document.getElementById('mode-static-btn').hidden = true;
    }
    document.getElementById('export-status').textContent = '';
  }

  function openInspector(postId) {
    state.activeTemplateFilename = null;
    state.activePostId = postId;
    state.stageMode = isPostEdited(postId) ? 'svg' : 'png';
    updateInspectorHeader();
    renderStagePreview();
    populateInspectorForm();
    if (!inspectorDialog.open) inspectorDialog.showModal();
  }

  function openTemplateInspector(filename) {
    state.activePostId = null;
    state.activeTemplateFilename = filename;
    state.stageMode = 'svg';
    updateInspectorHeader();
    renderStagePreview();
    populateInspectorForm();
    if (!inspectorDialog.open) inspectorDialog.showModal();
  }

  /* ---------- DOWNLOAD & RASTERIZATION HELPERS ---------- */

  function triggerBlobDownload(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  async function fetchAsDataUrl(relUrl) {
    if (assetDataUrlCache.has(relUrl)) return assetDataUrlCache.get(relUrl);
    const res = await fetch(relUrl);
    if (!res.ok) throw new Error(`HTTP ${res.status} for ${relUrl}`);
    const blob = await res.blob();
    const dataUrl = await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(reader.error);
      reader.readAsDataURL(blob);
    });
    assetDataUrlCache.set(relUrl, dataUrl);
    return dataUrl;
  }

  async function exportCurrentSvg() {
    const post = getActiveInspectionObject();
    if (!post) return;
    const status = document.getElementById('export-status');
    const relRootPrefix = state.activePostId ? '../../..' : '../..';
    const fontPrefix = state.activePostId ? '../../../public/fonts' : '../../public/fonts';
    const svg = buildPostSvg(post, {
      prefix: `exp${post.id}`,
      relRootPrefix,
      fontPrefix,
      includeXmlHeader: true
    });
    const fileBase = state.activePostId ? `${post.slug}${isPostEdited(post.id) ? '_CUSTOM' : ''}` : state.activeTemplateFilename;
    triggerBlobDownload(new Blob([svg], { type: 'image/svg+xml;charset=utf-8' }), `${fileBase}.svg`);
    status.textContent = `Downloaded ${fileBase}.svg`;
  }

  async function exportCurrentPng() {
    const post = getActiveInspectionObject();
    if (!post) return;
    const status = document.getElementById('export-status');

    if (state.activePostId && !isPostEdited(post.id)) {
      const pngUrl = `../exports/png/${post.slug}.png`;
      if (window.location.protocol === 'file:') {
        const a = document.createElement('a');
        a.href = pngUrl;
        a.download = `${post.slug}.png`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        status.textContent = `Triggered download for ${post.slug}.png`;
        return;
      }
      const res = await fetch(pngUrl);
      const blob = await res.blob();
      triggerBlobDownload(blob, `${post.slug}.png`);
      status.textContent = `Downloaded static 1080×1350 ${post.slug}.png`;
      return;
    }

    if (window.location.protocol === 'file:') {
      status.textContent =
        `Live canvas PNG export requires http://localhost (e.g. npx serve). Download .SVG above or paste JSON into campaign_config.json and run: node scripts/build_khaos_campaign.mjs --post ${post.id}`;
      return;
    }

    status.textContent = 'Embedding fonts & artwork and rasterizing 1080×1350 PNG…';
    try {
      const fontFiles = ['KHAOS-Display.ttf', 'Montserrat-300.ttf', 'Montserrat-400.ttf', 'Montserrat-500.ttf'];
      const fontDataUrls = {};
      await Promise.all(
        fontFiles.map(async (f) => {
          fontDataUrls[f] = await fetchAsDataUrl(`../../public/fonts/${f}`);
        })
      );
      const artDataUrl = post.artwork ? await fetchAsDataUrl(`../../${post.artwork}`) : null;
      const svg = buildPostSvg(post, {
        prefix: `png${post.id}`,
        includeXmlHeader: true,
        fontDataUrls,
        artworkHrefOverride: artDataUrl
      });

      const svgUrl = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml;charset=utf-8' }));
      const img = new Image();
      img.width = 1080;
      img.height = 1350;
      await new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = () => reject(new Error('SVG image rasterization failed'));
        img.src = svgUrl;
      });
      if (typeof img.decode === 'function') {
        await img.decode().catch(() => {});
      }

      const canvas = document.createElement('canvas');
      canvas.width = 1080;
      canvas.height = 1350;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, 1080, 1350);
      ctx.drawImage(img, 0, 0, 1080, 1350);
      URL.revokeObjectURL(svgUrl);

      const pngBlob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
      const filename = state.activePostId
        ? `${post.slug}_CUSTOM_1080x1350.png`
        : `${state.activeTemplateFilename}_1080x1350.png`;
      triggerBlobDownload(pngBlob, filename);
      status.textContent = `Exported ${filename} (1080×1350 px).`;
    } catch (err) {
      status.textContent = `PNG rasterization error: ${err.message}. Use Download .SVG or Copy Post JSON.`;
    }
  }

  /* ---------- BATCH FILL PLACEHOLDERS ---------- */

  function replacePlaceholdersDeep(obj, replacements) {
    if (typeof obj === 'string') {
      let out = obj;
      for (const [pattern, val] of replacements) {
        if (!val) continue;
        out = out.split(pattern).join(val);
      }
      return out;
    }
    if (Array.isArray(obj)) {
      return obj.map((item) => replacePlaceholdersDeep(item, replacements));
    }
    if (obj && typeof obj === 'object') {
      const next = {};
      for (const [k, v] of Object.entries(obj)) {
        next[k] = replacePlaceholdersDeep(v, replacements);
      }
      return next;
    }
    return obj;
  }

  /* ---------- DIALOG POLYFILL FALLBACKS (MODERN WEB GUIDANCE) ---------- */

  function setupDialogFallbacks() {
    const supportsClosedBy = 'closedBy' in HTMLDialogElement.prototype;
    const supportsInvokerCommands = 'commandForElement' in HTMLButtonElement.prototype;

    document.querySelectorAll('dialog.modal-dialog').forEach((dialog) => {
      dialog.addEventListener('close', () => {
        dialog.returnValue = '';
      });

      if (!supportsClosedBy) {
        let downOutside = false;
        dialog.addEventListener('pointerdown', (e) => {
          if (e.target !== dialog) {
            downOutside = false;
            return;
          }
          const r = dialog.getBoundingClientRect();
          downOutside =
            e.clientX < r.left ||
            e.clientX > r.right ||
            e.clientY < r.top ||
            e.clientY > r.bottom;
        });
        dialog.addEventListener('pointerup', (e) => {
          if (!downOutside || e.target !== dialog) return;
          const r = dialog.getBoundingClientRect();
          const upOutside =
            e.clientX < r.left ||
            e.clientX > r.right ||
            e.clientY < r.top ||
            e.clientY > r.bottom;
          downOutside = false;
          if (upOutside) dialog.close();
        });
      }
    });

    if (!supportsInvokerCommands) {
      document.addEventListener('click', (e) => {
        const btn = e.target.closest('button[commandfor][command]');
        if (!btn) return;
        const target = document.getElementById(btn.getAttribute('commandfor'));
        if (!target || typeof target.showModal !== 'function') return;
        const cmd = btn.getAttribute('command');
        if (cmd === 'show-modal' && !target.open) target.showModal();
        else if (cmd === 'close' && target.open) target.close();
      });
    }
  }

  /* ---------- EVENT WIRING ---------- */

  function bindEvents() {
    // View tabs
    document.querySelectorAll('[data-view]').forEach((tab) => {
      tab.addEventListener('click', () => {
        state.view = tab.dataset.view;
        document.querySelectorAll('[data-view]').forEach((t) => {
          t.setAttribute('aria-selected', String(t === tab));
        });
        document.getElementById('panel-ig').hidden = state.view !== 'ig';
        document.getElementById('panel-sequence').hidden = state.view !== 'sequence';
        document.getElementById('panel-templates').hidden = state.view !== 'templates';
        document.getElementById('panel-specs').hidden = state.view !== 'specs';

        const isPostView = state.view === 'ig' || state.view === 'sequence';
        document.getElementById('phase-filter-row').hidden = !isPostView;
        document.getElementById('search-wrapper').hidden = !isPostView;
        document.getElementById('ig-controls-row').hidden = state.view !== 'ig';

        renderActiveView();
      });
    });

    // Phase filter
    document.querySelectorAll('[data-phase]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.phase = btn.dataset.phase;
        document.querySelectorAll('[data-phase]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        renderActiveView();
      });
    });

    // Template filter
    document.querySelectorAll('[data-template]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.template = btn.dataset.template;
        document.querySelectorAll('[data-template]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        renderActiveView();
      });
    });

    // Search filter
    document.getElementById('post-search').addEventListener('input', (e) => {
      state.search = e.target.value;
      renderActiveView();
    });

    // IG crop ratio toggle
    const igShell = document.getElementById('ig-shell');
    document.querySelectorAll('[data-crop-btn]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.crop = btn.dataset.cropBtn;
        igShell.dataset.crop = state.crop;
        document.querySelectorAll('[data-crop-btn]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      });
    });

    // IG order toggle
    document.querySelectorAll('[data-order-btn]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.order = btn.dataset.orderBtn;
        document.querySelectorAll('[data-order-btn]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        renderActiveView();
      });
    });

    // Label toggle
    const labelBtn = document.getElementById('btn-toggle-labels');
    labelBtn.addEventListener('click', () => {
      state.showLabels = !state.showLabels;
      igShell.dataset.igLabels = String(state.showLabels);
      labelBtn.setAttribute('aria-pressed', String(state.showLabels));
    });

    // Reset all edits
    document.getElementById('btn-reset-all').addEventListener('click', () => {
      state.edits = {};
      saveEdits();
      renderActiveView();
    });

    // Delegated clicks for posts, templates, swatches
    document.getElementById('main-content').addEventListener('click', (e) => {
      const postTrigger = e.target.closest('[data-open-post]');
      if (postTrigger) {
        openInspector(postTrigger.dataset.openPost);
        return;
      }

      const tplTrigger = e.target.closest('[data-open-template]');
      if (tplTrigger) {
        openTemplateInspector(tplTrigger.dataset.openTemplate);
        return;
      }

      const swatch = e.target.closest('[data-copy-hex]');
      if (swatch) {
        const hex = swatch.dataset.copyHex;
        navigator.clipboard?.writeText(hex).catch(() => {});
        const hexSpan = swatch.querySelector('.swatch-btn__hex');
        const orig = hex;
        hexSpan.textContent = `${orig} · COPIED`;
        setTimeout(() => {
          hexSpan.textContent = orig;
        }, 1100);
      }
    });

    // Stage preview mode toggle
    document.getElementById('mode-static-btn').addEventListener('click', () => {
      state.stageMode = 'png';
      renderStagePreview();
    });
    document.getElementById('mode-svg-btn').addEventListener('click', () => {
      state.stageMode = 'svg';
      renderStagePreview();
    });

    // Prev / Next post navigation
    document.getElementById('btn-prev-post').addEventListener('click', () => {
      if (!state.activePostId) return;
      const list = getFilteredPosts();
      const pool = list.length ? list : DATA.posts;
      const idx = pool.findIndex((p) => p.id === state.activePostId);
      const nextIdx = (idx - 1 + pool.length) % pool.length;
      openInspector(pool[nextIdx].id);
    });
    document.getElementById('btn-next-post').addEventListener('click', () => {
      if (!state.activePostId) return;
      const list = getFilteredPosts();
      const pool = list.length ? list : DATA.posts;
      const idx = pool.findIndex((p) => p.id === state.activePostId);
      const nextIdx = (idx + 1) % pool.length;
      openInspector(pool[nextIdx].id);
    });

    // Reset current post
    document.getElementById('btn-reset-post').addEventListener('click', () => {
      if (!state.activePostId) return;
      delete state.edits[state.activePostId];
      saveEdits();
      state.stageMode = 'png';
      renderActiveView();
      renderStagePreview();
      populateInspectorForm();
      document.getElementById('export-status').textContent = `Post ${state.activePostId} restored to campaign defaults.`;
    });

    // Live edit handler inside Inspector Form
    const handleInspectorChange = (e) => {
      const el = e.target;
      if (!el || (!el.dataset.bind && !el.dataset.special)) return;
      const obj = getActiveInspectionObject();
      if (!obj) return;

      if (el.dataset.bind) {
        applyFieldPath(obj, el.dataset.bind, el.value);
      } else if (el.dataset.special === 'wordmarkVariant') {
        if (!obj.wordmark) obj.wordmark = { enabled: true, variant: 'white', x: 64, y: 1226, width: 180, align: 'left', subline: '' };
        if (el.value === 'off') {
          obj.wordmark.enabled = false;
        } else {
          obj.wordmark.enabled = true;
          obj.wordmark.variant = el.value;
        }
      } else if (el.dataset.special === 'wordmarkSubline') {
        if (!obj.wordmark) obj.wordmark = { enabled: true, variant: 'white', x: 64, y: 1226, width: 180, align: 'left', subline: '' };
        obj.wordmark.subline = el.value;
      } else if (el.dataset.special === 'scrimScale') {
        obj._scrimScale = Number(el.value);
        const label = document.querySelector('label[for="inp-scrim"]');
        if (label) label.textContent = `Contrast Scrim Density (${Math.round(obj._scrimScale * 100)}%)`;
      }

      state.stageMode = 'svg';
      saveInspectorObject(obj);
      renderStagePreview();
    };

    const form = document.getElementById('inspector-form');
    form.addEventListener('input', handleInspectorChange);
    form.addEventListener('change', handleInspectorChange);

    // Export actions
    document.getElementById('btn-download-svg').addEventListener('click', exportCurrentSvg);
    document.getElementById('btn-download-png').addEventListener('click', exportCurrentPng);
    document.getElementById('btn-copy-json').addEventListener('click', () => {
      const obj = getActiveInspectionObject();
      if (!obj) return;
      const cleaned = deepClone(obj);
      delete cleaned._scrimScale;
      const json = JSON.stringify(cleaned, null, 2);
      navigator.clipboard?.writeText(json).then(
        () => {
          document.getElementById('export-status').textContent = `Copied Post ${obj.id} JSON snippet to clipboard.`;
        },
        () => {
          document.getElementById('export-status').textContent = 'Clipboard permission denied; copy from DevTools console or serve locally.';
        }
      );
    });

    // Batch Fill Form
    document.getElementById('batch-fill-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const val = (name) => String(fd.get(name) || '').trim();

      const replacements = [
        ['[DATE TBC]', val('date')],
        ['[DATE / COUNTDOWN]', val('date')],
        ['[YEAR TBC]', val('date')],
        ['[T-MINUS TBC]', val('date')],
        ['[VENUE TBC]', val('venue')],
        ['[VENUE / MAURITIUS]', val('venue')],
        ['[SECRET VENUE — MAURITIUS]', val('venue')],
        ['[DOORS: XX:XX — LATE]', val('doors')],
        ['[DOORS: XX:XX]', val('doors')],
        ['[TIME TBC]', val('doors')],
        ['[TICKETS: TBC]', val('tickets')],
        ['[TICKET STATUS: TBC]', val('tickets')],
        ['[RELEASE TBC]', val('tickets')],
        ['[PHASE / LINK IN BIO TBC]', val('tickets')],
        ['[CURRENCY / TIER TBC]', val('price')],
        ['[EDITION TITLE]', val('edition')],
        ['EDITION [01]', val('edition')],
        ['[ARTIST 01]', val('artist1')],
        ['[HEADLINER // INTERNATIONAL]', val('artist1')],
        ['[ARTIST 02]', val('artist2')],
        ['[ARTIST 03]', val('artist3')],
        ['[ARTIST 04]', val('artist4')]
      ].filter(([, v]) => Boolean(v));

      if (!replacements.length) {
        document.getElementById('batch-fill-status').textContent = 'Enter at least one field above before applying.';
        return;
      }

      let updatedCount = 0;
      for (const basePost of DATA.posts) {
        const before = getEffectivePost(basePost.id);
        const after = replacePlaceholdersDeep(before, replacements);
        if (JSON.stringify(before) !== JSON.stringify(after)) {
          state.edits[basePost.id] = after;
          updatedCount++;
        }
      }

      saveEdits();
      renderActiveView();
      document.getElementById('batch-fill-status').textContent =
        `Applied across ${updatedCount} posts. All grids and live SVG exports reflect your changes.`;
    });

    document.getElementById('btn-copy-full-config').addEventListener('click', () => {
      const full = {
        campaign: DATA.campaign,
        posts: DATA.posts.map((p) => {
          const eff = getEffectivePost(p.id);
          delete eff._scrimScale;
          return eff;
        })
      };
      navigator.clipboard?.writeText(JSON.stringify(full, null, 2)).then(
        () => {
          document.getElementById('batch-fill-status').textContent =
            'Copied full campaign_config.json to clipboard. Save over khaos_campaign/data/campaign_config.json and run build_khaos_campaign.mjs.';
        },
        () => {
          document.getElementById('batch-fill-status').textContent = 'Clipboard permission denied.';
        }
      );
    });
  }

  setupDialogFallbacks();
  bindEvents();
  updateTelemetry();
  renderActiveView();
})();
