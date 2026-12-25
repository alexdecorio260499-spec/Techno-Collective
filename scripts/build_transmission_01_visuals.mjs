#!/usr/bin/env node
/**
 * KHAOS — TRANSMISSION 01 (12 MARCH 2027 · MAURITIUS)
 * Visual Poster Generator, 8-Template Builder, Marketing Plan Data & RUPTURE Studio Sync
 *
 * Generates:
 *   - 19 crisp 1080x1350 (4:5) layered editable SVGs + rendered PNG/JPG + portrait-safe 1:1 _sq.jpg
 *     synced into both campaign/editions/edition_khaos_transmission_01/posts/
 *     and public/campaign/editions/edition_khaos_transmission_01/posts/
 *   - 8 reusable Master Templates (4:5 Feed & 9:16 Reels/Stories) as SVG + PNG
 *   - public/transmission01/overview/campaign_data.js for the Live SVG Customizer & Marketing Hub
 *   - Synced edition_data.json & editions_manifest.json in campaign/ and public/campaign/
 */

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import {
  WORDMARK_PATHS,
  getWordmarkDefs,
  renderWordmarkGroup,
  escapeXml
} from '../khaos_campaign/scripts/wordmark.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const EDITION_ID = 'edition_khaos_transmission_01';
const CHROME_BIN = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

const OUT_PUB_ROOT = path.join(ROOT_DIR, 'public', 'transmission01');
const DIRS = {
  overview: path.join(OUT_PUB_ROOT, 'overview'),
  data: path.join(OUT_PUB_ROOT, 'data'),
  templates: path.join(OUT_PUB_ROOT, 'templates'),
  tmpHtml: path.join(OUT_PUB_ROOT, '.tmp_html'),
  ed1Posts: path.join(ROOT_DIR, 'campaign', 'editions', EDITION_ID, 'posts'),
  ed2Posts: path.join(ROOT_DIR, 'public', 'campaign', 'editions', EDITION_ID, 'posts')
};

for (const d of Object.values(DIRS)) {
  fs.mkdirSync(d, { recursive: true });
}

/* ============================================================================
 * 1. EVENT BRIEF & MARKETING PLAN DATA (GROUNDED IN CONFIRMED T01 FACTS ONLY)
 * ========================================================================== */

const EVENT_INFO = {
  collective: 'KHAOS',
  event: 'TRANSMISSION 01',
  date: 'Friday, 12 March 2027',
  dateShort: '12.03.27',
  location: 'Secret industrial venue, Wolmar, Mauritius',
  locationContext: 'Industrial concrete architecture near a large banyan tree in Wolmar (exact coordinates withheld until ticket-holder dispatch).',
  capacity: 'Approximately 150–200 people',
  artists: [
    'Annoying Prophet b2b Accent Aigu',
    'MUTECELL b2b AL [X]',
    'Lucca',
    'Fraktal',
    'Dakatz b2b Mattéo (Hardware set)'
  ],
  artistCount: 5,
  duration: '8 hours',
  campaignLaunch: '3 January 2027',
  doors: 'Planned for 22:00 [TO CONFIRM]',
  ticketing: 'Advance tickets only [PLATFORM & TIERS TO CONFIRM]',
  conceptualNote: '12 March is Mauritius National Day — used subtly around independence and freedom of expression without patriotic or national celebration.'
};

const MARKETING_PLAN = {
  generatedDate: '25 December 2026',
  launchDate: '3 January 2027',
  eventDate: '12 March 2027',
  sprintDaysRemaining: 9,
  positioning: {
    headline: 'Underground Cultural Movement — Not a Commercial Promoter',
    summary: 'KHAOS launches Transmission 01 as a tightly curated, 150–200 capacity European-caliber underground techno gathering in Wolmar, Mauritius. Every post balances three visual worlds (KHAOS Universe, Human Experience, Information System) so the feed looks like an avant-garde music publication while driving measurable pre-registrations and advance ticket sell-out.',
    pillars: [
      { id: '01', name: 'Curated Scarcity (~150–200 Cap)', detail: 'Small intentional capacity eliminates need for broad mass-market ads. High-trust word-of-mouth, artist cross-posting, and direct pre-registration lists drive conversion.' },
      { id: '02', name: 'Three Visual Worlds Rhythm', detail: 'Alternating Full Chrome Sculptures (Type A/D), Authentic Artist/Venue Footage + Minimal Chrome Trim (Type B), and Zero-Chrome Swiss Editorial Specs (Type C) prevents visual fatigue.' },
      { id: '03', name: 'Zero Cliché, Zero Fabricated Claims', detail: 'No generic club stock, no AI DJ portraits, no unverified audio specs or invented ticket countdowns. Every unconfirmed item stays gated behind [TO CONFIRM].' },
      { id: '04', name: 'Coordinated Artist Co-Marketing', detail: 'All 5 performances (8 individual artists across 3 B2Bs + 2 solos) receive turnkey 9:16 Reel kits, Collab invite schedules, and Story assets to multiply organic local + diaspora reach.' }
    ]
  },
  preLaunchSprint: [
    {
      day: 'DAY 1 · 25 DEC (TODAY)',
      focus: 'Lock Visual Identity & All 8 Templates',
      owner: 'Creative Lead',
      priority: 'CRITICAL',
      tasks: [
        'Review 19-post Instagram Feed Mockup & approve visual sequence',
        'Lock typography style & chrome artwork pairings inside Live SVG Customizer',
        'Approve Artist Spotlight template (Type B) & Full Lineup poster (Post 14)'
      ]
    },
    {
      day: 'DAYS 2–3 · 26–27 DEC',
      focus: 'Operational Decisions & Artist Asset Collection',
      owner: 'Operations + Booking',
      priority: 'CRITICAL',
      tasks: [
        'Confirm ticketing platform (e.g. Partyapp / Otayo / Resident Advisor / Direct WhatsApp) & pre-registration link',
        'Request from all 5 acts: high-res photo, 15–25s vertical video clip, 1 audio stem, exact country tag & 3 musical descriptors',
        'Decide & confirm: Doors time (22:00), Age limit (18+ / 21+), Filming/Phone policy, Coordinate dispatch channel (SMS / WhatsApp)'
      ]
    },
    {
      day: 'DAYS 4–5 · 28–29 DEC',
      focus: 'Produce Phase 1 Launch Assets (Posts 01–05)',
      owner: 'Motion + Design',
      priority: 'HIGH',
      tasks: [
        'Finalize Post 01 Reel (A New Frequency, 7–10s liquid chrome M165 motion + 40–55Hz sub-bass sound design via Kling/Veo)',
        'Export Post 02 (Brand Anchor) and Post 03 (Core Ethos 4-slide carousel) at 1080×1350 PNG directly from Live SVG Customizer',
        'Produce Post 04 (Date Drop 12.03.27 Reel) & Post 05 (Event Concept Reel) audio-visual edits'
      ]
    },
    {
      day: 'DAYS 6–7 · 30–31 DEC',
      focus: 'Profile Setup, Funnel & Bio Architecture',
      owner: 'Digital / Social',
      priority: 'HIGH',
      tasks: [
        'Set @khaos.collective avatar, clean minimal bio, and pre-registration Link-in-Bio page (email + WhatsApp opt-in)',
        'Design Story Highlight covers (AWAKENING / CODE / ARTISTS / INFO / DISPATCH) using chrome icons',
        'Build WhatsApp Broadcast / SMS dispatch list infrastructure for ticket-holder GPS coordinate drops'
      ]
    },
    {
      day: 'DAYS 8–9 · 1–2 JAN',
      focus: 'Final QA, Scheduling & Artist Seeding',
      owner: 'Full Team',
      priority: 'HIGH',
      tasks: [
        'QA all Phase 1 posts on mobile (4:5 feed crop + 3:4 profile grid safe zones + audio loudness -14 LUFS)',
        'Brief founding crew & artists on 3 Jan launch repost window (first 60 minutes engagement velocity)',
        'Schedule Post 01 for 3 January 2027 · 19:00 MUT (prime Mauritian evening scroll window)'
      ]
    },
    {
      day: 'LAUNCH · 3 JAN 2027',
      focus: 'GO LIVE — POST 01: A NEW FREQUENCY',
      owner: 'Collective',
      priority: 'LAUNCH',
      tasks: [
        'Publish Post 01 Reel @ 19:00 MUT — zero event details, pure intrigue',
        'Founding crew shares to Stories with no extra stickers or hype text',
        'Track saves, shares & profile visits in first 48h before Post 02 (5 Jan)'
      ]
    }
  ],
  phases: [
    {
      id: '01',
      name: 'PHASE 1 — AWAKENING & IDENTITY',
      window: '3 Jan – 15 Jan 2027 (Posts 01–05)',
      objective: 'Establish an unmistakable underground aesthetic, intrigue the Mauritius electronic music community, and capture early pre-registration signups.',
      conversionGoal: 'Build initial audience & 80–120 pre-registration opt-ins before lineup reveal.',
      cadence: 'Every 2–4 days (3 Reels + 1 Static Anchor + 1 4-Slide Carousel)',
      tactics: [
        'Post 01 (3 Jan): Pure signal — no date, no venue, no artists. Let visual craft & sound design earn organic shares.',
        'Post 02–03 (5 & 8 Jan): Anchor the KHAOS name and 4-pillar manifesto via saveable carousel.',
        'Post 04–05 (11 & 15 Jan): Drop 12.03.27 (subtle Independence Day resonance) + scale (5 performances · 8 hours · 1 dancefloor) and open Pre-Registration link in bio.'
      ]
    },
    {
      id: '02',
      name: 'PHASE 2 — CULTURE & ENVIRONMENT',
      window: '18 Jan – 31 Jan 2027 (Posts 06–08 + Sup A)',
      objective: 'Build trust, communicate dancefloor safety & sonic seriousness, and tease the Wolmar industrial + banyan atmosphere without exposing the exact address.',
      conversionGoal: 'Open Early / First Release advance passes to pre-registered subscribers first (24h private window).',
      cadence: '1 main post every 4–6 days + 1 Supporting Sound Selection Reel + 2–3 weekly minimal Stories',
      tactics: [
        'Post 06 (19 Jan): Dancefloor Code — signals European safer-space ethos, attracts the right crowd and filters out commercial expectations.',
        'Post 07 (23 Jan): Tight architectural + banyan root textures from Wolmar — curiosity peak without location spoilers.',
        'Post 08 (29 Jan) + Sup A: Sound-first positioning + 20–30s sonic preview Reel.'
      ]
    },
    {
      id: '03',
      name: 'PHASE 3 — THE ARTISTS & LINEUP MOMENTUM',
      window: '2 Feb – 28 Feb 2027 (Posts 09–14 + Sup B)',
      objective: 'Drive sustained weekly ticket velocity through 5 individual Instagram Collab Reels spaced every 5 days, culminating in the definitive Full Lineup poster.',
      conversionGoal: 'Reach 70–85% of the ~150–200 venue capacity by 28 February.',
      cadence: 'Strict 5-day artist drop rhythm (2, 7, 12, 17, 22 Feb) + Full Lineup (27 Feb)',
      tactics: [
        'Every artist announcement MUST use Instagram Collab invite so the Reel publishes simultaneously on @khaos.collective and each artist\'s profile (8 total artist accounts!).',
        'Provide every artist a turnkey pack 48h prior: 9:16 Reel file, 4:5 cover frame, 2 Story repost slides, exact caption & tagging time (19:00 MUT).',
        'Highlight Dakatz b2b Mattéo (Hardware set) on 22 Feb as a distinctive live modular/hardware closer before the 27 Feb full poster.'
      ]
    },
    {
      id: '04',
      name: 'PHASE 4 — LOGISTICS, URGENCY & SELL-OUT',
      window: '1 Mar – 12 Mar 2027 (Posts 15–19 + Sup C, D, E)',
      objective: 'Convert hesitant buyers via authentic behind-the-scenes prep & clear logistics, sell out remaining advance passes, and deliver frictionless event-day coordinate dispatch.',
      conversionGoal: '100% advance pass sell-out before 12 March (strictly no door sales).',
      cadence: 'High-clarity utility posts + Countdown Stories (72h / 48h / 24h / Tonight) + Event-day Story runsheet',
      tactics: [
        'Post 15–16 (2 & 5 Mar): Zero-chrome editorial utility sheets — Location Dispatch protocol + 5-Slide Essential Guide (high save rate!).',
        'Post 17 (5 Mar) + Sup C & E: 7-Days-Out intense Reel + raw setup/soundcheck footage + candid organiser/artist invitations.',
        'Post 18–19 (9 & 12 Mar): Honest Final Call (only publish exact remaining numbers if verified) + Event-Day slate & 5-slot Story dispatch runsheet.'
      ]
    }
  ],
  ticketingStrategy: [
    { tier: 'PRE-REGISTRATION', timing: '11 Jan – 25 Jan', allocation: 'Private Link / Waitlist', notes: 'Collect Name + Email + WhatsApp number (crucial for GPS coordinate dispatch later).' },
    { tier: 'RELEASE 01 (EARLY)', timing: 'Late Jan [TO CONFIRM]', allocation: '~40–50 passes [TO CONFIRM]', notes: '24h private access sent to Pre-Registration list first; rewards early believers.' },
    { tier: 'RELEASE 02 (MAIN)', timing: 'Feb (Artist Drops)', allocation: '~80–100 passes [TO CONFIRM]', notes: 'Active throughout Phase 3 artist Collab drops. Each reveal spikes direct ticket clicks.' },
    { tier: 'FINAL RELEASE', timing: '27 Feb – 11 Mar', allocation: 'Remaining up to ~150–200 cap', notes: 'Strictly advance passes only — NO DOOR SALES. Close link immediately once cap hits.' }
  ],
  artistKitChecklist: [
    { act: '01 · Annoying Prophet b2b Accent Aigu', dropDate: '2 Feb 2027', status: 'Pending Assets', needed: 'Real photo/clip (15–25s 9:16), B2B audio excerpt, country tag, 3 descriptors, IG handles for Collab' },
    { act: '02 · MUTECELL b2b AL [X]', dropDate: '7 Feb 2027', status: 'Pending Assets', needed: 'Real photo/clip (15–25s 9:16), audio excerpt, country tag, 3 descriptors, IG handles for Collab' },
    { act: '03 · Lucca', dropDate: '12 Feb 2027', status: 'Pending Assets', needed: 'Real studio/live clip (15–25s 9:16), track stem, country tag, 3 descriptors, IG handle for Collab' },
    { act: '04 · Fraktal', dropDate: '17 Feb 2027', status: 'Pending Assets', needed: 'Real studio/live clip (15–25s 9:16), track stem, country tag, 3 descriptors, IG handle for Collab' },
    { act: '05 · Dakatz b2b Mattéo (Hardware set)', dropDate: '22 Feb 2027', status: 'Pending Assets', needed: 'Real live hardware/modular clip (15–25s 9:16), live excerpt, country tag, descriptors, IG handles' }
  ],
  toConfirmChecklist: [
    { id: 'CF-01', category: 'EVENT', item: 'Doors opening time (currently planned 22:00 → 06:00)', affects: 'Posts 16, 19, Sup D' },
    { id: 'CF-02', category: 'TICKETS', item: 'Ticketing platform, pricing tiers & advance pass URL', affects: 'Bio, Posts 16, 17, 18, Stories' },
    { id: 'CF-03', category: 'ARTISTS', item: 'Country labels & verified musical descriptors for all 5 acts', affects: 'Posts 09–14' },
    { id: 'CF-04', category: 'ENTRY', item: 'Minimum age requirement (18+ / 21+) & ID check policy', affects: 'Post 16 (Slide 01–02)' },
    { id: 'CF-05', category: 'DANCEFLOOR', item: 'Filming / No-phone sticker policy (must announce before ticket sale if enforced)', affects: 'Post 06, Post 16' },
    { id: 'CF-06', category: 'LOGISTICS', item: 'Bar setup, BYO policy, Food availability & Payment methods (Cash / Juice / Card)', affects: 'Post 16 (Slide 03)' },
    { id: 'CF-07', category: 'TRANSPORT', item: 'Shuttle pickup points & on-site Wolmar parking guidance', affects: 'Post 15, Post 16 (Slide 04)' },
    { id: 'CF-08', category: 'DISPATCH', item: 'Exact GPS dispatch method (SMS / WhatsApp) & dispatch hour (e.g. 18:00)', affects: 'Post 15, Post 19 Stories' }
  ],
  kpis: [
    { metric: 'Pre-Reg Opt-Ins', target: '100+ leads by 25 Jan', signal: 'Validates demand before lineup drop' },
    { metric: 'Reel Save / Share Rate', target: '> 5% of views', signal: 'Primary organic discovery lever on IG' },
    { metric: 'Artist Collab Reach', target: '3x–5x base follower reach', signal: 'Cross-pollinates all 8 artist audiences' },
    { metric: 'Advance Capacity Fill', target: '150–200 passes (100% advance)', signal: 'Sell-out target before 12 March doors' }
  ]
};

/* ============================================================================
 * 2. ARTWORK CATALOG (ALL 24 KHAOS CHROME MASTERS AVAILABLE IN CUSTOMIZER)
 * ========================================================================== */

const ARTWORK_CATALOG = [
  { path: 'artworks/masters/RUPTURE_M165_v1.jpg', id: 'RUPTURE_M165', label: 'M165 — Dark Concentric Vortex Portal (896×1200)', dims: '896x1200' },
  { path: 'artworks/masters/RUPTURE_M176_v1.jpg', id: 'RUPTURE_M176', label: 'M176 — Brutalist Razor Fin Stack (896×1200)', dims: '896x1200' },
  { path: 'artworks/masters/RUPTURE_M173_v1.jpg', id: 'RUPTURE_M173', label: 'M173 — Split Chrome Eclipse (896×1200)', dims: '896x1200' },
  { path: 'artworks/masters/RUPTURE_M178_v1.jpg', id: 'RUPTURE_M178', label: 'M178 — Shattered Mirror Prism (896×1200)', dims: '896x1200' },
  { path: 'artworks/masters/RUPTURE_M183_v1.jpg', id: 'RUPTURE_M183', label: 'M183 — Panoramic Standing Wave 16:9 (1376×768)', dims: '1376x768' },
  { path: 'artworks/masters/RUPTURE_M180_v1.jpg', id: 'RUPTURE_M180', label: 'M180 — Orbital Obsidian Mercury Halo (896×1200)', dims: '896x1200' },
  { path: 'artworks/masters/RUPTURE_M185_v1.jpg', id: 'RUPTURE_M185', label: 'M185 — Cybernetic Ribbed Spine (896×1200)', dims: '896x1200' },
  { path: 'artworks/masters/RUPTURE_M179_v1.jpg', id: 'RUPTURE_M179', label: 'M179 — Liquid Mercury Draped Veil (896×1200)', dims: '896x1200' },
  { path: 'artworks/masters/RUPTURE_M172_v1.jpg', id: 'RUPTURE_M172', label: 'M172 — Helical Chrome Coil (896×1200)', dims: '896x1200' },
  { path: 'artworks/masters/RUPTURE_M175_v1.jpg', id: 'RUPTURE_M175', label: 'M175 — Zero-G Mercury Droplets (896×1200)', dims: '896x1200' },
  { path: 'artworks/masters/RUPTURE_M156_v1.jpg', id: 'RUPTURE_M156', label: 'M156 — Liquid Spiral Ribbon (896×1200)', dims: '896x1200' },
  { path: 'artworks/masters/RUPTURE_M167_v1.jpg', id: 'RUPTURE_M167', label: 'M167 — Fluid Chrome Loop Ribbon (896×1200)', dims: '896x1200' },
  { path: 'artworks/masters/RUPTURE_M160_v1.jpg', id: 'RUPTURE_M160', label: 'M160 — Draped Chrome Fold (896×1200)', dims: '896x1200' },
  { path: 'artworks/masters/RUPTURE_M184_v1.jpg', id: 'RUPTURE_M184', label: 'M184 — Tectonic Shear Wedge (896×1200)', dims: '896x1200' },
  { path: 'artworks/masters/RUPTURE_M174_v1.jpg', id: 'RUPTURE_M174', label: 'M174 — Chrome Glitch Monolith (896×1200)', dims: '896x1200' },
  { path: 'artworks/masters/RUPTURE_M186_v1.jpg', id: 'RUPTURE_M186', label: 'M186 — Inverted Chrome Apex (896×1200)', dims: '896x1200' },
  { path: 'artworks/masters/RUPTURE_M164_v1.jpg', id: 'RUPTURE_M164', label: 'M164 — Symmetrical Wing Monolith (896×1200)', dims: '896x1200' },
  { path: 'artworks/masters/RUPTURE_M177_v1.jpg', id: 'RUPTURE_M177', label: 'M177 — Molten Chrome Mobius Loop (896×1200)', dims: '896x1200' },
  { path: 'artworks/masters/RUPTURE_M182_v1.jpg', id: 'RUPTURE_M182', label: 'M182 — Coalescing Mercury Bridge (896×1200)', dims: '896x1200' },
  { path: 'artworks/masters/RUPTURE_M190_v1.jpg', id: 'RUPTURE_M190', label: 'M190 — Panoramic Twin Vortex 16:9 (1376×768)', dims: '1376x768' },
  { path: 'artworks/masters/RUPTURE_M157_v1.jpg', id: 'RUPTURE_M157', label: 'M157 — Sculptural Chrome Arch (896×1200)', dims: '896x1200' },
  { path: 'artworks/masters/RUPTURE_M158_v1.jpg', id: 'RUPTURE_M158', label: 'M158 — Liquid Rib Membrane (896×1200)', dims: '896x1200' },
  { path: 'artworks/masters/RUPTURE_M161_v1.jpg', id: 'RUPTURE_M161', label: 'M161 — Diagonal Fold Sculpture (896×1200)', dims: '896x1200' },
  { path: 'artworks/masters/RUPTURE_M168_v1.jpg', id: 'RUPTURE_M168', label: 'M168 — Chrome Blade Crest (896×1200)', dims: '896x1200' }
];

/* ============================================================================
 * 3. THE 19 MAIN TRANSMISSION 01 POSTS (CLEAN VISUAL COMPOSITIONS)
 * ========================================================================== */

const T01_POSTS = [
  // ================= PHASE 1 — AWAKENING & IDENTITY =================
  {
    id: '01',
    slug: 'T01_POST_01_A_NEW_FREQUENCY',
    fileStem: 'T01_POST_01',
    phase: '01',
    phaseFull: 'PHASE 1 — AWAKENING & IDENTITY',
    phaseName: 'AWAKENING & IDENTITY',
    publishDate: '3 January 2027',
    timing: '3 Jan 2027',
    format: 'Instagram Reel',
    isReel: true,
    visualType: 'D',
    visualTypeLabel: 'VIDEO REEL COVER (9:16 MOTION)',
    visualWorld: 'KHAOS UNIVERSE',
    template: 'T7',
    templateName: 'T7 — Video Reel Cover',
    status: 'In Production',
    canvasMode: 'chrome-full',
    artwork: 'artworks/masters/RUPTURE_M165_v1.jpg',
    artworkId: 'RUPTURE_M165',
    artworkDims: '896x1200',
    artworkFit: 'xMidYMid slice',
    video: '/campaign/editions/edition_khaos_transmission_01/posts/T01_POST_01_M165.mp4',
    videoPoster: '/campaign/editions/edition_khaos_transmission_01/posts/T01_POST_01_M165_poster.jpg',
    title: 'A NEW FREQUENCY',
    concept: 'The first signal that something different is coming.',
    creativeDirection: '7–10 second cinematic animation of liquid chrome emerging, folding, shifting and subtly fracturing on deep obsidian. High contrast, minimal deliberate movement.',
    onScreenCopy: 'A NEW FREQUENCY.\nMAURITIUS · 2027\nSTAND BY.',
    caption: 'A new chapter begins. Stay tuned.',
    productionNotes: 'Animated 9:16 liquid chrome motion from RUPTURE_M165 (7–10s). Pair with 40–55 Hz sub-bass drone + sparse metallic transient at 00:06. No event info or artist names yet.',
    cornerTL: ['SIGNAL // 01', 'MAURITIUS · 2027'],
    cornerTR: ['REEL · 00:10', 'STAND BY'],
    scrims: [
      { type: 'radial', cx: 540, cy: 675, r: 340, opacity: 0.72 },
      { type: 'top', height: 220, opacity: 0.55 },
      { type: 'bottom', height: 260, opacity: 0.72 }
    ],
    wordmark: { enabled: false, variant: 'white', x: 540, y: 1218, width: 170, align: 'center', subline: '' },
    displayLines: ['A NEW', 'FREQUENCY.'],
    displayStyle: { x: 540, y: 642, size: 58, lineHeight: 74, tracking: 4, align: 'center', fill: 'chrome' },
    editorialLines: ['MAURITIUS · 2027', 'STAND BY.'],
    editorialStyle: { x: 540, y: 785, size: 19, lineHeight: 32, tracking: 11, align: 'center', weight: 300, color: '#D6DCE6' },
    detailsBlock: { x: 64, y: 1258, align: 'left', items: ['03.01.27  //  INITIAL TRANSMISSION'] },
    footerRight: '▶ 9:16 MOTION',
    crosshairs: [[540, 520], [540, 868]],
    hairlines: [{ x1: 420, y1: 744, x2: 660, y2: 744, opacity: 0.45 }],
    storyboard: [
      { shot: '01', time: '00:00 – 00:03', visual: 'Pure obsidian darkness; hairline silver rim catches emerging liquid mercury ridge.', copy: '' },
      { shot: '02', time: '00:03 – 00:06', visual: 'Slow viscous folding & subtle surface tension fracture framing blank center.', copy: 'A NEW FREQUENCY.' },
      { shot: '03', time: '00:06 – 00:10', visual: 'Metal settles into stillness; crisp minimal type locks into safe zone before hard cut.', copy: 'MAURITIUS · 2027 · STAND BY.' }
    ],
    audioSpec: 'Low sub-bass pulse (40–55 Hz drone) + sparse metallic transient click at 00:06'
  },
  {
    id: '02',
    slug: 'T01_POST_02_BRAND_ANCHOR',
    fileStem: 'T01_POST_02',
    phase: '01',
    phaseFull: 'PHASE 1 — AWAKENING & IDENTITY',
    phaseName: 'AWAKENING & IDENTITY',
    publishDate: '5 January 2027',
    timing: '5 Jan 2027',
    format: 'Static post',
    isReel: false,
    visualType: 'A',
    visualTypeLabel: 'FULL KHAOS ARTWORK',
    visualWorld: 'KHAOS UNIVERSE',
    template: 'T1',
    templateName: 'T1 — Hero Statement',
    status: 'Planned',
    canvasMode: 'chrome-full',
    artwork: 'artworks/masters/RUPTURE_M176_v1.jpg',
    artworkId: 'RUPTURE_M176',
    artworkDims: '896x1200',
    artworkFit: 'xMidYMid slice',
    title: 'BRAND ANCHOR',
    concept: 'The official introduction of KHAOS.',
    creativeDirection: 'Strong brushed-chrome sculpture paired with the bespoke extended KHAOS vector wordmark. First definitive brand statement.',
    onScreenCopy: 'KHAOS\nUNDERGROUND TECHNO COLLECTIVE\nMAURITIUS · EST. 2026',
    caption: 'Independent. Underground. Open-minded. Welcome to KHAOS.',
    productionNotes: 'Balance wordmark scale with RUPTURE_M176 sculpture. Zero excessive additional copy.',
    cornerTL: ['02 // IDENTITY', 'ESTABLISHED 2026'],
    cornerTR: ['MAURITIUS', 'UNDERGROUND'],
    scrims: [
      { type: 'top', height: 420, opacity: 0.72, hold: 0.45 },
      { type: 'bottom', height: 290, opacity: 0.82, hold: 0.48 }
    ],
    wordmark: { enabled: true, variant: 'chrome', x: 540, y: 186, width: 820, align: 'center', subline: 'UNDERGROUND TECHNO COLLECTIVE', sublineSize: 17, sublineTracking: 14 },
    displayLines: [],
    displayStyle: { x: 540, y: 420, size: 46, lineHeight: 58, tracking: 4, align: 'center', fill: 'white' },
    editorialLines: ['MAURITIUS · EST. 2026'],
    editorialStyle: { x: 540, y: 1205, size: 20, lineHeight: 30, tracking: 12, align: 'center', weight: 400, color: '#EEF2F7' },
    detailsBlock: { x: 64, y: 1272, align: 'left', items: ['INDEPENDENT · UNDERGROUND · OPEN-MINDED'] },
    footerRight: 'KHAOS // 02',
    crosshairs: [[64, 146], [1016, 146]],
    hairlines: [
      { x1: 64, y1: 146, x2: 1016, y2: 146, opacity: 0.25 },
      { x1: 390, y1: 1162, x2: 690, y2: 1162, opacity: 0.35 }
    ]
  },
  {
    id: '03',
    slug: 'T01_POST_03_CORE_ETHOS',
    fileStem: 'T01_POST_03',
    phase: '01',
    phaseFull: 'PHASE 1 — AWAKENING & IDENTITY',
    phaseName: 'AWAKENING & IDENTITY',
    publishDate: '8 January 2027',
    timing: '8 Jan 2027',
    format: '4-slide carousel',
    isReel: false,
    isCarousel: true,
    visualType: 'A',
    visualTypeLabel: 'FULL KHAOS ARTWORK (4 SLIDES)',
    visualWorld: 'KHAOS UNIVERSE',
    template: 'T2',
    templateName: 'T2 — Manifesto Carousel',
    status: 'Planned',
    canvasMode: 'chrome-full',
    artwork: 'artworks/masters/RUPTURE_M173_v1.jpg',
    artworkId: 'RUPTURE_M173',
    artworkDims: '896x1200',
    artworkFit: 'xMidYMid slice',
    title: 'CORE ETHOS',
    concept: 'Communicate the collective\'s philosophy and four non-negotiable pillars.',
    creativeDirection: 'Consistent dark split-eclipse chrome artwork across all 4 slides with crisp editorial statements and pillar indices. No logo repetition on inner slides.',
    onScreenCopy: '01 — WE DO NOT REPEAT. [SONIC INTEGRITY]\n02 — WE DO NOT CONFORM. [FREEDOM OF EXPRESSION]\n03 — WE CHALLENGE THE EXPECTED. [RESPECT & CONNECTION]\n04 — WE CREATE OUR OWN SPACE. [CONSTANT EVOLUTION]',
    caption: 'No formulas. No boxes. No compromises. Just a space built around music, freedom and connection.',
    productionNotes: 'Keep typography alignment locked identically across slides 01–04 for seamless swipe continuity.',
    cornerTL: ['CORE ETHOS', 'SLIDE 01 / 04'],
    cornerTR: ['MANIFESTO', 'SWIPE →'],
    scrims: [
      { type: 'left', width: 640, opacity: 0.78, hold: 0.45 },
      { type: 'bottom', height: 320, opacity: 0.84, hold: 0.5 }
    ],
    wordmark: { enabled: false, variant: 'white', x: 64, y: 1226, width: 165, align: 'left', subline: '' },
    displayLines: ['WE DO NOT', 'REPEAT.'],
    displayStyle: { x: 64, y: 585, size: 64, lineHeight: 78, tracking: 3, align: 'left', fill: 'white' },
    editorialLines: ['01 // SONIC INTEGRITY'],
    editorialStyle: { x: 64, y: 742, size: 20, lineHeight: 30, tracking: 9, align: 'left', weight: 400, color: '#7AE7FF' },
    detailsBlock: { x: 64, y: 1236, align: 'left', items: ['NO FORMULAS. NO BOXES. NO COMPROMISES.', 'KHAOS COLLECTIVE // MAURITIUS'] },
    footerRight: '01 / 04 →',
    crosshairs: [[64, 498], [1016, 1244]],
    hairlines: [{ x1: 64, y1: 696, x2: 380, y2: 696, opacity: 0.45 }],
    slides: [
      { slide: '01', cornerTL: ['CORE ETHOS', 'SLIDE 01 / 04'], cornerTR: ['MANIFESTO', 'SWIPE →'], displayLines: ['WE DO NOT', 'REPEAT.'], editorialLines: ['01 // SONIC INTEGRITY'], footerRight: '01 / 04 →' },
      { slide: '02', cornerTL: ['CORE ETHOS', 'SLIDE 02 / 04'], cornerTR: ['MANIFESTO', 'SWIPE →'], displayLines: ['WE DO NOT', 'CONFORM.'], editorialLines: ['02 // FREEDOM OF EXPRESSION'], footerRight: '02 / 04 →' },
      { slide: '03', cornerTL: ['CORE ETHOS', 'SLIDE 03 / 04'], cornerTR: ['MANIFESTO', 'SWIPE →'], displayLines: ['WE CHALLENGE', 'THE EXPECTED.'], editorialLines: ['03 // RESPECT & CONNECTION'], footerRight: '03 / 04 →' },
      { slide: '04', cornerTL: ['CORE ETHOS', 'SLIDE 04 / 04'], cornerTR: ['MANIFESTO', 'END'], displayLines: ['WE CREATE', 'OUR OWN SPACE.'], editorialLines: ['04 // CONSTANT EVOLUTION'], footerRight: '04 / 04' }
    ]
  },
  {
    id: '04',
    slug: 'T01_POST_04_DATE_DROP',
    fileStem: 'T01_POST_04',
    phase: '01',
    phaseFull: 'PHASE 1 — AWAKENING & IDENTITY',
    phaseName: 'AWAKENING & IDENTITY',
    publishDate: '11 January 2027',
    timing: '11 Jan 2027',
    format: 'Instagram Reel',
    isReel: true,
    visualType: 'D',
    visualTypeLabel: 'VIDEO REEL COVER (DATE DROP)',
    visualWorld: 'KHAOS UNIVERSE',
    template: 'T7',
    templateName: 'T7 — Video Reel Cover',
    status: 'Planned',
    canvasMode: 'chrome-full',
    artwork: 'artworks/masters/RUPTURE_M178_v1.jpg',
    artworkId: 'RUPTURE_M178',
    artworkDims: '896x1200',
    artworkFit: 'xMidYMid slice',
    title: 'DATE DROP',
    concept: 'Reveal the date of the first KHAOS gathering — Friday, 12 March 2027.',
    creativeDirection: 'Short dramatic metallic motion animation where 12.03.27 dominates the frame. Subtle Independence Day resonance around freedom without national clichés.',
    onScreenCopy: '12.03.27\nINDEPENDENCE DAY · MAURITIUS\nSAVE THE DATE\nKHAOS — TRANSMISSION 01',
    caption: 'A different kind of Independence Day gathering.\n\nFriday, 12 March 2027. Keep the date free.',
    productionNotes: 'Zero flags or patriotic visuals. Focus on freedom, independence and the KHAOS identity.',
    cornerTL: ['SAVE THE DATE', 'TRANSMISSION 01'],
    cornerTR: ['REEL · 00:12', 'MAURITIUS'],
    scrims: [
      { type: 'radial', cx: 540, cy: 650, r: 420, opacity: 0.78 },
      { type: 'top', height: 240, opacity: 0.6 },
      { type: 'bottom', height: 320, opacity: 0.85, hold: 0.5 }
    ],
    wordmark: { enabled: false, variant: 'white', x: 540, y: 1218, width: 170, align: 'center', subline: '' },
    displayLines: ['12.03.27'],
    displayStyle: { x: 540, y: 690, size: 112, lineHeight: 118, tracking: 6, align: 'center', fill: 'chrome' },
    editorialLines: ['INDEPENDENCE. IN ITS OWN FREQUENCY.', 'FRIDAY · 12 MARCH 2027 · MAURITIUS'],
    editorialStyle: { x: 540, y: 772, size: 17, lineHeight: 30, tracking: 7, align: 'center', weight: 400, color: '#E2E8F0' },
    detailsBlock: { x: 64, y: 1236, align: 'left', items: ['KHAOS — TRANSMISSION 01', 'SAVE THE DATE // PRE-REG IN BIO'] },
    footerRight: '▶ 9:16 REEL',
    crosshairs: [[64, 540], [1016, 540], [64, 836], [1016, 836]],
    hairlines: [
      { x1: 64, y1: 540, x2: 1016, y2: 540, opacity: 0.28 },
      { x1: 64, y1: 836, x2: 1016, y2: 836, opacity: 0.28 }
    ],
    storyboard: [
      { shot: '01', time: '00:00 – 00:04', visual: 'Dark concrete & brushed steel shadows sweeping fast across frame.', copy: 'INDEPENDENCE. IN ITS OWN FREQUENCY.' },
      { shot: '02', time: '00:04 – 00:08', visual: 'Hard kinetic cut as liquid chrome prism snaps into crystalline stillness.', copy: '12.03.27 · INDEPENDENCE DAY · MAURITIUS' },
      { shot: '03', time: '00:08 – 00:12', visual: 'Clean pitch-black hold with razor hairline brackets.', copy: 'SAVE THE DATE · KHAOS — TRANSMISSION 01' }
    ],
    audioSpec: 'Driving filtered techno kick intro building into dry metallic percussion hit on date reveal'
  },
  {
    id: '05',
    slug: 'T01_POST_05_EVENT_CONCEPT',
    fileStem: 'T01_POST_05',
    phase: '01',
    phaseFull: 'PHASE 1 — AWAKENING & IDENTITY',
    phaseName: 'AWAKENING & IDENTITY',
    publishDate: '15 January 2027',
    timing: '15 Jan 2027',
    format: 'Instagram Reel',
    isReel: true,
    visualType: 'D',
    visualTypeLabel: 'VIDEO REEL COVER (AV FILM)',
    visualWorld: 'KHAOS UNIVERSE',
    template: 'T7',
    templateName: 'T7 — Video Reel Cover',
    status: 'Planned',
    canvasMode: 'chrome-letterbox',
    artwork: 'artworks/masters/RUPTURE_M183_v1.jpg',
    artworkId: 'RUPTURE_M183',
    artworkDims: '1376x768',
    artworkFit: 'letterbox-center',
    letterboxY: 428,
    letterboxH: 520,
    title: 'EVENT CONCEPT',
    concept: 'Introduce the scale and architecture of the first KHAOS gathering.',
    creativeDirection: 'Audiovisual identity film combining panoramic liquid chrome wave, architectural light beams and sub-bass design. Pure black technical framing.',
    onScreenCopy: 'TRANSMISSION 01\n5 PERFORMANCES\n8 HOURS OF SOUND\nONE DANCEFLOOR\n12.03.27',
    caption: 'Five performances. Eight hours of sound. One carefully curated space.\n\nThe first KHAOS gathering.',
    productionNotes: 'Do not use generic stock nightclub footage pretending to be the venue. Abstract visuals and original motion only.',
    cornerTL: ['KHAOS PRESENTS', 'FIRST GATHERING'],
    cornerTR: ['REEL · 00:20', '12.03.27'],
    scrims: [],
    wordmark: { enabled: true, variant: 'white', x: 1016, y: 214, width: 196, align: 'right', subline: '' },
    displayLines: ['TRANSMISSION 01'],
    displayStyle: { x: 64, y: 248, size: 46, lineHeight: 56, tracking: 3, align: 'left', fill: 'chrome' },
    editorialLines: ['FIVE PERFORMANCES · EIGHT HOURS OF SOUND · ONE DANCEFLOOR'],
    editorialStyle: { x: 64, y: 294, size: 14, lineHeight: 22, tracking: 4.5, align: 'left', weight: 400, color: '#A8B2C2' },
    techRows: [
      { label: '01 // SCALE', value: '5 PERFORMANCES · 8 HOURS CONTINUOUS' },
      { label: '02 // ROOM', value: 'ONE DANCEFLOOR · ~150–200 CAPACITY' },
      { label: '03 // DATE', value: 'FRIDAY 12 MARCH 2027 · WOLMAR' },
      { label: '04 // ACCESS', value: 'ADVANCE PASSES ONLY [TO CONFIRM]' }
    ],
    techRowsY: 1036,
    detailsBlock: { x: 64, y: 1266, align: 'left', items: ['AUDIOVISUAL IDENTITY FILM // 9:16 REEL'] },
    footerRight: '▶ 00:20',
    crosshairs: [[64, 386], [1016, 386], [64, 976], [1016, 976]],
    hairlines: [
      { x1: 64, y1: 386, x2: 1016, y2: 386, opacity: 0.35 },
      { x1: 64, y1: 976, x2: 1016, y2: 976, opacity: 0.35 }
    ],
    storyboard: [
      { shot: '01', time: '00:00 – 00:05', visual: 'Abstract raw concrete texture swept by cold narrow slit light.', copy: 'TRANSMISSION 01' },
      { shot: '02', time: '00:05 – 00:12', visual: 'Original panoramic liquid chrome standing wave pulsing tightly to sub-bass tempo.', copy: '5 PERFORMANCES · 8 HOURS OF SOUND' },
      { shot: '03', time: '00:12 – 00:17', visual: 'Intercut geometric light shafts and deep architectural shadow.', copy: 'ONE DANCEFLOOR' },
      { shot: '04', time: '00:17 – 00:20', visual: 'Crisp black end-slate lockup.', copy: '12.03.27' }
    ],
    audioSpec: 'Original 138–142 BPM hypnotic modular groove stem with wide sub-bass sweep'
  },

  // ================= PHASE 2 — CULTURE & ENVIRONMENT =================
  {
    id: '06',
    slug: 'T01_POST_06_DANCEFLOOR_CODE',
    fileStem: 'T01_POST_06',
    phase: '02',
    phaseFull: 'PHASE 2 — CULTURE & ENVIRONMENT',
    phaseName: 'CULTURE & ENVIRONMENT',
    publishDate: '19 January 2027',
    timing: '19 Jan 2027',
    format: 'Static post or carousel',
    isReel: false,
    visualType: 'A',
    visualTypeLabel: 'FULL KHAOS ARTWORK',
    visualWorld: 'KHAOS UNIVERSE',
    template: 'T1',
    templateName: 'T1 — Hero Statement',
    status: 'Planned',
    canvasMode: 'chrome-full',
    artwork: 'artworks/masters/RUPTURE_M180_v1.jpg',
    artworkId: 'RUPTURE_M180',
    artworkDims: '896x1200',
    artworkFit: 'xMidYMid slice',
    title: 'THE DANCEFLOOR CODE',
    concept: 'Communicate the culture, respect, and safety standards of the dancefloor.',
    creativeDirection: 'Orbital obsidian mercury halo encircling the five non-negotiable dancefloor principles in razor-sharp uppercase type.',
    onScreenCopy: 'THE DANCEFLOOR CODE.\n\n01 — RESPECT EVERYONE.\n02 — NO HARASSMENT. NO EXCEPTIONS.\n03 — LOOK OUT FOR ONE ANOTHER.\n04 — EXPRESS YOURSELF FREELY.\n05 — BE PRESENT. RESPECT THE SPACE.',
    caption: 'The dancefloor belongs to everyone. Respect is non-negotiable.',
    productionNotes: 'Do NOT add a blanket no-phone policy unless officially decided. If no-filming is enforced, announce before ticket purchase.',
    cornerTL: ['PHASE 02 // CULTURE', 'HOUSE PROTOCOL'],
    cornerTR: ['TRANSMISSION 01', 'NON-NEGOTIABLE'],
    scrims: [
      { type: 'radial', cx: 540, cy: 640, r: 340, opacity: 0.45 },
      { type: 'bottom', height: 610, opacity: 0.92, hold: 0.68 }
    ],
    wordmark: { enabled: false, variant: 'white', x: 64, y: 1226, width: 160, align: 'left', subline: '' },
    displayLines: ['THE DANCEFLOOR', 'CODE.'],
    displayStyle: { x: 64, y: 245, size: 52, lineHeight: 66, tracking: 3, align: 'left', fill: 'chrome' },
    editorialLines: [],
    editorialStyle: { x: 64, y: 380, size: 18, lineHeight: 28, tracking: 6, align: 'left', weight: 400, color: '#D4DBE5' },
    techRows: [
      { label: '01', value: 'RESPECT EVERYONE.' },
      { label: '02', value: 'NO HARASSMENT. NO EXCEPTIONS.' },
      { label: '03', value: 'LOOK OUT FOR ONE ANOTHER.' },
      { label: '04', value: 'EXPRESS YOURSELF FREELY.' },
      { label: '05', value: 'BE PRESENT. RESPECT THE SPACE.' }
    ],
    techRowsY: 825,
    detailsBlock: { x: 64, y: 1252, align: 'left', items: ['THE DANCEFLOOR BELONGS TO EVERYONE.'] },
    footerRight: 'SAFER SPACE',
    crosshairs: [[64, 180], [1016, 180]],
    hairlines: [{ x1: 64, y1: 355, x2: 420, y2: 355, opacity: 0.42 }]
  },
  {
    id: '07',
    slug: 'T01_POST_07_VENUE_TEASER',
    fileStem: 'T01_POST_07',
    phase: '02',
    phaseFull: 'PHASE 2 — CULTURE & ENVIRONMENT',
    phaseName: 'CULTURE & ENVIRONMENT',
    publishDate: '23 January 2027',
    timing: '23 Jan 2027',
    format: 'Instagram Reel or static post',
    isReel: false,
    visualType: 'B',
    visualTypeLabel: 'PHOTO + MINIMAL CHROME ACCENT',
    visualWorld: 'HUMAN EXPERIENCE',
    template: 'T5',
    templateName: 'T5 — Venue & Sound Editorial',
    status: 'Planned',
    canvasMode: 'photo-accent-right',
    photoLabel: 'DROP REAL WOLMAR VENUE PHOTO',
    photoHint: 'RAW CONCRETE · CYLINDRICAL WALLS · BANYAN ROOTS · DEEP SHADOWS',
    artwork: 'artworks/masters/RUPTURE_M185_v1.jpg',
    artworkId: 'RUPTURE_M185',
    artworkDims: '896x1200',
    artworkFit: 'xMidYMid slice',
    title: 'VENUE TEASER',
    concept: 'Reveal the industrial + natural atmosphere in Wolmar without exposing the exact venue.',
    creativeDirection: 'Real cropped concrete, cylindrical structure and banyan root shadows fill 93% of the frame; a 64px vertical KHAOS chrome accent strip anchors the right margin.',
    onScreenCopy: 'NOT EVERY SPACE IS MEANT TO BE FOUND.\nA HIDDEN STRUCTURE.\nA DIFFERENT FREQUENCY.\nLOCATION: WOLMAR · MAURITIUS',
    caption: 'Hidden in plain sight. A place where nature and industrial architecture meet.\n\nThe coordinates will come later.',
    productionNotes: 'Secret industrial venue in Wolmar near a large banyan tree. Keep location mysterious. Upload real cropped site photography in the Live SVG Customizer.',
    cornerTL: ['ENVIRONMENT // 07', 'WOLMAR · MAURITIUS'],
    cornerTR: ['COORDINATES', 'WITHHELD'],
    scrims: [
      { type: 'bottom', height: 520, opacity: 0.9, hold: 0.55 }
    ],
    wordmark: { enabled: false, variant: 'white', x: 64, y: 1226, width: 160, align: 'left', subline: '' },
    displayLines: ['NOT EVERY SPACE', 'IS MEANT TO', 'BE FOUND.'],
    displayStyle: { x: 64, y: 902, size: 46, lineHeight: 58, tracking: 2.5, align: 'left', fill: 'white' },
    editorialLines: ['A HIDDEN STRUCTURE · A DIFFERENT FREQUENCY'],
    editorialStyle: { x: 64, y: 1094, size: 16, lineHeight: 26, tracking: 6, align: 'left', weight: 400, color: '#B8C2D0' },
    detailsBlock: { x: 64, y: 1234, align: 'left', items: ['LOCATION: WOLMAR · MAURITIUS', 'EXACT GPS DISPATCHED TO TICKET HOLDERS'] },
    footerRight: '',
    crosshairs: [[64, 835], [928, 835]],
    hairlines: [{ x1: 64, y1: 1144, x2: 520, y2: 1144, opacity: 0.35 }]
  },
  {
    id: '08',
    slug: 'T01_POST_08_SOUND_EXPERIENCE',
    fileStem: 'T01_POST_08',
    phase: '02',
    phaseFull: 'PHASE 2 — CULTURE & ENVIRONMENT',
    phaseName: 'CULTURE & ENVIRONMENT',
    publishDate: '29 January 2027',
    timing: '29 Jan 2027',
    format: 'Reel or static editorial post',
    isReel: false,
    visualType: 'B',
    visualTypeLabel: 'PHOTO + MINIMAL CHROME ACCENT',
    visualWorld: 'HUMAN EXPERIENCE',
    template: 'T5',
    templateName: 'T5 — Venue & Sound Editorial',
    status: 'Planned',
    canvasMode: 'photo-accent-left',
    photoLabel: 'DROP REAL SOUND / MIXER FOOTAGE',
    photoHint: 'SPEAKER GRILLES · ROTARY MIXER · CABLE LOOMS · ACOUSTIC TUNING',
    artwork: 'artworks/masters/RUPTURE_M179_v1.jpg',
    artworkId: 'RUPTURE_M179',
    artworkDims: '896x1200',
    artworkFit: 'xMidYMid slice',
    title: 'SOUND IS THE EXPERIENCE',
    concept: 'Communicate that sound fidelity and room energy sit at the center of KHAOS.',
    creativeDirection: 'Authentic monochrome photography/clip of sound setup & mixer hardware paired with a thin 64px left chrome identity edge strip.',
    onScreenCopy: "SOUND IS NOT BACKGROUND.\nIT'S THE EXPERIENCE.\nBUILT AROUND THE MUSIC.",
    caption: "Every detail matters. The sound, the space, the atmosphere.\n\nWe're building the night around the music.",
    productionNotes: 'Use real sound-system/soundcheck footage only. NEVER advertise unverified subwoofer sizes, Hz figures, or custom rig claims unless confirmed by provider.',
    cornerTL: ['SONIC INTEGRITY', 'PHASE 02 // 08'],
    cornerTR: ['TRANSMISSION 01', '8 HOURS OF SOUND'],
    scrims: [
      { type: 'bottom', height: 500, opacity: 0.9, hold: 0.55 }
    ],
    wordmark: { enabled: false, variant: 'white', x: 1016, y: 1226, width: 160, align: 'right', subline: '' },
    displayLines: ['SOUND IS NOT', 'BACKGROUND.', "IT'S THE EXPERIENCE."],
    displayStyle: { x: 128, y: 906, size: 42, lineHeight: 56, tracking: 2.5, align: 'left', fill: 'white' },
    editorialLines: ['BUILT AROUND THE MUSIC.'],
    editorialStyle: { x: 128, y: 1094, size: 17, lineHeight: 26, tracking: 8, align: 'left', weight: 400, color: '#7AE7FF' },
    detailsBlock: { x: 128, y: 1236, align: 'left', items: ['THE SOUND · THE SPACE · THE ATMOSPHERE', '12.03.27 // WOLMAR · MAURITIUS'] },
    footerRight: 'KHAOS // 08',
    crosshairs: [[128, 840], [1016, 840]],
    hairlines: [{ x1: 128, y1: 1144, x2: 560, y2: 1144, opacity: 0.35 }]
  },

  // ================= PHASE 3 — THE ARTISTS (5 REELS + FULL LINEUP) =================
  {
    id: '09',
    slug: 'T01_POST_09_ARTIST_ANNOYING_PROPHET_B2B_ACCENT_AIGU',
    fileStem: 'T01_POST_09',
    phase: '03',
    phaseFull: 'PHASE 3 — THE ARTISTS',
    phaseName: 'THE ARTISTS',
    publishDate: '2 February 2027',
    timing: '2 Feb 2027',
    format: 'Instagram Reel',
    isReel: true,
    visualType: 'B',
    visualTypeLabel: 'ARTIST REEL + CHROME ACCENT',
    visualWorld: 'HUMAN EXPERIENCE',
    template: 'T3',
    templateName: 'T3 — Artist Spotlight',
    status: 'Planned',
    canvasMode: 'photo-accent-right',
    artistName: 'Annoying Prophet b2b Accent Aigu',
    artistCountry: '[COUNTRY TO CONFIRM]',
    artistDescriptors: '[MUSICAL DESCRIPTORS TO CONFIRM]',
    photoLabel: 'DROP ARTIST PHOTO / 9:16 REEL FRAME',
    photoHint: 'ANNOYING PROPHET b2b ACCENT AIGU · 15–25s AUTHENTIC FOOTAGE + AUDIO STEM',
    artwork: 'artworks/masters/RUPTURE_M172_v1.jpg',
    artworkId: 'RUPTURE_M172',
    artworkDims: '896x1200',
    artworkFit: 'xMidYMid slice',
    title: 'ARTIST 01 — ANNOYING PROPHET b2b ACCENT AIGU',
    concept: 'First performance reveal — Annoying Prophet b2b Accent Aigu.',
    creativeDirection: 'Authentic vertical live/studio footage of Annoying Prophet & Accent Aigu paired with a razor 56px right chrome trim and locked Artist Series typography.',
    onScreenCopy: 'KHAOS PRESENTS\nAnnoying Prophet b2b Accent Aigu\n[COUNTRY TO CONFIRM] · B2B SET\n[MUSICAL DESCRIPTORS TO CONFIRM]\nCOME EARLY. LEAVE LATE.\n12.03.27 · TRANSMISSION 01',
    caption: '01 // Annoying Prophet b2b Accent Aigu [COUNTRY TO CONFIRM].\n\nOpening the artist series for the first KHAOS transmission on Friday, 12 March 2027.\n\nCome early. Leave late.',
    productionNotes: '15–25s 9:16 Instagram Collab Reel. Use real footage from both artists. Confirm country & musical descriptors via Batch Fill before export.',
    cornerTL: ['KHAOS PRESENTS', 'ARTIST 01 / 05'],
    cornerTR: ['REEL · 00:20', '12.03.27'],
    scrims: [
      { type: 'bottom', height: 540, opacity: 0.92, hold: 0.58 }
    ],
    wordmark: { enabled: false, variant: 'white', x: 64, y: 1226, width: 150, align: 'left', subline: '' },
    artistBadge: '01 / 05  //  B2B SET',
    displayLines: ['ANNOYING PROPHET', 'B2B ACCENT AIGU'],
    displayStyle: { x: 64, y: 942, size: 42, lineHeight: 56, tracking: 2, align: 'left', fill: 'white' },
    editorialLines: ['[COUNTRY TO CONFIRM] · B2B SET', '[MUSICAL DESCRIPTORS TO CONFIRM]'],
    editorialStyle: { x: 64, y: 1068, size: 15, lineHeight: 26, tracking: 5, align: 'left', weight: 400, color: '#B4BFCE' },
    detailsBlock: { x: 64, y: 1226, align: 'left', items: ['COME EARLY. LEAVE LATE.', '12.03.27  //  TRANSMISSION 01 · MAURITIUS'] },
    footerRight: '',
    crosshairs: [[64, 840], [932, 840]],
    hairlines: [{ x1: 64, y1: 1152, x2: 924, y2: 1152, opacity: 0.28 }]
  },
  {
    id: '10',
    slug: 'T01_POST_10_ARTIST_MUTECELL_B2B_ALX',
    fileStem: 'T01_POST_10',
    phase: '03',
    phaseFull: 'PHASE 3 — THE ARTISTS',
    phaseName: 'THE ARTISTS',
    publishDate: '7 February 2027',
    timing: '7 Feb 2027',
    format: 'Instagram Reel',
    isReel: true,
    visualType: 'B',
    visualTypeLabel: 'ARTIST REEL + CHROME ACCENT',
    visualWorld: 'HUMAN EXPERIENCE',
    template: 'T3',
    templateName: 'T3 — Artist Spotlight',
    status: 'Planned',
    canvasMode: 'photo-accent-right',
    artistName: 'MUTECELL b2b AL [X]',
    artistCountry: '[COUNTRY TO CONFIRM]',
    artistDescriptors: '[MUSICAL DESCRIPTORS TO CONFIRM]',
    photoLabel: 'DROP ARTIST PHOTO / 9:16 REEL FRAME',
    photoHint: 'MUTECELL b2b AL [X] · 15–25s AUTHENTIC FOOTAGE + AUDIO STEM',
    artwork: 'artworks/masters/RUPTURE_M175_v1.jpg',
    artworkId: 'RUPTURE_M175',
    artworkDims: '896x1200',
    artworkFit: 'xMidYMid slice',
    title: 'ARTIST 02 — MUTECELL b2b AL [X]',
    concept: 'Second performance reveal — MUTECELL b2b AL [X].',
    creativeDirection: 'Consistent 5-act Artist Reveal template adapted to MUTECELL & AL [X] pacing, monochrome grading, and 56px right chrome droplet accent.',
    onScreenCopy: 'KHAOS PRESENTS\nMUTECELL b2b AL [X]\n[COUNTRY TO CONFIRM] · B2B SET\n[MUSICAL DESCRIPTORS TO CONFIRM]\nCOME EARLY. LEAVE LATE.\n12.03.27 · TRANSMISSION 01',
    caption: '02 // MUTECELL b2b AL [X] [COUNTRY TO CONFIRM].\n\nPart of the 8-hour sequence at Transmission 01 — 12.03.27, Wolmar, Mauritius.\n\nCome early. Leave late.',
    productionNotes: '15–25s 9:16 Instagram Collab Reel. Confirm artist country & descriptors before lock.',
    cornerTL: ['KHAOS PRESENTS', 'ARTIST 02 / 05'],
    cornerTR: ['REEL · 00:20', '12.03.27'],
    scrims: [
      { type: 'bottom', height: 540, opacity: 0.92, hold: 0.58 }
    ],
    wordmark: { enabled: false, variant: 'white', x: 64, y: 1226, width: 150, align: 'left', subline: '' },
    artistBadge: '02 / 05  //  B2B SET',
    displayLines: ['MUTECELL', 'B2B AL [X]'],
    displayStyle: { x: 64, y: 942, size: 52, lineHeight: 64, tracking: 2.5, align: 'left', fill: 'white' },
    editorialLines: ['[COUNTRY TO CONFIRM] · B2B SET', '[MUSICAL DESCRIPTORS TO CONFIRM]'],
    editorialStyle: { x: 64, y: 1076, size: 15, lineHeight: 26, tracking: 5, align: 'left', weight: 400, color: '#B4BFCE' },
    detailsBlock: { x: 64, y: 1226, align: 'left', items: ['COME EARLY. LEAVE LATE.', '12.03.27  //  TRANSMISSION 01 · MAURITIUS'] },
    footerRight: '',
    crosshairs: [[64, 840], [932, 840]],
    hairlines: [{ x1: 64, y1: 1152, x2: 924, y2: 1152, opacity: 0.28 }]
  },
  {
    id: '11',
    slug: 'T01_POST_11_ARTIST_LUCCA',
    fileStem: 'T01_POST_11',
    phase: '03',
    phaseFull: 'PHASE 3 — THE ARTISTS',
    phaseName: 'THE ARTISTS',
    publishDate: '12 February 2027',
    timing: '12 Feb 2027',
    format: 'Instagram Reel',
    isReel: true,
    visualType: 'B',
    visualTypeLabel: 'ARTIST REEL + CHROME ACCENT',
    visualWorld: 'HUMAN EXPERIENCE',
    template: 'T3',
    templateName: 'T3 — Artist Spotlight',
    status: 'Planned',
    canvasMode: 'photo-accent-left',
    artistName: 'Lucca',
    artistCountry: '[COUNTRY TO CONFIRM]',
    artistDescriptors: '[MUSICAL DESCRIPTORS TO CONFIRM]',
    photoLabel: 'DROP ARTIST PHOTO / 9:16 REEL FRAME',
    photoHint: 'LUCCA · 15–25s AUTHENTIC STUDIO / LIVE FOOTAGE + AUDIO STEM',
    artwork: 'artworks/masters/RUPTURE_M156_v1.jpg',
    artworkId: 'RUPTURE_M156',
    artworkDims: '896x1200',
    artworkFit: 'xMidYMid slice',
    title: 'ARTIST 03 — LUCCA',
    concept: 'Third performance reveal — Lucca.',
    creativeDirection: 'Authentic portrait/performance clip of Lucca paired with left-edge 56px liquid spiral chrome trim for alternating grid rhythm.',
    onScreenCopy: 'KHAOS PRESENTS\nLucca\n[COUNTRY TO CONFIRM] · ARTIST\n[MUSICAL DESCRIPTORS TO CONFIRM]\nCOME EARLY. LEAVE LATE.\n12.03.27 · TRANSMISSION 01',
    caption: '03 // Lucca [COUNTRY TO CONFIRM].\n\nTransmission 01 — Friday, 12 March 2027. Secret industrial venue, Wolmar.\n\nCome early. Leave late.',
    productionNotes: '15–25s 9:16 Instagram Collab Reel. Confirm Lucca press footage, country and musical descriptors.',
    cornerTL: ['KHAOS PRESENTS', 'ARTIST 03 / 05'],
    cornerTR: ['REEL · 00:20', '12.03.27'],
    scrims: [
      { type: 'bottom', height: 540, opacity: 0.92, hold: 0.58 }
    ],
    wordmark: { enabled: false, variant: 'white', x: 1016, y: 1226, width: 150, align: 'right', subline: '' },
    artistBadge: '03 / 05  //  SOLO SET',
    displayLines: ['LUCCA'],
    displayStyle: { x: 124, y: 978, size: 78, lineHeight: 84, tracking: 4, align: 'left', fill: 'white' },
    editorialLines: ['[COUNTRY TO CONFIRM] · ARTIST', '[MUSICAL DESCRIPTORS TO CONFIRM]'],
    editorialStyle: { x: 124, y: 1068, size: 15, lineHeight: 26, tracking: 5, align: 'left', weight: 400, color: '#B4BFCE' },
    detailsBlock: { x: 124, y: 1226, align: 'left', items: ['COME EARLY. LEAVE LATE.', '12.03.27  //  TRANSMISSION 01 · MAURITIUS'] },
    footerRight: '▶ REEL',
    crosshairs: [[124, 840], [1016, 840]],
    hairlines: [{ x1: 124, y1: 1152, x2: 1016, y2: 1152, opacity: 0.28 }]
  },
  {
    id: '12',
    slug: 'T01_POST_12_ARTIST_FRAKTAL',
    fileStem: 'T01_POST_12',
    phase: '03',
    phaseFull: 'PHASE 3 — THE ARTISTS',
    phaseName: 'THE ARTISTS',
    publishDate: '17 February 2027',
    timing: '17 Feb 2027',
    format: 'Instagram Reel',
    isReel: true,
    visualType: 'B',
    visualTypeLabel: 'ARTIST REEL + CHROME ACCENT',
    visualWorld: 'HUMAN EXPERIENCE',
    template: 'T3',
    templateName: 'T3 — Artist Spotlight',
    status: 'Planned',
    canvasMode: 'photo-accent-right',
    artistName: 'Fraktal',
    artistCountry: '[COUNTRY TO CONFIRM]',
    artistDescriptors: '[MUSICAL DESCRIPTORS TO CONFIRM]',
    photoLabel: 'DROP ARTIST PHOTO / 9:16 REEL FRAME',
    photoHint: 'FRAKTAL · 15–25s AUTHENTIC STUDIO / LIVE FOOTAGE + AUDIO STEM',
    artwork: 'artworks/masters/RUPTURE_M167_v1.jpg',
    artworkId: 'RUPTURE_M167',
    artworkDims: '896x1200',
    artworkFit: 'xMidYMid slice',
    title: 'ARTIST 04 — FRAKTAL',
    concept: 'Fourth performance reveal — Fraktal.',
    creativeDirection: 'Authentic artist clip paired with Fraktal audio stem and right-edge 56px chrome loop ribbon trim.',
    onScreenCopy: 'KHAOS PRESENTS\nFraktal\n[COUNTRY TO CONFIRM] · ARTIST\n[MUSICAL DESCRIPTORS TO CONFIRM]\nCOME EARLY. LEAVE LATE.\n12.03.27 · TRANSMISSION 01',
    caption: '04 // Fraktal [COUNTRY TO CONFIRM].\n\nFive performances across eight continuous hours on 12.03.27.\n\nCome early. Leave late.',
    productionNotes: '15–25s 9:16 Instagram Collab Reel. Confirm country & musical descriptors with Fraktal.',
    cornerTL: ['KHAOS PRESENTS', 'ARTIST 04 / 05'],
    cornerTR: ['REEL · 00:20', '12.03.27'],
    scrims: [
      { type: 'bottom', height: 540, opacity: 0.92, hold: 0.58 }
    ],
    wordmark: { enabled: false, variant: 'white', x: 64, y: 1226, width: 150, align: 'left', subline: '' },
    artistBadge: '04 / 05  //  SOLO SET',
    displayLines: ['FRAKTAL'],
    displayStyle: { x: 64, y: 978, size: 74, lineHeight: 82, tracking: 4, align: 'left', fill: 'white' },
    editorialLines: ['[COUNTRY TO CONFIRM] · ARTIST', '[MUSICAL DESCRIPTORS TO CONFIRM]'],
    editorialStyle: { x: 64, y: 1068, size: 15, lineHeight: 26, tracking: 5, align: 'left', weight: 400, color: '#B4BFCE' },
    detailsBlock: { x: 64, y: 1226, align: 'left', items: ['COME EARLY. LEAVE LATE.', '12.03.27  //  TRANSMISSION 01 · MAURITIUS'] },
    footerRight: '',
    crosshairs: [[64, 840], [932, 840]],
    hairlines: [{ x1: 64, y1: 1152, x2: 924, y2: 1152, opacity: 0.28 }]
  },
  {
    id: '13',
    slug: 'T01_POST_13_ARTIST_DAKATZ_B2B_MATTEO',
    fileStem: 'T01_POST_13',
    phase: '03',
    phaseFull: 'PHASE 3 — THE ARTISTS',
    phaseName: 'THE ARTISTS',
    publishDate: '22 February 2027',
    timing: '22 Feb 2027',
    format: 'Instagram Reel',
    isReel: true,
    visualType: 'B',
    visualTypeLabel: 'ARTIST REEL + CHROME ACCENT',
    visualWorld: 'HUMAN EXPERIENCE',
    template: 'T3',
    templateName: 'T3 — Artist Spotlight',
    status: 'Planned',
    canvasMode: 'photo-accent-left',
    artistName: 'Dakatz b2b Mattéo (Hardware set)',
    artistCountry: '[COUNTRY TO CONFIRM]',
    artistDescriptors: 'LIVE HARDWARE SET · [DESCRIPTORS TO CONFIRM]',
    photoLabel: 'DROP LIVE HARDWARE B2B FOOTAGE',
    photoHint: 'DAKATZ b2b MATTÉO (HARDWARE SET) · MODULAR / SYNTHS IN ACTION · 15–25s',
    artwork: 'artworks/masters/RUPTURE_M160_v1.jpg',
    artworkId: 'RUPTURE_M160',
    artworkDims: '896x1200',
    artworkFit: 'xMidYMid slice',
    title: 'ARTIST 05 — DAKATZ b2b MATTÉO (HARDWARE SET)',
    concept: 'Fifth and final performance reveal — Dakatz b2b Mattéo (Hardware set).',
    creativeDirection: 'Close-up live hardware performance clips of Dakatz & Mattéo paired with left-edge 56px draped chrome accent trim.',
    onScreenCopy: 'KHAOS PRESENTS\nDakatz b2b Mattéo (Hardware set)\n[COUNTRY TO CONFIRM] · LIVE HARDWARE B2B\n[MUSICAL DESCRIPTORS TO CONFIRM]\nCOME EARLY. LEAVE LATE.\n12.03.27 · TRANSMISSION 01',
    caption: '05 // Dakatz b2b Mattéo (Hardware set) [COUNTRY TO CONFIRM].\n\nCompleting the Transmission 01 lineup. Friday, 12 March 2027 — Mauritius.\n\nCome early. Leave late.',
    productionNotes: '15–25s 9:16 Instagram Collab Reel. Feature real hardware/modular gear in action. Confirm country & audio stem.',
    cornerTL: ['KHAOS PRESENTS', 'ARTIST 05 / 05'],
    cornerTR: ['REEL · 00:22', 'HARDWARE SET'],
    scrims: [
      { type: 'bottom', height: 540, opacity: 0.92, hold: 0.58 }
    ],
    wordmark: { enabled: false, variant: 'white', x: 1016, y: 1226, width: 150, align: 'right', subline: '' },
    artistBadge: '05 / 05  //  LIVE HARDWARE B2B',
    displayLines: ['DAKATZ B2B', 'MATTÉO'],
    displayStyle: { x: 124, y: 940, size: 54, lineHeight: 64, tracking: 2.5, align: 'left', fill: 'white' },
    editorialLines: ['(HARDWARE SET) · [COUNTRY TO CONFIRM]', '[MUSICAL DESCRIPTORS TO CONFIRM]'],
    editorialStyle: { x: 124, y: 1072, size: 15, lineHeight: 26, tracking: 5, align: 'left', weight: 400, color: '#7AE7FF' },
    detailsBlock: { x: 124, y: 1226, align: 'left', items: ['COME EARLY. LEAVE LATE.', '12.03.27  //  TRANSMISSION 01 · MAURITIUS'] },
    footerRight: '▶ REEL',
    crosshairs: [[124, 840], [1016, 840]],
    hairlines: [{ x1: 124, y1: 1152, x2: 1016, y2: 1152, opacity: 0.28 }]
  },
  {
    id: '14',
    slug: 'T01_POST_14_FULL_LINEUP',
    fileStem: 'T01_POST_14',
    phase: '03',
    phaseFull: 'PHASE 3 — THE ARTISTS',
    phaseName: 'THE ARTISTS',
    publishDate: '27 February 2027',
    timing: '27 Feb 2027',
    format: 'Static poster',
    isReel: false,
    visualType: 'A',
    visualTypeLabel: 'FULL KHAOS ARTWORK (LINEUP POSTER)',
    visualWorld: 'KHAOS UNIVERSE',
    template: 'T4',
    templateName: 'T4 — Full Lineup Poster',
    status: 'Planned',
    canvasMode: 'chrome-full',
    artwork: 'artworks/masters/RUPTURE_M184_v1.jpg',
    artworkId: 'RUPTURE_M184',
    artworkDims: '896x1200',
    artworkFit: 'xMidYMid slice',
    title: 'FULL LINEUP REVEAL',
    concept: 'Bring all five Transmission 01 performances together in one definitive poster.',
    creativeDirection: 'Monumental tectonic chrome monolith framed behind a razor-sharp architectural 5-row lineup panel. All b2b and (Hardware set) tags cleanly legible at mobile feed size.',
    onScreenCopy: 'KHAOS\nTRANSMISSION 01\nTHE LINEUP\n\nAnnoying Prophet b2b Accent Aigu\nMUTECELL b2b AL [X]\nLucca\nFraktal\nDakatz b2b Mattéo (Hardware set)\n\nFIVE PERFORMANCES. EIGHT HOURS.\nCOME EARLY. LEAVE LATE.\n12.03.27 · MAURITIUS',
    caption: 'Five performances. One dancefloor. Eight hours of sound.\n\nTransmission 01 — Friday, 12 March 2027.',
    productionNotes: 'Verify spelling & capitalization of all 5 acts before final export. Do not overcrowd poster.',
    cornerTL: ['TRANSMISSION 01', 'THE LINEUP'],
    cornerTR: ['FRIDAY 12.03.27', 'WOLMAR · MAURITIUS'],
    scrims: [
      { type: 'top', height: 340, opacity: 0.78, hold: 0.45 },
      { type: 'bottom', height: 790, opacity: 0.88, hold: 0.65 }
    ],
    wordmark: { enabled: true, variant: 'chrome', x: 540, y: 128, width: 520, align: 'center', subline: 'TRANSMISSION 01  //  THE LINEUP', sublineSize: 15, sublineTracking: 12 },
    displayLines: [],
    displayStyle: { x: 64, y: 310, size: 42, lineHeight: 52, tracking: 3, align: 'left', fill: 'white' },
    editorialLines: [],
    editorialStyle: { x: 64, y: 360, size: 16, lineHeight: 24, tracking: 6, align: 'left', weight: 300, color: '#C9D0DA' },
    lineupList: [
      { index: '01', name: 'ANNOYING PROPHET b2b ACCENT AIGU', tag: 'B2B SET' },
      { index: '02', name: 'MUTECELL b2b AL [X]', tag: 'B2B SET' },
      { index: '03', name: 'LUCCA', tag: 'SOLO SET' },
      { index: '04', name: 'FRAKTAL', tag: 'SOLO SET' },
      { index: '05', name: 'DAKATZ b2b MATTÉO', tag: 'HARDWARE SET' }
    ],
    lineupListY: 632,
    detailsBlock: { x: 64, y: 1218, align: 'left', items: ['FIVE PERFORMANCES · EIGHT HOURS · ONE DANCEFLOOR', 'COME EARLY. LEAVE LATE.  //  ADVANCE PASSES ONLY'] },
    footerRight: '12.03.27',
    crosshairs: [[64, 594], [1016, 594]],
    hairlines: [{ x1: 64, y1: 594, x2: 1016, y2: 594, opacity: 0.35 }]
  },

  // ================= PHASE 4 — LOGISTICS & FINAL PUSH =================
  {
    id: '15',
    slug: 'T01_POST_15_LOCATION_DISPATCH',
    fileStem: 'T01_POST_15',
    phase: '04',
    phaseFull: 'PHASE 4 — LOGISTICS & FINAL PUSH',
    phaseName: 'LOGISTICS & FINAL PUSH',
    publishDate: '2 March 2027',
    timing: '2 Mar 2027',
    format: 'Static editorial post',
    isReel: false,
    visualType: 'C',
    visualTypeLabel: 'NO CHROME — PURE EDITORIAL',
    visualWorld: 'INFORMATION SYSTEM',
    template: 'T6',
    templateName: 'T6 — Pure Editorial Info',
    status: 'Planned',
    canvasMode: 'editorial-dark',
    editorialTheme: 'dark',
    artwork: '',
    artworkId: '',
    artworkDims: '',
    artworkFit: '',
    title: 'THE LOCATION DISPATCH',
    concept: 'Explain clearly how ticket holders will receive the exact Wolmar GPS coordinates.',
    creativeDirection: 'Zero chrome artwork. Pure Swiss/Berlin editorial typography on matte obsidian with razor hairline grid and unambiguous dispatch steps.',
    onScreenCopy: 'THE LOCATION DISPATCH\n12.03.27\n\nEXACT LOCATION SENT TO TICKET HOLDERS.\n\nGPS COORDINATES VIA SMS / WHATSAPP.\n\nTRANSPORT & PARKING INFORMATION TO FOLLOW.',
    caption: 'The exact coordinates will be shared with ticket holders before the event.',
    productionNotes: 'Confirm exact delivery channel (SMS / WhatsApp) and dispatch hour [TO CONFIRM]. Include shuttle/parking only once confirmed.',
    cornerTL: ['INFORMATION SYSTEM', 'DISPATCH PROTOCOL'],
    cornerTR: ['12.03.27', 'WOLMAR · MU'],
    scrims: [],
    wordmark: { enabled: false, variant: 'white', x: 64, y: 1226, width: 150, align: 'left', subline: '' },
    displayLines: ['THE LOCATION', 'DISPATCH.'],
    displayStyle: { x: 64, y: 278, size: 68, lineHeight: 82, tracking: 2, align: 'left', fill: 'white' },
    editorialLines: ['SECRET INDUSTRIAL VENUE · WOLMAR, MAURITIUS'],
    editorialStyle: { x: 64, y: 422, size: 17, lineHeight: 26, tracking: 6, align: 'left', weight: 400, color: '#7AE7FF' },
    techRows: [
      { label: '01 // ELIGIBILITY', value: 'ADVANCE TICKET HOLDERS ONLY' },
      { label: '02 // DELIVERY', value: 'EXACT GPS VIA SMS / WHATSAPP' },
      { label: '03 // DISPATCH HOUR', value: 'EVENT DAY [HOUR TO CONFIRM]' },
      { label: '04 // ARRIVAL', value: 'TRANSPORT & PARKING TO FOLLOW' }
    ],
    techRowsY: 640,
    detailsBlock: { x: 64, y: 1216, align: 'left', items: ['DO NOT SHARE COORDINATES PUBLICLY.', 'NO DOOR SALES  //  KHAOS — TRANSMISSION 01'] },
    footerRight: 'INFO // 15',
    crosshairs: [[64, 520], [1016, 520]],
    hairlines: [
      { x1: 64, y1: 126, x2: 1016, y2: 126, opacity: 0.28 },
      { x1: 64, y1: 520, x2: 1016, y2: 520, opacity: 0.35 }
    ]
  },
  {
    id: '16',
    slug: 'T01_POST_16_ESSENTIAL_GUIDE',
    fileStem: 'T01_POST_16',
    phase: '04',
    phaseFull: 'PHASE 4 — LOGISTICS & FINAL PUSH',
    phaseName: 'LOGISTICS & FINAL PUSH',
    publishDate: '5 March 2027',
    timing: '5 Mar 2027',
    format: '5-slide carousel',
    isReel: false,
    isCarousel: true,
    visualType: 'C',
    visualTypeLabel: 'NO CHROME — 5-SLIDE GUIDE',
    visualWorld: 'INFORMATION SYSTEM',
    template: 'T6',
    templateName: 'T6 — Pure Editorial Info',
    status: 'Planned',
    canvasMode: 'editorial-dark',
    editorialTheme: 'dark',
    artwork: '',
    artworkId: '',
    artworkDims: '',
    artworkFit: '',
    title: 'THE ESSENTIAL GUIDE',
    concept: 'Give attendees every practical operational detail cleanly before doors.',
    creativeDirection: 'Zero chrome. 5-slide Swiss information deck engineered for maximum readability on mobile screens. All unconfirmed items clearly flagged [TO CONFIRM].',
    onScreenCopy: 'SLIDE 01 — BEFORE YOU ENTER\nSLIDE 02 — THE ESSENTIALS\nSLIDE 03 — BAR & FOOD\nSLIDE 04 — GETTING THERE\nSLIDE 05 — RESPECT THE SPACE',
    caption: 'Everything you need to know before entering Transmission 01.',
    productionNotes: 'Prioritise clarity over decoration. Do not advertise zero-waste unless operational plan exists. Use Batch Fill in Live Customizer once logistics confirm.',
    cornerTL: ['ESSENTIAL GUIDE', 'SLIDE 01 / 05'],
    cornerTR: ['12.03.27', 'SWIPE →'],
    scrims: [],
    wordmark: { enabled: false, variant: 'white', x: 64, y: 1226, width: 150, align: 'left', subline: '' },
    displayLines: ['BEFORE YOU', 'ENTER.'],
    displayStyle: { x: 64, y: 278, size: 68, lineHeight: 82, tracking: 2, align: 'left', fill: 'white' },
    editorialLines: ['KHAOS — TRANSMISSION 01 · PRACTICAL BRIEFING'],
    editorialStyle: { x: 64, y: 422, size: 17, lineHeight: 26, tracking: 6, align: 'left', weight: 400, color: '#7AE7FF' },
    techRows: [
      { label: 'DATE', value: 'FRIDAY, 12 MARCH 2027' },
      { label: 'DOORS', value: '22:00 [TO CONFIRM]' },
      { label: 'AGE LIMIT', value: '[AGE REQUIREMENT TO CONFIRM]' },
      { label: 'ENTRY', value: 'ADVANCE PASSES ONLY · NO DOOR SALES' }
    ],
    techRowsY: 640,
    detailsBlock: { x: 64, y: 1224, align: 'left', items: ['SWIPE FOR ESSENTIALS, BAR, TRANSPORT & CODE →'] },
    footerRight: '01 / 05',
    crosshairs: [[64, 520], [1016, 520]],
    hairlines: [
      { x1: 64, y1: 126, x2: 1016, y2: 126, opacity: 0.28 },
      { x1: 64, y1: 520, x2: 1016, y2: 520, opacity: 0.35 }
    ],
    slides: [
      {
        slide: '01',
        cornerTL: ['ESSENTIAL GUIDE', 'SLIDE 01 / 05'],
        cornerTR: ['12.03.27', 'SWIPE →'],
        displayLines: ['BEFORE YOU', 'ENTER.'],
        editorialLines: ['KHAOS — TRANSMISSION 01 · PRACTICAL BRIEFING'],
        techRows: [
          { label: 'DATE', value: 'FRIDAY, 12 MARCH 2027' },
          { label: 'DOORS', value: '22:00 [TO CONFIRM]' },
          { label: 'AGE LIMIT', value: '[AGE REQUIREMENT TO CONFIRM]' },
          { label: 'ENTRY', value: 'ADVANCE PASSES ONLY · NO DOOR SALES' }
        ],
        footerRight: '01 / 05'
      },
      {
        slide: '02',
        cornerTL: ['ESSENTIAL GUIDE', 'SLIDE 02 / 05'],
        cornerTR: ['12.03.27', 'SWIPE →'],
        displayLines: ['THE', 'ESSENTIALS.'],
        editorialLines: ['TIMING, DURATION & ENTRY PROTOCOL'],
        techRows: [
          { label: 'DOORS OPEN', value: '22:00 [TO CONFIRM]' },
          { label: 'DURATION', value: '8 HOURS CONTINUOUS' },
          { label: 'TICKETING', value: 'ADVANCE TICKET ONLY' },
          { label: 'ENTRY NOTES', value: '[OTHER ENTRY INFO TO CONFIRM]' }
        ],
        footerRight: '02 / 05'
      },
      {
        slide: '03',
        cornerTL: ['ESSENTIAL GUIDE', 'SLIDE 03 / 05'],
        cornerTR: ['12.03.27', 'SWIPE →'],
        displayLines: ['BAR &', 'FOOD.'],
        editorialLines: ['ON-SITE REFRESHMENTS & PAYMENT'],
        techRows: [
          { label: 'BAR', value: '[BAR INFORMATION TO CONFIRM]' },
          { label: 'BYO POLICY', value: '[BYO POLICY TO CONFIRM]' },
          { label: 'FOOD', value: '[FOOD AVAILABILITY TO CONFIRM]' },
          { label: 'PAYMENT', value: '[PAYMENT METHODS TO CONFIRM]' }
        ],
        footerRight: '03 / 05'
      },
      {
        slide: '04',
        cornerTL: ['ESSENTIAL GUIDE', 'SLIDE 04 / 05'],
        cornerTR: ['12.03.27', 'SWIPE →'],
        displayLines: ['GETTING', 'THERE.'],
        editorialLines: ['WOLMAR SECRET LOCATION & TRANSIT'],
        techRows: [
          { label: 'COORDINATES', value: 'EXACT GPS SENT TO TICKET HOLDERS' },
          { label: 'SHUTTLES', value: '[SHUTTLE INFORMATION TO CONFIRM]' },
          { label: 'PARKING', value: '[PARKING INFORMATION TO CONFIRM]' },
          { label: 'ARRIVAL', value: 'COME EARLY. LEAVE LATE.' }
        ],
        footerRight: '04 / 05'
      },
      {
        slide: '05',
        cornerTL: ['ESSENTIAL GUIDE', 'SLIDE 05 / 05'],
        cornerTR: ['12.03.27', 'END'],
        displayLines: ['RESPECT', 'THE SPACE.'],
        editorialLines: ['COMMUNITY & VENUE CARE'],
        techRows: [
          { label: '01', value: 'RESPECT EVERYONE.' },
          { label: '02', value: 'LOOK OUT FOR ONE ANOTHER.' },
          { label: '03', value: 'ZERO HARASSMENT. ZERO EXCEPTIONS.' },
          { label: '04', value: 'RESPECT THE VENUE & ENVIRONMENT.' }
        ],
        footerRight: '05 / 05'
      }
    ]
  },
  {
    id: '17',
    slug: 'T01_POST_17_SEVEN_DAYS_OUT',
    fileStem: 'T01_POST_17',
    phase: '04',
    phaseFull: 'PHASE 4 — LOGISTICS & FINAL PUSH',
    phaseName: 'LOGISTICS & FINAL PUSH',
    publishDate: '5 March 2027',
    timing: '5 Mar 2027',
    format: 'Instagram Reel',
    isReel: true,
    visualType: 'D',
    visualTypeLabel: 'VIDEO REEL COVER (COUNTDOWN)',
    visualWorld: 'KHAOS UNIVERSE',
    template: 'T7',
    templateName: 'T7 — Video Reel Cover',
    status: 'Planned',
    canvasMode: 'chrome-full',
    artwork: 'artworks/masters/RUPTURE_M174_v1.jpg',
    artworkId: 'RUPTURE_M174',
    artworkDims: '896x1200',
    artworkFit: 'xMidYMid slice',
    title: 'SEVEN DAYS OUT',
    concept: 'High-energy T-minus 7 days countdown Reel.',
    creativeDirection: 'Fast rhythmic cuts between chrome glitch monolith, industrial shadows, light tests and venue prep. Intense edit with stark 7 DAYS OUT lockup.',
    onScreenCopy: '7 DAYS OUT.\nTRANSMISSION 01\n12.03.27\nADVANCE PASSES ONLY.',
    caption: 'One week until the first transmission.\n\nNo door sales. Secure your pass in advance.',
    productionNotes: 'Strong high-pressure sound design and faster pacing than Phase 1 teasers. Confirm advance ticket link is live.',
    cornerTL: ['COUNTDOWN // T-07', 'ONE WEEK REMAINING'],
    cornerTR: ['REEL · 00:14', '12.03.27'],
    scrims: [
      { type: 'radial', cx: 540, cy: 650, r: 420, opacity: 0.78 },
      { type: 'bottom', height: 320, opacity: 0.88, hold: 0.52 }
    ],
    wordmark: { enabled: false, variant: 'white', x: 540, y: 1218, width: 170, align: 'center', subline: '' },
    displayLines: ['7 DAYS', 'OUT.'],
    displayStyle: { x: 540, y: 618, size: 96, lineHeight: 108, tracking: 5, align: 'center', fill: 'chrome' },
    editorialLines: ['TRANSMISSION 01 · 12.03.27', 'ADVANCE PASSES ONLY · NO DOOR SALES'],
    editorialStyle: { x: 540, y: 816, size: 17, lineHeight: 30, tracking: 7, align: 'center', weight: 400, color: '#E5ECF5' },
    detailsBlock: { x: 64, y: 1252, align: 'left', items: ['ONE WEEK UNTIL THE FIRST TRANSMISSION'] },
    footerRight: '▶ 9:16 REEL',
    crosshairs: [[64, 470], [1016, 470], [64, 886], [1016, 886]],
    hairlines: [{ x1: 310, y1: 766, x2: 770, y2: 766, opacity: 0.4 }],
    storyboard: [
      { shot: '01', time: '00:00 – 00:04', visual: 'Fast 6-frame flash cuts: raw concrete, metallic glitch ridge, sharp shadow sweep.', copy: '7 DAYS OUT.' },
      { shot: '02', time: '00:04 – 00:09', visual: 'Directional rig test & cable loom prep intercut with liquid chrome glint.', copy: 'TRANSMISSION 01 · 12.03.27' },
      { shot: '03', time: '00:09 – 00:14', visual: 'Sudden hard silence drop on pitch black screen.', copy: 'ADVANCE PASSES ONLY.' }
    ],
    audioSpec: 'High-pressure 142 BPM peak percussion transient cuts + industrial rumble crescendo'
  },
  {
    id: '18',
    slug: 'T01_POST_18_FINAL_CALL',
    fileStem: 'T01_POST_18',
    phase: '04',
    phaseFull: 'PHASE 4 — LOGISTICS & FINAL PUSH',
    phaseName: 'LOGISTICS & FINAL PUSH',
    publishDate: '9 March 2027',
    timing: '9 Mar 2027',
    format: 'Static poster or graphic',
    isReel: false,
    visualType: 'A',
    visualTypeLabel: 'FULL KHAOS ARTWORK',
    visualWorld: 'KHAOS UNIVERSE',
    template: 'T1',
    templateName: 'T1 — Hero Statement',
    status: 'Planned',
    canvasMode: 'chrome-full',
    artwork: 'artworks/masters/RUPTURE_M186_v1.jpg',
    artworkId: 'RUPTURE_M186',
    artworkDims: '896x1200',
    artworkFit: 'xMidYMid slice',
    title: 'FINAL CALL',
    concept: 'Create real urgency without fabricating ticket numbers or percentages.',
    creativeDirection: 'Stark symmetrical inverted chrome apex beneath bold FINAL CALL headline and verified advance-pass-only policy.',
    onScreenCopy: 'FINAL CALL.\nLIMITED CAPACITY.\nNO DOOR SALES.\nADVANCE PASSES ONLY.\n12.03.27',
    caption: 'The final passes are available.\n\nOnce capacity is reached, ticket sales close.',
    productionNotes: 'NEVER invent ticket numbers or capacity %. Only show exact counts once verified from ticketing dashboard.',
    cornerTL: ['FINAL PASSES', 'T-MINUS 72H'],
    cornerTR: ['12.03.27', 'NO DOOR SALES'],
    scrims: [
      { type: 'top', height: 470, opacity: 0.84, hold: 0.55 },
      { type: 'bottom', height: 320, opacity: 0.88, hold: 0.52 }
    ],
    wordmark: { enabled: true, variant: 'white', x: 540, y: 1214, width: 220, align: 'center', subline: '' },
    displayLines: ['FINAL CALL.'],
    displayStyle: { x: 540, y: 274, size: 84, lineHeight: 92, tracking: 4, align: 'center', fill: 'chrome' },
    editorialLines: ['LIMITED CAPACITY · NO DOOR SALES', 'ADVANCE PASSES ONLY · 12.03.27'],
    editorialStyle: { x: 540, y: 356, size: 18, lineHeight: 30, tracking: 8, align: 'center', weight: 400, color: '#E2E8F0' },
    detailsBlock: { x: 64, y: 1136, align: 'left', items: ['ONCE CAPACITY IS REACHED, TICKET SALES CLOSE.'] },
    footerRight: 'LINK IN BIO',
    crosshairs: [[64, 152], [1016, 152]],
    hairlines: [
      { x1: 64, y1: 152, x2: 1016, y2: 152, opacity: 0.25 },
      { x1: 64, y1: 1178, x2: 1016, y2: 1178, opacity: 0.25 }
    ]
  },
  {
    id: '19',
    slug: 'T01_POST_19_EVENT_DAY',
    fileStem: 'T01_POST_19',
    phase: '04',
    phaseFull: 'PHASE 4 — LOGISTICS & FINAL PUSH',
    phaseName: 'LOGISTICS & FINAL PUSH',
    publishDate: '12 March 2027',
    timing: '12 Mar 2027',
    format: 'Static graphic + Instagram Stories',
    isReel: false,
    visualType: 'C',
    visualTypeLabel: 'NO CHROME — EVENT DAY SLATE',
    visualWorld: 'INFORMATION SYSTEM',
    template: 'T6',
    templateName: 'T6 — Pure Editorial Info',
    status: 'Planned',
    canvasMode: 'editorial-dark',
    editorialTheme: 'dark',
    artwork: '',
    artworkId: '',
    artworkDims: '',
    artworkFit: '',
    title: 'EVENT DAY',
    concept: 'Final event-day feed communication backed by 5-step Stories dispatch runsheet.',
    creativeDirection: 'Zero chrome. Stark obsidian event-day typographic monument — immediate legibility for doors, date, and closing ethos.',
    onScreenCopy: 'TONIGHT.\nKHAOS — TRANSMISSION 01\nDOORS OPEN 22:00\n12.03.27\n\nCOME WITH OPEN MINDS.\nLEAVE WITH RESONANCE.',
    caption: 'Tonight, we enter the first transmission.\n\nSee you on the dancefloor.',
    productionNotes: 'Prioritise Stories all day: Morning (Announcement), Afternoon (Practical reminders), 18:00 [TO CONFIRM] (Coordinates sent), Evening (Atmosphere), 22:00 [TO CONFIRM] (Doors open).',
    cornerTL: ['KHAOS COLLECTIVE', 'TRANSMISSION 01'],
    cornerTR: ['FRIDAY 12.03.27', 'WOLMAR · MU'],
    scrims: [],
    wordmark: { enabled: false, variant: 'white', x: 64, y: 1226, width: 160, align: 'left', subline: '' },
    displayLines: ['TONIGHT.'],
    displayStyle: { x: 64, y: 368, size: 116, lineHeight: 124, tracking: 4, align: 'left', fill: 'white' },
    editorialLines: ['KHAOS — TRANSMISSION 01', 'DOORS OPEN 22:00 [TO CONFIRM] · 12.03.27'],
    editorialStyle: { x: 64, y: 472, size: 20, lineHeight: 34, tracking: 7, align: 'left', weight: 400, color: '#7AE7FF' },
    techRows: [
      { label: 'LOCATION', value: 'CHECK SMS / WHATSAPP FOR GPS' },
      { label: 'ENTRY', value: 'ADVANCE PASSES ONLY · NO DOOR' },
      { label: 'DURATION', value: '8 HOURS · 5 PERFORMANCES' }
    ],
    techRowsY: 740,
    detailsBlock: { x: 64, y: 1172, align: 'left', items: ['COME WITH OPEN MINDS.', 'LEAVE WITH RESONANCE.'] },
    footerRight: 'SEE YOU ON THE FLOOR',
    crosshairs: [[64, 590], [1016, 590]],
    hairlines: [
      { x1: 64, y1: 126, x2: 1016, y2: 126, opacity: 0.28 },
      { x1: 64, y1: 590, x2: 1016, y2: 590, opacity: 0.38 },
      { x1: 64, y1: 1106, x2: 1016, y2: 1106, opacity: 0.28 }
    ],
    storySlots: [
      { time: 'MORNING', note: 'Event-day announcement — Transmission 01 tonight.' },
      { time: 'AFTERNOON', note: 'Final practical reminders (passes, arrival, essentials).' },
      { time: '18:00 [TO CONFIRM]', note: 'Coordinates dispatch confirmation sent to ticket holders.' },
      { time: 'EVENING', note: 'Brief atmospheric venue/light check glimpse — no full location giveaway.' },
      { time: '22:00 [TO CONFIRM]', note: 'Doors open notice.' }
    ]
  }
];

/* ============================================================================
 * 4. SUPPORTING CONTENT (A–E, OUTSIDE THE 19 MAIN POSTS)
 * ========================================================================== */

const SUPPORTING_CONTENT = [
  {
    id: 'SUP-A',
    code: 'A',
    title: 'SOUND SELECTION',
    format: 'Instagram Reel (20–30s)',
    timing: 'Late January 2027',
    visualType: 'B',
    visualTypeLabel: 'MINIMAL KHAOS ACCENT',
    visualWorld: 'HUMAN EXPERIENCE',
    status: 'Planned',
    artwork: 'artworks/masters/RUPTURE_M180_v1.jpg',
    onScreenCopy: 'A FREQUENCY OF OUR OWN.',
    caption: 'Fast, hypnotic, driving. A signal of the sound shaping Transmission 01.',
    creativeDirection: '20–30s curated track excerpt over raw vinyl/CDJ platter macro with thin KHAOS corner trim. No artist reveal.',
    productionNotes: 'Confirm track clearance before posting.'
  },
  {
    id: 'SUP-B',
    code: 'B',
    title: 'BEHIND THE SPACE',
    format: 'Instagram Reel',
    timing: 'February 2027',
    visualType: 'B',
    visualTypeLabel: 'MINIMAL KHAOS ACCENT',
    visualWorld: 'HUMAN EXPERIENCE',
    status: 'Planned',
    artwork: 'artworks/masters/RUPTURE_M177_v1.jpg',
    onScreenCopy: 'SOMEWHERE BETWEEN NATURE AND INDUSTRY.',
    caption: 'Texture, shadow, concrete, roots. The environment takes shape.',
    creativeDirection: 'Tight real architectural studies of concrete walls, banyan tree roots and daylight shadows in Wolmar.',
    productionNotes: 'Do not reveal recognizable external landmarks.'
  },
  {
    id: 'SUP-C',
    code: 'C',
    title: 'PREPARATION',
    format: 'Instagram Reel',
    timing: 'Early March 2027',
    visualType: 'B',
    visualTypeLabel: 'MINIMAL KHAOS ACCENT',
    visualWorld: 'HUMAN EXPERIENCE',
    status: 'Planned',
    artwork: 'artworks/masters/RUPTURE_M164_v1.jpg',
    onScreenCopy: 'EVERY DETAIL MATTERS.',
    caption: 'Hours before doors. Testing, wiring, tuning every detail.',
    creativeDirection: 'Documentary black-and-white vignettes of crew rigging lights, checking sound and wiring setups.',
    productionNotes: 'Shoot authentic load-in footage only.'
  },
  {
    id: 'SUP-D',
    code: 'D',
    title: 'COUNTDOWN STORIES (72H / 48H / 24H / TONIGHT)',
    format: 'Instagram Stories (9:16 Reusable Templates)',
    timing: '9–12 March 2027',
    visualType: 'C',
    visualTypeLabel: 'NO CHROME — EDITORIAL STORIES',
    visualWorld: 'INFORMATION SYSTEM',
    status: 'Planned',
    artwork: '',
    onScreenCopy: '72H / 48H / 24H / TONIGHT · TRANSMISSION 01 · 12.03.27',
    caption: 'Stories suite — zero feed clutter; direct Link Sticker & pass status updates.',
    creativeDirection: 'Uses Master Template T8 (9:16 Countdown Story Suite) with dedicated lower-third Instagram Link Sticker safe zone.',
    productionNotes: 'Export all 4 variants directly from Template T8 inside the Live SVG Customizer.'
  },
  {
    id: 'SUP-E',
    code: 'E',
    title: 'PERSONAL INVITATION',
    format: 'Instagram Reel or Story',
    timing: 'Early March 2027',
    visualType: 'B',
    visualTypeLabel: 'MINIMAL KHAOS ACCENT',
    visualWorld: 'HUMAN EXPERIENCE',
    status: 'Planned',
    artwork: 'artworks/masters/RUPTURE_M174_v1.jpg',
    onScreenCopy: 'THIS ONE IS FOR THE PEOPLE WHO GET IT.',
    caption: 'No hype. Just an open invitation to share eight hours together on the dancefloor.',
    creativeDirection: 'Unscripted candid vertical clips of organisers and Transmission 01 artists inviting the community.',
    productionNotes: 'Authentic human footage only — corner KHAOS label without heavy overlays.'
  }
];

/* ============================================================================
 * 5. EIGHT REUSABLE MASTER TEMPLATES (4:5 FEED + 9:16 REELS & STORIES)
 * ========================================================================== */

const MASTER_TEMPLATES = [
  {
    id: 'T1',
    filename: 'T01_Template_T1_Hero_Statement',
    name: 'T1 — Hero Chrome Statement',
    aspect: '4:5',
    width: 1080,
    height: 1350,
    visualType: 'A',
    useFor: 'Brand Anchor (Post 02), Final Call (Post 18), Major Announcements',
    post: {
      id: 'T1',
      slug: 'T01_Template_T1_Hero_Statement',
      template: 'T1',
      templateName: 'T1 — Hero Chrome Statement',
      canvasWidth: 1080,
      canvasHeight: 1350,
      canvasMode: 'chrome-full',
      artwork: 'artworks/masters/RUPTURE_M176_v1.jpg',
      artworkFit: 'xMidYMid slice',
      cornerTL: ['KHAOS COLLECTIVE', 'TRANSMISSION 01'],
      cornerTR: ['12.03.27', 'MAURITIUS'],
      scrims: [
        { type: 'top', height: 430, opacity: 0.78, hold: 0.45 },
        { type: 'bottom', height: 290, opacity: 0.84, hold: 0.48 }
      ],
      wordmark: { enabled: true, variant: 'chrome', x: 540, y: 184, width: 780, align: 'center', subline: 'UNDERGROUND TECHNO COLLECTIVE', sublineSize: 16, sublineTracking: 14 },
      displayLines: ['[HERO HEADLINE]'],
      displayStyle: { x: 540, y: 436, size: 54, lineHeight: 66, tracking: 4, align: 'center', fill: 'white' },
      editorialLines: ['[SUBHEADLINE · MAURITIUS · 12.03.27]'],
      editorialStyle: { x: 540, y: 1200, size: 18, lineHeight: 28, tracking: 9, align: 'center', weight: 400, color: '#DCE3ED' },
      detailsBlock: { x: 64, y: 1268, align: 'left', items: ['KHAOS — TRANSMISSION 01 // TEMPLATE T1'] },
      footerRight: '4:5 MASTER',
      crosshairs: [[64, 146], [1016, 146]],
      hairlines: [{ x1: 64, y1: 146, x2: 1016, y2: 146, opacity: 0.25 }]
    }
  },
  {
    id: 'T2',
    filename: 'T01_Template_T2_Manifesto_Carousel',
    name: 'T2 — Manifesto / Ethos Carousel',
    aspect: '4:5',
    width: 1080,
    height: 1350,
    visualType: 'A',
    useFor: 'Core Ethos (Post 03 — 4 Slides), Philosophy & Culture Carousels',
    post: {
      id: 'T2',
      slug: 'T01_Template_T2_Manifesto_Carousel',
      template: 'T2',
      templateName: 'T2 — Manifesto / Ethos Carousel',
      canvasWidth: 1080,
      canvasHeight: 1350,
      canvasMode: 'chrome-full',
      artwork: 'artworks/masters/RUPTURE_M173_v1.jpg',
      artworkFit: 'xMidYMid slice',
      cornerTL: ['CORE ETHOS', 'SLIDE 01 / 04'],
      cornerTR: ['MANIFESTO', 'SWIPE →'],
      scrims: [
        { type: 'left', width: 650, opacity: 0.8, hold: 0.45 },
        { type: 'bottom', height: 300, opacity: 0.84, hold: 0.5 }
      ],
      wordmark: { enabled: false, variant: 'white', x: 64, y: 1226, width: 160, align: 'left', subline: '' },
      displayLines: ['WE DO NOT', 'CONFORM.'],
      displayStyle: { x: 64, y: 585, size: 64, lineHeight: 78, tracking: 3, align: 'left', fill: 'white' },
      editorialLines: ['02 // FREEDOM OF EXPRESSION'],
      editorialStyle: { x: 64, y: 742, size: 20, lineHeight: 30, tracking: 9, align: 'left', weight: 400, color: '#7AE7FF' },
      detailsBlock: { x: 64, y: 1236, align: 'left', items: ['NO FORMULAS. NO BOXES. NO COMPROMISES.', 'KHAOS COLLECTIVE // MAURITIUS'] },
      footerRight: '01 / 04 →',
      crosshairs: [[64, 498], [1016, 1244]],
      hairlines: [{ x1: 64, y1: 696, x2: 380, y2: 696, opacity: 0.45 }]
    }
  },
  {
    id: 'T3',
    filename: 'T01_Template_T3_Artist_Spotlight',
    name: 'T3 — Artist / B2B Spotlight (Photo Upload)',
    aspect: '4:5',
    width: 1080,
    height: 1350,
    visualType: 'B',
    useFor: 'Posts 09–13 (All 5 Acts) — Drop real artist photo + minimal 56px chrome strip',
    post: {
      id: 'T3',
      slug: 'T01_Template_T3_Artist_Spotlight',
      template: 'T3',
      templateName: 'T3 — Artist / B2B Spotlight',
      canvasWidth: 1080,
      canvasHeight: 1350,
      canvasMode: 'photo-accent-right',
      photoLabel: 'DROP ARTIST PHOTO HERE',
      photoHint: 'CLICK "UPLOAD REAL PHOTO" IN CUSTOMIZER TO INSERT ARTIST PORTRAIT',
      artwork: 'artworks/masters/RUPTURE_M172_v1.jpg',
      artworkFit: 'xMidYMid slice',
      cornerTL: ['KHAOS PRESENTS', 'ARTIST XX / 05'],
      cornerTR: ['REEL · 00:20', '12.03.27'],
      scrims: [{ type: 'bottom', height: 540, opacity: 0.92, hold: 0.58 }],
      wordmark: { enabled: false, variant: 'white', x: 64, y: 1226, width: 150, align: 'left', subline: '' },
      artistBadge: '01 / 05  //  B2B SET',
      displayLines: ['ANNOYING PROPHET', 'B2B ACCENT AIGU'],
      displayStyle: { x: 64, y: 942, size: 42, lineHeight: 56, tracking: 2, align: 'left', fill: 'white' },
      editorialLines: ['[COUNTRY TO CONFIRM] · B2B SET', '[MUSICAL DESCRIPTORS TO CONFIRM]'],
      editorialStyle: { x: 64, y: 1068, size: 15, lineHeight: 26, tracking: 5, align: 'left', weight: 400, color: '#B4BFCE' },
      detailsBlock: { x: 64, y: 1226, align: 'left', items: ['COME EARLY. LEAVE LATE.', '12.03.27  //  TRANSMISSION 01 · MAURITIUS'] },
      footerRight: '',
      crosshairs: [[64, 840], [932, 840]],
      hairlines: [{ x1: 64, y1: 1152, x2: 924, y2: 1152, opacity: 0.28 }]
    }
  },
  {
    id: 'T4',
    filename: 'T01_Template_T4_Full_Lineup',
    name: 'T4 — Full Lineup Poster (5 Acts)',
    aspect: '4:5',
    width: 1080,
    height: 1350,
    visualType: 'A',
    useFor: 'Full Lineup Reveal (Post 14) & Future Edition Lineup Posters',
    post: {
      id: 'T4',
      slug: 'T01_Template_T4_Full_Lineup',
      template: 'T4',
      templateName: 'T4 — Full Lineup Poster',
      canvasWidth: 1080,
      canvasHeight: 1350,
      canvasMode: 'chrome-full',
      artwork: 'artworks/masters/RUPTURE_M184_v1.jpg',
      artworkFit: 'xMidYMid slice',
      cornerTL: ['TRANSMISSION 01', 'THE LINEUP'],
      cornerTR: ['FRIDAY 12.03.27', 'WOLMAR · MAURITIUS'],
      scrims: [
        { type: 'top', height: 340, opacity: 0.78, hold: 0.45 },
        { type: 'bottom', height: 790, opacity: 0.88, hold: 0.65 }
      ],
      wordmark: { enabled: true, variant: 'chrome', x: 540, y: 128, width: 520, align: 'center', subline: 'TRANSMISSION 01  //  THE LINEUP', sublineSize: 15, sublineTracking: 12 },
      displayLines: [],
      displayStyle: { x: 64, y: 310, size: 42, lineHeight: 52, tracking: 3, align: 'left', fill: 'white' },
      editorialLines: [],
      editorialStyle: { x: 64, y: 360, size: 16, lineHeight: 24, tracking: 6, align: 'left', weight: 300, color: '#C9D0DA' },
      lineupList: [
        { index: '01', name: 'ANNOYING PROPHET b2b ACCENT AIGU', tag: 'B2B SET' },
        { index: '02', name: 'MUTECELL b2b AL [X]', tag: 'B2B SET' },
        { index: '03', name: 'LUCCA', tag: 'SOLO SET' },
        { index: '04', name: 'FRAKTAL', tag: 'SOLO SET' },
        { index: '05', name: 'DAKATZ b2b MATTÉO', tag: 'HARDWARE SET' }
      ],
      lineupListY: 632,
      detailsBlock: { x: 64, y: 1218, align: 'left', items: ['FIVE PERFORMANCES · EIGHT HOURS · ONE DANCEFLOOR', 'COME EARLY. LEAVE LATE.  //  ADVANCE PASSES ONLY'] },
      footerRight: '12.03.27',
      crosshairs: [[64, 594], [1016, 594]],
      hairlines: [{ x1: 64, y1: 594, x2: 1016, y2: 594, opacity: 0.35 }]
    }
  },
  {
    id: 'T5',
    filename: 'T01_Template_T5_Venue_Sound',
    name: 'T5 — Venue & Sound Documentary',
    aspect: '4:5',
    width: 1080,
    height: 1350,
    visualType: 'B',
    useFor: 'Venue Teaser (Post 07), Sound (Post 08), Behind the Space / Prep (Sup B–C)',
    post: {
      id: 'T5',
      slug: 'T01_Template_T5_Venue_Sound',
      template: 'T5',
      templateName: 'T5 — Venue & Sound Documentary',
      canvasWidth: 1080,
      canvasHeight: 1350,
      canvasMode: 'photo-accent-right',
      photoLabel: 'DROP REAL VENUE / SOUND PHOTO',
      photoHint: 'ARCHITECTURAL DETAILS · SOUNDCHECK · LIGHTING TESTS',
      artwork: 'artworks/masters/RUPTURE_M185_v1.jpg',
      artworkFit: 'xMidYMid slice',
      cornerTL: ['ENVIRONMENT', 'WOLMAR · MAURITIUS'],
      cornerTR: ['HUMAN EXPERIENCE', '12.03.27'],
      scrims: [{ type: 'bottom', height: 520, opacity: 0.9, hold: 0.55 }],
      wordmark: { enabled: false, variant: 'white', x: 64, y: 1226, width: 150, align: 'left', subline: '' },
      displayLines: ['NOT EVERY SPACE', 'IS MEANT TO', 'BE FOUND.'],
      displayStyle: { x: 64, y: 902, size: 46, lineHeight: 58, tracking: 2.5, align: 'left', fill: 'white' },
      editorialLines: ['A HIDDEN STRUCTURE · A DIFFERENT FREQUENCY'],
      editorialStyle: { x: 64, y: 1094, size: 16, lineHeight: 26, tracking: 6, align: 'left', weight: 400, color: '#B8C2D0' },
      detailsBlock: { x: 64, y: 1234, align: 'left', items: ['LOCATION: WOLMAR · MAURITIUS', 'COORDINATES DISPATCHED TO TICKET HOLDERS'] },
      footerRight: '',
      crosshairs: [[64, 835], [928, 835]],
      hairlines: [{ x1: 64, y1: 1144, x2: 520, y2: 1144, opacity: 0.35 }]
    }
  },
  {
    id: 'T6',
    filename: 'T01_Template_T6_Editorial_Info',
    name: 'T6 — Pure Editorial Info (Zero Chrome)',
    aspect: '4:5',
    width: 1080,
    height: 1350,
    visualType: 'C',
    useFor: 'Location Dispatch (15), Essential Guide (16), Event Day (19) — Dark or Bone Paper theme',
    post: {
      id: 'T6',
      slug: 'T01_Template_T6_Editorial_Info',
      template: 'T6',
      templateName: 'T6 — Pure Editorial Info',
      canvasWidth: 1080,
      canvasHeight: 1350,
      canvasMode: 'editorial-dark',
      editorialTheme: 'dark',
      artwork: '',
      artworkFit: '',
      cornerTL: ['INFORMATION SYSTEM', 'NO CHROME'],
      cornerTR: ['12.03.27', 'WOLMAR · MU'],
      scrims: [],
      wordmark: { enabled: false, variant: 'white', x: 64, y: 1226, width: 150, align: 'left', subline: '' },
      displayLines: ['ESSENTIAL', 'BRIEFING.'],
      displayStyle: { x: 64, y: 278, size: 68, lineHeight: 82, tracking: 2, align: 'left', fill: 'white' },
      editorialLines: ['KHAOS — TRANSMISSION 01 · PRACTICAL INFORMATION'],
      editorialStyle: { x: 64, y: 422, size: 17, lineHeight: 26, tracking: 6, align: 'left', weight: 400, color: '#7AE7FF' },
      techRows: [
        { label: '01 // DATE', value: 'FRIDAY, 12 MARCH 2027' },
        { label: '02 // DOORS', value: '22:00 [TO CONFIRM] · 8 HOURS' },
        { label: '03 // ACCESS', value: 'ADVANCE PASSES ONLY · NO DOOR' },
        { label: '04 // LOCATION', value: 'GPS DISPATCHED VIA SMS / WHATSAPP' }
      ],
      techRowsY: 640,
      detailsBlock: { x: 64, y: 1220, align: 'left', items: ['PURE TYPOGRAPHIC SYSTEM — ZERO DECORATIVE CHROME'] },
      footerRight: 'TEMPLATE T6',
      crosshairs: [[64, 520], [1016, 520]],
      hairlines: [
        { x1: 64, y1: 126, x2: 1016, y2: 126, opacity: 0.28 },
        { x1: 64, y1: 520, x2: 1016, y2: 520, opacity: 0.35 }
      ]
    }
  },
  {
    id: 'T7',
    filename: 'T01_Template_T7_Reel_Cover_9x16',
    name: 'T7 — 9:16 Reel Cover (With 4:5 Safe Zone)',
    aspect: '9:16',
    width: 1080,
    height: 1920,
    visualType: 'D',
    useFor: 'Vertical Reel Covers for Posts 01, 04, 05, 17 & Supporting Reels',
    post: {
      id: 'T7',
      slug: 'T01_Template_T7_Reel_Cover_9x16',
      template: 'T7',
      templateName: 'T7 — 9:16 Reel Cover',
      canvasWidth: 1080,
      canvasHeight: 1920,
      canvasMode: 'chrome-full',
      artwork: 'artworks/masters/RUPTURE_M165_v1.jpg',
      artworkFit: 'xMidYMid slice',
      showSafeZoneGuide: true,
      cornerTL: ['KHAOS // REEL', 'TRANSMISSION 01'],
      cornerTR: ['9:16 COVER', '12.03.27'],
      scrims: [
        { type: 'radial', cx: 540, cy: 960, r: 420, opacity: 0.76 },
        { type: 'top', height: 280, opacity: 0.65 },
        { type: 'bottom', height: 340, opacity: 0.8 }
      ],
      wordmark: { enabled: true, variant: 'white', x: 540, y: 1742, width: 210, align: 'center', subline: '' },
      displayLines: ['A NEW', 'FREQUENCY.'],
      displayStyle: { x: 540, y: 928, size: 64, lineHeight: 78, tracking: 4, align: 'center', fill: 'chrome' },
      editorialLines: ['MAURITIUS · 2027 · STAND BY'],
      editorialStyle: { x: 540, y: 1072, size: 20, lineHeight: 32, tracking: 10, align: 'center', weight: 300, color: '#DCE3ED' },
      detailsBlock: { x: 540, y: 1524, align: 'center', items: ['CENTER 1080×1350 SAFE ZONE PRESERVES IG FEED CROP'] },
      footerRight: '',
      crosshairs: [[540, 770], [540, 1140]],
      hairlines: [{ x1: 380, y1: 1026, x2: 700, y2: 1026, opacity: 0.4 }]
    }
  },
  {
    id: 'T8',
    filename: 'T01_Template_T8_Countdown_Story',
    name: 'T8 — 9:16 Countdown Story Suite',
    aspect: '9:16',
    width: 1080,
    height: 1920,
    visualType: 'C',
    useFor: 'Supporting D (72H / 48H / 24H / TONIGHT) + Event-Day Dispatch Stories',
    post: {
      id: 'T8',
      slug: 'T01_Template_T8_Countdown_Story',
      template: 'T8',
      templateName: 'T8 — 9:16 Countdown Story Suite',
      canvasWidth: 1080,
      canvasHeight: 1920,
      canvasMode: 'editorial-dark',
      editorialTheme: 'dark',
      storyLinkStickerBox: true,
      artwork: '',
      artworkFit: '',
      cornerTL: ['KHAOS COLLECTIVE', 'TRANSMISSION 01'],
      cornerTR: ['FRIDAY 12.03.27', 'WOLMAR · MU'],
      scrims: [],
      wordmark: { enabled: true, variant: 'white', x: 64, y: 1742, width: 190, align: 'left', subline: '' },
      displayLines: ['72 HOURS', 'TO GO.'],
      displayStyle: { x: 64, y: 742, size: 96, lineHeight: 112, tracking: 4, align: 'left', fill: 'white' },
      editorialLines: ['FIVE PERFORMANCES · EIGHT HOURS · ONE DANCEFLOOR', 'ADVANCE PASSES ONLY · NO DOOR SALES'],
      editorialStyle: { x: 64, y: 940, size: 19, lineHeight: 34, tracking: 6, align: 'left', weight: 400, color: '#7AE7FF' },
      techRows: [
        { label: 'DATE', value: 'FRIDAY, 12 MARCH 2027' },
        { label: 'DOORS', value: '22:00 [TO CONFIRM]' },
        { label: 'LOCATION', value: 'GPS DISPATCHED TO TICKET HOLDERS' }
      ],
      techRowsY: 1110,
      detailsBlock: { x: 64, y: 1656, align: 'left', items: ['COME EARLY. LEAVE LATE.  //  @KHAOS.COLLECTIVE'] },
      footerRight: 'STORY 9:16',
      crosshairs: [[64, 590], [1016, 590]],
      hairlines: [
        { x1: 64, y1: 140, x2: 1016, y2: 140, opacity: 0.25 },
        { x1: 64, y1: 590, x2: 1016, y2: 590, opacity: 0.35 }
      ]
    }
  }
];

/* ============================================================================
 * 6. SHARED SVG RENDERER (SUPPORTS 4:5, 9:16, TYPES A/B/C/D, PHOTO ACCENT, LINEUP)
 * ========================================================================== */

function getFontCss(fontPrefix = '../../../public/fonts') {
  return `
    @font-face { font-family: 'KHAOS Display'; font-style: normal; font-weight: 400; src: url('${fontPrefix}/KHAOS-Display.ttf') format('truetype'); }
    @font-face { font-family: 'Montserrat'; font-style: normal; font-weight: 300; src: url('${fontPrefix}/Montserrat-300.ttf') format('truetype'); }
    @font-face { font-family: 'Montserrat'; font-style: normal; font-weight: 400; src: url('${fontPrefix}/Montserrat-400.ttf') format('truetype'); }
    @font-face { font-family: 'Montserrat'; font-style: normal; font-weight: 500; src: url('${fontPrefix}/Montserrat-500.ttf') format('truetype'); }
    @font-face { font-family: 'Montserrat'; font-style: normal; font-weight: 600; src: url('${fontPrefix}/Montserrat-600.ttf') format('truetype'); }
    @font-face { font-family: 'Inter'; font-style: normal; font-weight: 400; src: url('${fontPrefix}/Inter-400.ttf') format('truetype'); }
    @font-face { font-family: 'Inter'; font-style: normal; font-weight: 700; src: url('${fontPrefix}/Inter-700.ttf') format('truetype'); }
    @font-face { font-family: 'Inter'; font-style: normal; font-weight: 800; src: url('${fontPrefix}/Inter-800.ttf') format('truetype'); }
    @font-face { font-family: 'Michroma'; font-style: normal; font-weight: 400; src: url('${fontPrefix}/Michroma-400.ttf') format('truetype'); }
  `;
}

function buildGradientDefs(prefix, scrims = []) {
  const parts = [
    getWordmarkDefs(prefix),
    `<linearGradient id="${prefix}DisplayChrome" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="35%" stop-color="#E2E8F0"/>
      <stop offset="68%" stop-color="#8F98A8"/>
      <stop offset="100%" stop-color="#F2F6FC"/>
    </linearGradient>
    <linearGradient id="${prefix}DisplaySilver" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="100%" stop-color="#B0B8C6"/>
    </linearGradient>
    <linearGradient id="${prefix}PhotoStageGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#13161D"/>
      <stop offset="52%" stop-color="#0A0C10"/>
      <stop offset="100%" stop-color="#050608"/>
    </linearGradient>
    <linearGradient id="${prefix}LetterTopFeather" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#000000" stop-opacity="1"/>
      <stop offset="22%" stop-color="#000000" stop-opacity="1"/>
      <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="${prefix}LetterBotFeather" x1="0" y1="1" x2="0" y2="0">
      <stop offset="0%" stop-color="#000000" stop-opacity="1"/>
      <stop offset="22%" stop-color="#000000" stop-opacity="1"/>
      <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
    </linearGradient>`
  ];

  scrims.forEach((s, idx) => {
    const op = s.opacity ?? 0.72;
    const holdPct = s.hold ? `${Math.round(s.hold * 100)}%` : '60%';
    const midOp = (op * (s.hold ? 0.94 : 0.62)).toFixed(2);
    if (s.type === 'top') {
      parts.push(`<linearGradient id="${prefix}Scrim${idx}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#000000" stop-opacity="${op}"/><stop offset="${holdPct}" stop-color="#000000" stop-opacity="${midOp}"/><stop offset="100%" stop-color="#000000" stop-opacity="0"/></linearGradient>`);
    } else if (s.type === 'bottom') {
      parts.push(`<linearGradient id="${prefix}Scrim${idx}" x1="0" y1="1" x2="0" y2="0"><stop offset="0%" stop-color="#000000" stop-opacity="${op}"/><stop offset="${holdPct}" stop-color="#000000" stop-opacity="${midOp}"/><stop offset="100%" stop-color="#000000" stop-opacity="0"/></linearGradient>`);
    } else if (s.type === 'left') {
      parts.push(`<linearGradient id="${prefix}Scrim${idx}" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#000000" stop-opacity="${op}"/><stop offset="${holdPct}" stop-color="#000000" stop-opacity="${midOp}"/><stop offset="100%" stop-color="#000000" stop-opacity="0"/></linearGradient>`);
    } else if (s.type === 'right') {
      parts.push(`<linearGradient id="${prefix}Scrim${idx}" x1="1" y1="0" x2="0" y2="0"><stop offset="0%" stop-color="#000000" stop-opacity="${op}"/><stop offset="${holdPct}" stop-color="#000000" stop-opacity="${midOp}"/><stop offset="100%" stop-color="#000000" stop-opacity="0"/></linearGradient>`);
    } else if (s.type === 'radial') {
      parts.push(`<radialGradient id="${prefix}Scrim${idx}" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#000000" stop-opacity="${op}"/><stop offset="64%" stop-color="#000000" stop-opacity="${(op * 0.52).toFixed(2)}"/><stop offset="100%" stop-color="#000000" stop-opacity="0"/></radialGradient>`);
    }
  });

  return parts.join('\n    ');
}

function resolveAnchor(align) {
  if (align === 'center') return 'middle';
  if (align === 'right') return 'end';
  return 'start';
}

function buildPostSvg(post, { relRootPrefix = '../../..', fontPrefix = '../../../public/fonts', includeXmlHeader = true } = {}) {
  const W = post.canvasWidth || 1080;
  const H = post.canvasHeight || 1350;
  const prefix = `t01p${post.id}`;
  const isLight = post.canvasMode === 'editorial-dark' && post.editorialTheme === 'bone';
  const bgColor = isLight ? '#EAE8E2' : (post.canvasMode === 'editorial-dark' ? '#050608' : '#000000');
  const inkPrimary = isLight ? '#0C0D10' : '#FFFFFF';
  const inkSecondary = isLight ? '#3B404B' : '#C2CAD6';
  const inkMuted = isLight ? '#636976' : '#8B94A4';
  const lineCol = isLight ? '#181A20' : '#DDE3EC';
  const accentCol = isLight ? '#14171D' : '#7AE7FF';

  const defs = buildGradientDefs(prefix, post.scrims || []);
  const artHref = post.artwork ? `${relRootPrefix}/${post.artwork}` : '';

  // 1. BASE CANVAS + ARTWORK / PHOTO STAGE
  let bgLayer = `<rect x="0" y="0" width="${W}" height="${H}" fill="${bgColor}"/>`;

  if (post.canvasMode === 'chrome-full' && artHref) {
    bgLayer += `
    <g id="layer-artwork" data-artwork="${escapeXml(post.artwork)}">
      <image href="${escapeXml(artHref)}" x="0" y="0" width="${W}" height="${H}" preserveAspectRatio="${escapeXml(post.artworkFit || 'xMidYMid slice')}"/>
    </g>`;
  } else if (post.canvasMode === 'chrome-letterbox' && artHref) {
    const ly = post.letterboxY ?? 410;
    const lh = post.letterboxH ?? 530;
    bgLayer += `
    <g id="layer-artwork" data-artwork="${escapeXml(post.artwork)}">
      <image href="${escapeXml(artHref)}" x="0" y="${ly}" width="${W}" height="${lh}" preserveAspectRatio="xMidYMid meet"/>
      <rect x="0" y="${ly}" width="${W}" height="44" fill="url(#${prefix}LetterTopFeather)"/>
      <rect x="0" y="${ly + lh - 44}" width="${W}" height="44" fill="url(#${prefix}LetterBotFeather)"/>
    </g>`;
  } else if (post.canvasMode === 'photo-accent-right' || post.canvasMode === 'photo-accent-left') {
    const isRight = post.canvasMode === 'photo-accent-right';
    const stripW = 64;
    const stripX = isRight ? W - stripW : 0;
    const mainX = isRight ? 0 : stripW;
    const mainW = W - stripW;
    const centerX = mainX + mainW / 2;
    const framePadX = mainX + 64;
    const frameW = mainW - 128;

    bgLayer += `
    <g id="layer-photo-stage">
      <rect x="${mainX}" y="0" width="${mainW}" height="${H}" fill="url(#${prefix}PhotoStageGrad)"/>
      <!-- Subtle photographic viewfinder ticks (non-intrusive gallery framing) -->
      <g stroke="#FFFFFF" stroke-opacity="0.16" stroke-width="1" fill="none">
        <path d="M ${framePadX},${168} h 22 M ${framePadX},${168} v 22"/>
        <path d="M ${framePadX + frameW},${168} h -22 M ${framePadX + frameW},${168} v 22"/>
        <path d="M ${framePadX},${792} h 22 M ${framePadX},${792} v -22"/>
        <path d="M ${framePadX + frameW},${792} h -22 M ${framePadX + frameW},${792} v -22"/>
        <line x1="${centerX - 14}" y1="480" x2="${centerX + 14}" y2="480"/>
        <line x1="${centerX}" y1="466" x2="${centerX}" y2="494"/>
      </g>
      <text x="${centerX}" y="534" text-anchor="middle" fill="#6F7889" font-family="Montserrat, sans-serif" font-weight="500" font-size="14" letter-spacing="5">${escapeXml(post.photoLabel || 'REAL PHOTOGRAPHY / FOOTAGE FRAME')}</text>
      <text x="${centerX}" y="562" text-anchor="middle" fill="#464E5C" font-family="Montserrat, sans-serif" font-weight="400" font-size="11" letter-spacing="3">${escapeXml(post.photoHint || 'INSERT AUTHENTIC ASSET IN LIVE CUSTOMIZER')}</text>
    </g>
    <g id="layer-chrome-accent-strip">
      <defs>
        <clipPath id="${prefix}StripClip"><rect x="${stripX}" y="0" width="${stripW}" height="${H}"/></clipPath>
      </defs>
      <rect x="${stripX}" y="0" width="${stripW}" height="${H}" fill="#000000"/>
      ${artHref ? `<image href="${escapeXml(artHref)}" x="${stripX - 140}" y="0" width="${stripW + 280}" height="${H}" preserveAspectRatio="xMidYMid slice" clip-path="url(#${prefix}StripClip)"/>` : ''}
      <line x1="${isRight ? stripX : stripW}" y1="0" x2="${isRight ? stripX : stripW}" y2="${H}" stroke="#FFFFFF" stroke-opacity="0.22" stroke-width="1"/>
      <text transform="translate(${stripX + stripW / 2 + 4}, ${H - 64}) rotate(-90)" text-anchor="start" fill="#FFFFFF" fill-opacity="0.72" font-family="Montserrat, sans-serif" font-weight="500" font-size="10" letter-spacing="5">KHAOS // IDENTITY ACCENT</text>
    </g>`;
  } else if (post.canvasMode === 'editorial-dark') {
    // Pure Swiss/Berlin editorial framing — zero chrome
    bgLayer += `
    <g id="layer-editorial-grid">
      <rect x="32" y="32" width="${W - 64}" height="${H - 64}" fill="none" stroke="${lineCol}" stroke-opacity="${isLight ? 0.14 : 0.1}" stroke-width="1"/>
    </g>`;
  }

  // 2. SCRIMS
  const scrimLayer = (post.scrims || []).length
    ? `<g id="layer-scrim">${post.scrims.map((s, idx) => {
        const fill = `url(#${prefix}Scrim${idx})`;
        if (s.type === 'top') return `<rect x="0" y="0" width="${W}" height="${s.height || 340}" fill="${fill}"/>`;
        if (s.type === 'bottom') { const h = s.height || 360; return `<rect x="0" y="${H - h}" width="${W}" height="${h}" fill="${fill}"/>`; }
        if (s.type === 'left') return `<rect x="0" y="0" width="${s.width || 480}" height="${H}" fill="${fill}"/>`;
        if (s.type === 'right') return `<rect x="${W - (s.width || 480)}" y="0" width="${s.width || 480}" height="${H}" fill="${fill}"/>`;
        if (s.type === 'radial') return `<circle cx="${s.cx || W / 2}" cy="${s.cy || H / 2}" r="${s.r || 340}" fill="${fill}"/>`;
        return '';
      }).join('')}</g>`
    : '';

  // 3. HUD HAIRLINES & CROSSHAIRS
  const hudParts = [];
  for (const l of (post.hairlines || [])) {
    hudParts.push(`<line x1="${l.x1}" y1="${l.y1}" x2="${l.x2}" y2="${l.y2}" stroke="${lineCol}" stroke-opacity="${l.opacity ?? 0.3}" stroke-width="1"/>`);
  }
  for (const [cx, cy] of (post.crosshairs || [])) {
    hudParts.push(`<g stroke="${inkMuted}" stroke-opacity="0.65" stroke-width="1"><line x1="${cx - 8}" y1="${cy}" x2="${cx + 8}" y2="${cy}"/><line x1="${cx}" y1="${cy - 8}" x2="${cx}" y2="${cy + 8}"/></g>`);
  }
  const hudLayer = hudParts.length ? `<g id="layer-hud">${hudParts.join('')}</g>` : '';

  // 4. CORNER MICRO SIGNATURES (ADJUST MARGIN FOR TYPE B ACCENT STRIPS)
  const leftMargin = post.canvasMode === 'photo-accent-left' ? 124 : 64;
  const rightMargin = post.canvasMode === 'photo-accent-right' ? W - 124 : W - 64;
  const tl = post.cornerTL || ['KHAOS', 'TRANSMISSION 01'];
  const tr = post.cornerTR || ['12.03.27', 'MAURITIUS'];
  const cornersLayer = `<g id="layer-micro-corners">
    <text x="${leftMargin}" y="68" text-anchor="start" fill="${inkPrimary}" font-family="Montserrat, sans-serif" font-weight="500" font-size="14" letter-spacing="4.5">${escapeXml(tl[0] || '')}</text>
    <text x="${leftMargin}" y="89" text-anchor="start" fill="${inkMuted}" font-family="Montserrat, sans-serif" font-weight="400" font-size="13" letter-spacing="4.5">${escapeXml(tl[1] || '')}</text>
    <text x="${rightMargin}" y="68" text-anchor="end" fill="${inkSecondary}" font-family="Montserrat, sans-serif" font-weight="500" font-size="14" letter-spacing="4.5">${escapeXml(tr[0] || '')}</text>
    <text x="${rightMargin}" y="89" text-anchor="end" fill="${inkMuted}" font-family="Montserrat, sans-serif" font-weight="400" font-size="13" letter-spacing="4.5">${escapeXml(tr[1] || '')}</text>
  </g>`;

  // 5. KHAOS VECTOR WORDMARK (ONLY WHEN ENABLED — RULE 1!)
  const wmLayer = post.wordmark?.enabled
    ? renderWordmarkGroup({ ...post.wordmark, prefix })
    : '';

  // 6. ARTIST BADGE (FOR TYPE B ARTIST REELS)
  const artistBadgeLayer = post.artistBadge
    ? `<g id="layer-artist-badge">
        <text x="${post.displayStyle?.x || leftMargin}" y="${(post.displayStyle?.y || 940) - 54}" text-anchor="start" fill="#7AE7FF" font-family="Montserrat, sans-serif" font-weight="500" font-size="14" letter-spacing="5">${escapeXml(post.artistBadge)}</text>
      </g>`
    : '';

  // 7. PRIMARY DISPLAY HEADLINES
  let displayLayer = '';
  if (post.displayLines?.length && post.displayStyle) {
    const st = post.displayStyle;
    const anchor = resolveAnchor(st.align);
    const fill = isLight
      ? '#0C0D10'
      : (st.fill === 'chrome' ? `url(#${prefix}DisplayChrome)` : st.fill === 'silver' ? `url(#${prefix}DisplaySilver)` : (st.fill || '#FFFFFF'));
    displayLayer = `<g id="layer-primary-display">${post.displayLines.map((line, i) =>
      `<text x="${st.x}" y="${st.y + i * st.lineHeight}" text-anchor="${anchor}" fill="${fill}" font-family="KHAOS Display, sans-serif" font-weight="400" font-size="${st.size}" letter-spacing="${st.tracking ?? 2}">${escapeXml(line)}</text>`
    ).join('')}</g>`;
  }

  // 8. SECONDARY EDITORIAL LINES
  let editorialLayer = '';
  if (post.editorialLines?.length && post.editorialStyle) {
    const st = post.editorialStyle;
    const anchor = resolveAnchor(st.align);
    const color = isLight ? '#252932' : (st.color || '#DCE3ED');
    editorialLayer = `<g id="layer-secondary-editorial">${post.editorialLines.map((line, i) =>
      `<text x="${st.x}" y="${st.y + i * st.lineHeight}" text-anchor="${anchor}" fill="${color}" font-family="Montserrat, sans-serif" font-weight="${st.weight ?? 400}" font-size="${st.size}" letter-spacing="${st.tracking ?? 6}">${escapeXml(line)}</text>`
    ).join('')}</g>`;
  }

  // 9. FULL 5-PERFORMANCE LINEUP LIST (POST 14 / TEMPLATE T4)
  let lineupLayer = '';
  if (post.lineupList?.length) {
    const baseY = post.lineupListY ?? 630;
    const rowH = 98;
    const nodes = post.lineupList.map((item, idx) => {
      const y = baseY + idx * rowH;
      const isLong = (item.name || '').length > 26;
      const fontSize = isLong ? 22 : 28;
      return `
        <rect x="64" y="${y}" width="952" height="82" fill="#050608" fill-opacity="0.72" stroke="#363D4A" stroke-width="1"/>
        <text x="88" y="${y + 50}" text-anchor="start" fill="#7AE7FF" font-family="Montserrat, sans-serif" font-weight="500" font-size="14" letter-spacing="4">${escapeXml(item.index)}</text>
        <text x="148" y="${y + 52}" text-anchor="start" fill="#FFFFFF" font-family="KHAOS Display, sans-serif" font-weight="400" font-size="${fontSize}" letter-spacing="1.5">${escapeXml(item.name)}</text>
        <text x="992" y="${y + 49}" text-anchor="end" fill="#9AA4B4" font-family="Montserrat, sans-serif" font-weight="400" font-size="12" letter-spacing="4">${escapeXml(item.tag || '')}</text>
      `;
    });
    lineupLayer = `<g id="layer-lineup-list">${nodes.join('')}</g>`;
  }

  // 10. TECHNICAL / EDITORIAL SPEC ROWS
  let techLayer = '';
  if (post.techRows?.length) {
    const baseY = post.techRowsY ?? 640;
    const rowH = post.canvasMode === 'editorial-dark' ? 88 : 54;
    const nodes = post.techRows.map((row, idx) => {
      const ry = baseY + idx * rowH;
      const isToConfirm = /TO CONFIRM/i.test(row.value || '');
      const valFill = isToConfirm ? (isLight ? '#7A3E00' : '#E7C88B') : inkPrimary;
      return `
        <line x1="64" y1="${ry - 24}" x2="${W - 64}" y2="${ry - 24}" stroke="${lineCol}" stroke-opacity="${isLight ? 0.22 : 0.2}" stroke-width="1"/>
        <text x="64" y="${ry + 12}" text-anchor="start" fill="${inkMuted}" font-family="Montserrat, sans-serif" font-weight="500" font-size="13" letter-spacing="4">${escapeXml(row.label)}</text>
        <text x="${W - 64}" y="${ry + 12}" text-anchor="end" fill="${valFill}" font-family="Montserrat, sans-serif" font-weight="500" font-size="${post.canvasMode === 'editorial-dark' ? 18 : 15}" letter-spacing="3">${escapeXml(row.value)}</text>
      `;
    });
    const endY = baseY + (post.techRows.length - 1) * rowH + 34;
    nodes.push(`<line x1="64" y1="${endY}" x2="${W - 64}" y2="${endY}" stroke="${lineCol}" stroke-opacity="${isLight ? 0.22 : 0.2}" stroke-width="1"/>`);
    techLayer = `<g id="layer-tech-rows">${nodes.join('')}</g>`;
  }

  // 11. DETAILS BLOCK & FOOTER
  const detNodes = [];
  if (post.detailsBlock?.items?.length) {
    const d = post.detailsBlock;
    const anchor = resolveAnchor(d.align);
    d.items.forEach((line, idx) => {
      detNodes.push(`<text x="${d.x}" y="${d.y + idx * 26}" text-anchor="${anchor}" fill="${inkSecondary}" font-family="Montserrat, sans-serif" font-weight="400" font-size="14" letter-spacing="4.2">${escapeXml(line)}</text>`);
    });
  }
  if (post.footerRight) {
    detNodes.push(`<text x="${rightMargin}" y="${H - 64}" text-anchor="end" fill="${inkMuted}" font-family="Montserrat, sans-serif" font-weight="500" font-size="13" letter-spacing="4">${escapeXml(post.footerRight)}</text>`);
  }
  const detailsLayer = detNodes.length ? `<g id="layer-details">${detNodes.join('')}</g>` : '';

  // 12. 9:16 REEL SAFE ZONE GUIDE OR STORY LINK STICKER ZONE (TEMPLATES T7 / T8)
  let guideLayer = '';
  if (post.showSafeZoneGuide && H === 1920) {
    guideLayer += `
    <g id="layer-safe-zone-guide">
      <rect x="0" y="285" width="1080" height="1350" fill="none" stroke="#7AE7FF" stroke-opacity="0.38" stroke-width="1.5" stroke-dasharray="10 8"/>
      <text x="540" y="314" text-anchor="middle" fill="#7AE7FF" fill-opacity="0.7" font-family="Montserrat, sans-serif" font-weight="500" font-size="12" letter-spacing="5">4:5 IG PROFILE FEED SAFE CROP BOUNDARY (1080 × 1350)</text>
    </g>`;
  }
  if (post.storyLinkStickerBox && H === 1920) {
    guideLayer += `
    <g id="layer-story-sticker-zone">
      <rect x="260" y="1465" width="560" height="86" rx="4" fill="none" stroke="${accentCol}" stroke-opacity="0.45" stroke-width="1.5" stroke-dasharray="6 6"/>
      <text x="540" y="1514" text-anchor="middle" fill="${accentCol}" fill-opacity="0.82" font-family="Montserrat, sans-serif" font-weight="500" font-size="14" letter-spacing="5">[ IG LINK STICKER ZONE — ADVANCE PASSES ]</text>
    </g>`;
  }

  const svgBody = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" data-post-id="${escapeXml(post.id)}" data-template="${escapeXml(post.template || '')}">
  <defs>
    <style type="text/css"><![CDATA[
${getFontCss(fontPrefix)}
    ]]></style>
    ${defs}
  </defs>
  ${bgLayer}
  ${scrimLayer}
  ${hudLayer}
  ${cornersLayer}
  ${wmLayer}
  ${artistBadgeLayer}
  ${displayLayer}
  ${editorialLayer}
  ${lineupLayer}
  ${techLayer}
  ${detailsLayer}
  ${guideLayer}
</svg>`;

  return includeXmlHeader ? `<?xml version="1.0" encoding="UTF-8"?>\n${svgBody}\n` : svgBody;
}

function buildHtmlWrapper(svgContent, width = 1080, height = 1350, title = 'KHAOS T01') {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>${escapeXml(title)}</title>
  <style>
    html, body { margin: 0; padding: 0; width: ${width}px; height: ${height}px; background: #000; overflow: hidden; }
    svg { display: block; width: ${width}px; height: ${height}px; }
  </style>
</head>
<body>${svgContent}</body>
</html>`;
}

function renderHtmlToPng(htmlPath, pngPath, width = 1080, height = 1350) {
  execFileSync(
    CHROME_BIN,
    [
      '--headless=new',
      '--allow-file-access-from-files',
      '--force-device-scale-factor=1',
      `--window-size=${width},${height}`,
      '--hide-scrollbars',
      '--virtual-time-budget=1200',
      `--screenshot=${pngPath}`,
      `file://${htmlPath}`
    ],
    { stdio: 'pipe' }
  );
}

/* ============================================================================
 * 7. BUILD ALL 19 POSTS, 8 TEMPLATES, DATA BUNDLES & SYNC STUDIO EDITION
 * ========================================================================== */

function main() {
  console.log('Building KHAOS — TRANSMISSION 01 clean IG feed visuals, 8 master templates & marketing data...');

  const pyTasks = [];

  // A. Render all 19 Main Posts (SVG + PNG + JPG + 1:1 _sq.jpg)
  for (const post of T01_POSTS) {
    const svgEd1 = buildPostSvg(post, { relRootPrefix: '../../../..', fontPrefix: '../../../../public/fonts', includeXmlHeader: true });
    const svgEd2 = buildPostSvg(post, { relRootPrefix: '../../../../..', fontPrefix: '../../../../fonts', includeXmlHeader: true });
    fs.writeFileSync(path.join(DIRS.ed1Posts, `${post.fileStem}.svg`), svgEd1, 'utf8');
    fs.writeFileSync(path.join(DIRS.ed2Posts, `${post.fileStem}.svg`), svgEd2, 'utf8');

    const svgRender = buildPostSvg(post, { relRootPrefix: '../../..', fontPrefix: '../../../public/fonts', includeXmlHeader: false });
    const tmpHtml = path.join(DIRS.tmpHtml, `${post.fileStem}.html`);
    const outPng = path.join(DIRS.ed1Posts, `${post.fileStem}.png`);
    fs.writeFileSync(tmpHtml, buildHtmlWrapper(svgRender, 1080, 1350, post.slug), 'utf8');
    renderHtmlToPng(tmpHtml, outPng, 1080, 1350);

    pyTasks.push({ fileStem: post.fileStem, srcPng: outPng, destDir1: DIRS.ed1Posts, destDir2: DIRS.ed2Posts });
    console.log(`  [POST ${post.id}] Type ${post.visualType} (${post.template}) -> ${post.fileStem}.png`);
  }

  // Batch convert 19 PNGs -> crisp JPG + lossless portrait-safe 1080x1080 _sq.jpg + mirror PNG to public/
  const pyScript = `
import json, shutil
from PIL import Image

tasks = ${JSON.stringify(pyTasks)}
for t in tasks:
    src = t["srcPng"]
    stem = t["fileStem"]
    im = Image.open(src).convert("RGB")
    sq_bg = Image.new("RGB", (1080, 1080), (0, 0, 0))
    fitted = im.resize((864, 1080), Image.Resampling.LANCZOS)
    sq_bg.paste(fitted, (108, 0))
    shutil.copyfile(src, f"{t['destDir2']}/{stem}.png")
    for d in (t["destDir1"], t["destDir2"]):
        im.save(f"{d}/{stem}.jpg", "JPEG", quality=95, subsampling=0)
        sq_bg.save(f"{d}/{stem}_sq.jpg", "JPEG", quality=95, subsampling=0)
`;
  execFileSync('python3', ['-c', pyScript], { stdio: 'inherit' });

  // B. Render all 8 Master Templates (SVG + PNG preview)
  for (const tpl of MASTER_TEMPLATES) {
    const W = tpl.width || 1080;
    const H = tpl.height || 1350;
    const svgXml = buildPostSvg(tpl.post, { relRootPrefix: '../../..', fontPrefix: '../../fonts', includeXmlHeader: true });
    const svgRender = buildPostSvg(tpl.post, { relRootPrefix: '../../..', fontPrefix: '../../../public/fonts', includeXmlHeader: false });
    const svgPath = path.join(DIRS.templates, `${tpl.filename}.svg`);
    const tmpHtml = path.join(DIRS.tmpHtml, `${tpl.filename}.html`);
    const pngPath = path.join(DIRS.templates, `${tpl.filename}.png`);

    fs.writeFileSync(svgPath, svgXml, 'utf8');
    fs.writeFileSync(tmpHtml, buildHtmlWrapper(svgRender, W, H, tpl.filename), 'utf8');
    renderHtmlToPng(tmpHtml, pngPath, W, H);
    console.log(`  [TEMPLATE ${tpl.id}] ${W}x${H} -> ${tpl.filename}.png`);
  }

  // Clean temp HTML folder
  fs.rmSync(DIRS.tmpHtml, { recursive: true, force: true });

  // C. Build campaign_config.json & overview/campaign_data.js for Live SVG Customizer & Marketing Hub
  const campaignConfig = {
    generatedAt: new Date().toISOString(),
    campaign: {
      id: EDITION_ID,
      name: 'KHAOS — TRANSMISSION 01',
      subtitle: '12 March 2027 · Secret Industrial Venue, Wolmar, Mauritius · 19 Main Posts + 8 Editable Templates',
      canvas: { width: 1080, height: 1350, aspectRatio: '4:5', background: '#000000' },
      palette: {
        voidBlack: '#000000',
        obsidian: '#050608',
        pureWhite: '#FFFFFF',
        chromeHighlight: '#EEF2F7',
        metallicSilver: '#C5CCD6',
        coolSlate: '#8B94A4',
        icyCyan: '#7AE7FF',
        editorialBone: '#EAE8E2'
      }
    },
    eventInfo: EVENT_INFO,
    marketingPlan: MARKETING_PLAN,
    posts: T01_POSTS,
    supportingContent: SUPPORTING_CONTENT,
    masterTemplates: MASTER_TEMPLATES,
    wordmarkPaths: WORDMARK_PATHS,
    artworks: ARTWORK_CATALOG
  };

  fs.writeFileSync(path.join(DIRS.data, 'campaign_config.json'), JSON.stringify(campaignConfig, null, 2), 'utf8');
  fs.writeFileSync(
    path.join(DIRS.overview, 'campaign_data.js'),
    `/* Auto-generated by scripts/build_transmission_01_visuals.mjs */\nwindow.KHAOS_T01_DATA = ${JSON.stringify(campaignConfig, null, 2)};\n`,
    'utf8'
  );

  // D. Sync RUPTURE Studio edition_data.json & editions_manifest.json (both campaign/ and public/campaign/)
  const studioPayload = {
    id: EDITION_ID,
    brand: 'KHAOS',
    isTransmission01: true,
    campaignKind: 'editorial-planner',
    lookbookUrl: '/transmission01/overview/',
    basePath: `/campaign/editions/${EDITION_ID}`,
    eventInfo: EVENT_INFO,
    marketingPlan: MARKETING_PLAN,
    visualWorlds: [
      { id: 'A', name: 'A. KHAOS UNIVERSE', role: 'Full chrome artwork, abstract sculptures, identity statements, teasers & definitive posters.', posts: ['01', '02', '03', '04', '05', '06', '14', '17', '18'] },
      { id: 'B', name: 'B. HUMAN EXPERIENCE', role: 'Real photography & cinematic footage: artists, venue industrial architecture, sound setup & preparation + minimal chrome trim.', posts: ['07', '08', '09', '10', '11', '12', '13', 'SUP-A', 'SUP-B', 'SUP-C', 'SUP-E'] },
      { id: 'C', name: 'C. INFORMATION SYSTEM', role: 'Minimal, ultra-legible Swiss/Berlin editorial typography led by practical utility — zero decorative chrome.', posts: ['15', '16', '19', 'SUP-D'] }
    ],
    placeholderLegend: [
      { type: 'A', label: 'FULL KHAOS ARTWORK', description: 'Sculptural liquid chrome dominates the 4:5 canvas paired with restrained architectural typography.' },
      { type: 'B', label: 'MINIMAL KHAOS ARTWORK ACCENT', description: 'Real artist or venue photo/footage fills the frame; a 56–64px chrome strip anchors one margin.' },
      { type: 'C', label: 'NO CHROME ARTWORK — CONTENT LED', description: 'Pure Swiss/Berlin typographic grid for logistics, schedules & event-day dispatches — zero chrome.' },
      { type: 'D', label: 'VIDEO REEL COVER (9:16 MOTION)', description: 'Vertical kinetic motion Reel with clean 4:5 safe-zone profile cover, storyboard & audio brief.' }
    ],
    creativeRules: [
      'Do not put the KHAOS logo on every post.',
      'Do not use the same chrome artwork repeatedly as the main visual (all 16 chrome masters are 100% unique).',
      'Use full artwork only where it genuinely adds value.',
      'Use minimal artwork accents (56–64px edge strip) for artist and content-led announcements.',
      'Let actual footage, artists, architecture and event preparation carry the human experience.',
      'Keep captions short, confident and intentional.',
      'Avoid generic marketing language and exaggerated claims.',
      'Do not invent technical specifications, venue details, artist descriptions or ticket statistics.',
      'Keep all unconfirmed details clearly marked as [TO CONFIRM].',
      'Do not create fictional AI photos of the actual artists or venue.'
    ],
    templatesSummary: MASTER_TEMPLATES.map((t) => ({
      id: t.id,
      filename: t.filename,
      name: t.name,
      aspect: t.aspect,
      visualType: t.visualType,
      useFor: t.useFor,
      previewPng: `/transmission01/templates/${t.filename}.png`,
      editableSvg: `/transmission01/templates/${t.filename}.svg`
    })),
    posts: T01_POSTS.map((p) => ({
      id: p.id,
      title: p.title,
      phase: p.phaseFull,
      timing: p.timing,
      publishDate: p.publishDate,
      format: p.format,
      isReel: Boolean(p.isReel),
      isCarousel: Boolean(p.isCarousel),
      visualType: p.visualType,
      visualTypeLabel: p.visualTypeLabel,
      visualWorld: p.visualWorld,
      template: p.template,
      templateName: p.templateName,
      status: p.status,
      artistName: p.artistName,
      artistCountry: p.artistCountry,
      artistDescriptors: p.artistDescriptors,
      artwork: p.artwork ? path.basename(p.artwork) : '',
      artworkTitle: p.artworkId ? `${p.artworkId} (${p.templateName})` : p.templateName,
      video: p.video || '',
      videoPoster: p.videoPoster || '',
      fileStem: p.fileStem,
      imageUrl: `/campaign/editions/${EDITION_ID}/posts/${p.fileStem}.jpg`,
      squareUrl: `/campaign/editions/${EDITION_ID}/posts/${p.fileStem}_sq.jpg`,
      pngUrl: `/campaign/editions/${EDITION_ID}/posts/${p.fileStem}.png`,
      editableSvgUrl: `/campaign/editions/${EDITION_ID}/posts/${p.fileStem}.svg`,
      creativeDirection: p.creativeDirection,
      concept: p.concept,
      onScreenCopy: p.onScreenCopy,
      caption: p.caption,
      productionNotes: p.productionNotes,
      placeholderSpec: {
        kind: p.visualType === 'A' ? 'full-artwork' : p.visualType === 'B' ? 'minimal-accent' : p.visualType === 'C' ? 'no-artwork' : 'video-reel',
        aspect: p.isReel ? '9:16' : '4:5',
        slides: p.slides || undefined,
        storyboard: p.storyboard || undefined,
        audioSpec: p.audioSpec || undefined,
        storySlots: p.storySlots || undefined
      }
    })),
    supportingContent: SUPPORTING_CONTENT
  };

  const payloadStr = JSON.stringify(studioPayload, null, 2);
  fs.writeFileSync(path.join(ROOT_DIR, 'campaign', 'editions', EDITION_ID, 'edition_data.json'), payloadStr, 'utf8');
  fs.writeFileSync(path.join(ROOT_DIR, 'public', 'campaign', 'editions', EDITION_ID, 'edition_data.json'), payloadStr, 'utf8');

  // Update editions_manifest.json in both campaign/ and public/campaign/
  for (const manPath of [
    path.join(ROOT_DIR, 'campaign', 'editions_manifest.json'),
    path.join(ROOT_DIR, 'public', 'campaign', 'editions_manifest.json')
  ]) {
    if (!fs.existsSync(manPath)) continue;
    const man = JSON.parse(fs.readFileSync(manPath, 'utf8'));
    man.activeEditionId = EDITION_ID;
    const idx = (man.editions || []).findIndex((e) => e.id === EDITION_ID);
    const meta = {
      id: EDITION_ID,
      editionNumber: 'T01',
      title: 'KHAOS — TRANSMISSION 01 // 12 MARCH 2027 · MAURITIUS',
      chapter: 'Transmission 01 · Secret Industrial Venue, Wolmar · Launch 3 Jan 2027',
      tagline: 'First gathering by KHAOS: Annoying Prophet b2b Accent Aigu, MUTECELL b2b AL [X], Lucca, Fraktal, Dakatz b2b Mattéo (Hardware set) — 19 rendered posters, 8 live SVG templates & full January launch marketing plan.',
      conceptSummary: 'Clean 19-post Instagram feed mockup + Live SVG Customizer & Marketing Hub balancing Three Visual Worlds (KHAOS Universe, Human Experience, Information System), 16 unique chrome masters, and 8 export-ready templates.',
      status: 'ready',
      brand: 'KHAOS',
      isTransmission01: true,
      isRevampedKhaos: false,
      isDynamicGroup: false,
      campaignKind: 'editorial-planner',
      basePath: `/campaign/editions/${EDITION_ID}`,
      lookbookUrl: '/transmission01/overview/',
      postCount: 19,
      supportingCount: 5,
      templateCount: 8,
      createdAt: '2026-12-25T07:45:00.000Z'
    };
    if (idx !== -1) man.editions[idx] = meta;
    else man.editions.unshift(meta);
    fs.writeFileSync(manPath, JSON.stringify(man, null, 2), 'utf8');
  }

  console.log('\n✓ Transmission 01 build complete: 19 posters + 8 templates + synced studio edition + overview bundle.');
}

main();
