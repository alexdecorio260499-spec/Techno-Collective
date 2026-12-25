// RUPTURE Studio — KHAOS Transmission 01 Clean Campaign Workspace & IG Feed Renderer
// Styled with Edition G4's sleek Instagram feed mockup, Live SVG Customizer integration,
// 8 Master Templates library, and interactive January Launch Marketing Plan.

const STATUS_OPTIONS = ['Planned', 'In Production', 'Ready', 'Published'];

const KHAOS_MASTER_OPTIONS = [
  { file: '', label: 'None — Pure Editorial Info (Type C)' },
  { file: 'RUPTURE_M156_v1.jpg', label: 'RUPTURE_M156 — Liquid Spiral Ribbon' },
  { file: 'RUPTURE_M160_v1.jpg', label: 'RUPTURE_M160 — Draped Chrome Fold' },
  { file: 'RUPTURE_M164_v1.jpg', label: 'RUPTURE_M164 — Symmetrical Wing Monolith' },
  { file: 'RUPTURE_M165_v1.jpg', label: 'RUPTURE_M165 — Dark Concentric Vortex Portal' },
  { file: 'RUPTURE_M167_v1.jpg', label: 'RUPTURE_M167 — Fluid Chrome Loop Ribbon' },
  { file: 'RUPTURE_M172_v1.jpg', label: 'RUPTURE_M172 — Helical Chrome Coil' },
  { file: 'RUPTURE_M173_v1.jpg', label: 'RUPTURE_M173 — Split Chrome Eclipse' },
  { file: 'RUPTURE_M174_v1.jpg', label: 'RUPTURE_M174 — Chrome Glitch Monolith' },
  { file: 'RUPTURE_M175_v1.jpg', label: 'RUPTURE_M175 — Zero-G Mercury Droplets' },
  { file: 'RUPTURE_M176_v1.jpg', label: 'RUPTURE_M176 — Brutalist Razor Fin Stack' },
  { file: 'RUPTURE_M177_v1.jpg', label: 'RUPTURE_M177 — Molten Chrome Mobius Loop' },
  { file: 'RUPTURE_M178_v1.jpg', label: 'RUPTURE_M178 — Shattered Mirror Prism' },
  { file: 'RUPTURE_M179_v1.jpg', label: 'RUPTURE_M179 — Liquid Mercury Draped Veil' },
  { file: 'RUPTURE_M180_v1.jpg', label: 'RUPTURE_M180 — Orbital Obsidian Mercury Halo' },
  { file: 'RUPTURE_M182_v1.jpg', label: 'RUPTURE_M182 — Coalescing Mercury Bridge' },
  { file: 'RUPTURE_M183_v1.jpg', label: 'RUPTURE_M183 — Panoramic Standing Wave (16:9)' },
  { file: 'RUPTURE_M184_v1.jpg', label: 'RUPTURE_M184 — Tectonic Shear Wedge' },
  { file: 'RUPTURE_M185_v1.jpg', label: 'RUPTURE_M185 — Cybernetic Ribbed Spine' },
  { file: 'RUPTURE_M186_v1.jpg', label: 'RUPTURE_M186 — Inverted Chrome Apex' },
  { file: 'RUPTURE_M190_v1.jpg', label: 'RUPTURE_M190 — Panoramic Twin Vortex (16:9)' }
];

function esc(s = '') {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function formatCopyWithHighlights(raw = '') {
  return esc(raw).replace(/(\[[^\]]*TO CONFIRM[^\]]*\])/g, '<span class="t01-confirm-chip">$1</span>');
}

function statusClass(status = 'Planned') {
  return status.toLowerCase().replace(/[^a-z0-9]+/g, '-');
}

export function computeEditorialCounts(posts = []) {
  const counts = { total: posts.length, Planned: 0, 'In Production': 0, Ready: 0, Published: 0 };
  for (const p of posts) {
    const st = STATUS_OPTIONS.includes(p.status) ? p.status : 'Planned';
    counts[st]++;
  }
  return counts;
}

/**
 * Clean Edition-G4 style top command banner with direct Live SVG Customizer & Marketing Hub buttons.
 */
export function renderEditorialDashboardBanner(data) {
  const info = data.eventInfo || {};
  const posts = data.posts || [];
  const counts = computeEditorialCounts(posts);
  const hubUrl = data.lookbookUrl || '/transmission01/overview/';

  return `
    <div class="campaign-dynamic-group-banner" style="border-color: rgba(255,255,255,0.22); background: linear-gradient(135deg, rgba(16,19,27,0.96), rgba(7,8,12,0.98));">
      <div class="campaign-dynamic-title">
        <span class="group-color-dot" style="background:#FFFFFF; width:14px; height:14px;"></span>
        <div>
          <strong>KHAOS // ${esc(info.event || 'TRANSMISSION 01')} — ${esc((info.date || 'Friday, 12 March 2027').toUpperCase())}</strong>
          <div class="mono muted text-xs">
            ${posts.length} rendered 4:5 posters (5×3 grid) · 6 performances (10 artists) · Edition G4 artworks · Launch: ${esc(info.campaignLaunch || '3 January 2027')} ·
            <span style="color:var(--cyan);">Planned ${counts['Planned']} · In Prod ${counts['In Production']} · Ready ${counts['Ready']} · Live ${counts['Published']}</span>
          </div>
        </div>
      </div>
      <div class="campaign-dynamic-controls">
        <a href="${esc(hubUrl)}" target="_blank" class="btn primary">Open Live SVG Customizer &amp; Lookbook ↗</a>
        <a href="${esc(hubUrl)}?view=templates" target="_blank" class="btn">Post Templates (8) ↗</a>
        <a href="${esc(hubUrl)}?view=marketing" target="_blank" class="btn">Marketing Plan ↗</a>
      </div>
    </div>
  `;
}

export function renderArchivedPostsDrawer(archivedPosts = [], basePath = '/campaign/editions/edition_khaos_transmission_01') {
  if (!archivedPosts.length) return '';
  return `
    <section class="t01-phase-section t01-archived-section" style="margin-top:28px; border-top:1px dashed rgba(245,201,118,0.35); padding-top:20px;">
      <div class="phase-header">
        <span class="mono phase-num" style="color:#f5c976; border-color:rgba(245,201,118,0.4);">ARCHIVE // ${archivedPosts.length}</span>
        <h3 class="phase-title">ARCHIVED POSTS (HIDDEN FROM ACTIVE FEED)</h3>
        <span class="phase-count mono muted">${archivedPosts.length} ARCHIVED</span>
      </div>
      <div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(230px, 1fr)); gap:14px; margin-top:14px;">
        ${archivedPosts.map((p) => {
          const imgSrc = p.imageUrl || (p.fileStem ? `${basePath}/posts/${p.fileStem}.jpg` : '');
          const archDate = p.archivedAt ? new Date(p.archivedAt).toLocaleDateString() : 'Archived';
          return `
            <article style="background:rgba(255,255,255,0.02); border:1px solid rgba(245,201,118,0.28); display:flex; flex-direction:column; opacity:0.9;">
              ${imgSrc ? `<div style="aspect-ratio:4/5; background:#000; overflow:hidden; border-bottom:1px solid var(--line); filter:grayscale(0.35);"><img src="${esc(imgSrc)}" alt="Archived Post ${esc(p.id)}" style="width:100%; height:100%; object-fit:cover; display:block;" loading="lazy"></div>` : ''}
              <div style="padding:10px; display:flex; flex-direction:column; gap:6px; flex:1;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <span class="mono text-xs" style="color:#f5c976;">POST ${esc(p.id)} · ARCHIVED</span>
                  <span class="mono muted text-xs">${esc(archDate)}</span>
                </div>
                <strong style="font-size:12px; color:#fff;">${esc(p.title || '')}</strong>
                <div class="mono muted text-xs">${esc(p.publishDate || p.timing || '')}</div>
                <div style="display:flex; gap:6px; margin-top:auto; padding-top:8px;">
                  <button type="button" class="btn small primary" data-t01-restore-post="${esc(p.id)}" style="flex:1;">↩ Restore</button>
                  <button type="button" class="btn small danger" data-t01-delete-post="${esc(p.id)}" data-from-archive="true" style="color:#ff6b6b; border-color:rgba(255,92,92,0.4); background:rgba(255,92,92,0.08);" title="Permanently delete post and files">🗑 Delete</button>
                </div>
              </div>
            </article>
          `;
        }).join('')}
      </div>
    </section>
  `;
}

/**
 * VIEW 01 (DEFAULT): Clean Instagram Feed Mockup — matching Edition G4's polished look!
 */
export function renderEditorialGridView(data, currentMeta = {}, aspectMode = 'portrait') {
  const posts = data.posts || [];
  const archivedPosts = data.archivedPosts || [];
  const profileSequence = [...posts].reverse(); // Post 15 down to Post 01 (live IG order)
  const basePath = currentMeta.basePath || data.basePath || '/campaign/editions/edition_khaos_transmission_01';
  const hubUrl = currentMeta.lookbookUrl || data.lookbookUrl || '/transmission01/overview/';
  const ver = encodeURIComponent(data.generatedAt || 't01v4');
  const avatarSrc = `${basePath}/posts/T01_POST_03_sq.jpg?v=${ver}`;
  const highlights = [
    { title: 'SIGNAL', img: `${basePath}/posts/T01_POST_01_sq.jpg?v=${ver}` },
    { title: 'CODE', img: `${basePath}/posts/T01_POST_04_sq.jpg?v=${ver}` },
    { title: 'LINEUP', img: `${basePath}/posts/T01_POST_11_sq.jpg?v=${ver}` },
    { title: 'GUIDE', img: `${basePath}/posts/T01_POST_12_sq.jpg?v=${ver}` },
    { title: 'PASSES', img: `${basePath}/posts/T01_POST_14_sq.jpg?v=${ver}` }
  ];

  return `
    <div class="ig-profile-wrapper">
      <div class="ig-profile-header">
        <div class="ig-avatar-wrap">
          <div class="ig-avatar-ring">
            <img src="${avatarSrc}" alt="KHAOS profile" class="ig-avatar-img">
          </div>
        </div>
        <div class="ig-profile-info">
          <div class="ig-username-row">
            <h1 class="ig-username">khaos.collective</h1>
            <span class="ig-badge">TRANSMISSION 01</span>
            <div class="ig-actions">
              <a href="${esc(hubUrl)}" target="_blank" class="btn small primary">Open Live SVG Customizer ↗</a>
              <a href="${esc(hubUrl)}?view=templates" target="_blank" class="btn small">Templates (8) ↗</a>
            </div>
          </div>
          <div class="ig-stats-row">
            <span><strong>${posts.length}</strong> posts</span>
            <span><strong>${data.eventInfo?.artistCount || 6}</strong> performances</span>
            <span><strong>8h</strong> sound</span>
            <span><strong>~150–200</strong> cap</span>
          </div>
          <div class="ig-bio">
            <div class="ig-bio-name">KHAOS COLLECTIVE</div>
            <div class="ig-bio-category mono muted">Underground Electronic Techno · Mauritius</div>
            <div class="ig-bio-desc">
              TRANSMISSION 01 · ${esc(data.eventInfo?.date || 'Friday, 12 March 2027')} · Secret Industrial Venue, Wolmar<br>
              ${esc((data.eventInfo?.artists || []).join(' · '))}<br>
              Campaign Launch: 3 January 2027 · Advance Passes Only
            </div>
            <a href="${esc(hubUrl)}" target="_blank" class="ig-bio-link">Interactive Transmission 01 SVG Customizer, 8 Templates &amp; Marketing Hub ↗</a>
          </div>
        </div>
      </div>

      <div class="ig-highlights">
        ${highlights.map((h) => `
          <div class="highlight-item">
            <div class="highlight-ring"><img src="${h.img}" alt="${esc(h.title)}"></div>
            <span class="mono">${esc(h.title)}</span>
          </div>
        `).join('')}
      </div>

      <div class="ig-feed-tabs">
        <div class="ig-feed-tab active">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M3 3h7v7H3zm11 0h7v7h-7zm-11 11h7v7H3zm11 0h7v7h-7z"/></svg>
          <span class="mono">TRANSMISSION 01 FEED (${posts.length} POSTS · CLICK ANY POST TO INSPECT OR CUSTOMIZE SVG)</span>
        </div>
      </div>

      <div class="ig-grid ${aspectMode === 'portrait' ? 'aspect-portrait' : 'aspect-square'}">
        ${profileSequence.map((p) => {
          const baseImg = aspectMode === 'sq'
            ? (p.squareUrl || `${basePath}/posts/${p.fileStem}_sq.jpg`)
            : (p.imageUrl || `${basePath}/posts/${p.fileStem}.jpg`);
          const imgSrc = `${baseImg}?v=${ver}`;
          return `
            <div class="ig-grid-item" data-t01-inspect="${esc(p.id)}" data-t01-kind="post" tabindex="0">
              <img src="${esc(imgSrc)}" alt="Post ${esc(p.id)} — ${esc(p.title)}" loading="lazy">
              ${p.isReel ? '<span class="mono" style="position:absolute;top:10px;right:10px;z-index:2;padding:3px 7px;background:rgba(0,0,0,0.72);border:1px solid rgba(255,255,255,0.25);font-size:10px;letter-spacing:0.12em;color:#fff;">▶ REEL</span>' : ''}
              ${p.isCarousel ? `<span class="mono" style="position:absolute;top:10px;right:10px;z-index:2;padding:3px 7px;background:rgba(0,0,0,0.72);border:1px solid rgba(255,255,255,0.25);font-size:10px;letter-spacing:0.12em;color:#fff;">❐ ${(p.placeholderSpec?.slides || []).length} SLIDES</span>` : ''}
              <div class="ig-grid-overlay">
                <div class="ig-overlay-header">
                  <span class="mono ig-post-badge">POST ${esc(p.id)}</span>
                  <span class="mono t01-vt-pill vt-${(p.visualType || 'A').toLowerCase()}">TYPE ${esc(p.visualType)} · ${esc(p.template || '')}</span>
                </div>
                <div class="ig-overlay-title">${esc(p.title)}</div>
                <div class="ig-overlay-meta mono muted">${esc(p.publishDate || p.timing)} · ${esc(p.format)}</div>
                <div class="ig-overlay-actions">
                  <button type="button" class="btn small primary">Inspect &amp; Edit</button>
                  <a href="${esc(hubUrl)}?post=${esc(p.id)}" target="_blank" class="btn small" onclick="event.stopPropagation()">Live SVG ↗</a>
                </div>
                <div class="ig-overlay-actions" style="margin-top:5px;">
                  <button type="button" class="btn small" data-t01-archive-post="${esc(p.id)}" onclick="event.stopPropagation()" style="color:#f5c976; border-color:rgba(245,201,118,0.4); background:rgba(245,201,118,0.08);" title="Archive post (hide from feed, keep restorable)">Archive</button>
                  <button type="button" class="btn small danger" data-t01-delete-post="${esc(p.id)}" onclick="event.stopPropagation()" style="color:#ff6b6b; border-color:rgba(255,92,92,0.4); background:rgba(255,92,92,0.08);" title="Delete post and rendered files permanently">Delete</button>
                </div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
      ${renderArchivedPostsDrawer(archivedPosts, basePath)}
    </div>
  `;
}

/**
 * VIEW 02: Marketing Plan & 8 Master Templates right inside RUPTURE Studio.
 */
export function renderEditorialMarketingView(data, currentMeta = {}) {
  const mp = data.marketingPlan || {};
  const templates = data.templatesSummary || [];
  const hubUrl = currentMeta.lookbookUrl || data.lookbookUrl || '/transmission01/overview/';

  return `
    <div class="t01-workspace" style="display:flex; flex-direction:column; gap:28px;">
      <!-- 8 LIVE MASTER TEMPLATES -->
      <section class="t01-phase-section">
        <div class="phase-header">
          <span class="mono phase-num">TEMPLATES // 01–08</span>
          <h3 class="phase-title">REUSABLE POST, LINEUP, ARTIST &amp; STORY TEMPLATES</h3>
          <a href="${esc(hubUrl)}?view=templates" target="_blank" class="btn small primary" style="margin-left:auto;">Open All 8 in Live SVG Customizer ↗</a>
        </div>
        <div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(260px, 1fr)); gap:16px; margin-top:14px;">
          ${templates.map((t) => `
            <article style="background:rgba(255,255,255,0.025); border:1px solid var(--line); display:flex; flex-direction:column;">
              <a href="${esc(hubUrl)}?template=${esc(t.id)}" target="_blank" style="display:block; aspect-ratio:4/5; background:#000; overflow:hidden; border-bottom:1px solid var(--line);">
                <img src="${esc(t.previewPng)}" alt="${esc(t.name)}" style="width:100%; height:100%; object-fit:contain;" loading="lazy">
              </a>
              <div style="padding:12px; display:flex; flex-direction:column; gap:6px; flex:1;">
                <div style="display:flex; gap:6px; align-items:center;">
                  <span class="mono t01-vt-pill vt-${t.visualType.toLowerCase()}">TYPE ${esc(t.visualType)}</span>
                  <span class="mono muted text-xs">${esc(t.aspect)}</span>
                </div>
                <strong style="font-size:13px; color:#fff;">${esc(t.name)}</strong>
                <p class="muted text-xs" style="margin:0; flex:1;">${esc(t.useFor)}</p>
                <div style="display:flex; gap:6px; margin-top:6px;">
                  <a href="${esc(hubUrl)}?template=${esc(t.id)}" target="_blank" class="btn small primary">Customize Live SVG ↗</a>
                  <a href="${esc(t.editableSvg)}" download="${esc(t.filename)}.svg" class="btn small">.SVG</a>
                </div>
              </div>
            </article>
          `).join('')}
        </div>
      </section>

      <!-- 9-DAY PRE-LAUNCH SPRINT -->
      ${mp.preLaunchSprint ? `
        <section class="t01-phase-section">
          <div class="phase-header">
            <span class="mono phase-num">SPRINT // 9 DAYS</span>
            <h3 class="phase-title">PRE-LAUNCH EXECUTION PLAN (25 DEC 2026 → 3 JAN 2027 LAUNCH)</h3>
            <a href="${esc(hubUrl)}?view=marketing" target="_blank" class="btn small" style="margin-left:auto;">Open Interactive Checklist ↗</a>
          </div>
          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(290px, 1fr)); gap:14px; margin-top:14px;">
            ${mp.preLaunchSprint.map((s) => `
              <div class="logic-card" style="${s.priority === 'LAUNCH' ? 'border-color:var(--cyan);' : ''}">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
                  <span class="mono" style="font-size:11px; color:var(--cyan); font-weight:700;">${esc(s.day)}</span>
                  <span class="mono" style="font-size:10px; padding:2px 6px; border:1px solid var(--line); color:${s.priority === 'CRITICAL' ? '#ff8e8e' : s.priority === 'LAUNCH' ? 'var(--cyan)' : '#f5c976'};">${esc(s.priority)}</span>
                </div>
                <h4 style="margin:0 0 4px;">${esc(s.focus)}</h4>
                <div class="mono muted text-xs" style="margin-bottom:8px;">Owner: ${esc(s.owner)}</div>
                <ul style="margin:0; padding-left:16px; font-size:12px; color:#c8d0dc; display:flex; flex-direction:column; gap:5px;">
                  ${(s.tasks || []).map((t) => `<li>${esc(t)}</li>`).join('')}
                </ul>
              </div>
            `).join('')}
          </div>
        </section>
      ` : ''}

      <!-- 4-PHASE FUNNEL & ARTIST COLLAB PLAYBOOK -->
      ${mp.phases ? `
        <section class="t01-phase-section">
          <div class="phase-header">
            <span class="mono phase-num">FUNNEL // 3 PHASES</span>
            <h3 class="phase-title">CONVERSION STRATEGY &amp; TICKETING ROLLOUT (~150–200 CAP)</h3>
          </div>
          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(290px, 1fr)); gap:14px; margin-top:14px;">
            ${mp.phases.map((ph) => `
              <div class="logic-card">
                <div class="mono text-xs" style="color:var(--cyan); margin-bottom:4px;">${esc(ph.window)}</div>
                <h4 style="margin:0 0 8px;">${esc(ph.name)}</h4>
                <div style="padding:8px 10px; background:rgba(122,231,255,0.06); border-left:2px solid var(--cyan); font-size:12px; margin-bottom:8px;">
                  <strong>Goal:</strong> ${esc(ph.conversionGoal)}
                </div>
                <ul style="margin:0; padding-left:16px; font-size:12px; color:#c8d0dc; display:flex; flex-direction:column; gap:4px;">
                  ${(ph.tactics || []).map((t) => `<li>${esc(t)}</li>`).join('')}
                </ul>
              </div>
            `).join('')}
          </div>
        </section>
      ` : ''}

      ${mp.toConfirmChecklist ? `
        <section class="t01-phase-section">
          <div class="phase-header">
            <span class="mono phase-num">GATES // 08</span>
            <h3 class="phase-title">[TO CONFIRM] OPERATIONAL DECISIONS TRACKER</h3>
            <a href="${esc(hubUrl)}" target="_blank" class="btn small primary" style="margin-left:auto;">Batch Fill in Customizer ↗</a>
          </div>
          <div class="t01-cal-table-wrap" style="margin-top:12px;">
            <table class="t01-cal-table">
              <thead><tr><th>ID</th><th>Category</th><th>Decision Required</th><th>Impacted Posts</th></tr></thead>
              <tbody>
                ${mp.toConfirmChecklist.map((c) => `
                  <tr>
                    <td class="mono" style="color:#f5c976;">${esc(c.id)}</td>
                    <td class="mono bold">${esc(c.category)}</td>
                    <td>${esc(c.item)}</td>
                    <td class="mono text-xs muted">${esc(c.affects)}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </section>
      ` : ''}
    </div>
  `;
}

/**
 * VIEW 03: Cleaned-up Phase Production Cards (now displaying real rendered posters!).
 */
export function renderEditorialPhasesView(data, { typeFilter = 'ALL', statusFilter = 'ALL' } = {}) {
  const posts = data.posts || [];
  const supporting = data.supportingContent || [];
  const hubUrl = data.lookbookUrl || '/transmission01/overview/';
  const basePath = data.basePath || '/campaign/editions/edition_khaos_transmission_01';

  const phases = [
    { prefix: 'PHASE 1', num: 'PHASE 01', title: 'AWAKENING & IDENTITY', sub: 'Campaign Launch · 3–19 January 2027 · Posts 01–04' },
    { prefix: 'PHASE 2', num: 'PHASE 02', title: 'THE 6 PERFORMANCES & LINEUP', sub: 'Collab Engine · 26 January–25 February 2027 · 6 DJ Reels + Full Lineup' },
    { prefix: 'PHASE 3', num: 'PHASE 03', title: 'LOGISTICS, COUNTDOWN & SELL-OUT', sub: 'Final Push · 2–12 March 2027 · Posts 12–15' }
  ];

  const matches = (item) => {
    if (typeFilter !== 'ALL' && item.visualType !== typeFilter) return false;
    if (statusFilter !== 'ALL' && item.status !== statusFilter) return false;
    return true;
  };

  return `
    <div class="t01-workspace">
      <div class="t01-filter-bar">
        <div class="t01-filter-group">
          <span class="mono muted text-xs">VISUAL TYPE:</span>
          <button type="button" class="chip ${typeFilter === 'ALL' ? 'active' : ''}" data-t01-type="ALL">ALL (${posts.length})</button>
          <button type="button" class="chip ${typeFilter === 'A' ? 'active' : ''}" data-t01-type="A">TYPE A · FULL CHROME</button>
          <button type="button" class="chip ${typeFilter === 'B' ? 'active' : ''}" data-t01-type="B">TYPE B · SYMMETRICAL FRAME</button>
          <button type="button" class="chip ${typeFilter === 'C' ? 'active' : ''}" data-t01-type="C">TYPE C · PURE EDITORIAL</button>
          <button type="button" class="chip ${typeFilter === 'D' ? 'active' : ''}" data-t01-type="D">TYPE D · REEL COVER</button>
        </div>
        <div class="t01-filter-group">
          <span class="mono muted text-xs">STATUS:</span>
          ${['ALL', ...STATUS_OPTIONS].map((s) => `
            <button type="button" class="chip ${statusFilter === s ? 'active' : ''}" data-t01-status="${s}">${esc(s.toUpperCase())}</button>
          `).join('')}
        </div>
      </div>

      ${phases.map((ph) => {
        const list = posts.filter((p) => (p.phase || '').toUpperCase().startsWith(ph.prefix) && matches(p));
        return `
          <section class="t01-phase-section">
            <div class="phase-header">
              <span class="mono phase-num">${ph.num}</span>
              <h3 class="phase-title">${ph.title}</h3>
              <span class="mono muted" style="font-size:11px;">${ph.sub}</span>
              <span class="phase-count mono muted">${list.length} POSTS</span>
            </div>
            ${list.length ? `
              <div class="t01-cards-grid">
                ${list.map((p) => {
                  const imgSrc = p.imageUrl || `${basePath}/posts/${p.fileStem}.jpg`;
                  return `
                    <article class="t01-card" data-t01-kind="post" data-t01-id="${esc(p.id)}">
                      <div class="t01-card-head">
                        <div class="t01-card-badges">
                          <span class="mono t01-num-pill">POST ${esc(p.id)}</span>
                          <span class="mono t01-vt-pill vt-${(p.visualType || 'A').toLowerCase()}">TYPE ${esc(p.visualType || 'A')}</span>
                          <span class="mono t01-fmt-pill">${esc(p.template || p.format)}</span>
                        </div>
                        <div class="mono t01-date-pill">${esc(p.publishDate || p.timing)}</div>
                      </div>
                      <div style="aspect-ratio:4/5; background:#000; overflow:hidden; border-bottom:1px solid var(--line);">
                        <img src="${esc(imgSrc)}" alt="Post ${esc(p.id)}" style="width:100%; height:100%; object-fit:cover; display:block;" loading="lazy">
                      </div>
                      <div class="t01-card-body">
                        <div class="t01-card-world mono muted">${esc(p.visualWorld || 'KHAOS UNIVERSE')} · ${esc(p.format)}</div>
                        <h4 class="t01-card-title">${esc(p.title)}</h4>
                        <p class="t01-card-caption">${esc(p.caption)}</p>
                        <div class="t01-card-foot">
                          <select class="t01-status-select status-${statusClass(p.status)}" data-t01-inline-status="${esc(p.id)}" data-t01-kind="post">
                            ${STATUS_OPTIONS.map((st) => `<option value="${st}" ${p.status === st ? 'selected' : ''}>${st}</option>`).join('')}
                          </select>
                          <div style="display:flex; gap:6px; flex-wrap:wrap;">
                            <a href="${esc(hubUrl)}?post=${esc(p.id)}" target="_blank" class="btn small" onclick="event.stopPropagation()">SVG ↗</a>
                            <button type="button" class="btn small primary" data-t01-inspect="${esc(p.id)}" data-t01-kind="post">Edit</button>
                            <button type="button" class="btn small" data-t01-archive-post="${esc(p.id)}" onclick="event.stopPropagation()" style="color:#f5c976; border-color:rgba(245,201,118,0.4);" title="Archive post">Archive</button>
                            <button type="button" class="btn small danger" data-t01-delete-post="${esc(p.id)}" onclick="event.stopPropagation()" style="color:#ff6b6b; border-color:rgba(255,92,92,0.4);" title="Delete post permanently">✕</button>
                          </div>
                        </div>
                      </div>
                    </article>
                  `;
                }).join('')}
              </div>
            ` : '<p class="muted mono text-xs" style="padding:18px 0;">No posts match active filters in this phase.</p>'}
          </section>
        `;
      }).join('')}

      <section class="t01-phase-section t01-supporting-section">
        <div class="phase-header">
          <span class="mono phase-num">EXTRA // A–E</span>
          <h3 class="phase-title">SUPPORTING CONTENT (OUTSIDE THE 15 MAIN POSTS)</h3>
          <span class="phase-count mono muted">${supporting.length} ITEMS</span>
        </div>
        <div class="t01-cal-table-wrap" style="margin-top:12px;">
          <table class="t01-cal-table">
            <thead><tr><th>Code</th><th>Title</th><th>Window</th><th>Format</th><th>On-Screen Line</th><th>Status</th><th>Action</th></tr></thead>
            <tbody>
              ${supporting.map((s) => `
                <tr>
                  <td class="mono bold" style="color:var(--cyan);">${esc(s.code)}</td>
                  <td><strong>${esc(s.title)}</strong></td>
                  <td class="mono text-xs">${esc(s.timing)}</td>
                  <td class="mono text-xs muted">${esc(s.format)}</td>
                  <td class="text-xs">${esc(s.onScreenCopy)}</td>
                  <td>
                    <select class="t01-status-select status-${statusClass(s.status)}" data-t01-inline-status="${esc(s.id)}" data-t01-kind="supporting">
                      ${STATUS_OPTIONS.map((st) => `<option value="${st}" ${s.status === st ? 'selected' : ''}>${st}</option>`).join('')}
                    </select>
                  </td>
                  <td><button type="button" class="btn small" data-t01-inspect="${esc(s.id)}" data-t01-kind="supporting">Edit</button></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </section>
      ${renderArchivedPostsDrawer(data.archivedPosts || [], basePath)}
    </div>
  `;
}

export function renderEditorialCalendarView(data) {
  const posts = data.posts || [];
  const supporting = data.supportingContent || [];
  const hubUrl = data.lookbookUrl || '/transmission01/overview/';
  return `
    <div class="t01-calendar-wrap">
      <div class="t01-cal-header">
        <div>
          <div class="mono muted text-xs">PROPOSED SCHEDULE · ALL DATES &amp; FIELDS EDITABLE</div>
          <h3>PUBLISHING CALENDAR (3 JAN – 12 MAR 2027)</h3>
        </div>
        <span class="mono muted text-xs">${posts.length} MAIN POSTS + ${supporting.length} SUPPORTING ITEMS</span>
      </div>

      <div class="t01-cal-table-wrap">
        <table class="t01-cal-table">
          <thead>
            <tr>
              <th>Date (Editable)</th>
              <th>Post</th>
              <th>Title &amp; Template</th>
              <th>Format</th>
              <th>Visual Type</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            ${posts.map((p) => `
              <tr>
                <td class="mono">
                  <input type="text" class="t01-inline-date-input" value="${esc(p.publishDate || p.timing)}" data-t01-inline-date="${esc(p.id)}" data-t01-kind="post">
                </td>
                <td class="mono bold">POST ${esc(p.id)}</td>
                <td>
                  <strong>${esc(p.title)}</strong>
                  <div class="muted text-xs">${esc(p.templateName || '')}</div>
                </td>
                <td class="mono text-xs">${esc(p.format)}</td>
                <td><span class="mono t01-vt-pill vt-${(p.visualType || 'A').toLowerCase()}">TYPE ${esc(p.visualType)}</span></td>
                <td>
                  <select class="t01-status-select status-${statusClass(p.status)}" data-t01-inline-status="${esc(p.id)}" data-t01-kind="post">
                    ${STATUS_OPTIONS.map((st) => `<option value="${st}" ${p.status === st ? 'selected' : ''}>${st}</option>`).join('')}
                  </select>
                </td>
                <td style="white-space:nowrap;">
                  <a href="${esc(hubUrl)}?post=${esc(p.id)}" target="_blank" class="btn small">SVG ↗</a>
                  <button type="button" class="btn small" data-t01-inspect="${esc(p.id)}" data-t01-kind="post">Edit</button>
                  <button type="button" class="btn small" data-t01-archive-post="${esc(p.id)}" style="color:#f5c976; border-color:rgba(245,201,118,0.4);" title="Archive post">Archive</button>
                  <button type="button" class="btn small danger" data-t01-delete-post="${esc(p.id)}" style="color:#ff6b6b; border-color:rgba(255,92,92,0.4);" title="Delete post permanently">✕</button>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

export function renderEditorialRulesView(data) {
  const info = data.eventInfo || {};
  const worlds = data.visualWorlds || [];
  const legend = data.placeholderLegend || [];
  const rules = data.creativeRules || [];
  return `
    <div class="t01-rules-wrap">
      <div class="t01-spec-columns">
        <div class="logic-card">
          <div class="mono logic-num">01</div>
          <h4>Confirmed Event Brief &amp; [TO CONFIRM] Policy</h4>
          <dl class="kv" style="margin-top:10px;">
            <dt>Collective</dt><dd>${esc(info.collective)}</dd>
            <dt>Event</dt><dd>${esc(info.event)}</dd>
            <dt>Date</dt><dd>${esc(info.date)} (${esc(info.dateShort)})</dd>
            <dt>Location</dt><dd>${esc(info.location)}</dd>
            <dt>Capacity</dt><dd>${esc(info.capacity)}</dd>
            <dt>Performances (${info.artistCount || 6})</dt><dd>${esc((info.artists || []).join(', '))}</dd>
            <dt>Duration</dt><dd>${esc(info.duration)}</dd>
            <dt>Launch</dt><dd>${esc(info.campaignLaunch)}</dd>
            <dt>Doors</dt><dd>${formatCopyWithHighlights(info.doors)}</dd>
            <dt>Ticketing</dt><dd>${formatCopyWithHighlights(info.ticketing)}</dd>
          </dl>
        </div>

        <div class="logic-card">
          <div class="mono logic-num">02</div>
          <h4>Three Visual Worlds Balance</h4>
          <div class="t01-worlds-list">
            ${worlds.map((w) => `
              <div class="t01-world-item">
                <strong>${esc(w.name)}</strong>
                <p class="muted text-xs">${esc(w.role)}</p>
                <div class="mono text-xs" style="color:var(--cyan);">Posts: ${esc((w.posts || []).join(', '))}</div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>

      <div class="t01-spec-columns" style="margin-top:20px;">
        <div class="logic-card">
          <div class="mono logic-num">03</div>
          <h4>Four Visual System Types</h4>
          <div class="t01-worlds-list">
            ${legend.map((l) => `
              <div class="t01-world-item">
                <span class="mono t01-vt-pill vt-${l.type.toLowerCase()}">TYPE ${esc(l.type)} — ${esc(l.label)}</span>
                <p class="muted text-xs" style="margin-top:6px;">${esc(l.description)}</p>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="logic-card">
          <div class="mono logic-num">04</div>
          <h4>Non-Negotiable Creative &amp; Integrity Rules</h4>
          <ol class="t01-rules-list">
            ${rules.map((r) => `<li>${esc(r)}</li>`).join('')}
          </ol>
        </div>
      </div>
    </div>
  `;
}

/**
 * Clean Modal Inspector showing the rendered poster + Live SVG Customizer link + Editable Form.
 */
export function openEditorialModal({ item, kind, editionId, editionTitle, onSave, onArchive, onDelete }) {
  const modal = document.getElementById('campaign-modal');
  if (!modal || !item) return;

  const basePath = `/campaign/editions/${editionId}`;
  const rawPoster = item.imageUrl || (item.fileStem ? `${basePath}/posts/${item.fileStem}.jpg` : (item.artwork ? `/artworks/masters/${item.artwork}` : ''));
  const posterUrl = rawPoster ? `${rawPoster}?v=${Date.now()}` : '';
  const pngUrl = item.pngUrl || (item.fileStem ? `${basePath}/posts/${item.fileStem}.png` : '');
  const svgUrl = item.editableSvgUrl || (item.fileStem ? `${basePath}/posts/${item.fileStem}.svg` : '');
  const spec = item.placeholderSpec || {};
  const storyboard = Array.isArray(spec.storyboard) ? spec.storyboard : null;
  const storySlots = Array.isArray(spec.storySlots) ? spec.storySlots : null;
  let showVideo = false;

  const renderModal = () => {
    modal.innerHTML = `
      <div class="campaign-modal-inner t01-modal-inner">
        <div class="modal-left t01-modal-left">
          <div style="background:#000; border:1px solid var(--line); overflow:hidden; position:relative;">
            ${showVideo && item.video ? `
              <video src="${esc(item.video)}" poster="${esc(posterUrl)}" controls autoplay loop playsinline style="width:100%; display:block; max-height:62vh;"></video>
            ` : posterUrl ? `
              <img src="${esc(posterUrl)}" alt="${esc(item.title)}" style="width:100%; display:block; max-height:62vh; object-fit:contain;">
            ` : `<div style="padding:48px; text-align:center;" class="mono muted">${esc(item.title)}</div>`}
          </div>

          <div style="display:flex; flex-wrap:wrap; gap:8px; margin-top:10px;">
            ${kind === 'post' ? `<a href="/transmission01/overview/?post=${esc(item.id)}" target="_blank" class="btn small primary">Open Live SVG Customizer ↗</a>` : ''}
            ${item.video ? `<button type="button" class="btn small" id="t01-toggle-video">${showVideo ? 'View Poster Frame' : '▶ Play Motion Prototype'}</button>` : ''}
            ${svgUrl ? `<a href="${esc(svgUrl)}" download="${esc(item.fileStem)}.svg" class="btn small">Download .SVG</a>` : ''}
            ${pngUrl ? `<a href="${esc(pngUrl)}" download="${esc(item.fileStem)}.png" class="btn small">Download 4:5 .PNG</a>` : ''}
          </div>

          ${storyboard ? `
            <div class="t01-modal-subpanel" style="margin-top:12px;">
              <div class="mono muted text-xs">9:16 REEL STORYBOARD &amp; AUDIO SPEC:</div>
              <div class="t01-storyboard-list">
                ${storyboard.map((sb) => `
                  <div class="t01-sb-row">
                    <span class="mono bold">SHOT ${esc(sb.shot)} · ${esc(sb.time)}</span>
                    <div class="text-xs">${esc(sb.visual)}</div>
                    ${sb.copy ? `<div class="mono text-xs" style="color:var(--cyan);">COPY: ${esc(sb.copy)}</div>` : ''}
                  </div>
                `).join('')}
              </div>
              ${spec.audioSpec ? `<div class="mono text-xs muted" style="margin-top:8px;">SOUND DESIGN: ${esc(spec.audioSpec)}</div>` : ''}
            </div>
          ` : ''}

          ${storySlots ? `
            <div class="t01-modal-subpanel" style="margin-top:12px;">
              <div class="mono muted text-xs">EVENT-DAY STORIES RUNSHEET:</div>
              <div class="t01-storyboard-list">
                ${storySlots.map((sl) => `
                  <div class="t01-sb-row">
                    <span class="mono bold">${formatCopyWithHighlights(sl.time)}</span>
                    <div class="text-xs">${formatCopyWithHighlights(sl.note)}</div>
                  </div>
                `).join('')}
              </div>
            </div>
          ` : ''}
        </div>

        <div class="modal-right t01-modal-right">
          <div class="modal-header-row">
            <div>
              <span class="mono muted">${kind === 'supporting' ? `SUPPORTING ${esc(item.code || item.id)}` : `${esc(item.phase)} · POST ${esc(item.id)}`}</span>
              <h3>${kind === 'supporting' ? `SUPPORTING ${esc(item.code || item.id)}` : `POST ${esc(item.id)}`} // ${esc(item.title)}</h3>
              <div class="mono muted text-xs">${esc(editionTitle)}</div>
            </div>
            <button type="button" class="btn small close-modal-btn">Close ✕</button>
          </div>

          <form id="t01-edit-form" class="t01-edit-form">
            <div class="t01-form-row2">
              <label>
                <span class="mono muted text-xs">POST TITLE</span>
                <input type="text" name="title" value="${esc(item.title)}" required>
              </label>
              <label>
                <span class="mono muted text-xs">${kind === 'supporting' ? 'PROPOSED PERIOD' : 'PUBLISHING DATE'}</span>
                <input type="text" name="publishDate" value="${esc(item.publishDate || item.timing)}">
              </label>
            </div>

            <div class="t01-form-row3">
              <label>
                <span class="mono muted text-xs">FORMAT</span>
                <input type="text" name="format" value="${esc(item.format)}">
              </label>
              <label>
                <span class="mono muted text-xs">VISUAL TYPE</span>
                <select name="visualType">
                  <option value="A" ${item.visualType === 'A' ? 'selected' : ''}>A — FULL CHROME</option>
                  <option value="B" ${item.visualType === 'B' ? 'selected' : ''}>B — PHOTO + ACCENT</option>
                  <option value="C" ${item.visualType === 'C' ? 'selected' : ''}>C — PURE EDITORIAL</option>
                  <option value="D" ${item.visualType === 'D' ? 'selected' : ''}>D — VIDEO REEL</option>
                </select>
              </label>
              <label>
                <span class="mono muted text-xs">STATUS</span>
                <select name="status">
                  ${STATUS_OPTIONS.map((st) => `<option value="${st}" ${item.status === st ? 'selected' : ''}>${st}</option>`).join('')}
                </select>
              </label>
            </div>

            <label>
              <span class="mono muted text-xs">ON-SCREEN COPY</span>
              <textarea name="onScreenCopy" rows="4" class="mono">${esc(item.onScreenCopy || '')}</textarea>
            </label>

            <label>
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <span class="mono muted text-xs">INSTAGRAM CAPTION</span>
                <button type="button" class="btn small" id="t01-btn-copy-caption">Copy Caption</button>
              </div>
              <textarea name="caption" rows="3">${esc(item.caption || '')}</textarea>
            </label>

            <label>
              <span class="mono muted text-xs">PRODUCTION NOTES</span>
              <textarea name="productionNotes" rows="3">${esc(item.productionNotes || '')}</textarea>
            </label>

            <div class="t01-modal-save-bar" style="display:flex; flex-wrap:wrap; gap:8px; align-items:center;">
              <button type="submit" class="btn primary" id="t01-btn-save">Save Changes</button>
              <button type="button" class="btn close-modal-btn">← Close</button>
              ${kind === 'post' ? `
                <div style="margin-left:auto; display:flex; gap:8px;">
                  <button type="button" class="btn small" id="t01-btn-archive" style="color:#f5c976; border-color:rgba(245,201,118,0.45); background:rgba(245,201,118,0.08);" title="Move post to Archive (hidden from feed, restorable)">Archive Post</button>
                  <button type="button" class="btn small danger" id="t01-btn-delete" style="color:#ff6b6b; border-color:rgba(255,92,92,0.45); background:rgba(255,92,92,0.1);" title="Permanently delete post and rendered files">Delete Permanently</button>
                </div>
              ` : ''}
            </div>
          </form>
        </div>
      </div>
    `;

    modal.querySelectorAll('.close-modal-btn').forEach((b) => { b.onclick = () => modal.close(); });
    modal.onclick = (e) => { if (e.target === modal) modal.close(); };
    modal.onkeydown = (e) => { if (e.key === 'Escape') modal.close(); };

    modal.querySelector('#t01-toggle-video')?.addEventListener('click', () => {
      showVideo = !showVideo;
      renderModal();
    });

    modal.querySelector('#t01-btn-copy-caption')?.addEventListener('click', () => {
      const val = modal.querySelector('textarea[name="caption"]')?.value || '';
      navigator.clipboard?.writeText(val).then(() => {
        const b = modal.querySelector('#t01-btn-copy-caption');
        if (b) { b.textContent = 'Copied ✓'; setTimeout(() => { b.textContent = 'Copy Caption'; }, 1500); }
      });
    });

    modal.querySelector('#t01-btn-archive')?.addEventListener('click', async () => {
      if (typeof onArchive === 'function') {
        const ok = await onArchive(item.id, { editionId });
        if (ok && modal.open) modal.close();
      }
    });

    modal.querySelector('#t01-btn-delete')?.addEventListener('click', async () => {
      if (typeof onDelete === 'function') {
        const ok = await onDelete(item.id, { editionId });
        if (ok && modal.open) modal.close();
      }
    });

    modal.querySelector('#t01-edit-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const saveBtn = modal.querySelector('#t01-btn-save');
      if (saveBtn) { saveBtn.disabled = true; saveBtn.textContent = 'Saving...'; }
      const fd = new FormData(e.target);
      const patch = {};
      for (const [k, v] of fd.entries()) patch[k] = String(v);
      if (kind === 'supporting') patch.timing = patch.publishDate;
      await onSave(editionId, kind, item.id, patch);
    });
  };

  renderModal();
  if (!modal.open) modal.showModal();
}
