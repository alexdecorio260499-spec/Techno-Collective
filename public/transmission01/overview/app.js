(() => {
  'use strict';

  const DATA = window.KHAOS_T01_DATA;
  if (!DATA || !Array.isArray(DATA.posts)) {
    document.getElementById('main-content').innerHTML =
      '<div style="padding:3rem;text-align:center;color:#999;">Missing campaign_data.js. Run: node scripts/build_transmission_01_visuals.mjs</div>';
    return;
  }

  const STORAGE_KEY = 'khaos_t01_edits_v4';
  const SPRINT_KEY = 'khaos_t01_sprint_checks_v1';
  const ARCHIVED_KEY = 'khaos_t01_archived_v1';
  const DELETED_KEY = 'khaos_t01_deleted_v1';
  const EDITION_ID = DATA.campaign.id || 'edition_khaos_transmission_01';
  const ASSET_VER = encodeURIComponent(DATA.generatedAt || 'v4');
  const WORDMARK_PATHS = DATA.wordmarkPaths || [];
  const EDITION_POSTS_URL = `/campaign/editions/${EDITION_ID}/posts`;
  DATA.archivedPosts = Array.isArray(DATA.archivedPosts) ? DATA.archivedPosts : [];

  const STORY_PRESETS = [
    { label: '72H TO GO', lines: ['72 HOURS', 'TO GO.'], ed: ['SIX PERFORMANCES · EIGHT HOURS · ONE DANCEFLOOR', 'ADVANCE PASSES ONLY · NO DOOR SALES'] },
    { label: '48H TO GO', lines: ['48 HOURS', 'TO GO.'], ed: ['SECRET INDUSTRIAL VENUE · WOLMAR, MAURITIUS', 'FINAL ADVANCE PASSES AVAILABLE'] },
    { label: '24H TO GO', lines: ['24 HOURS', 'TO GO.'], ed: ['COORDINATES DISPATCHED TOMORROW TO TICKET HOLDERS', 'NO DOOR SALES · ADVANCE PASSES ONLY'] },
    { label: 'TONIGHT', lines: ['TONIGHT.'], ed: ['KHAOS — TRANSMISSION 01 · DOORS 22:00 [TO CONFIRM]', 'COME WITH OPEN MINDS. LEAVE WITH RESONANCE.'] },
    { label: 'PASSES OPEN', lines: ['ADVANCE', 'PASSES LIVE.'], ed: ['STRICTLY LIMITED ~150–200 CAPACITY', 'FRIDAY 12 MARCH 2027 · WOLMAR · MAURITIUS'] }
  ];

  const FONT_STYLES = {
    architectural: { label: '00 · KHAOS Architectural (Default)', family: 'KHAOS Display, sans-serif', weight: 400, scale: 1.0 },
    displacement_bold: { label: '★ Concept B · KHAOS Displacement Bold', family: 'KHAOS Displacement, sans-serif', weight: 700, scale: 0.98 },
    displacement_regular: { label: 'Concept B · KHAOS Displacement Regular', family: 'KHAOS Displacement, sans-serif', weight: 400, scale: 0.98 },
    monolith_bold: { label: 'Concept A · KHAOS Monolith Grotesk Bold', family: 'KHAOS Monolith Grotesk, sans-serif', weight: 700, scale: 1.18 },
    monolith_regular: { label: 'Concept A · KHAOS Monolith Grotesk Regular', family: 'KHAOS Monolith Grotesk, sans-serif', weight: 400, scale: 1.18 },
    frequency_bold: { label: 'Concept C · KHAOS Frequency Bold', family: 'KHAOS Frequency, sans-serif', weight: 700, scale: 0.84 },
    frequency_regular: { label: 'Concept C · KHAOS Frequency Regular', family: 'KHAOS Frequency, sans-serif', weight: 400, scale: 0.84 },
    monolith: { label: '01 · KHAOS Monolith (Ultra-Condensed)', family: 'KHAOS Monolith, sans-serif', weight: 400, scale: 1.14 },
    fracture: { label: '02 · KHAOS Fracture (Seismic Split)', family: 'KHAOS Fracture, sans-serif', weight: 400, scale: 0.94 },
    liquidblade: { label: '03 · KHAOS Liquid Blade (Couture)', family: 'KHAOS Liquid Blade, sans-serif', weight: 400, scale: 1.02 },
    signal: { label: '04 · KHAOS Signal (Modular Stencil)', family: 'KHAOS Signal, sans-serif', weight: 400, scale: 0.86 },
    vortex: { label: '05 · KHAOS Vortex (14° Kinetic)', family: 'KHAOS Vortex, sans-serif', weight: 400, scale: 0.96 },
    brutalist: { label: 'Ref · Brutalist Heavy Sans (Inter)', family: 'Inter, Helvetica Neue, sans-serif', weight: 800, scale: 1.04 },
    underground: { label: 'Ref · Underground Extended (Michroma)', family: 'Michroma, sans-serif', weight: 400, scale: 0.86 }
  };

  const state = {
    view: 'ig',
    phase: 'ALL',
    vtype: 'ALL',
    search: '',
    crop: '4:5',
    order: 'desc',
    djStyle: 'photo-frame-both', // 'photo-frame-both' (Symmetrical Chrome Frame) | 'photo-clean' (Clean Full-Bleed Zero Chrome)
    globalFont: 'architectural',
    showLabels: false,
    edits: loadJson(STORAGE_KEY, {}),
    sprintChecks: loadJson(SPRINT_KEY, {}),
    localArchivedIds: loadJson(ARCHIVED_KEY, []),
    localDeletedIds: loadJson(DELETED_KEY, []),
    activePostId: null,
    activeTemplateId: null,
    activeSlideIndex: 0,
    stageMode: 'svg'
  };

  const assetDataUrlCache = new Map();

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJson(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {
      // ignore storage quota
    }
  }

  function escapeXml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&apos;');
  }
  const esc = escapeXml;

  function isPostEdited(id) {
    return Boolean(state.edits[id]);
  }

  function getEffectivePost(id) {
    const base = DATA.posts.find((p) => p.id === id);
    if (!base) return null;
    const obj = deepClone(state.edits[id] || base);
    if (!state.edits[id] && (obj.canvasMode === 'photo-frame-both' || obj.canvasMode === 'photo-clean')) {
      obj.canvasMode = state.djStyle;
    }
    if (!state.edits[id] && state.globalFont && state.globalFont !== 'architectural') {
      obj.fontStyle = state.globalFont;
    }
    return obj;
  }

  function getEffectiveTemplate(tplId) {
    const tpl = DATA.masterTemplates.find((t) => t.id === tplId);
    if (!tpl) return null;
    const key = `TPL_${tplId}`;
    return deepClone(state.edits[key] || tpl.post);
  }

  function saveEdits() {
    saveJson(STORAGE_KEY, state.edits);
    updateTelemetry();
  }

  function sortPostsById(list) {
    return [...list].sort((a, b) => (parseInt(a.id, 10) || 0) - (parseInt(b.id, 10) || 0));
  }

  function getActivePostsRaw() {
    const delSet = new Set(state.localDeletedIds || []);
    const archSet = new Set(state.localArchivedIds || []);
    return DATA.posts.filter((p) => !delSet.has(p.id) && !archSet.has(p.id));
  }

  function getArchivedPostsRaw() {
    const delSet = new Set(state.localDeletedIds || []);
    const archSet = new Set(state.localArchivedIds || []);
    const serverArch = (DATA.archivedPosts || []).filter((p) => !delSet.has(p.id));
    const localArch = DATA.posts
      .filter((p) => archSet.has(p.id) && !delSet.has(p.id) && !serverArch.some((s) => s.id === p.id))
      .map((p) => ({ ...p, archived: true }));
    return sortPostsById([...serverArch, ...localArch]);
  }

  function updateTelemetry() {
    const count = Object.keys(state.edits).length;
    const activeCount = getActivePostsRaw().length;
    const archCount = getArchivedPostsRaw().length;
    document.getElementById('stat-edited').textContent = `${count} MODIFIED`;
    document.getElementById('stat-posts').textContent = `${activeCount} MAIN${archCount ? ` · ${archCount} ARCHIVED` : ''} + 5 SUPPORTING`;
    document.getElementById('tab-ig').textContent = `01 IG Feed Grid (${activeCount})`;
    document.getElementById('tab-sequence').textContent = `04 Sequence (${activeCount}+5)`;
    const allPhaseBtn = document.querySelector('[data-phase="ALL"]');
    if (allPhaseBtn) allPhaseBtn.textContent = `All (${activeCount})`;
    document.getElementById('btn-reset-all').hidden = count === 0;
  }

  async function archivePost(postId, { skipConfirm = false } = {}) {
    const pid = String(postId).padStart(2, '0');
    const post = getActivePostsRaw().find((p) => p.id === pid);
    if (!post) return false;
    if (!skipConfirm) {
      const ok = confirm(`Archive Post ${post.id} — "${post.title}"?\n\nThis removes it completely from the active IG feed and moves it into the Archived Posts drawer (restorable anytime).`);
      if (!ok) return false;
    }

    try {
      const res = await fetch(`/api/campaign/editions/${encodeURIComponent(EDITION_ID)}/posts/${encodeURIComponent(pid)}/archive`, { method: 'POST' });
      const ct = res.headers.get('content-type') || '';
      if (!res.ok || !ct.includes('application/json')) throw new Error('STATIC_FALLBACK');
      const idx = DATA.posts.findIndex((p) => p.id === pid);
      if (idx !== -1) {
        const [moved] = DATA.posts.splice(idx, 1);
        moved.archived = true;
        moved.archivedAt = new Date().toISOString();
        DATA.archivedPosts = sortPostsById([...DATA.archivedPosts.filter((p) => p.id !== pid), moved]);
      }
    } catch {
      if (!state.localArchivedIds.includes(pid)) {
        state.localArchivedIds.push(pid);
        saveJson(ARCHIVED_KEY, state.localArchivedIds);
      }
    }

    if (inspectorDialog.open && state.activePostId === pid) inspectorDialog.close();
    updateTelemetry();
    renderActiveView();
    return true;
  }

  async function restorePost(postId) {
    const pid = String(postId).padStart(2, '0');
    const post = getArchivedPostsRaw().find((p) => p.id === pid);
    if (!post) return false;

    try {
      const res = await fetch(`/api/campaign/editions/${encodeURIComponent(EDITION_ID)}/posts/${encodeURIComponent(pid)}/restore`, { method: 'POST' });
      const ct = res.headers.get('content-type') || '';
      if (!res.ok || !ct.includes('application/json')) throw new Error('STATIC_FALLBACK');
      const idx = DATA.archivedPosts.findIndex((p) => p.id === pid);
      if (idx !== -1) {
        const [restored] = DATA.archivedPosts.splice(idx, 1);
        delete restored.archived;
        delete restored.archivedAt;
        DATA.posts = sortPostsById([...DATA.posts.filter((p) => p.id !== pid), restored]);
      }
    } catch {
      // static fallback handled below
    }
    state.localArchivedIds = (state.localArchivedIds || []).filter((id) => id !== pid);
    saveJson(ARCHIVED_KEY, state.localArchivedIds);

    updateTelemetry();
    renderActiveView();
    return true;
  }

  async function deletePost(postId, { skipConfirm = false } = {}) {
    const pid = String(postId).padStart(2, '0');
    const post = [...getActivePostsRaw(), ...getArchivedPostsRaw()].find((p) => p.id === pid);
    if (!post) return false;
    if (!skipConfirm) {
      const ok = confirm(`PERMANENTLY DELETE Post ${post.id} — "${post.title}"?\n\nThis completely deletes the post entry and removes its rendered files (.jpg, .png, .svg) from disk. This cannot be undone.`);
      if (!ok) return false;
    }

    try {
      const res = await fetch(`/api/campaign/editions/${encodeURIComponent(EDITION_ID)}/posts/${encodeURIComponent(pid)}`, { method: 'DELETE' });
      const ct = res.headers.get('content-type') || '';
      if (!res.ok || !ct.includes('application/json')) throw new Error('STATIC_FALLBACK');
      DATA.posts = DATA.posts.filter((p) => p.id !== pid);
      DATA.archivedPosts = DATA.archivedPosts.filter((p) => p.id !== pid);
    } catch {
      if (!state.localDeletedIds.includes(pid)) {
        state.localDeletedIds.push(pid);
        saveJson(DELETED_KEY, state.localDeletedIds);
      }
    }
    state.localArchivedIds = (state.localArchivedIds || []).filter((id) => id !== pid);
    saveJson(ARCHIVED_KEY, state.localArchivedIds);
    delete state.edits[pid];
    saveEdits();

    if (inspectorDialog.open && state.activePostId === pid) inspectorDialog.close();
    updateTelemetry();
    renderActiveView();
    return true;
  }

  /* ========================================================================
   * LIVE SVG RENDERER (EXACT PARITY WITH build_transmission_01_visuals.mjs)
   * ====================================================================== */

  function getFontCss(fontDataUrls = null) {
    const specs = [
      { fam: 'KHAOS Display', w: 400, file: 'KHAOS-Display.ttf' },
      { fam: 'KHAOS Monolith Grotesk', w: 700, file: 'KHAOS-MonolithGrotesk-Bold.ttf' },
      { fam: 'KHAOS Monolith Grotesk', w: 400, file: 'KHAOS-MonolithGrotesk-Regular.ttf' },
      { fam: 'KHAOS Displacement', w: 700, file: 'KHAOS-Displacement-Bold.ttf' },
      { fam: 'KHAOS Displacement', w: 400, file: 'KHAOS-Displacement-Regular.ttf' },
      { fam: 'KHAOS Frequency', w: 700, file: 'KHAOS-Frequency-Bold.ttf' },
      { fam: 'KHAOS Frequency', w: 400, file: 'KHAOS-Frequency-Regular.ttf' },
      { fam: 'KHAOS Monolith', w: 400, file: 'KHAOS-Monolith.ttf' },
      { fam: 'KHAOS Fracture', w: 400, file: 'KHAOS-Fracture.ttf' },
      { fam: 'KHAOS Liquid Blade', w: 400, file: 'KHAOS-LiquidBlade.ttf' },
      { fam: 'KHAOS Signal', w: 400, file: 'KHAOS-Signal.ttf' },
      { fam: 'KHAOS Vortex', w: 400, file: 'KHAOS-Vortex.ttf' },
      { fam: 'Montserrat', w: 300, file: 'Montserrat-300.ttf' },
      { fam: 'Montserrat', w: 400, file: 'Montserrat-400.ttf' },
      { fam: 'Montserrat', w: 500, file: 'Montserrat-500.ttf' },
      { fam: 'Montserrat', w: 600, file: 'Montserrat-600.ttf' },
      { fam: 'Inter', w: 400, file: 'Inter-400.ttf' },
      { fam: 'Inter', w: 700, file: 'Inter-700.ttf' },
      { fam: 'Inter', w: 800, file: 'Inter-800.ttf' },
      { fam: 'Michroma', w: 400, file: 'Michroma-400.ttf' }
    ];
    return specs
      .map((s) => {
        const url = fontDataUrls ? fontDataUrls[s.file] : `/fonts/${s.file}`;
        if (!url) return '';
        return `@font-face { font-family: '${s.fam}'; font-style: normal; font-weight: ${s.w}; src: url('${url}') format('truetype'); }`;
      })
      .filter(Boolean)
      .join('\n');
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

  function renderWordmarkGroup(wm) {
    const width = wm.width || 500;
    const scale = width / 972;
    let tx = wm.x || 0;
    if (wm.align === 'center') tx -= width / 2;
    else if (wm.align === 'right') tx -= width;

    let fillAttr = `url(#${wm.prefix}ChromeMain)`;
    let strokeAttr = `url(#${wm.prefix}ChromeSheen)`;
    let strokeWidthAttr = '1.1';
    if (wm.variant === 'white') { fillAttr = '#FFFFFF'; strokeAttr = 'none'; strokeWidthAttr = '0'; }
    else if (wm.variant === 'silver') { fillAttr = '#CFD5DF'; strokeAttr = 'none'; strokeWidthAttr = '0'; }
    else if (wm.variant === 'outline') { fillAttr = 'none'; strokeAttr = '#DCE2EB'; strokeWidthAttr = '2.6'; }

    const paths = WORDMARK_PATHS.map((d) => `<path d="${d}" fill-rule="evenodd"/>`).join('');
    const subline = wm.subline
      ? `<text x="486" y="176" text-anchor="middle" fill="#C9D0DA" font-family="Montserrat, sans-serif" font-weight="300" font-size="${(wm.sublineSize || 16) / scale}" letter-spacing="${(wm.sublineTracking ?? 14) / scale}">${esc(wm.subline)}</text>`
      : '';

    return `<g id="layer-wordmark" opacity="${wm.opacity ?? 1}" transform="translate(${tx.toFixed(2)}, ${(wm.y || 0).toFixed(2)}) scale(${scale.toFixed(6)})">
      <g fill="${fillAttr}" stroke="${strokeAttr}" stroke-width="${strokeWidthAttr}" stroke-linejoin="miter">${paths}</g>
      ${subline}
    </g>`;
  }

  function resolveAnchor(align) {
    if (align === 'center') return 'middle';
    if (align === 'right') return 'end';
    return 'start';
  }

  function applySlideView(post, slideIdx) {
    if (!Array.isArray(post.slides) || !post.slides.length) return post;
    const sl = post.slides[slideIdx % post.slides.length];
    if (!sl) return post;
    const merged = deepClone(post);
    if (sl.cornerTL) merged.cornerTL = sl.cornerTL;
    if (sl.cornerTR) merged.cornerTR = sl.cornerTR;
    if (sl.displayLines) merged.displayLines = sl.displayLines;
    if (sl.editorialLines) merged.editorialLines = sl.editorialLines;
    if (sl.techRows) merged.techRows = sl.techRows;
    if (sl.footerRight !== undefined) merged.footerRight = sl.footerRight;
    return merged;
  }

  function buildPostSvg(rawPost, { prefix = 'live', includeXmlHeader = false, fontDataUrls = null, artworkHrefOverride = null, slideIndex = 0 } = {}) {
    const post = applySlideView(rawPost, slideIndex);
    const W = post.canvasWidth || 1080;
    const H = post.canvasHeight || 1350;
    const scrimScale = post._scrimScale ?? 1;
    const fontStyle = FONT_STYLES[post.fontStyle || 'architectural'] || FONT_STYLES.architectural;
    const isLight = post.canvasMode === 'editorial-dark' && post.editorialTheme === 'bone';
    const isSymFrame = post.canvasMode === 'photo-frame-both';
    const isCleanPhoto = post.canvasMode === 'photo-clean';
    const bgColor = isLight ? '#EAE8E2' : (post.canvasMode === 'editorial-dark' ? '#050608' : '#000000');
    const inkPrimary = isLight ? '#0C0D10' : '#FFFFFF';
    const inkSecondary = isLight ? '#3B404B' : '#C2CAD6';
    const inkMuted = isLight ? '#636976' : '#8B94A4';
    const lineCol = isLight ? '#181A20' : '#DDE3EC';
    const accentCol = isLight ? '#14171D' : '#7AE7FF';

    const artHref = artworkHrefOverride !== null
      ? artworkHrefOverride
      : (post.artwork ? `/${post.artwork.replace(/^\/+/, '')}` : '');

    const scrimDefs = (post.scrims || []).map((s, idx) => {
      const op = Math.min(1, Math.max(0, (s.opacity ?? 0.72) * scrimScale));
      const holdPct = s.hold ? `${Math.round(s.hold * 100)}%` : '60%';
      const midOp = (op * (s.hold ? 0.94 : 0.62)).toFixed(2);
      if (s.type === 'top') return `<linearGradient id="${prefix}Scrim${idx}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#000" stop-opacity="${op.toFixed(2)}"/><stop offset="${holdPct}" stop-color="#000" stop-opacity="${midOp}"/><stop offset="100%" stop-color="#000" stop-opacity="0"/></linearGradient>`;
      if (s.type === 'bottom') return `<linearGradient id="${prefix}Scrim${idx}" x1="0" y1="1" x2="0" y2="0"><stop offset="0%" stop-color="#000" stop-opacity="${op.toFixed(2)}"/><stop offset="${holdPct}" stop-color="#000" stop-opacity="${midOp}"/><stop offset="100%" stop-color="#000" stop-opacity="0"/></linearGradient>`;
      if (s.type === 'left') return `<linearGradient id="${prefix}Scrim${idx}" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#000" stop-opacity="${op.toFixed(2)}"/><stop offset="${holdPct}" stop-color="#000" stop-opacity="${midOp}"/><stop offset="100%" stop-color="#000" stop-opacity="0"/></linearGradient>`;
      if (s.type === 'right') return `<linearGradient id="${prefix}Scrim${idx}" x1="1" y1="0" x2="0" y2="0"><stop offset="0%" stop-color="#000" stop-opacity="${op.toFixed(2)}"/><stop offset="${holdPct}" stop-color="#000" stop-opacity="${midOp}"/><stop offset="100%" stop-color="#000" stop-opacity="0"/></linearGradient>`;
      if (s.type === 'radial') return `<radialGradient id="${prefix}Scrim${idx}" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#000" stop-opacity="${op.toFixed(2)}"/><stop offset="64%" stop-color="#000" stop-opacity="${(op * 0.52).toFixed(2)}"/><stop offset="100%" stop-color="#000" stop-opacity="0"/></radialGradient>`;
      return '';
    }).join('');

    const defs = `
      ${getWordmarkDefs(prefix)}
      <linearGradient id="${prefix}DisplayChrome" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#FFFFFF"/><stop offset="35%" stop-color="#E2E8F0"/>
        <stop offset="68%" stop-color="#8F98A8"/><stop offset="100%" stop-color="#F2F6FC"/>
      </linearGradient>
      <linearGradient id="${prefix}DisplaySilver" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#FFFFFF"/><stop offset="100%" stop-color="#B0B8C6"/>
      </linearGradient>
      <linearGradient id="${prefix}PhotoStageGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#13161E"/><stop offset="52%" stop-color="#090B10"/><stop offset="100%" stop-color="#040508"/>
      </linearGradient>
      <linearGradient id="${prefix}LetterTopFeather" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#000" stop-opacity="1"/><stop offset="22%" stop-color="#000" stop-opacity="1"/><stop offset="100%" stop-color="#000" stop-opacity="0"/>
      </linearGradient>
      <linearGradient id="${prefix}LetterBotFeather" x1="0" y1="1" x2="0" y2="0">
        <stop offset="0%" stop-color="#000" stop-opacity="1"/><stop offset="22%" stop-color="#000" stop-opacity="1"/><stop offset="100%" stop-color="#000" stop-opacity="0"/>
      </linearGradient>
      ${scrimDefs}
    `;

    let bgLayer = `<rect x="0" y="0" width="${W}" height="${H}" fill="${bgColor}"/>`;

    if (post.canvasMode === 'chrome-full' && artHref) {
      bgLayer += `<g id="layer-artwork"><image href="${esc(artHref)}" x="0" y="0" width="${W}" height="${H}" preserveAspectRatio="${esc(post.artworkFit || 'xMidYMid slice')}"/></g>`;
    } else if (post.canvasMode === 'chrome-letterbox' && artHref) {
      const lx = post.letterboxX ?? 0;
      const lw = post.letterboxW ?? W;
      const ly = post.letterboxY ?? 410;
      const lh = post.letterboxH ?? 530;
      const lPar = post.letterboxPar || 'xMidYMid meet';
      bgLayer += `<g id="layer-artwork">
        <image href="${esc(artHref)}" x="${lx}" y="${ly}" width="${lw}" height="${lh}" preserveAspectRatio="${esc(lPar)}"/>
        <rect x="${lx}" y="${ly}" width="${lw}" height="44" fill="url(#${prefix}LetterTopFeather)"/>
        <rect x="${lx}" y="${ly + lh - 44}" width="${lw}" height="44" fill="url(#${prefix}LetterBotFeather)"/>
      </g>`;
    } else if (isSymFrame) {
      const fw = 76;
      const fy = 44;
      const winX = fw;
      const winW = W - fw * 2;
      const winH = H - fy * 2;
      const cx = W / 2;

      bgLayer += `<g id="layer-chrome-symmetrical-frame">
        <defs>
          <clipPath id="${prefix}LeftWing"><rect x="0" y="0" width="${fw}" height="${H}"/></clipPath>
          <clipPath id="${prefix}RightWing"><rect x="${W - fw}" y="0" width="${fw}" height="${H}"/></clipPath>
          <clipPath id="${prefix}MainPhotoClip"><rect x="${winX}" y="${fy}" width="${winW}" height="${winH}"/></clipPath>
        </defs>
        ${artHref ? `
          <image href="${esc(artHref)}" x="${-(W / 2 - fw / 2)}" y="0" width="${W}" height="${H}" preserveAspectRatio="xMidYMid slice" clip-path="url(#${prefix}LeftWing)"/>
          <g clip-path="url(#${prefix}RightWing)"><g transform="translate(${W}, 0) scale(-1, 1)"><image href="${esc(artHref)}" x="${-(W / 2 - fw / 2)}" y="0" width="${W}" height="${H}" preserveAspectRatio="xMidYMid slice"/></g></g>
        ` : ''}
        <rect x="${winX}" y="${fy}" width="${winW}" height="${winH}" fill="url(#${prefix}PhotoStageGrad)"/>
        ${post.customPhotoDataUrl ? `
          <image href="${esc(post.customPhotoDataUrl)}" x="${winX}" y="${fy}" width="${winW}" height="${winH}" preserveAspectRatio="xMidYMid slice" clip-path="url(#${prefix}MainPhotoClip)"/>
        ` : `
          <g stroke="#FFFFFF" stroke-opacity="0.16" stroke-width="1" fill="none">
            <path d="M ${winX + 44},188 h 20 M ${winX + 44},188 v 20"/>
            <path d="M ${winX + winW - 44},188 h -20 M ${winX + winW - 44},188 v 20"/>
            <path d="M ${winX + 44},768 h 20 M ${winX + 44},768 v -20"/>
            <path d="M ${winX + winW - 44},768 h -20 M ${winX + winW - 44},768 v -20"/>
            <line x1="${cx - 12}" y1="474" x2="${cx + 12}" y2="474"/>
            <line x1="${cx}" y1="462" x2="${cx}" y2="486"/>
          </g>
          <text x="${cx}" y="526" text-anchor="middle" fill="#747E90" font-family="Montserrat, sans-serif" font-weight="500" font-size="13" letter-spacing="4.8">${esc(post.photoLabel || '9:16 REEL / ARTIST PHOTO STAGE')}</text>
          <text x="${cx}" y="554" text-anchor="middle" fill="#4B5464" font-family="Montserrat, sans-serif" font-weight="400" font-size="10.5" letter-spacing="2.8">${esc(post.photoHint || 'UPLOAD REAL PHOTO IN CUSTOMIZER')}</text>
        `}
        <rect x="${winX}" y="${fy}" width="${winW}" height="${winH}" fill="none" stroke="#FFFFFF" stroke-opacity="0.28" stroke-width="1.2"/>
      </g>`;
    } else if (isCleanPhoto) {
      const cx = W / 2;
      bgLayer += `<g id="layer-photo-clean">
        <defs><clipPath id="${prefix}FullPhotoClip"><rect x="0" y="0" width="${W}" height="${H}"/></clipPath></defs>
        <rect x="0" y="0" width="${W}" height="${H}" fill="url(#${prefix}PhotoStageGrad)"/>
        ${post.customPhotoDataUrl ? `
          <image href="${esc(post.customPhotoDataUrl)}" x="0" y="0" width="${W}" height="${H}" preserveAspectRatio="xMidYMid slice" clip-path="url(#${prefix}FullPhotoClip)"/>
        ` : `
          <rect x="28" y="28" width="${W - 56}" height="${H - 56}" fill="none" stroke="#FFFFFF" stroke-opacity="0.12" stroke-width="1"/>
          <g stroke="#FFFFFF" stroke-opacity="0.16" stroke-width="1" fill="none">
            <path d="M 64,174 h 20 M 64,174 v 20"/>
            <path d="M ${W - 64},174 h -20 M ${W - 64},174 v 20"/>
            <path d="M 64,768 h 20 M 64,768 v -20"/>
            <path d="M ${W - 64},768 h -20 M ${W - 64},768 v -20"/>
            <line x1="${cx - 12}" y1="470" x2="${cx + 12}" y2="470"/>
            <line x1="${cx}" y1="458" x2="${cx}" y2="482"/>
          </g>
          <text x="${cx}" y="524" text-anchor="middle" fill="#747E90" font-family="Montserrat, sans-serif" font-weight="500" font-size="13.5" letter-spacing="4.8">FULL-BLEED 9:16 REEL / ARTIST COVER (ZERO CHROME)</text>
          <text x="${cx}" y="552" text-anchor="middle" fill="#4B5464" font-family="Montserrat, sans-serif" font-weight="400" font-size="11" letter-spacing="3">STANDARDIZED TYPOGRAPHIC COVER · UPLOAD PHOTO IN CUSTOMIZER</text>
        `}
      </g>`;
    } else if (post.canvasMode === 'editorial-dark') {
      bgLayer += `<rect x="32" y="32" width="${W - 64}" height="${H - 64}" fill="none" stroke="${lineCol}" stroke-opacity="${isLight ? 0.14 : 0.1}" stroke-width="1"/>`;
    }

    const scrimClipOpen = isSymFrame
      ? `<g id="layer-scrim" clip-path="url(#${prefix}InnerWinClip)"><defs><clipPath id="${prefix}InnerWinClip"><rect x="76" y="44" width="${W - 152}" height="${H - 88}"/></clipPath></defs>`
      : '<g id="layer-scrim">';
    const scrimLayer = (post.scrims || []).length
      ? `${scrimClipOpen}${post.scrims.map((s, idx) => {
          const fill = `url(#${prefix}Scrim${idx})`;
          if (s.type === 'top') return `<rect x="0" y="0" width="${W}" height="${s.height || 340}" fill="${fill}"/>`;
          if (s.type === 'bottom') { const h = s.height || 360; return `<rect x="0" y="${H - h}" width="${W}" height="${h}" fill="${fill}"/>`; }
          if (s.type === 'left') return `<rect x="0" y="0" width="${s.width || 480}" height="${H}" fill="${fill}"/>`;
          if (s.type === 'right') return `<rect x="${W - (s.width || 480)}" y="0" width="${s.width || 480}" height="${H}" fill="${fill}"/>`;
          if (s.type === 'radial') return `<circle cx="${s.cx || W / 2}" cy="${s.cy || H / 2}" r="${s.r || 340}" fill="${fill}"/>`;
          return '';
        }).join('')}</g>`
      : '';

    const leftMargin = isSymFrame ? 120 : 64;
    const rightMargin = isSymFrame ? W - 120 : W - 64;
    const topY = isSymFrame ? 96 : 68;

    const hudParts = [];
    for (const l of (post.hairlines || [])) {
      const lx1 = isCleanPhoto && l.x1 === 120 ? 64 : (isSymFrame && l.x1 === 64 ? 120 : l.x1);
      const lx2 = isCleanPhoto && l.x2 === 960 ? 1016 : (isSymFrame && l.x2 === 1016 ? 960 : l.x2);
      hudParts.push(`<line x1="${lx1}" y1="${l.y1}" x2="${lx2}" y2="${l.y2}" stroke="${lineCol}" stroke-opacity="${l.opacity ?? 0.3}" stroke-width="1"/>`);
    }
    for (const [cx, cy] of (post.crosshairs || [])) {
      const hx = isCleanPhoto && cx === 120 ? 64 : (isCleanPhoto && cx === 960 ? 1016 : cx);
      hudParts.push(`<g stroke="${inkMuted}" stroke-opacity="0.65" stroke-width="1"><line x1="${hx - 8}" y1="${cy}" x2="${hx + 8}" y2="${cy}"/><line x1="${hx}" y1="${cy - 8}" x2="${hx}" y2="${cy + 8}"/></g>`);
    }
    const hudLayer = hudParts.length ? `<g id="layer-hud">${hudParts.join('')}</g>` : '';

    const tl = post.cornerTL || ['KHAOS', 'TRANSMISSION 01'];
    const tr = post.cornerTR || ['12.03.27', 'MAURITIUS'];
    const cornersLayer = `<g id="layer-micro-corners">
      <text x="${leftMargin}" y="${topY}" text-anchor="start" fill="${inkPrimary}" font-family="Montserrat, sans-serif" font-weight="500" font-size="14" letter-spacing="4.5">${esc(tl[0] || '')}</text>
      <text x="${leftMargin}" y="${topY + 21}" text-anchor="start" fill="${inkMuted}" font-family="Montserrat, sans-serif" font-weight="400" font-size="13" letter-spacing="4.5">${esc(tl[1] || '')}</text>
      <text x="${rightMargin}" y="${topY}" text-anchor="end" fill="${inkSecondary}" font-family="Montserrat, sans-serif" font-weight="500" font-size="14" letter-spacing="4.5">${esc(tr[0] || '')}</text>
      <text x="${rightMargin}" y="${topY + 21}" text-anchor="end" fill="${inkMuted}" font-family="Montserrat, sans-serif" font-weight="400" font-size="13" letter-spacing="4.5">${esc(tr[1] || '')}</text>
    </g>`;

    const wmLayer = post.wordmark?.enabled ? renderWordmarkGroup({ ...post.wordmark, prefix }) : '';

    const displayX = (isCleanPhoto && post.displayStyle?.x === 120)
      ? 64
      : (isSymFrame && post.displayStyle?.x === 64)
        ? 120
        : (post.displayStyle?.x ?? leftMargin);

    const badgeGap = Math.round((post.displayStyle?.size || 44) * 0.88) + 24;
    const artistBadgeLayer = post.artistBadge
      ? `<text x="${displayX}" y="${(post.displayStyle?.y || 922) - badgeGap}" text-anchor="start" fill="#7AE7FF" font-family="Montserrat, sans-serif" font-weight="500" font-size="14" letter-spacing="5">${esc(post.artistBadge)}</text>`
      : '';

    let displayLayer = '';
    if (post.displayLines?.length && post.displayStyle) {
      const st = post.displayStyle;
      const anchor = resolveAnchor(st.align);
      const fill = isLight
        ? '#0C0D10'
        : (st.fill === 'chrome' ? `url(#${prefix}DisplayChrome)` : st.fill === 'silver' ? `url(#${prefix}DisplaySilver)` : (st.fill || '#FFFFFF'));
      const adjSize = Math.round(st.size * fontStyle.scale);
      displayLayer = `<g id="layer-primary-display">${post.displayLines.map((line, i) =>
        `<text x="${displayX}" y="${st.y + i * st.lineHeight}" text-anchor="${anchor}" fill="${fill}" font-family="${fontStyle.family}" font-weight="${fontStyle.weight}" font-size="${adjSize}" letter-spacing="${st.tracking ?? 2}">${esc(line)}</text>`
      ).join('')}</g>`;
    }

    let editorialLayer = '';
    if (post.editorialLines?.length && post.editorialStyle) {
      const st = post.editorialStyle;
      const edX = (isCleanPhoto && st.x === 120) ? 64 : (isSymFrame && st.x === 64) ? 120 : st.x;
      const anchor = resolveAnchor(st.align);
      const color = isLight ? '#252932' : (st.color || '#DCE3ED');
      editorialLayer = `<g id="layer-secondary-editorial">${post.editorialLines.map((line, i) =>
        `<text x="${edX}" y="${st.y + i * st.lineHeight}" text-anchor="${anchor}" fill="${color}" font-family="Montserrat, sans-serif" font-weight="${st.weight ?? 400}" font-size="${st.size}" letter-spacing="${st.tracking ?? 6}">${esc(line)}</text>`
      ).join('')}</g>`;
    }

    let lineupLayer = '';
    if (post.lineupList?.length) {
      const isSix = post.lineupList.length >= 6;
      const baseY = post.lineupListY ?? (isSix ? 604 : 696);
      const rowH = isSix ? 84 : 92;
      const rectH = isSix ? 72 : 78;
      const textOff = isSix ? 44 : 49;
      lineupLayer = `<g id="layer-lineup-list">${post.lineupList.map((item, idx) => {
        const y = baseY + idx * rowH;
        const isLong = (item.name || '').length > 26;
        const fSize = Math.round((isLong ? (isSix ? 21 : 22) : (isSix ? 25 : 27)) * fontStyle.scale);
        return `
          <rect x="64" y="${y}" width="952" height="${rectH}" fill="#07080C" fill-opacity="0.92" stroke="#2D3340" stroke-width="1"/>
          <text x="88" y="${y + textOff - 2}" text-anchor="start" fill="#7AE7FF" font-family="Montserrat, sans-serif" font-weight="500" font-size="13.5" letter-spacing="4">${esc(item.index)}</text>
          <text x="148" y="${y + textOff}" text-anchor="start" fill="#FFFFFF" font-family="${fontStyle.family}" font-weight="${fontStyle.weight}" font-size="${fSize}" letter-spacing="1.5">${esc(item.name)}</text>
          <text x="992" y="${y + textOff - 2}" text-anchor="end" fill="#9AA4B4" font-family="Montserrat, sans-serif" font-weight="400" font-size="11.5" letter-spacing="4">${esc(item.tag || '')}</text>
        `;
      }).join('')}</g>`;
    }

    let techLayer = '';
    if (post.techRows?.length) {
      const baseY = post.techRowsY ?? 640;
      const rowH = post.canvasMode === 'editorial-dark' ? 88 : 54;
      const rows = post.techRows.map((row, idx) => {
        const ry = baseY + idx * rowH;
        const isTc = /TO CONFIRM/i.test(row.value || '');
        const valFill = isTc ? (isLight ? '#7A3E00' : '#E7C88B') : inkPrimary;
        return `
          <line x1="64" y1="${ry - 24}" x2="${W - 64}" y2="${ry - 24}" stroke="${lineCol}" stroke-opacity="${isLight ? 0.22 : 0.2}" stroke-width="1"/>
          <text x="64" y="${ry + 12}" text-anchor="start" fill="${inkMuted}" font-family="Montserrat, sans-serif" font-weight="500" font-size="13" letter-spacing="4">${esc(row.label)}</text>
          <text x="${W - 64}" y="${ry + 12}" text-anchor="end" fill="${valFill}" font-family="Montserrat, sans-serif" font-weight="500" font-size="${post.canvasMode === 'editorial-dark' ? 18 : 15}" letter-spacing="3">${esc(row.value)}</text>
        `;
      });
      const endY = baseY + (post.techRows.length - 1) * rowH + 34;
      rows.push(`<line x1="64" y1="${endY}" x2="${W - 64}" y2="${endY}" stroke="${lineCol}" stroke-opacity="${isLight ? 0.22 : 0.2}" stroke-width="1"/>`);
      techLayer = `<g id="layer-tech-rows">${rows.join('')}</g>`;
    }

    const detNodes = [];
    if (post.detailsBlock?.items?.length) {
      const d = post.detailsBlock;
      const dx = (isCleanPhoto && d.x === 120) ? 64 : (isSymFrame && d.x === 64) ? 120 : d.x;
      const anchor = resolveAnchor(d.align);
      d.items.forEach((line, idx) => {
        detNodes.push(`<text x="${dx}" y="${d.y + idx * 26}" text-anchor="${anchor}" fill="${inkSecondary}" font-family="Montserrat, sans-serif" font-weight="400" font-size="14" letter-spacing="4">${esc(line)}</text>`);
      });
    }
    if (post.footerRight) {
      detNodes.push(`<text x="${rightMargin}" y="${isSymFrame ? H - 90 : H - 64}" text-anchor="end" fill="${inkMuted}" font-family="Montserrat, sans-serif" font-weight="500" font-size="13" letter-spacing="4">${esc(post.footerRight)}</text>`);
    }
    const detailsLayer = detNodes.length ? `<g id="layer-details">${detNodes.join('')}</g>` : '';

    let guideLayer = '';
    if (post.showSafeZoneGuide && H === 1920) {
      guideLayer += `<g id="layer-safe-zone-guide">
        <rect x="0" y="285" width="1080" height="1350" fill="none" stroke="#7AE7FF" stroke-opacity="0.4" stroke-width="1.5" stroke-dasharray="10 8"/>
        <text x="540" y="314" text-anchor="middle" fill="#7AE7FF" fill-opacity="0.72" font-family="Montserrat, sans-serif" font-weight="500" font-size="12" letter-spacing="5">4:5 IG PROFILE FEED SAFE CROP BOUNDARY (1080 × 1350)</text>
      </g>`;
    }
    if (post.storyLinkStickerBox && H === 1920) {
      guideLayer += `<g id="layer-story-sticker-zone">
        <rect x="260" y="1465" width="560" height="86" rx="4" fill="none" stroke="${accentCol}" stroke-opacity="0.45" stroke-width="1.5" stroke-dasharray="6 6"/>
        <text x="540" y="1514" text-anchor="middle" fill="${accentCol}" fill-opacity="0.82" font-family="Montserrat, sans-serif" font-weight="500" font-size="14" letter-spacing="5">[ IG LINK STICKER ZONE — ADVANCE PASSES ]</text>
      </g>`;
    }

    const svgBody = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
      <defs>
        <style type="text/css"><![CDATA[${getFontCss(fontDataUrls)}]]></style>
        ${defs}
      </defs>
      ${bgLayer}${scrimLayer}${hudLayer}${cornersLayer}${wmLayer}${artistBadgeLayer}${displayLayer}${editorialLayer}${lineupLayer}${techLayer}${detailsLayer}${guideLayer}
    </svg>`;

    return includeXmlHeader ? `<?xml version="1.0" encoding="UTF-8"?>\n${svgBody}\n` : svgBody;
  }

  /* ========================================================================
   * FILTERING & VIEW RENDERERS
   * ====================================================================== */

  function getFilteredPosts() {
    const q = state.search.trim().toLowerCase();
    return getActivePostsRaw()
      .map((p) => getEffectivePost(p.id))
      .filter((p) => {
        if (state.phase !== 'ALL' && p.phase !== state.phase) return false;
        if (state.vtype !== 'ALL' && p.visualType !== state.vtype) return false;
        if (q) {
          const hay = [
            p.id, p.title, p.phaseName, p.template, p.templateName, p.artistName,
            p.onScreenCopy, p.caption, p.publishDate, ...(p.displayLines || []), ...(p.editorialLines || [])
          ].join(' ').toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });
  }

  function renderArchivedTray() {
    const tray = document.getElementById('archived-tray');
    if (!tray) return;
    const archived = getArchivedPostsRaw();
    if (!archived.length) {
      tray.hidden = true;
      tray.innerHTML = '';
      return;
    }
    tray.hidden = false;
    tray.innerHTML = `
      <div class="archived-tray__head">
        <h3>Archived Posts (${archived.length}) — Hidden From Active Feed</h3>
        <span class="ig-controls__label">Restore anytime or delete permanently</span>
      </div>
      <div class="archived-grid">
        ${archived.map((p) => `
          <article class="archived-card">
            <div class="archived-card__media">
              <img src="${EDITION_POSTS_URL}/${esc(p.fileStem)}.jpg" alt="Archived Post ${esc(p.id)}" loading="lazy">
            </div>
            <div class="archived-card__body">
              <div class="archived-card__meta">POST ${esc(p.id)} · ${esc(p.publishDate || '')}</div>
              <h4 class="archived-card__title">${esc(p.title)}</h4>
              <div class="archived-card__actions">
                <button type="button" class="btn btn--primary btn--sm" data-restore-post="${esc(p.id)}">↩ Restore</button>
                <button type="button" class="btn btn--danger btn--sm" data-delete-post="${esc(p.id)}">Delete</button>
              </div>
            </div>
          </article>
        `).join('')}
      </div>
    `;
  }

  function renderIgGrid() {
    const grid = document.getElementById('ig-grid');
    let list = getFilteredPosts();
    if (state.order === 'desc') list = [...list].reverse();
    document.getElementById('ig-visible-count').textContent = String(list.length);

    if (!list.length) {
      grid.innerHTML = '<div style="grid-column:1/-1;padding:3rem;text-align:center;color:#777;">No posts match your current filters.</div>';
      renderArchivedTray();
      return;
    }

    grid.innerHTML = list.map((p) => {
      const edited = isPostEdited(p.id);
      const isLiveDjOverride = (p.canvasMode === 'photo-clean' && !edited);
      const isLiveFontOverride = (state.globalFont && state.globalFont !== 'architectural');
      const media = (edited || isLiveDjOverride || isLiveFontOverride)
        ? buildPostSvg(p, { prefix: `grid${p.id}`, includeXmlHeader: false })
        : `<img src="${EDITION_POSTS_URL}/${esc(p.fileStem)}.jpg?v=${ASSET_VER}" alt="Post ${esc(p.id)} — ${esc(p.title)}" loading="lazy">`;
      const icon = p.isReel
        ? '<span class="ig-tile__icon">▶ REEL</span>'
        : p.isCarousel
          ? `<span class="ig-tile__icon">❐ ${(p.slides || []).length} SLIDES</span>`
          : '';
      return `
        <button type="button" class="ig-tile" data-open-post="${esc(p.id)}">
          <div class="ig-tile__media">${media}</div>
          ${edited ? '<span class="ig-tile__edited">EDITED</span>' : ''}
          ${icon}
          <div class="ig-tile__hover">
            <span class="ig-tile__meta">POST ${esc(p.id)} · TYPE ${esc(p.visualType)} · ${esc(p.template)}</span>
            <span class="ig-tile__title">${esc(p.title)}</span>
            <span class="ig-tile__date">${esc(p.publishDate)} · Click to Customize SVG</span>
          </div>
        </button>
      `;
    }).join('');
    renderArchivedTray();
  }

  function renderTemplatesView() {
    const wrap = document.getElementById('templates-grid');
    wrap.innerHTML = DATA.masterTemplates.map((t) => {
      const key = `TPL_${t.id}`;
      const edited = Boolean(state.edits[key]);
      const eff = getEffectiveTemplate(t.id);
      const preview = edited
        ? buildPostSvg(eff, { prefix: `tplcard${t.id}`, includeXmlHeader: false })
        : `<img src="/transmission01/templates/${esc(t.filename)}.png" alt="${esc(t.name)}" loading="lazy">`;
      return `
        <article class="tpl-card">
          <div class="tpl-card__stage ${t.aspect === '9:16' ? 'is-vertical' : ''}" data-open-template="${esc(t.id)}">
            ${preview}
          </div>
          <div class="tpl-card__body">
            <div class="tpl-card__badges">
              <span class="tag-pill type-${t.visualType.toLowerCase()}">TYPE ${esc(t.visualType)}</span>
              <span class="tag-pill">${esc(t.aspect)} · ${t.width}×${t.height}</span>
              ${edited ? '<span class="tag-pill" style="color:#7ae7ff;border-color:#7ae7ff;">MODIFIED</span>' : ''}
            </div>
            <h3 class="tpl-card__title">${esc(t.name)}</h3>
            <p class="tpl-card__use">${esc(t.useFor)}</p>
            <div class="tpl-card__actions">
              <button type="button" class="btn btn--primary btn--sm" data-open-template="${esc(t.id)}">Customize Live SVG</button>
              <a class="btn btn--sm" href="/transmission01/templates/${esc(t.filename)}.svg" download="${esc(t.filename)}.svg">.SVG</a>
              <a class="btn btn--sm" href="/transmission01/templates/${esc(t.filename)}.png" download="${esc(t.filename)}.png">.PNG</a>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  function renderMarketingPlanView() {
    const mp = DATA.marketingPlan;
    const container = document.getElementById('marketing-container');
    container.innerHTML = `
      <div class="mp-wrap">
        <div class="mp-hero">
          <span class="section-intro__eyebrow">STRATEGIC LAUNCH BLUEPRINT // 9 DAYS TO PHASE 1 LAUNCH (3 JAN 2027)</span>
          <h2>${esc(mp.positioning.headline)}</h2>
          <p>${esc(mp.positioning.summary)}</p>
          <div class="mp-pillars-grid">
            ${mp.positioning.pillars.map((pl) => `
              <div class="mp-pillar">
                <div class="mp-pillar__num">PILLAR ${esc(pl.id)}</div>
                <h4>${esc(pl.name)}</h4>
                <p>${esc(pl.detail)}</p>
              </div>
            `).join('')}
          </div>
        </div>

        <section>
          <div class="mp-section-head">
            <h3>01 // 9-Day Pre-Launch Execution Sprint (25 Dec → 3 Jan)</h3>
            <span>Interactive Checklist — Progress Saves Locally</span>
          </div>
          <div class="sprint-grid">
            ${mp.preLaunchSprint.map((s, sIdx) => `
              <div class="sprint-card ${s.priority === 'LAUNCH' ? 'is-launch' : ''}">
                <div class="sprint-card__top">
                  <span class="sprint-day">${esc(s.day)}</span>
                  <span class="prio-badge prio-${esc(s.priority)}">${esc(s.priority)}</span>
                </div>
                <h4>${esc(s.focus)}</h4>
                <div class="sprint-owner">Owner: ${esc(s.owner)}</div>
                <ul class="sprint-tasks">
                  ${s.tasks.map((task, tIdx) => {
                    const key = `s${sIdx}_t${tIdx}`;
                    const checked = Boolean(state.sprintChecks[key]);
                    return `
                      <li>
                        <label class="sprint-task-item ${checked ? 'is-done' : ''}">
                          <input type="checkbox" data-sprint-check="${key}" ${checked ? 'checked' : ''}>
                          <span>${esc(task)}</span>
                        </label>
                      </li>
                    `;
                  }).join('')}
                </ul>
              </div>
            `).join('')}
          </div>
        </section>

        <section>
          <div class="mp-section-head">
            <h3>02 // 3-Phase Funnel &amp; Rollout Architecture (3 Jan – 12 Mar 2027)</h3>
            <span>Awakening &amp; Ethos → 6 DJ Collabs &amp; Lineup → Logistics &amp; Sell-Out</span>
          </div>
          <div class="phase-plan-grid">
            ${mp.phases.map((ph) => `
              <article class="phase-plan-card">
                <div class="phase-plan-meta">${esc(ph.window)}</div>
                <h4>${esc(ph.name)}</h4>
                <div class="phase-plan-goal"><strong>Conversion Goal:</strong> ${esc(ph.conversionGoal)}</div>
                <div style="font-size:0.7rem;color:#8b94a4;"><strong>Cadence:</strong> ${esc(ph.cadence)}</div>
                <ul class="phase-plan-list">
                  ${ph.tactics.map((t) => `<li>${esc(t)}</li>`).join('')}
                </ul>
              </article>
            `).join('')}
          </div>
        </section>

        <section>
          <div class="mp-section-head">
            <h3>03 // Artist Co-Marketing &amp; Collab Reel Playbook (6 Performances · 10 Artists)</h3>
            <span>Instagram Collab Invites Across All 10 Artist Profiles</span>
          </div>
          <div class="mp-table-wrap">
            <table class="mp-table">
              <thead>
                <tr><th>Performance</th><th>Drop Date</th><th>Turnkey Asset Kit Needed (Request by 27 Dec)</th><th>Quick Template</th></tr>
              </thead>
              <tbody>
                ${mp.artistKitChecklist.map((a, idx) => {
                  const postId = String(a.postId || (5 + idx)).padStart(2, '0');
                  return `
                    <tr>
                      <td><strong>${esc(a.act)}</strong></td>
                      <td style="font-family:var(--font-mono);color:var(--cyan);">${esc(a.dropDate)}</td>
                      <td>${esc(a.needed)}</td>
                      <td><button type="button" class="btn btn--sm" data-open-post="${postId}">Edit Post ${postId}</button></td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <div class="mp-section-head">
            <h3>04 // Ticketing &amp; Capacity Strategy (~150–200 Cap · Advance Only)</h3>
            <span>Zero Door Sales · Zero Invented Scarcity Figures</span>
          </div>
          <div class="mp-table-wrap">
            <table class="mp-table">
              <thead>
                <tr><th>Release Tier</th><th>Window</th><th>Target Allocation</th><th>Operational Notes</th></tr>
              </thead>
              <tbody>
                ${mp.ticketingStrategy.map((r) => `
                  <tr>
                    <td><strong>${esc(r.tier)}</strong></td>
                    <td style="font-family:var(--font-mono);">${esc(r.timing)}</td>
                    <td style="color:var(--amber);">${esc(r.allocation)}</td>
                    <td>${esc(r.notes)}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <div class="mp-section-head">
            <h3>05 // Operational [TO CONFIRM] Decision Gate</h3>
            <button type="button" class="btn btn--cyan btn--sm" id="mp-open-batch-btn">Batch Fill Confirmed Values →</button>
          </div>
          <div class="mp-table-wrap">
            <table class="mp-table">
              <thead>
                <tr><th>ID</th><th>Domain</th><th>Decision Needed Before Publishing</th><th>Impacted Posts</th></tr>
              </thead>
              <tbody>
                ${mp.toConfirmChecklist.map((c) => `
                  <tr>
                    <td style="font-family:var(--font-mono);color:var(--amber);">${esc(c.id)}</td>
                    <td><strong>${esc(c.category)}</strong></td>
                    <td>${esc(c.item)}</td>
                    <td style="font-family:var(--font-mono);font-size:0.7rem;">${esc(c.affects)}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <div class="mp-section-head">
            <h3>06 // Debut KPI Targets (Calibrated for ~150–200 Cap Underground Debut)</h3>
            <span>Quality Crowd &gt; Vanity Reach</span>
          </div>
          <div class="kpi-grid">
            ${mp.kpis.map((k) => `
              <div class="kpi-card">
                <div class="kpi-card__label">${esc(k.metric)}</div>
                <div class="kpi-card__val">${esc(k.target)}</div>
                <div class="kpi-card__sub">${esc(k.signal)}</div>
              </div>
            `).join('')}
          </div>
        </section>
      </div>
    `;
  }

  function renderSequenceView() {
    const container = document.getElementById('sequence-container');
    const filtered = getFilteredPosts();
    const phases = [
      { id: '01', label: 'PHASE 01 — AWAKENING & IDENTITY (3–19 JAN 2027 · POSTS 01–04)' },
      { id: '02', label: 'PHASE 02 — THE 6 PERFORMANCES & LINEUP (26 JAN–25 FEB 2027 · POSTS 05–11)' },
      { id: '03', label: 'PHASE 03 — LOGISTICS, COUNTDOWN & SELL-OUT (2–12 MAR 2027 · POSTS 12–15)' }
    ];

    const phaseBlocks = phases.map((ph) => {
      const items = filtered.filter((p) => p.phase === ph.id);
      if (!items.length) return '';
      return `
        <section class="seq-phase">
          <div class="mp-section-head">
            <h3>${esc(ph.label)}</h3>
            <span>${items.length} Posts</span>
          </div>
          <div class="seq-grid">
            ${items.map((p) => {
              const edited = isPostEdited(p.id);
              const media = edited
                ? buildPostSvg(p, { prefix: `seq${p.id}`, includeXmlHeader: false })
                : `<img src="${EDITION_POSTS_URL}/${esc(p.fileStem)}.jpg?v=${ASSET_VER}" alt="${esc(p.title)}" loading="lazy">`;
              return `
                <article class="seq-card">
                  <div class="seq-card__media" data-open-post="${esc(p.id)}">${media}</div>
                  <div class="seq-card__body">
                    <div class="seq-card__head">
                      <span>POST ${esc(p.id)} · ${esc(p.publishDate)}</span>
                      <span class="tag-pill type-${p.visualType.toLowerCase()}">TYPE ${esc(p.visualType)}</span>
                    </div>
                    <h4 class="seq-card__title">${esc(p.title)}</h4>
                    <div style="font-size:0.68rem;color:#7a8394;">${esc(p.format)} · ${esc(p.templateName)}</div>
                    <p class="seq-card__caption">${esc(p.caption)}</p>
                    <div class="seq-card__actions">
                      <button type="button" class="btn btn--primary btn--sm" data-open-post="${esc(p.id)}">Customize SVG</button>
                      <button type="button" class="btn btn--sm" data-copy-post-caption="${esc(p.id)}">Copy Caption</button>
                      <button type="button" class="btn btn--amber btn--sm" data-archive-post="${esc(p.id)}">Archive</button>
                      <button type="button" class="btn btn--danger btn--sm" data-delete-post="${esc(p.id)}">Delete</button>
                    </div>
                  </div>
                </article>
              `;
            }).join('')}
          </div>
        </section>
      `;
    }).join('');

    const supBlock = `
      <section class="seq-phase">
        <div class="mp-section-head">
          <h3>SUPPORTING CONTENT (A–E · OUTSIDE THE 15 MAIN POSTS)</h3>
          <span>Reels &amp; Reusable 9:16 Stories</span>
        </div>
        <div class="mp-table-wrap">
          <table class="mp-table">
            <thead><tr><th>Code</th><th>Title</th><th>Window</th><th>Format</th><th>On-Screen Line &amp; Direction</th></tr></thead>
            <tbody>
              ${(DATA.supportingContent || []).map((s) => `
                <tr>
                  <td style="font-family:var(--font-mono);color:var(--cyan);font-weight:700;">${esc(s.code)}</td>
                  <td><strong>${esc(s.title)}</strong></td>
                  <td style="font-family:var(--font-mono);">${esc(s.timing)}</td>
                  <td>${esc(s.format)}</td>
                  <td><strong style="color:var(--chrome);">${esc(s.onScreenCopy)}</strong><br><span style="color:var(--slate);">${esc(s.creativeDirection)}</span></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </section>
    `;

    container.innerHTML = phaseBlocks + supBlock;
  }

  function renderSpecsView() {
    const container = document.getElementById('specs-container');
    const variants = [
      { id: 'chrome', label: 'Chrome Specular (Brand Anchor & Lineup)' },
      { id: 'white', label: 'Pure White (Minimal Footer Signature)' },
      { id: 'outline', label: 'Wireframe Outline (Technical Accent)' }
    ];
    const palette = Object.entries(DATA.campaign.palette || {});
    const rules = [
      'Do not put the KHAOS logo on every post — reserved for The Signal (01), Brand & Date Flyer (03), Full Lineup (11) & Final Call (14).',
      'Never reuse the same chrome artwork twice as a main visual — all 13 Edition G4 sculptures across the 15-post grid are 100% unique.',
      'All 6 DJ Announcements (Posts 05–10) use the locked Symmetrical Dual-Side Chrome Frame (76px mirrored G4 wings) — or toggle cleanly to Zero-Chrome standardized covers.',
      'Keep Essential Guide & Location Dispatch (12) and Event Day (15) 100% zero-chrome Swiss/Berlin editorial typography.',
      'Keep captions short, confident and intentional — zero generic hype or exaggerated claims.',
      'Never invent audio specs, venue history, artist descriptors, or unverified ticket scarcity figures — only use "LAST 50 TICKETS" once verified.'
    ];

    container.innerHTML = `
      <div class="spec-panel">
        <h2 class="spec-panel__title">01 // Custom Vector KHAOS Wordmarks</h2>
        <div class="wordmark-grid">
          ${variants.map((v) => `
            <div class="wordmark-tile">
              <div class="wordmark-tile__preview">
                <svg viewBox="-4 -4 980 196" width="290" height="58">
                  <defs>${getWordmarkDefs(`spec${v.id}`)}</defs>
                  ${renderWordmarkGroup({ x: 0, y: 0, width: 972, variant: v.id, align: 'left', subline: 'TECHNO COLLECTIVE', sublineSize: 18, sublineTracking: 16, prefix: `spec${v.id}` })}
                </svg>
              </div>
              <div class="wordmark-tile__foot">
                <span>${esc(v.label)}</span>
                <a class="btn btn--sm" href="/khaos_campaign/assets/khaos_wordmark_${v.id}.svg" download="khaos_wordmark_${v.id}.svg">.SVG ↓</a>
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="spec-panel">
        <h2 class="spec-panel__title">02 // Transmission 01 Colour Architecture (Click to Copy Hex)</h2>
        <div class="swatch-grid">
          ${palette.map(([k, hex]) => `
            <button type="button" class="swatch-btn" data-copy-hex="${esc(hex)}">
              <span class="swatch-btn__chip" style="background:${esc(hex)};"></span>
              <span class="swatch-btn__label">${esc(k.replace(/([A-Z])/g, ' $1'))}</span>
              <span class="swatch-btn__hex">${esc(hex)}</span>
            </button>
          `).join('')}
        </div>
      </div>

      <div class="spec-panel">
        <h2 class="spec-panel__title">03 // Non-Negotiable Creative &amp; Integrity Rules</h2>
        <ol class="rules-ol">${rules.map((r) => `<li>${esc(r)}</li>`).join('')}</ol>
      </div>
    `;
  }

  function renderActiveView() {
    if (state.view === 'ig') renderIgGrid();
    else if (state.view === 'templates') renderTemplatesView();
    else if (state.view === 'marketing') renderMarketingPlanView();
    else if (state.view === 'sequence') renderSequenceView();
    else if (state.view === 'specs') renderSpecsView();
  }

  /* ========================================================================
   * LIVE SVG INSPECTOR & CUSTOMIZER DIALOG
   * ====================================================================== */

  const inspectorDialog = document.getElementById('post-inspector');

  function getActiveObject() {
    if (state.activePostId) return getEffectivePost(state.activePostId);
    if (state.activeTemplateId) return getEffectiveTemplate(state.activeTemplateId);
    return null;
  }

  function saveActiveObject(updated) {
    if (state.activePostId) {
      state.edits[state.activePostId] = deepClone(updated);
    } else if (state.activeTemplateId) {
      state.edits[`TPL_${state.activeTemplateId}`] = deepClone(updated);
    }
    saveEdits();
    renderActiveView();
  }

  function renderSlideOrPresetBar(obj) {
    const bar = document.getElementById('stage-slide-bar');
    if (Array.isArray(obj.slides) && obj.slides.length) {
      bar.hidden = false;
      bar.innerHTML = `<span class="ig-controls__label">Carousel Slides:</span>` + obj.slides.map((sl, idx) =>
        `<button type="button" class="btn btn--sm" data-slide-pick="${idx}" aria-pressed="${idx === state.activeSlideIndex}">Slide ${esc(sl.slide)}</button>`
      ).join('');
      return;
    }
    if (state.activeTemplateId === 'T8') {
      bar.hidden = false;
      bar.innerHTML = `<span class="ig-controls__label">Story Preset:</span>` + STORY_PRESETS.map((pr, idx) =>
        `<button type="button" class="btn btn--sm" data-story-preset="${idx}">${esc(pr.label)}</button>`
      ).join('');
      return;
    }
    bar.hidden = true;
    bar.innerHTML = '';
  }

  function renderStagePreview() {
    const obj = getActiveObject();
    if (!obj) return;

    const W = obj.canvasWidth || 1080;
    const H = obj.canvasHeight || 1350;
    document.getElementById('stage-dims').textContent = `${W} × ${H} PX · ${H === 1920 ? '9:16' : '4:5'}`;

    const isStaticAllowed = Boolean(state.activePostId && !isPostEdited(state.activePostId) && state.activeSlideIndex === 0 && state.stageMode === 'png');
    document.getElementById('mode-static-btn').setAttribute('aria-pressed', String(isStaticAllowed));
    document.getElementById('mode-svg-btn').setAttribute('aria-pressed', String(!isStaticAllowed));
    renderSlideOrPresetBar(obj);

    const frame = document.getElementById('stage-frame');
    if (isStaticAllowed) {
      frame.innerHTML = `<img src="${EDITION_POSTS_URL}/${esc(obj.fileStem)}.png?v=${ASSET_VER}" alt="Post ${esc(obj.id)}">`;
    } else {
      frame.innerHTML = buildPostSvg(obj, {
        prefix: `insp${obj.id}`,
        includeXmlHeader: false,
        slideIndex: state.activeSlideIndex
      });
    }
  }

  function populateInspectorForm() {
    const obj = getActiveObject();
    if (!obj) return;
    const activeView = applySlideView(obj, state.activeSlideIndex);
    const hasSlides = Array.isArray(obj.slides) && obj.slides.length > 0;
    const slidePrefix = hasSlides ? `slides.${state.activeSlideIndex}.` : '';

    const form = document.getElementById('inspector-form');
    const blocks = [];

    // 1. Style & Visual Controls (Typography Flavor + Artwork + Photo Upload + Editorial Theme)
    const isPhotoMode = obj.canvasMode === 'photo-frame-both' || obj.canvasMode === 'photo-clean';
    const isEditorialMode = obj.canvasMode === 'editorial-dark';

    blocks.push(`
      <div class="form-group">
        <h3 class="form-group__title">01 // Visual Direction, Typography &amp; Asset</h3>
        <div class="field-grid-2">
          <div class="field-row">
            <label class="field-label" for="inp-fontstyle">Typography Direction (Compare Live)</label>
            <select class="field-select" id="inp-fontstyle" data-bind="fontStyle">
              ${Object.entries(FONT_STYLES).map(([k, v]) => `<option value="${k}" ${(obj.fontStyle || 'architectural') === k ? 'selected' : ''}>${esc(v.label)}</option>`).join('')}
            </select>
          </div>
          <div class="field-row">
            <label class="field-label" for="inp-wm-var">KHAOS Wordmark Finish</label>
            <select class="field-select" id="inp-wm-var" data-special="wordmarkVariant">
              ${['off', 'chrome', 'white', 'silver', 'outline'].map((v) => {
                const cur = obj.wordmark?.enabled ? (obj.wordmark.variant || 'white') : 'off';
                return `<option value="${v}" ${cur === v ? 'selected' : ''}>${v === 'off' ? 'Hidden (Rule 1)' : v.toUpperCase()}</option>`;
              }).join('')}
            </select>
          </div>
        </div>

        ${isEditorialMode ? `
          <div class="field-row">
            <label class="field-label" for="inp-ed-theme">Editorial Card Surface (Zero Chrome)</label>
            <select class="field-select" id="inp-ed-theme" data-bind="editorialTheme">
              <option value="dark" ${(obj.editorialTheme || 'dark') === 'dark' ? 'selected' : ''}>Obsidian Void (#050608) — White Ink</option>
              <option value="bone" ${obj.editorialTheme === 'bone' ? 'selected' : ''}>Editorial Bleached Bone (#EAE8E2) — Black Ink</option>
            </select>
          </div>
        ` : `
          <div class="field-grid-2">
            <div class="field-row">
              <label class="field-label" for="inp-art">Edition G4 Sculpture (${isPhotoMode ? 'Symmetrical Frame Wings' : 'Main Canvas'})</label>
              <select class="field-select" id="inp-art" data-bind="artwork">
                <option value="">[ None ]</option>
                ${DATA.artworks.map((a) => `<option value="${esc(a.path)}" ${obj.artwork === a.path ? 'selected' : ''}>${esc(a.label)}</option>`).join('')}
              </select>
            </div>
            ${isPhotoMode ? `
              <div class="field-row">
                <label class="field-label" for="inp-strip-side">DJ / Photo Framing Style</label>
                <select class="field-select" id="inp-strip-side" data-bind="canvasMode">
                  <option value="photo-frame-both" ${obj.canvasMode === 'photo-frame-both' ? 'selected' : ''}>Symmetrical G4 Chrome Frame (Both Sides)</option>
                  <option value="photo-clean" ${obj.canvasMode === 'photo-clean' ? 'selected' : ''}>Clean Standardized Cover (Zero Chrome)</option>
                </select>
              </div>
            ` : `
              <div class="field-row">
                <label class="field-label" for="inp-scrim">Contrast Scrim (${Math.round((obj._scrimScale ?? 1) * 100)}%)</label>
                <input type="range" id="inp-scrim" min="0.3" max="1.5" step="0.05" value="${obj._scrimScale ?? 1}" data-special="scrimScale">
              </div>
            `}
          </div>
        `}

        <div class="field-row">
          <label class="field-label" for="inp-crosshairs">Crosshair Reticle Marks (+)</label>
          <select class="field-select" id="inp-crosshairs" data-special="toggleCrosshairs">
            <option value="on" ${(obj.crosshairs && obj.crosshairs.length) ? 'selected' : ''}>Show Reticle Marks</option>
            <option value="off" ${(!obj.crosshairs || !obj.crosshairs.length) ? 'selected' : ''}>Hidden (Clean Canvas)</option>
          </select>
        </div>

        ${isPhotoMode ? `
          <div class="photo-upload-box">
            <span class="field-label" style="color:var(--cyan);">Upload Real Artist / Venue Photo:</span>
            <input type="file" id="inp-photo-upload" accept="image/*">
            ${obj.customPhotoDataUrl ? '<button type="button" class="btn btn--sm btn--ghost" id="btn-clear-photo">Clear Photo</button>' : ''}
          </div>
        ` : ''}
      </div>
    `);

    // 2. Headlines & Editorial Lines
    const dispLines = activeView.displayLines || [];
    const edLines = activeView.editorialLines || [];
    const hasWordmark = Boolean(obj.wordmark);
    blocks.push(`
      <div class="form-group">
        <h3 class="form-group__title">02 // Headlines &amp; Copy ${hasSlides ? `(Editing Slide ${activeView.slides[state.activeSlideIndex].slide})` : ''}</h3>
        ${hasWordmark ? `
          <div class="field-row">
            <label class="field-label">Wordmark Tagline / Subline</label>
            <input class="field-input" data-bind="wordmark.subline" value="${esc(obj.wordmark.subline || '')}" placeholder="e.g. THE RITUAL STARTS HERE.">
          </div>
        ` : ''}
        ${obj.artistBadge !== undefined ? `
          <div class="field-row">
            <label class="field-label">Artist / Performance Kicker</label>
            <input class="field-input" data-bind="artistBadge" value="${esc(obj.artistBadge || '')}">
          </div>
        ` : ''}
        ${dispLines.map((line, i) => `
          <div class="field-row">
            <label class="field-label">Display Headline Line ${i + 1}</label>
            <input class="field-input" data-bind="${slidePrefix}displayLines.${i}" value="${esc(line)}">
          </div>
        `).join('')}
        ${edLines.map((line, i) => `
          <div class="field-row">
            <label class="field-label">Subheadline / Editorial Line ${i + 1}</label>
            <input class="field-input" data-bind="${slidePrefix}editorialLines.${i}" value="${esc(line)}">
          </div>
        `).join('')}
      </div>
    `);

    // 3. Full Lineup 5-Act Matrix (Post 14 & T4)
    if (Array.isArray(obj.lineupList) && obj.lineupList.length) {
      blocks.push(`
        <div class="form-group">
          <h3 class="form-group__title">03 // ${obj.lineupList.length}-Performance Lineup Matrix</h3>
          ${obj.lineupList.map((row, idx) => `
            <div class="field-grid-3">
              <input class="field-input" data-bind="lineupList.${idx}.index" value="${esc(row.index)}" aria-label="Index ${idx + 1}">
              <input class="field-input" data-bind="lineupList.${idx}.name" value="${esc(row.name)}" aria-label="Performance ${idx + 1}">
              <input class="field-input" data-bind="lineupList.${idx}.tag" value="${esc(row.tag)}" aria-label="Tag ${idx + 1}">
            </div>
          `).join('')}
        </div>
      `);
    }

    // 4. Spec / Editorial Info Rows
    const tRows = activeView.techRows || [];
    if (tRows.length) {
      blocks.push(`
        <div class="form-group">
          <h3 class="form-group__title">03 // Structured Spec / Protocol Rows</h3>
          ${tRows.map((row, idx) => `
            <div class="field-grid-2">
              <input class="field-input" data-bind="${slidePrefix}techRows.${idx}.label" value="${esc(row.label)}">
              <input class="field-input" data-bind="${slidePrefix}techRows.${idx}.value" value="${esc(row.value)}">
            </div>
          `).join('')}
        </div>
      `);
    }

    // 5. Corner Signatures & Footer
    const tl = activeView.cornerTL || ['', ''];
    const tr = activeView.cornerTR || ['', ''];
    blocks.push(`
      <div class="form-group">
        <h3 class="form-group__title">04 // Corner Framing &amp; Footer Metadata</h3>
        <div class="field-grid-2">
          <div class="field-row"><label class="field-label">Top Left 1</label><input class="field-input" data-bind="${slidePrefix}cornerTL.0" value="${esc(tl[0] || '')}"></div>
          <div class="field-row"><label class="field-label">Top Left 2</label><input class="field-input" data-bind="${slidePrefix}cornerTL.1" value="${esc(tl[1] || '')}"></div>
          <div class="field-row"><label class="field-label">Top Right 1</label><input class="field-input" data-bind="${slidePrefix}cornerTR.0" value="${esc(tr[0] || '')}"></div>
          <div class="field-row"><label class="field-label">Top Right 2</label><input class="field-input" data-bind="${slidePrefix}cornerTR.1" value="${esc(tr[1] || '')}"></div>
        </div>
        ${(obj.detailsBlock?.items || []).map((item, idx) => `
          <div class="field-row"><label class="field-label">Bottom Detail ${idx + 1}</label><input class="field-input" data-bind="detailsBlock.items.${idx}" value="${esc(item)}"></div>
        `).join('')}
        <div class="field-row"><label class="field-label">Footer Right Signature</label><input class="field-input" data-bind="${slidePrefix}footerRight" value="${esc(activeView.footerRight || '')}"></div>
      </div>
    `);

    // 6. Caption & Storyboard notes (for Posts)
    if (state.activePostId) {
      blocks.push(`
        <div class="form-group">
          <h3 class="form-group__title">05 // Instagram Caption &amp; Production Brief</h3>
          <div class="field-row">
            <label class="field-label">Instagram Caption</label>
            <textarea class="field-textarea" rows="3" data-bind="caption">${esc(obj.caption || '')}</textarea>
          </div>
          <div class="field-row">
            <label class="field-label">Production Notes</label>
            <textarea class="field-textarea" rows="2" data-bind="productionNotes">${esc(obj.productionNotes || '')}</textarea>
          </div>
          ${Array.isArray(obj.storyboard) ? `
            <div style="font-size:0.72rem;color:var(--silver);border-top:1px solid var(--hairline);padding-top:0.6rem;">
              <strong style="color:var(--cyan);">9:16 REEL STORYBOARD:</strong>
              ${obj.storyboard.map((sb) => `<div style="margin-top:0.3rem;"><strong>Shot ${esc(sb.shot)} (${esc(sb.time)}):</strong> ${esc(sb.visual)} ${sb.copy ? `<code>${esc(sb.copy)}</code>` : ''}</div>`).join('')}
              ${obj.audioSpec ? `<div style="margin-top:0.4rem;color:var(--amber);"><strong>Audio:</strong> ${esc(obj.audioSpec)}</div>` : ''}
            </div>
          ` : ''}
        </div>
      `);
    }

    form.innerHTML = blocks.join('');

    // Wire photo uploader if present
    const fileInput = document.getElementById('inp-photo-upload');
    if (fileInput) {
      fileInput.addEventListener('change', (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          const cur = getActiveObject();
          if (!cur) return;
          cur.customPhotoDataUrl = reader.result;
          state.stageMode = 'svg';
          saveActiveObject(cur);
          renderStagePreview();
          populateInspectorForm();
          document.getElementById('export-status').textContent = `Loaded real photo (${file.name}) into template — ready to Export .PNG!`;
        };
        reader.readAsDataURL(file);
      });
    }
    const clearBtn = document.getElementById('btn-clear-photo');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        const cur = getActiveObject();
        if (!cur) return;
        delete cur.customPhotoDataUrl;
        saveActiveObject(cur);
        renderStagePreview();
        populateInspectorForm();
      });
    }
  }

  function applyPath(target, dotPath, value) {
    const parts = dotPath.split('.');
    let cur = target;
    for (let i = 0; i < parts.length - 1; i++) {
      const k = Number.isNaN(Number(parts[i])) ? parts[i] : Number(parts[i]);
      if (cur[k] === undefined) cur[k] = {};
      cur = cur[k];
    }
    const last = Number.isNaN(Number(parts[parts.length - 1])) ? parts[parts.length - 1] : Number(parts[parts.length - 1]);
    cur[last] = value;
  }

  function openPostInspector(postId) {
    state.activeTemplateId = null;
    state.activePostId = postId;
    state.activeSlideIndex = 0;
    const obj = getEffectivePost(postId);
    state.stageMode = 'svg';
    document.getElementById('inspector-eyebrow').textContent = `POST ${obj.id} // ${obj.publishDate} · TYPE ${obj.visualType} · ${obj.templateName}`;
    document.getElementById('inspector-title').textContent = obj.title;
    document.getElementById('btn-prev-post').hidden = false;
    document.getElementById('btn-next-post').hidden = false;
    document.getElementById('btn-archive-post').hidden = false;
    document.getElementById('btn-delete-post').hidden = false;
    document.getElementById('mode-static-btn').hidden = false;
    document.getElementById('export-status').textContent = '';
    renderStagePreview();
    populateInspectorForm();
    if (!inspectorDialog.open) inspectorDialog.showModal();
  }

  function openTemplateInspector(tplId) {
    state.activePostId = null;
    state.activeTemplateId = tplId;
    state.activeSlideIndex = 0;
    state.stageMode = 'svg';
    const tpl = DATA.masterTemplates.find((t) => t.id === tplId);
    document.getElementById('inspector-eyebrow').textContent = `MASTER TEMPLATE ${tpl.id} // ${tpl.aspect} (${tpl.width}×${tpl.height})`;
    document.getElementById('inspector-title').textContent = tpl.name;
    document.getElementById('btn-prev-post').hidden = true;
    document.getElementById('btn-next-post').hidden = true;
    document.getElementById('btn-archive-post').hidden = true;
    document.getElementById('btn-delete-post').hidden = true;
    document.getElementById('mode-static-btn').hidden = true;
    document.getElementById('export-status').textContent = '';
    renderStagePreview();
    populateInspectorForm();
    if (!inspectorDialog.open) inspectorDialog.showModal();
  }

  /* ========================================================================
   * EXPORT ENGINE (EMBEDDED FONTS + ARTWORK -> SELF-CONTAINED SVG & PNG)
   * ====================================================================== */

  function triggerDownload(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  async function fetchAsDataUrl(url) {
    if (assetDataUrlCache.has(url)) return assetDataUrlCache.get(url);
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status} fetching ${url}`);
    const blob = await res.blob();
    const dataUrl = await new Promise((resolve, reject) => {
      const r = new FileReader();
      r.onload = () => resolve(r.result);
      r.onerror = () => reject(r.error);
      r.readAsDataURL(blob);
    });
    assetDataUrlCache.set(url, dataUrl);
    return dataUrl;
  }

  async function buildSelfContainedSvg(obj) {
    const fontFiles = [
      'KHAOS-Display.ttf',
      'KHAOS-MonolithGrotesk-Bold.ttf', 'KHAOS-MonolithGrotesk-Regular.ttf',
      'KHAOS-Displacement-Bold.ttf', 'KHAOS-Displacement-Regular.ttf',
      'KHAOS-Frequency-Bold.ttf', 'KHAOS-Frequency-Regular.ttf',
      'KHAOS-Monolith.ttf', 'KHAOS-Fracture.ttf',
      'KHAOS-LiquidBlade.ttf', 'KHAOS-Signal.ttf', 'KHAOS-Vortex.ttf',
      'Montserrat-300.ttf', 'Montserrat-400.ttf', 'Montserrat-500.ttf', 'Inter-800.ttf', 'Michroma-400.ttf'
    ];
    const fontDataUrls = {};
    await Promise.all(fontFiles.map(async (f) => {
      try { fontDataUrls[f] = await fetchAsDataUrl(`/fonts/${f}`); } catch {}
    }));
    const artDataUrl = obj.artwork ? await fetchAsDataUrl(`/${obj.artwork.replace(/^\/+/, '')}`) : '';
    return buildPostSvg(obj, {
      prefix: `exp${obj.id}`,
      includeXmlHeader: true,
      fontDataUrls,
      artworkHrefOverride: artDataUrl,
      slideIndex: state.activeSlideIndex
    });
  }

  async function exportCurrentSvg() {
    const obj = getActiveObject();
    if (!obj) return;
    const status = document.getElementById('export-status');
    status.textContent = 'Packaging self-contained vector .SVG…';
    try {
      const svg = await buildSelfContainedSvg(obj);
      const slideTag = Array.isArray(obj.slides) ? `_SLIDE_${obj.slides[state.activeSlideIndex].slide}` : '';
      const name = `${obj.slug || obj.id}${slideTag}.svg`;
      triggerDownload(new Blob([svg], { type: 'image/svg+xml;charset=utf-8' }), name);
      status.textContent = `Downloaded ${name}`;
    } catch (err) {
      status.textContent = `SVG export error: ${err.message}`;
    }
  }

  async function exportCurrentPng() {
    const obj = getActiveObject();
    if (!obj) return;
    const status = document.getElementById('export-status');
    const W = obj.canvasWidth || 1080;
    const H = obj.canvasHeight || 1350;
    status.textContent = `Rasterizing ${W}×${H} PNG with embedded fonts & assets…`;
    try {
      const svg = await buildSelfContainedSvg(obj);
      const svgUrl = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml;charset=utf-8' }));
      const img = new Image();
      img.width = W;
      img.height = H;
      await new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = () => reject(new Error('SVG rasterization failed'));
        img.src = svgUrl;
      });
      if (img.decode) await img.decode().catch(() => {});

      const canvas = document.createElement('canvas');
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, W, H);
      ctx.drawImage(img, 0, 0, W, H);
      URL.revokeObjectURL(svgUrl);

      const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
      const slideTag = Array.isArray(obj.slides) ? `_SLIDE_${obj.slides[state.activeSlideIndex].slide}` : '';
      const name = `${obj.slug || obj.id}${slideTag}_${W}x${H}.png`;
      triggerDownload(blob, name);
      status.textContent = `Exported ${name} (${W}×${H} px).`;
    } catch (err) {
      status.textContent = `PNG export error: ${err.message}`;
    }
  }

  /* ========================================================================
   * BATCH FILL [TO CONFIRM]
   * ====================================================================== */

  function deepReplace(val, pairs) {
    if (typeof val === 'string') {
      let out = val;
      for (const [pat, rep] of pairs) {
        if (rep) out = out.split(pat).join(rep);
      }
      return out;
    }
    if (Array.isArray(val)) return val.map((x) => deepReplace(x, pairs));
    if (val && typeof val === 'object') {
      const next = {};
      for (const [k, v] of Object.entries(val)) next[k] = deepReplace(v, pairs);
      return next;
    }
    return val;
  }

  /* ========================================================================
   * EVENT BINDING
   * ====================================================================== */

  function switchView(viewName) {
    state.view = viewName;
    document.querySelectorAll('[data-view]').forEach((t) => {
      t.setAttribute('aria-selected', String(t.dataset.view === viewName));
    });
    ['ig', 'templates', 'marketing', 'sequence', 'specs'].forEach((v) => {
      document.getElementById(`panel-${v}`).hidden = v !== viewName;
    });
    const isPostView = viewName === 'ig' || viewName === 'sequence';
    document.getElementById('phase-filter-row').hidden = !isPostView;
    document.getElementById('search-wrapper').hidden = !isPostView;
    document.getElementById('ig-controls-row').hidden = viewName !== 'ig';
    renderActiveView();
  }

  function bindEvents() {
    document.querySelectorAll('[data-view]').forEach((tab) => {
      tab.addEventListener('click', () => switchView(tab.dataset.view));
    });

    document.querySelectorAll('[data-phase]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.phase = btn.dataset.phase;
        document.querySelectorAll('[data-phase]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        renderActiveView();
      });
    });

    document.querySelectorAll('[data-vtype]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.vtype = btn.dataset.vtype;
        document.querySelectorAll('[data-vtype]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        renderActiveView();
      });
    });

    document.getElementById('post-search').addEventListener('input', (e) => {
      state.search = e.target.value;
      renderActiveView();
    });

    const igShell = document.getElementById('ig-shell');
    document.querySelectorAll('[data-crop-btn]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.crop = btn.dataset.cropBtn;
        igShell.dataset.crop = state.crop;
        document.querySelectorAll('[data-crop-btn]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      });
    });

    document.querySelectorAll('[data-order-btn]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.order = btn.dataset.orderBtn;
        document.querySelectorAll('[data-order-btn]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        renderActiveView();
      });
    });

    document.querySelectorAll('[data-dj-style]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.djStyle = btn.dataset.djStyle;
        document.querySelectorAll('[data-dj-style]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        renderActiveView();
      });
    });

    const fontSel = document.getElementById('global-font-select');
    if (fontSel) {
      fontSel.addEventListener('change', (e) => {
        state.globalFont = e.target.value || 'architectural';
        renderActiveView();
      });
    }

    document.getElementById('btn-toggle-labels').addEventListener('click', (e) => {
      state.showLabels = !state.showLabels;
      igShell.dataset.igLabels = String(state.showLabels);
      e.currentTarget.setAttribute('aria-pressed', String(state.showLabels));
    });

    document.getElementById('btn-reset-all').addEventListener('click', () => {
      state.edits = {};
      saveEdits();
      renderActiveView();
    });

    // Modals open/close
    const batchDialog = document.getElementById('batch-fill-dialog');
    document.getElementById('btn-open-batch-fill').addEventListener('click', () => batchDialog.showModal());
    document.getElementById('btn-close-batch').addEventListener('click', () => batchDialog.close());
    document.getElementById('btn-close-inspector').addEventListener('click', () => inspectorDialog.close());

    [inspectorDialog, batchDialog].forEach((dlg) => {
      dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
    });

    // Main content delegated clicks
    document.getElementById('main-content').addEventListener('click', (e) => {
      const archBtn = e.target.closest('[data-archive-post]');
      if (archBtn) { archivePost(archBtn.dataset.archivePost); return; }

      const restoreBtn = e.target.closest('[data-restore-post]');
      if (restoreBtn) { restorePost(restoreBtn.dataset.restorePost); return; }

      const delBtn = e.target.closest('[data-delete-post]');
      if (delBtn) { deletePost(delBtn.dataset.deletePost); return; }

      const openPost = e.target.closest('[data-open-post]');
      if (openPost) { openPostInspector(openPost.dataset.openPost); return; }

      const openTpl = e.target.closest('[data-open-template]');
      if (openTpl) { openTemplateInspector(openTpl.dataset.openTemplate); return; }

      const copyCap = e.target.closest('[data-copy-post-caption]');
      if (copyCap) {
        const p = getEffectivePost(copyCap.dataset.copyPostCaption);
        if (p) {
          navigator.clipboard?.writeText(p.caption || '').catch(() => {});
          const orig = copyCap.textContent;
          copyCap.textContent = 'Copied ✓';
          setTimeout(() => { copyCap.textContent = orig; }, 1200);
        }
        return;
      }

      if (e.target.closest('#mp-open-batch-btn')) {
        batchDialog.showModal();
        return;
      }

      const hexBtn = e.target.closest('[data-copy-hex]');
      if (hexBtn) {
        const hex = hexBtn.dataset.copyHex;
        navigator.clipboard?.writeText(hex).catch(() => {});
        const span = hexBtn.querySelector('.swatch-btn__hex');
        span.textContent = `${hex} · COPIED`;
        setTimeout(() => { span.textContent = hex; }, 1100);
      }
    });

    // Sprint checklist persistence
    document.getElementById('main-content').addEventListener('change', (e) => {
      const chk = e.target.closest('[data-sprint-check]');
      if (!chk) return;
      state.sprintChecks[chk.dataset.sprintCheck] = chk.checked;
      saveJson(SPRINT_KEY, state.sprintChecks);
      chk.closest('.sprint-task-item')?.classList.toggle('is-done', chk.checked);
    });

    // Stage slide / preset bar clicks
    document.getElementById('stage-slide-bar').addEventListener('click', (e) => {
      const slideBtn = e.target.closest('[data-slide-pick]');
      if (slideBtn) {
        state.activeSlideIndex = Number(slideBtn.dataset.slidePick) || 0;
        state.stageMode = 'svg';
        renderStagePreview();
        populateInspectorForm();
        return;
      }
      const presetBtn = e.target.closest('[data-story-preset]');
      if (presetBtn) {
        const pr = STORY_PRESETS[Number(presetBtn.dataset.storyPreset)];
        const cur = getActiveObject();
        if (pr && cur) {
          cur.displayLines = [...pr.lines];
          cur.editorialLines = [...pr.ed];
          saveActiveObject(cur);
          renderStagePreview();
          populateInspectorForm();
        }
      }
    });

    // Inspector mode / prev / next / reset
    document.getElementById('mode-static-btn').addEventListener('click', () => { state.stageMode = 'png'; renderStagePreview(); });
    document.getElementById('mode-svg-btn').addEventListener('click', () => { state.stageMode = 'svg'; renderStagePreview(); });

    document.getElementById('btn-prev-post').addEventListener('click', () => {
      if (!state.activePostId) return;
      const active = getActivePostsRaw();
      if (!active.length) return;
      const idx = active.findIndex((p) => p.id === state.activePostId);
      openPostInspector(active[(idx - 1 + active.length) % active.length].id);
    });
    document.getElementById('btn-next-post').addEventListener('click', () => {
      if (!state.activePostId) return;
      const active = getActivePostsRaw();
      if (!active.length) return;
      const idx = active.findIndex((p) => p.id === state.activePostId);
      openPostInspector(active[(idx + 1) % active.length].id);
    });
    document.getElementById('btn-archive-post').addEventListener('click', () => {
      if (state.activePostId) archivePost(state.activePostId);
    });
    document.getElementById('btn-delete-post').addEventListener('click', () => {
      if (state.activePostId) deletePost(state.activePostId);
    });
    document.getElementById('btn-reset-post').addEventListener('click', () => {
      if (state.activePostId) delete state.edits[state.activePostId];
      else if (state.activeTemplateId) delete state.edits[`TPL_${state.activeTemplateId}`];
      saveEdits();
      state.stageMode = 'svg';
      renderActiveView();
      renderStagePreview();
      populateInspectorForm();
      document.getElementById('export-status').textContent = 'Restored defaults.';
    });

    // Inspector live form editing
    const form = document.getElementById('inspector-form');
    const handleEdit = (e) => {
      const el = e.target;
      if (!el || (!el.dataset.bind && !el.dataset.special)) return;
      const cur = getActiveObject();
      if (!cur) return;

      if (el.dataset.bind) {
        applyPath(cur, el.dataset.bind, el.value);
      } else if (el.dataset.special === 'wordmarkVariant') {
        if (!cur.wordmark) cur.wordmark = { enabled: true, variant: 'white', x: 64, y: 1226, width: 170, align: 'left', subline: '' };
        if (el.value === 'off') cur.wordmark.enabled = false;
        else { cur.wordmark.enabled = true; cur.wordmark.variant = el.value; }
      } else if (el.dataset.special === 'scrimScale') {
        cur._scrimScale = Number(el.value);
        const lbl = document.querySelector('label[for="inp-scrim"]');
        if (lbl) lbl.textContent = `Contrast Scrim (${Math.round(cur._scrimScale * 100)}%)`;
      } else if (el.dataset.special === 'toggleCrosshairs') {
        if (el.value === 'off') {
          if (cur.crosshairs && cur.crosshairs.length) cur._savedCrosshairs = deepClone(cur.crosshairs);
          cur.crosshairs = [];
        } else {
          const origBase = state.activePostId ? DATA.posts.find((p) => p.id === state.activePostId) : null;
          cur.crosshairs = cur._savedCrosshairs || (origBase?.crosshairs?.length ? deepClone(origBase.crosshairs) : [[64, 180], [1016, 180]]);
        }
      }

      state.stageMode = 'svg';
      saveActiveObject(cur);
      renderStagePreview();
    };
    form.addEventListener('input', handleEdit);
    form.addEventListener('change', handleEdit);

    // Export actions
    document.getElementById('btn-download-svg').addEventListener('click', exportCurrentSvg);
    document.getElementById('btn-download-png').addEventListener('click', exportCurrentPng);
    document.getElementById('btn-copy-caption').addEventListener('click', () => {
      const obj = getActiveObject();
      if (!obj) return;
      navigator.clipboard?.writeText(obj.caption || '').then(() => {
        document.getElementById('export-status').textContent = 'Caption copied to clipboard ✓';
      });
    });
    document.getElementById('btn-copy-json').addEventListener('click', () => {
      const obj = getActiveObject();
      if (!obj) return;
      navigator.clipboard?.writeText(JSON.stringify(obj, null, 2)).then(() => {
        document.getElementById('export-status').textContent = 'Post JSON copied to clipboard ✓';
      });
    });

    // Batch fill submit
    document.getElementById('batch-fill-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const val = (k) => String(fd.get(k) || '').trim();

      const globalPairs = [
        ['22:00 [TO CONFIRM]', val('doors')],
        ['[AGE REQUIREMENT TO CONFIRM]', val('age')],
        ['EVENT DAY [HOUR TO CONFIRM]', val('dispatch')],
        ['ADVANCE PASSES ONLY [TO CONFIRM]', val('tickets')],
        ['[BAR INFORMATION TO CONFIRM]', val('bar')],
        ['[PAYMENT METHODS TO CONFIRM]', val('bar')],
        ['[PARKING INFORMATION TO CONFIRM]', val('parking')],
        ['[SHUTTLE INFORMATION TO CONFIRM]', val('parking')]
      ].filter(([, v]) => Boolean(v));

      const artistOverrides = {
        '05': { c: val('a1_country'), d: val('a1_desc') },
        '06': { c: val('a2_country'), d: val('a2_desc') },
        '07': { c: val('a3_country'), d: val('a3_desc') },
        '08': { c: val('a4_country'), d: val('a4_desc') },
        '09': { c: val('a5_country'), d: val('a5_desc') },
        '10': { c: val('a6_country'), d: val('a6_desc') }
      };

      let updated = 0;
      for (const base of DATA.posts) {
        const before = getEffectivePost(base.id);
        let after = globalPairs.length ? deepReplace(before, globalPairs) : deepClone(before);
        const ao = artistOverrides[base.id];
        if (ao && (ao.c || ao.d)) {
          const ap = [];
          if (ao.c) ap.push(['[COUNTRY TO CONFIRM]', ao.c]);
          if (ao.d) ap.push(['[MUSICAL DESCRIPTORS TO CONFIRM]', ao.d]);
          after = deepReplace(after, ap);
        }
        if (JSON.stringify(before) !== JSON.stringify(after)) {
          state.edits[base.id] = after;
          updated++;
        }
      }

      saveEdits();
      renderActiveView();
      document.getElementById('batch-fill-status').textContent = updated
        ? `Updated ${updated} posts in live SVG preview ✓`
        : 'Enter at least one field to apply.';
    });

    // Support deep link params (?view=marketing, ?post=11, ?template=T3, ?font=monolith)
    const params = new URLSearchParams(window.location.search);
    if (params.get('font') && FONT_STYLES[params.get('font')]) {
      state.globalFont = params.get('font');
      const fs = document.getElementById('global-font-select');
      if (fs) fs.value = state.globalFont;
    }
    if (params.get('view') && ['ig', 'templates', 'marketing', 'sequence', 'specs'].includes(params.get('view'))) {
      switchView(params.get('view'));
    }
    if (params.get('post')) {
      const pid = params.get('post').padStart(2, '0');
      if (DATA.posts.some((p) => p.id === pid)) openPostInspector(pid);
    }
    if (params.get('template')) {
      const tid = params.get('template').toUpperCase();
      if (DATA.masterTemplates.some((t) => t.id === tid)) openTemplateInspector(tid);
    }
  }

  // Expose archive / restore / delete functions globally for direct console/script usage
  window.khaosArchivePost = archivePost;
  window.khaosRestorePost = restorePost;
  window.khaosDeletePost = deletePost;

  bindEvents();
  updateTelemetry();
  renderActiveView();
})();
