#!/usr/bin/env node
/**
 * KHAOS — TRANSMISSION 01 (12 MARCH 2027 · MAURITIUS)
 * LOCKED 15-POST (5×3 IG GRID) · 6-PERFORMANCE CAMPAIGN BUILDER
 *
 * Powered exclusively by Edition G4's curated liquid-chrome artworks (khaos_replicated_16)
 * with locked Symmetrical Dual-Side Chrome Frame for all 6 DJ announcements.
 *
 * Lineup (6 Performances / 10 Individual Artists):
 *   01. Annoying Prophet b2b Accent Aigu
 *   02. MUTECELL b2b AL [X]
 *   03. Lucca b2b Dokus
 *   04. Fraktal
 *   05. Blinded Mirror
 *   06. Dakatz b2b Mattéo (Hardware set)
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
 * 1. LOCKED EVENT BRIEF & 15-POST MARKETING PLAN
 * ========================================================================== */

const EVENT_INFO = {
  collective: 'KHAOS',
  event: 'TRANSMISSION 01',
  date: 'Friday, 12 March 2027',
  dateShort: '12.03.27',
  location: 'Secret industrial venue, Wolmar, Mauritius',
  locationContext: 'Industrial concrete architecture near a large banyan tree in Wolmar (exact coordinates dispatched to advance ticket holders only).',
  capacity: 'Approximately 150–200 people',
  artists: [
    'Annoying Prophet b2b Accent Aigu',
    'MUTECELL b2b AL [X]',
    'Lucca b2b Dokus',
    'Fraktal',
    'Blinded Mirror',
    'Dakatz b2b Mattéo (Hardware set)'
  ],
  artistCount: 6,
  duration: '8 hours',
  campaignLaunch: '3 January 2027',
  doors: 'Planned for 22:00 [TO CONFIRM]',
  ticketing: 'Advance tickets only [PLATFORM & TIERS TO CONFIRM]',
  conceptualNote: '12 March is Mauritius National Day — subtle conceptual resonance around independence and freedom of expression, zero patriotic clichés.'
};

const MARKETING_PLAN = {
  generatedDate: '25 December 2026',
  launchDate: '3 January 2027',
  eventDate: '12 March 2027',
  sprintDaysRemaining: 9,
  positioning: {
    headline: 'Lean 15-Post Launch System — Edition G4 Chrome DNA + 10-Artist Organic Multiplier',
    summary: 'Trimmed to an exact 15-post (5×3) Instagram grid across 10 weeks (~1 post every 4–5 days). Built exclusively with Edition G4 liquid-chrome artworks and locked Symmetrical Chrome Frame DJ announcements across 6 performances (10 individual artists), backed by Stories-first operational updates to sell out ~150–200 advance passes cleanly before 12 March.',
    pillars: [
      { id: '01', name: 'Exact 5×3 Symmetrical Grid (15 Posts)', detail: 'Zero filler, realistic production speed before Jan 3 launch. Every feed post carries a clear job: Intrigue → Ethos → Brand & Date → Dancefloor Code → 6 DJ Collabs → Full Lineup → Essential Guide → Countdown → Final Call → Tonight.' },
      { id: '02', name: '10-Artist Instagram Collab Reach', detail: 'Four B2Bs + two solo acts = 10 individual artist profiles. Publishing Posts 05–10 as Instagram Collabs organically reaches the island\'s entire underground techno network without commercial ad spend.' },
      { id: '03', name: 'Locked Edition G4 Monochrome Identity', detail: '13 unique Edition G4 sculptures (zero repeats) + Symmetrical Dual-Side Chrome Frame for every DJ announcement + pure zero-chrome Swiss editorial for practical logistics.' },
      { id: '04', name: 'Stories-First Atmosphere & Operations', detail: 'Venue teasers, soundcheck clips, personal invites, and 72h/48h/24h/Tonight countdowns run cleanly in Stories so the main feed stays museum-grade.' }
    ]
  },
  preLaunchSprint: [
    {
      day: 'DAY 1 · 25 DEC (TODAY)',
      focus: 'Approve 15-Post Grid, 6-Act Lineup & Templates',
      owner: 'Creative Lead',
      priority: 'CRITICAL',
      tasks: [
        'Approve final 15-post (5×3) Instagram feed mockup powered by Edition G4 artworks',
        'Confirm Post 01 animation script ("Something is shifting... KHAOS — The ritual starts here.")',
        'Approve locked Symmetrical Chrome Frame DJ template (T3) & 6-act Full Lineup poster (Post 11)'
      ]
    },
    {
      day: 'DAYS 2–3 · 26–27 DEC',
      focus: 'Operational Gates & 6-Act Artist Briefs',
      owner: 'Operations + Booking',
      priority: 'CRITICAL',
      tasks: [
        'Confirm Lucca b2b Dokus billing + confirm ticketing platform & pre-registration link',
        'Request from all 6 acts (10 artists): high-res press photo, 15–25s vertical video clip, audio excerpt, country & 3 descriptors',
        'Confirm: Doors (22:00), Age limit (18+/21+), Filming policy, GPS dispatch channel (SMS / WhatsApp)'
      ]
    },
    {
      day: 'DAYS 4–5 · 28–29 DEC',
      focus: 'Produce Phase 1 Launch Assets (Posts 01–04)',
      owner: 'Motion + Design',
      priority: 'HIGH',
      tasks: [
        'Render final Post 01 Reel (10s animated G4 #03 chrome portal + 2 text beats + 40–55Hz sub-bass)',
        'Export Post 02 (4-slide Manifesto carousel), Post 03 (Brand & Date Flyer) & Post 04 (Sacred Dancefloor) PNGs from Live SVG Customizer',
        'Prep Story Highlight covers (SIGNAL / CODE / LINEUP / INFO / PASSES)'
      ]
    },
    {
      day: 'DAYS 6–7 · 30–31 DEC',
      focus: 'Profile Setup, Bio Funnel & Dispatch List',
      owner: 'Digital / Social',
      priority: 'HIGH',
      tasks: [
        'Set @khaos.collective avatar, minimal bio, and Pre-Registration link (Name + Email + WhatsApp)',
        'Set up WhatsApp Broadcast / SMS coordinate dispatch list for ticket holders',
        'Confirm Instagram handles for all 10 artists so Collab invites work smoothly'
      ]
    },
    {
      day: 'DAYS 8–9 · 1–2 JAN',
      focus: 'QA, Mobile Crop Check & Crew Seeding',
      owner: 'Full Team',
      priority: 'HIGH',
      tasks: [
        'QA Posts 01–04 on mobile (4:5 feed + 3:4 profile grid + Reel audio -14 LUFS)',
        'Brief collective crew & all 10 artists for coordinated 3 Jan launch repost window',
        'Schedule Post 01 for 3 January 2027 · 19:00 MUT'
      ]
    },
    {
      day: 'LAUNCH · 3 JAN 2027',
      focus: 'GO LIVE — POST 01: THE SIGNAL',
      owner: 'Collective',
      priority: 'LAUNCH',
      tasks: [
        'Publish Post 01 Reel @ 19:00 MUT — "Something is shifting... KHAOS — The ritual starts here."',
        'Crew & artists share cleanly to Stories with zero cluttered text/stickers',
        'Track saves, shares & profile follows ahead of Post 02 Manifesto (7 Jan)'
      ]
    }
  ],
  phases: [
    {
      id: '01',
      name: 'PHASE 1 — AWAKENING & IDENTITY',
      window: '3 Jan – 19 Jan 2027 (Posts 01–04)',
      objective: 'Launch the KHAOS identity, declare collective ethos, drop the 12.03.27 date, and set the Sacred Dancefloor culture BEFORE lineup and ticket sales open.',
      conversionGoal: 'Build core underground following + capture 100+ Pre-Registration leads (Name + Email + WhatsApp).',
      cadence: '1 post every 4–7 days (1 Launch Reel + 1 4-Slide Manifesto + 2 Hero Flyers)',
      tactics: [
        'Post 01 (3 Jan): Animated chrome signal ("Something is shifting... The ritual starts here.") — pure mystery.',
        'Post 02 (7 Jan): Saveable 4-slide Manifesto ("We do not repeat. We do not conform.").',
        'Post 03 (12 Jan): Brand & Date Flyer (KHAOS · Fast · Hypnotic · Driving · Dark · 12.03.27) + open Pre-Registration in bio.',
        'Post 04 (19 Jan): The Sacred Dancefloor rules — establishes European safer-space culture before tickets drop.'
      ]
    },
    {
      id: '02',
      name: 'PHASE 2 — THE 6 PERFORMANCES (COLLAB ENGINE)',
      window: '26 Jan – 25 Feb 2027 (Posts 05–11)',
      objective: 'Drive sustained weekly ticket velocity through 6 standardized Symmetrical-Frame DJ Collab Reels every 5 days, culminating in the shareable 6-Act Full Lineup Poster.',
      conversionGoal: 'Open Early Release to pre-reg list on 25 Jan, then reach 75–85% of ~150–200 capacity by 25 Feb.',
      cadence: 'Strict 5-day DJ Collab rhythm (26 Jan, 31 Jan, 5 Feb, 10 Feb, 15 Feb, 20 Feb) + Full Lineup (25 Feb)',
      tactics: [
        'Publish all 6 DJ Reels as Instagram Collabs across all 10 artist profiles simultaneously.',
        'Send each act their Turnkey Drop Pack 48h prior (9:16 Reel, Symmetrical Chrome Cover PNG, 2 Story slides, 19:00 MUT slot).',
        'Drop Post 11 Full Lineup Poster (G4 #19) on 25 Feb — engineered to be screenshotted and forwarded in Mauritius WhatsApp groups.'
      ]
    },
    {
      id: '03',
      name: 'PHASE 3 — LOGISTICS, COUNTDOWN & SELL-OUT',
      window: '2 Mar – 12 Mar 2027 (Posts 12–15 + Stories)',
      objective: 'Eliminate arrival/logistics friction, convert final hesitant buyers honestly, sell out ~150–200 cap strictly in advance, and run smooth event-day GPS coordinate dispatch.',
      conversionGoal: '100% advance pass sell-out before 12 March (strictly no door sales).',
      cadence: '4 high-impact utility/urgency posts + Stories Countdown Suite (72h / 48h / 24h / Tonight) + Event-Day 5-slot runsheet',
      tactics: [
        'Post 12 (2 Mar): Zero-chrome 5-slide Essential Guide & Location Dispatch (GPS via SMS/WhatsApp, doors, bar, parking, respect).',
        'Post 13 (5 Mar): 7 Days To Go high-intensity countdown Reel.',
        'Post 14 (9 Mar): Final Call / Last 50 Tickets (only print "LAST 50" once verified from ticketing dashboard).',
        'Post 15 (12 Mar): D-Day "TONIGHT." slate + 5-step Stories runsheet (Morning → Afternoon → 18:00 GPS → Evening → 22:00 Doors).'
      ]
    }
  ],
  ticketingStrategy: [
    { tier: 'PRE-REGISTRATION', timing: '12 Jan – 24 Jan', allocation: 'Private Waitlist', notes: 'Opens with Post 03 (Brand & Date Flyer). Collect Name + Email + WhatsApp for GPS dispatch.' },
    { tier: 'RELEASE 01 (EARLY)', timing: '25 Jan [TO CONFIRM]', allocation: '~40–50 passes [TO CONFIRM]', notes: '24h private drop to Pre-Registration list right before DJ 01 drops on 26 Jan.' },
    { tier: 'RELEASE 02 (MAIN)', timing: '26 Jan – 25 Feb', allocation: '~80–100 passes [TO CONFIRM]', notes: 'Fuelled by 6 back-to-back DJ Collab Reels (10 artist accounts) + Full Lineup poster.' },
    { tier: 'FINAL RELEASE', timing: '25 Feb – 11 Mar', allocation: 'Remaining up to ~150–200 cap', notes: 'Advance passes only — NO DOOR SALES. Switch Post 14 headline to "LAST 50 TICKETS." only once verified.' }
  ],
  artistKitChecklist: [
    { act: '01 · Annoying Prophet b2b Accent Aigu', dropDate: '26 Jan 2027', postId: '05', needed: 'Real photo/clip (15–25s 9:16), B2B audio stem, country, 3 descriptors, 2 IG handles for Collab' },
    { act: '02 · MUTECELL b2b AL [X]', dropDate: '31 Jan 2027', postId: '06', needed: 'Real photo/clip (15–25s 9:16), audio stem, country, 3 descriptors, 2 IG handles for Collab' },
    { act: '03 · Lucca b2b Dokus [B2B TO CONFIRM]', dropDate: '5 Feb 2027', postId: '07', needed: 'Confirm B2B pairing + real photo/clip (15–25s 9:16), audio stem, country, descriptors, 2 IG handles' },
    { act: '04 · Fraktal', dropDate: '10 Feb 2027', postId: '08', needed: 'Real studio/live clip (15–25s 9:16), track stem, country, 3 descriptors, IG handle for Collab' },
    { act: '05 · Blinded Mirror', dropDate: '15 Feb 2027', postId: '09', needed: 'Real studio/live clip (15–25s 9:16), track stem, country, 3 descriptors, IG handle for Collab' },
    { act: '06 · Dakatz b2b Mattéo (Hardware set)', dropDate: '20 Feb 2027', postId: '10', needed: 'Real live hardware/modular clip (15–25s 9:16), live audio excerpt, country, descriptors, 2 IG handles' }
  ],
  toConfirmChecklist: [
    { id: 'CF-01', category: 'LINEUP', item: 'Confirm Lucca b2b Dokus pairing + countries & musical descriptors for all 6 acts (10 artists)', affects: 'Posts 05–11' },
    { id: 'CF-02', category: 'EVENT', item: 'Doors opening time (planned 22:00 → 06:00)', affects: 'Posts 12, 15, Stories' },
    { id: 'CF-03', category: 'TICKETS', item: 'Ticketing platform, pricing tiers & bio pre-reg / advance pass URL', affects: 'Bio, Posts 03, 12–14' },
    { id: 'CF-04', category: 'ENTRY', item: 'Minimum age requirement (18+ / 21+) & ID check policy', affects: 'Post 12 (Slides 01–02)' },
    { id: 'CF-05', category: 'DANCEFLOOR', item: 'Filming / No-phone sticker policy (must announce before ticket sales if enforced)', affects: 'Post 04, Post 12' },
    { id: 'CF-06', category: 'LOGISTICS', item: 'Bar setup, BYO policy, Food availability & Payment methods (Cash / Juice / Card)', affects: 'Post 12 (Slide 03)' },
    { id: 'CF-07', category: 'TRANSPORT', item: 'Wolmar shuttle pickup points & on-site parking guidance', affects: 'Post 12 (Slide 04)' },
    { id: 'CF-08', category: 'DISPATCH', item: 'Exact GPS dispatch method (SMS / WhatsApp) & dispatch hour (e.g. 18:00)', affects: 'Post 12, Post 15 Stories' }
  ],
  kpis: [
    { metric: 'Pre-Reg Opt-Ins', target: '100+ leads by 24 Jan', signal: 'Validates demand before DJ 01 drops' },
    { metric: 'Reel Save / Share Rate', target: '> 5% of views', signal: 'Organic discovery & WhatsApp forwarding' },
    { metric: '10-Artist Collab Reach', target: '4×–6× base followers', signal: 'Cross-pollinates all 10 artist audiences' },
    { metric: 'Advance Capacity Fill', target: '150–200 passes by 11 Mar', signal: '100% advance sell-out before doors' }
  ]
};

/* ============================================================================
 * 2. EDITION G4 CURATED ARTWORK CATALOG (ALL 16 khaos_replicated_16 WORKS)
 * ========================================================================== */

const ARTWORK_CATALOG = [
  { path: 'artworks/khaos_replicated_16/khaos_repl_03.jpg', id: 'G4_REPL_03', label: 'G4 #03 — Circular Chrome Portal (896×1200)', dims: '896x1200' },
  { path: 'artworks/khaos_replicated_16/khaos_repl_07.jpg', id: 'G4_REPL_07', label: 'G4 #07 — Minimal Curving Tendril (896×1200)', dims: '896x1200' },
  { path: 'artworks/khaos_replicated_16/khaos_repl_12.jpg', id: 'G4_REPL_12', label: 'G4 #12 — Circular Loop Portal (896×1200)', dims: '896x1200' },
  { path: 'artworks/khaos_replicated_16/khaos_repl_06.jpg', id: 'G4_REPL_06', label: 'G4 #06 — Flowing Silk Folds (896×1200)', dims: '896x1200' },
  { path: 'artworks/khaos_replicated_16/khaos_repl_01.jpg', id: 'G4_REPL_01', label: 'G4 #01 — Monumental Chrome Hourglass (896×1200)', dims: '896x1200' },
  { path: 'artworks/khaos_replicated_16/khaos_repl_15.jpg', id: 'G4_REPL_15', label: 'G4 #15 — Twisted Ribbon Flow (896×1200)', dims: '896x1200' },
  { path: 'artworks/khaos_replicated_16/khaos_repl_11.jpg', id: 'G4_REPL_11', label: 'G4 #11 — Diagonal Chrome Membrane (896×1200)', dims: '896x1200' },
  { path: 'artworks/khaos_replicated_16/khaos_repl_05.jpg', id: 'G4_REPL_05', label: 'G4 #05 — Organic Chrome Tunnel (896×1200)', dims: '896x1200' },
  { path: 'artworks/khaos_replicated_16/khaos_repl_17.jpg', id: 'G4_REPL_17', label: 'G4 #17 — Sculpted Liquid Crest (896×1200)', dims: '896x1200' },
  { path: 'artworks/khaos_replicated_16/khaos_repl_14.jpg', id: 'G4_REPL_14', label: 'G4 #14 — Vertical Organic Column (896×1200)', dims: '896x1200' },
  { path: 'artworks/khaos_replicated_16/khaos_repl_19.jpg', id: 'G4_REPL_19', label: 'G4 #19 — Lineup Wave Formation 16:9 (1376×768)', dims: '1376x768' },
  { path: 'artworks/khaos_replicated_16/khaos_repl_16.jpg', id: 'G4_REPL_16', label: 'G4 #16 — Upward Angular Shards (896×1200)', dims: '896x1200' },
  { path: 'artworks/khaos_replicated_16/khaos_repl_20.jpg', id: 'G4_REPL_20', label: 'G4 #20 — Crossed Kinetic Beams 16:9 (1376×768)', dims: '1376x768' },
  { path: 'artworks/khaos_replicated_16/khaos_repl_04.jpg', id: 'G4_REPL_04', label: 'G4 #04 — Crystalline Shard Explosion (896×1200)', dims: '896x1200' },
  { path: 'artworks/khaos_replicated_16/khaos_repl_09.jpg', id: 'G4_REPL_09', label: 'G4 #09 — Panoramic Chrome Waves 16:9 (1376×768)', dims: '1376x768' },
  { path: 'artworks/khaos_replicated_16/khaos_repl_10.jpg', id: 'G4_REPL_10', label: 'G4 #10 — Sculptural Burst 16:9 (1376×768)', dims: '1376x768' }
];

/* ============================================================================
 * 3. THE LOCKED 15 MAIN TRANSMISSION 01 POSTS (5×3 SYMMETRICAL IG GRID)
 * ========================================================================== */

const T01_POSTS = [
  // ================= PHASE 1 — AWAKENING & IDENTITY (POSTS 01–04) =================
  {
    id: '01',
    slug: 'T01_POST_01_THE_SIGNAL',
    fileStem: 'T01_POST_01',
    phase: '01',
    phaseFull: 'PHASE 1 — AWAKENING & IDENTITY',
    phaseName: 'AWAKENING & IDENTITY',
    publishDate: '3 January 2027',
    timing: '3 Jan 2027',
    format: 'Instagram Reel',
    isReel: true,
    visualType: 'D',
    visualTypeLabel: 'VIDEO REEL — ANIMATED G4 #03',
    visualWorld: 'KHAOS UNIVERSE',
    template: 'T7',
    templateName: 'T7 — Video Reel Cover',
    status: 'In Production',
    canvasMode: 'chrome-full',
    artwork: 'artworks/khaos_replicated_16/khaos_repl_03.jpg',
    artworkId: 'G4_REPL_03',
    artworkDims: '896x1200',
    artworkFit: 'xMidYMid slice',
    video: '/campaign/editions/edition_khaos_transmission_01/posts/T01_POST_01_M165.mp4',
    videoPoster: '/campaign/editions/edition_khaos_transmission_01/posts/T01_POST_01_M165_poster.jpg',
    title: 'THE SIGNAL — THE RITUAL STARTS HERE',
    concept: 'First animated announcement — liquid chrome motion introducing KHAOS.',
    creativeDirection: '10s animated Edition G4 #03 circular chrome portal keeping the center pure black. Beat 1: "Something is shifting. Not everything needs to follow the same pattern." Beat 2: "KHAOS — The ritual starts here."',
    onScreenCopy: 'SOMETHING IS SHIFTING.\nNOT EVERYTHING NEEDS TO FOLLOW THE SAME PATTERN.\n\nKHAOS\nTHE RITUAL STARTS HERE.',
    caption: 'Something is shifting. Not everything needs to follow the same pattern.\n\nKHAOS — The ritual starts here.',
    productionNotes: 'Animate circular liquid chrome sculpture (G4 #03) keeping center black/clean for both text reveals. Pair with 40–55Hz sub-bass pulse + sharp metallic transient on KHAOS reveal.',
    cornerTL: ['SIGNAL // 01', 'MAURITIUS · 2027'],
    cornerTR: ['REEL · 00:10', 'STAND BY'],
    scrims: [
      { type: 'radial', cx: 485, cy: 675, r: 300, opacity: 0.72 },
      { type: 'top', height: 190, opacity: 0.5 },
      { type: 'bottom', height: 220, opacity: 0.72 }
    ],
    wordmark: { enabled: true, variant: 'chrome', x: 485, y: 584, width: 390, align: 'center', subline: 'THE RITUAL STARTS HERE.', sublineSize: 14, sublineTracking: 10 },
    displayLines: [],
    displayStyle: { x: 485, y: 646, size: 50, lineHeight: 64, tracking: 4, align: 'center', fill: 'chrome' },
    editorialLines: ['SOMETHING IS SHIFTING.', 'NOT EVERYTHING NEEDS TO FOLLOW', 'THE SAME PATTERN.'],
    editorialStyle: { x: 485, y: 726, size: 15, lineHeight: 26, tracking: 6, align: 'center', weight: 300, color: '#DCE3ED' },
    detailsBlock: { x: 64, y: 1258, align: 'left', items: ['03.01.27  //  INITIAL TRANSMISSION'] },
    footerRight: '▶ 9:16 MOTION',
    crosshairs: [],
    hairlines: [{ x1: 350, y1: 688, x2: 620, y2: 688, opacity: 0.4 }],
    storyboard: [
      { shot: '01', time: '00:00 – 00:03', visual: 'Obsidian black; circular liquid chrome rim catches studio light while center remains blank.', copy: '' },
      { shot: '02', time: '00:03 – 00:06', visual: 'Chrome slowly folds & breathes along outer ring; minimal clean white type fades into black center.', copy: 'SOMETHING IS SHIFTING. NOT EVERYTHING NEEDS TO FOLLOW THE SAME PATTERN.' },
      { shot: '03', time: '00:06 – 00:10', visual: 'Sharp metallic transient hit; chrome stabilizes; KHAOS wordmark + ritual tagline lock in center before hard cut to black.', copy: 'KHAOS — THE RITUAL STARTS HERE.' }
    ],
    audioSpec: 'Low sub-bass pulse (40–55 Hz drone) + sparse metallic transient hit at 00:06 on KHAOS reveal'
  },
  {
    id: '02',
    slug: 'T01_POST_02_THE_MANIFESTO',
    fileStem: 'T01_POST_02',
    phase: '01',
    phaseFull: 'PHASE 1 — AWAKENING & IDENTITY',
    phaseName: 'AWAKENING & IDENTITY',
    publishDate: '7 January 2027',
    timing: '7 Jan 2027',
    format: '4-slide carousel',
    isReel: false,
    isCarousel: true,
    visualType: 'A',
    visualTypeLabel: 'FULL G4 ARTWORK (#07 · 4 SLIDES)',
    visualWorld: 'KHAOS UNIVERSE',
    template: 'T2',
    templateName: 'T2 — Manifesto Carousel',
    status: 'Planned',
    canvasMode: 'chrome-full',
    artwork: 'artworks/khaos_replicated_16/khaos_repl_07.jpg',
    artworkId: 'G4_REPL_07',
    artworkDims: '896x1200',
    artworkFit: 'xMidYMid slice',
    title: 'THE MANIFESTO',
    concept: 'Declare the collective philosophy — breaking predictable formulas.',
    creativeDirection: 'Edition G4 #07 minimalist curving tendril leaves vast pure-black left field across all 4 slides for crisp manifesto lines and four core pillars.',
    onScreenCopy: '01 — WE DO NOT REPEAT. WE DO NOT CONFORM. [SONIC INTEGRITY]\n02 — WE CHALLENGE THE EXPECTED. [FREEDOM OF EXPRESSION]\n03 — RESPECT IS NON-NEGOTIABLE. [RESPECT & CONNECTION]\n04 — WE CREATE OUR OWN SPACE. [CONSTANT EVOLUTION]',
    caption: 'We do not repeat. We do not conform.\n\nNo formulas. No boxes. No compromises. Just a space built around music, freedom and connection.',
    productionNotes: 'Keep typography locked identically across all 4 slides for clean carousel swiping. Export every slide from Live SVG Customizer.',
    cornerTL: ['THE MANIFESTO', 'SLIDE 01 / 04'],
    cornerTR: ['KHAOS ETHOS', 'SWIPE →'],
    scrims: [
      { type: 'left', width: 520, opacity: 0.82, hold: 0.50 },
      { type: 'bottom', height: 240, opacity: 0.74 }
    ],
    wordmark: { enabled: false, variant: 'white', x: 64, y: 1226, width: 165, align: 'left', subline: '' },
    displayLines: ['WE DO NOT', 'REPEAT.', 'WE DO NOT', 'CONFORM.'],
    displayStyle: { x: 64, y: 508, size: 44, lineHeight: 58, tracking: 2, align: 'left', fill: 'white' },
    editorialLines: ['01 // SONIC INTEGRITY'],
    editorialStyle: { x: 64, y: 766, size: 19, lineHeight: 28, tracking: 8.5, align: 'left', weight: 400, color: '#7AE7FF' },
    detailsBlock: { x: 64, y: 1236, align: 'left', items: ['NO FORMULAS. NO BOXES. NO COMPROMISES.', 'KHAOS COLLECTIVE // MAURITIUS'] },
    footerRight: '01 / 04 →',
    crosshairs: [[64, 434], [1016, 1244]],
    hairlines: [{ x1: 64, y1: 724, x2: 350, y2: 724, opacity: 0.45 }],
    slides: [
      { slide: '01', cornerTL: ['THE MANIFESTO', 'SLIDE 01 / 04'], cornerTR: ['KHAOS ETHOS', 'SWIPE →'], displayLines: ['WE DO NOT', 'REPEAT.', 'WE DO NOT', 'CONFORM.'], editorialLines: ['01 // SONIC INTEGRITY'], footerRight: '01 / 04 →' },
      { slide: '02', cornerTL: ['THE MANIFESTO', 'SLIDE 02 / 04'], cornerTR: ['KHAOS ETHOS', 'SWIPE →'], displayLines: ['WE CHALLENGE', 'THE EXPECTED.'], editorialLines: ['02 // FREEDOM OF EXPRESSION'], footerRight: '02 / 04 →' },
      { slide: '03', cornerTL: ['THE MANIFESTO', 'SLIDE 03 / 04'], cornerTR: ['KHAOS ETHOS', 'SWIPE →'], displayLines: ['RESPECT IS', 'NON-NEGOTIABLE.'], editorialLines: ['03 // RESPECT & CONNECTION'], footerRight: '03 / 04 →' },
      { slide: '04', cornerTL: ['THE MANIFESTO', 'SLIDE 04 / 04'], cornerTR: ['KHAOS ETHOS', 'END'], displayLines: ['WE CREATE', 'OUR OWN SPACE.'], editorialLines: ['04 // CONSTANT EVOLUTION'], footerRight: '04 / 04' }
    ]
  },
  {
    id: '03',
    slug: 'T01_POST_03_BRAND_AND_DATE_FLYER',
    fileStem: 'T01_POST_03',
    phase: '01',
    phaseFull: 'PHASE 1 — AWAKENING & IDENTITY',
    phaseName: 'AWAKENING & IDENTITY',
    publishDate: '12 January 2027',
    timing: '12 Jan 2027',
    format: 'Static flyer (4:5)',
    isReel: false,
    visualType: 'A',
    visualTypeLabel: 'FULL G4 ARTWORK (#12 FLYER)',
    visualWorld: 'KHAOS UNIVERSE',
    template: 'T1',
    templateName: 'T1 — Hero Flyer',
    status: 'Planned',
    canvasMode: 'chrome-full',
    artwork: 'artworks/khaos_replicated_16/khaos_repl_12.jpg',
    artworkId: 'G4_REPL_12',
    artworkDims: '896x1200',
    artworkFit: 'xMidYMax slice',
    title: 'BRAND & DATE FLYER — 12.03.27',
    concept: 'Definitive KHAOS flyer anchoring the sound identity and dropping the 12.03.27 date.',
    creativeDirection: 'Edition G4 #12 obsidian chrome ring framing the KHAOS wordmark, tightened sonic signature (FAST · HYPNOTIC · DRIVING · DARK), and the Transmission 01 date drop (12.03.27).',
    onScreenCopy: 'KHAOS\nTECHNO COLLECTIVE · MAURITIUS\n\nFAST · HYPNOTIC · DRIVING · DARK\n\nTRANSMISSION 01 — 12.03.27\nSECRET INDUSTRIAL VENUE · WOLMAR',
    caption: 'KHAOS — Underground Techno Collective, Mauritius.\n\nFast. Hypnotic. Driving. Dark.\n\nTransmission 01 — Friday, 12 March 2027. Secret industrial venue, Wolmar.\nPre-registration link in bio.',
    productionNotes: 'Tightened sonic descriptors (removed duplicate dark/fast words). Open Pre-Registration link in bio when this post goes live.',
    cornerTL: ['TRANSMISSION 01', 'SAVE THE DATE'],
    cornerTR: ['12.03.27', 'WOLMAR · MAURITIUS'],
    scrims: [
      { type: 'radial', cx: 510, cy: 645, r: 320, opacity: 0.78 },
      { type: 'bottom', height: 280, opacity: 0.88, hold: 0.5 }
    ],
    wordmark: { enabled: true, variant: 'chrome', x: 510, y: 516, width: 510, align: 'center', subline: 'TECHNO COLLECTIVE · MAURITIUS', sublineSize: 14, sublineTracking: 11 },
    displayLines: ['12.03.27'],
    displayStyle: { x: 510, y: 742, size: 62, lineHeight: 70, tracking: 8, align: 'center', fill: 'white' },
    editorialLines: ['FAST · HYPNOTIC · DRIVING · DARK', 'TRANSMISSION 01  //  6 ACTS · 8 HOURS'],
    editorialStyle: { x: 510, y: 794, size: 14, lineHeight: 26, tracking: 6.5, align: 'center', weight: 400, color: '#7AE7FF' },
    detailsBlock: { x: 64, y: 1226, align: 'left', items: ['FRIDAY 12 MARCH 2027 · SECRET INDUSTRIAL VENUE, WOLMAR', 'ADVANCE PASSES ONLY · PRE-REGISTRATION IN BIO'] },
    footerRight: 'KHAOS // 03',
    crosshairs: [[510, 444], [510, 864]],
    hairlines: [{ x1: 310, y1: 656, x2: 710, y2: 656, opacity: 0.38 }]
  },
  {
    id: '04',
    slug: 'T01_POST_04_SACRED_DANCEFLOOR',
    fileStem: 'T01_POST_04',
    phase: '01',
    phaseFull: 'PHASE 1 — AWAKENING & IDENTITY',
    phaseName: 'AWAKENING & IDENTITY',
    publishDate: '19 January 2027',
    timing: '19 Jan 2027',
    format: 'Static post (4:5)',
    isReel: false,
    visualType: 'A',
    visualTypeLabel: 'FULL G4 ARTWORK (#06)',
    visualWorld: 'KHAOS UNIVERSE',
    template: 'T1',
    templateName: 'T1 — Hero Statement',
    status: 'Planned',
    canvasMode: 'chrome-full',
    artwork: 'artworks/khaos_replicated_16/khaos_repl_06.jpg',
    artworkId: 'G4_REPL_06',
    artworkDims: '896x1200',
    artworkFit: 'xMidYMax slice',
    title: 'THE SACRED DANCEFLOOR',
    concept: 'Establish the dancefloor rules and safer-space culture before lineup & tickets drop.',
    creativeDirection: 'Edition G4 #06 flowing chrome silk folds paired with a dark lower sanctuary housing the 5 non-negotiable Sacred Dancefloor rules.',
    onScreenCopy: 'THE SACRED DANCEFLOOR.\n\n01 — RESPECT EVERYONE.\n02 — NO HARASSMENT. NO EXCEPTIONS.\n03 — LOOK OUT FOR ONE ANOTHER.\n04 — EXPRESS YOURSELF FREELY.\n05 — BE PRESENT. RESPECT THE SPACE.',
    caption: 'The dancefloor is a sacred space. It belongs to everyone — respect is non-negotiable.',
    productionNotes: 'Do NOT add a blanket no-phone policy unless officially decided. If no-filming is enforced, communicate clearly before ticket purchase.',
    cornerTL: ['HOUSE PROTOCOL', 'THE SACRED FLOOR'],
    cornerTR: ['TRANSMISSION 01', 'NON-NEGOTIABLE'],
    scrims: [
      { type: 'top', height: 420, opacity: 0.9, hold: 0.56 },
      { type: 'bottom', height: 610, opacity: 0.94, hold: 0.7 }
    ],
    wordmark: { enabled: false, variant: 'white', x: 64, y: 1226, width: 160, align: 'left', subline: '' },
    displayLines: ['THE SACRED', 'DANCEFLOOR.'],
    displayStyle: { x: 64, y: 238, size: 54, lineHeight: 68, tracking: 3, align: 'left', fill: 'chrome' },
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
    crosshairs: [[64, 174], [1016, 174]],
    hairlines: [{ x1: 64, y1: 348, x2: 420, y2: 348, opacity: 0.42 }]
  },

  // ================= PHASE 2 — THE 6 PERFORMANCES + FULL LINEUP (POSTS 05–11) =================
  {
    id: '05',
    slug: 'T01_POST_05_DJ_01_ANNOYING_PROPHET_B2B_ACCENT_AIGU',
    fileStem: 'T01_POST_05',
    phase: '02',
    phaseFull: 'PHASE 2 — THE 6 PERFORMANCES',
    phaseName: 'THE 6 PERFORMANCES',
    publishDate: '26 January 2027',
    timing: '26 Jan 2027',
    format: 'Instagram Reel (Collab)',
    isReel: true,
    isArtistPost: true,
    visualType: 'B',
    visualTypeLabel: 'DJ REEL — SYMMETRICAL CHROME FRAME (G4 #01)',
    visualWorld: 'HUMAN EXPERIENCE',
    template: 'T3',
    templateName: 'T3 — DJ Spotlight',
    status: 'Planned',
    canvasMode: 'photo-frame-both',
    artistName: 'Annoying Prophet b2b Accent Aigu',
    artistCountry: '[COUNTRY TO CONFIRM]',
    artistDescriptors: '[MUSICAL DESCRIPTORS TO CONFIRM]',
    photoLabel: '9:16 REEL / ARTIST PHOTO STAGE',
    photoHint: 'ANNOYING PROPHET b2b ACCENT AIGU · 15–25s AUTHENTIC FOOTAGE + AUDIO',
    artwork: 'artworks/khaos_replicated_16/khaos_repl_01.jpg',
    artworkId: 'G4_REPL_01',
    artworkDims: '896x1200',
    artworkFit: 'xMidYMid slice',
    title: 'DJ 01 — ANNOYING PROPHET b2b ACCENT AIGU',
    concept: 'First artist reveal — Annoying Prophet b2b Accent Aigu (launches alongside Early Release passes).',
    creativeDirection: 'Locked Symmetrical G4 #01 Chrome Frame flanking the centered 9:16 Reel / photo stage with standardized KHAOS artist typography.',
    onScreenCopy: 'KHAOS PRESENTS\nAnnoying Prophet b2b Accent Aigu\n[COUNTRY TO CONFIRM] · B2B SET\n[MUSICAL DESCRIPTORS TO CONFIRM]\nCOME EARLY. LEAVE LATE.\n12.03.27 · TRANSMISSION 01',
    caption: '01 / 06 // Annoying Prophet b2b Accent Aigu [COUNTRY TO CONFIRM].\n\nOpening the Transmission 01 lineup — Friday, 12 March 2027, Mauritius.\n\nCome early. Leave late.',
    productionNotes: 'Publish as Instagram Collab inviting both artist handles. Drop real press photo into Live SVG Customizer to export the standardized Reel cover.',
    cornerTL: ['KHAOS PRESENTS', 'ARTIST 01 / 06'],
    cornerTR: ['REEL · 00:20', '12.03.27'],
    scrims: [{ type: 'bottom', height: 520, opacity: 0.92, hold: 0.58 }],
    wordmark: { enabled: false, variant: 'white', x: 540, y: 1226, width: 150, align: 'center', subline: '' },
    artistBadge: '01 / 06  //  B2B SET',
    displayLines: ['ANNOYING PROPHET', 'B2B ACCENT AIGU'],
    displayStyle: { x: 120, y: 922, size: 39, lineHeight: 52, tracking: 2, align: 'left', fill: 'white' },
    editorialLines: ['[COUNTRY TO CONFIRM] · B2B SET', '[MUSICAL DESCRIPTORS TO CONFIRM]'],
    editorialStyle: { x: 120, y: 1044, size: 15, lineHeight: 25, tracking: 4.5, align: 'left', weight: 400, color: '#B4BFCE' },
    detailsBlock: { x: 120, y: 1198, align: 'left', items: ['COME EARLY. LEAVE LATE.', '12.03.27  //  TRANSMISSION 01 · MAURITIUS'] },
    footerRight: '',
    crosshairs: [[120, 804], [960, 804]],
    hairlines: [{ x1: 120, y1: 1128, x2: 960, y2: 1128, opacity: 0.25 }]
  },
  {
    id: '06',
    slug: 'T01_POST_06_DJ_02_MUTECELL_B2B_ALX',
    fileStem: 'T01_POST_06',
    phase: '02',
    phaseFull: 'PHASE 2 — THE 6 PERFORMANCES',
    phaseName: 'THE 6 PERFORMANCES',
    publishDate: '31 January 2027',
    timing: '31 Jan 2027',
    format: 'Instagram Reel (Collab)',
    isReel: true,
    isArtistPost: true,
    visualType: 'B',
    visualTypeLabel: 'DJ REEL — SYMMETRICAL CHROME FRAME (G4 #15)',
    visualWorld: 'HUMAN EXPERIENCE',
    template: 'T3',
    templateName: 'T3 — DJ Spotlight',
    status: 'Planned',
    canvasMode: 'photo-frame-both',
    artistName: 'MUTECELL b2b AL [X]',
    artistCountry: '[COUNTRY TO CONFIRM]',
    artistDescriptors: '[MUSICAL DESCRIPTORS TO CONFIRM]',
    photoLabel: '9:16 REEL / ARTIST PHOTO STAGE',
    photoHint: 'MUTECELL b2b AL [X] · 15–25s AUTHENTIC FOOTAGE + AUDIO',
    artwork: 'artworks/khaos_replicated_16/khaos_repl_15.jpg',
    artworkId: 'G4_REPL_15',
    artworkDims: '896x1200',
    artworkFit: 'xMidYMid slice',
    title: 'DJ 02 — MUTECELL b2b AL [X]',
    concept: 'Second performance reveal — MUTECELL b2b AL [X].',
    creativeDirection: 'Locked Symmetrical G4 #15 Twisted Chrome Ribbon Frame flanking the centered 9:16 Reel stage.',
    onScreenCopy: 'KHAOS PRESENTS\nMUTECELL b2b AL [X]\n[COUNTRY TO CONFIRM] · B2B SET\n[MUSICAL DESCRIPTORS TO CONFIRM]\nCOME EARLY. LEAVE LATE.\n12.03.27 · TRANSMISSION 01',
    caption: '02 / 06 // MUTECELL b2b AL [X] [COUNTRY TO CONFIRM].\n\nPart of the 8-hour sequence at Transmission 01 — 12.03.27, Wolmar.\n\nCome early. Leave late.',
    productionNotes: 'Publish as Instagram Collab inviting both artist handles. Confirm country & descriptors before export.',
    cornerTL: ['KHAOS PRESENTS', 'ARTIST 02 / 06'],
    cornerTR: ['REEL · 00:20', '12.03.27'],
    scrims: [{ type: 'bottom', height: 520, opacity: 0.92, hold: 0.58 }],
    wordmark: { enabled: false, variant: 'white', x: 540, y: 1226, width: 150, align: 'center', subline: '' },
    artistBadge: '02 / 06  //  B2B SET',
    displayLines: ['MUTECELL', 'B2B AL [X]'],
    displayStyle: { x: 120, y: 922, size: 50, lineHeight: 62, tracking: 2.5, align: 'left', fill: 'white' },
    editorialLines: ['[COUNTRY TO CONFIRM] · B2B SET', '[MUSICAL DESCRIPTORS TO CONFIRM]'],
    editorialStyle: { x: 120, y: 1052, size: 15, lineHeight: 25, tracking: 4.5, align: 'left', weight: 400, color: '#B4BFCE' },
    detailsBlock: { x: 120, y: 1198, align: 'left', items: ['COME EARLY. LEAVE LATE.', '12.03.27  //  TRANSMISSION 01 · MAURITIUS'] },
    footerRight: '',
    crosshairs: [[120, 804], [960, 804]],
    hairlines: [{ x1: 120, y1: 1128, x2: 960, y2: 1128, opacity: 0.25 }]
  },
  {
    id: '07',
    slug: 'T01_POST_07_DJ_03_LUCCA_B2B_DOKUS',
    fileStem: 'T01_POST_07',
    phase: '02',
    phaseFull: 'PHASE 2 — THE 6 PERFORMANCES',
    phaseName: 'THE 6 PERFORMANCES',
    publishDate: '5 February 2027',
    timing: '5 Feb 2027',
    format: 'Instagram Reel (Collab)',
    isReel: true,
    isArtistPost: true,
    visualType: 'B',
    visualTypeLabel: 'DJ REEL — SYMMETRICAL CHROME FRAME (G4 #11)',
    visualWorld: 'HUMAN EXPERIENCE',
    template: 'T3',
    templateName: 'T3 — DJ Spotlight',
    status: 'Planned',
    canvasMode: 'photo-frame-both',
    artistName: 'Lucca b2b Dokus',
    artistCountry: '[COUNTRY TO CONFIRM]',
    artistDescriptors: '[MUSICAL DESCRIPTORS TO CONFIRM]',
    photoLabel: '9:16 REEL / ARTIST PHOTO STAGE',
    photoHint: 'LUCCA b2b DOKUS · 15–25s AUTHENTIC FOOTAGE + AUDIO',
    artwork: 'artworks/khaos_replicated_16/khaos_repl_11.jpg',
    artworkId: 'G4_REPL_11',
    artworkDims: '896x1200',
    artworkFit: 'xMidYMid slice',
    title: 'DJ 03 — LUCCA b2b DOKUS',
    concept: 'Third performance reveal — Lucca b2b Dokus.',
    creativeDirection: 'Locked Symmetrical G4 #11 Diagonal Chrome Membrane Frame flanking the centered 9:16 Reel stage.',
    onScreenCopy: 'KHAOS PRESENTS\nLucca b2b Dokus\n[COUNTRY TO CONFIRM] · B2B SET\n[MUSICAL DESCRIPTORS TO CONFIRM]\nCOME EARLY. LEAVE LATE.\n12.03.27 · TRANSMISSION 01',
    caption: '03 / 06 // Lucca b2b Dokus [COUNTRY TO CONFIRM].\n\nTransmission 01 — Friday, 12 March 2027. Secret industrial venue, Wolmar.\n\nCome early. Leave late.',
    productionNotes: 'Confirm Lucca b2b Dokus pairing [B2B TO CONFIRM] + collect press clips, handles & descriptors from both artists.',
    cornerTL: ['KHAOS PRESENTS', 'ARTIST 03 / 06'],
    cornerTR: ['REEL · 00:20', '12.03.27'],
    scrims: [{ type: 'bottom', height: 520, opacity: 0.92, hold: 0.58 }],
    wordmark: { enabled: false, variant: 'white', x: 540, y: 1226, width: 150, align: 'center', subline: '' },
    artistBadge: '03 / 06  //  B2B SET',
    displayLines: ['LUCCA', 'B2B DOKUS'],
    displayStyle: { x: 120, y: 922, size: 54, lineHeight: 64, tracking: 2.5, align: 'left', fill: 'white' },
    editorialLines: ['[COUNTRY TO CONFIRM] · B2B SET', '[MUSICAL DESCRIPTORS TO CONFIRM]'],
    editorialStyle: { x: 120, y: 1052, size: 15, lineHeight: 25, tracking: 4.5, align: 'left', weight: 400, color: '#B4BFCE' },
    detailsBlock: { x: 120, y: 1198, align: 'left', items: ['COME EARLY. LEAVE LATE.', '12.03.27  //  TRANSMISSION 01 · MAURITIUS'] },
    footerRight: '',
    crosshairs: [[120, 804], [960, 804]],
    hairlines: [{ x1: 120, y1: 1128, x2: 960, y2: 1128, opacity: 0.25 }]
  },
  {
    id: '08',
    slug: 'T01_POST_08_DJ_04_FRAKTAL',
    fileStem: 'T01_POST_08',
    phase: '02',
    phaseFull: 'PHASE 2 — THE 6 PERFORMANCES',
    phaseName: 'THE 6 PERFORMANCES',
    publishDate: '10 February 2027',
    timing: '10 Feb 2027',
    format: 'Instagram Reel (Collab)',
    isReel: true,
    isArtistPost: true,
    visualType: 'B',
    visualTypeLabel: 'DJ REEL — SYMMETRICAL CHROME FRAME (G4 #05)',
    visualWorld: 'HUMAN EXPERIENCE',
    template: 'T3',
    templateName: 'T3 — DJ Spotlight',
    status: 'Planned',
    canvasMode: 'photo-frame-both',
    artistName: 'Fraktal',
    artistCountry: '[COUNTRY TO CONFIRM]',
    artistDescriptors: '[MUSICAL DESCRIPTORS TO CONFIRM]',
    photoLabel: '9:16 REEL / ARTIST PHOTO STAGE',
    photoHint: 'FRAKTAL · 15–25s AUTHENTIC FOOTAGE + AUDIO',
    artwork: 'artworks/khaos_replicated_16/khaos_repl_05.jpg',
    artworkId: 'G4_REPL_05',
    artworkDims: '896x1200',
    artworkFit: 'xMidYMid slice',
    title: 'DJ 04 — FRAKTAL',
    concept: 'Fourth performance reveal — Fraktal.',
    creativeDirection: 'Locked Symmetrical G4 #05 Organic Chrome Tunnel Frame flanking the centered 9:16 Reel stage.',
    onScreenCopy: 'KHAOS PRESENTS\nFraktal\n[COUNTRY TO CONFIRM] · ARTIST\n[MUSICAL DESCRIPTORS TO CONFIRM]\nCOME EARLY. LEAVE LATE.\n12.03.27 · TRANSMISSION 01',
    caption: '04 / 06 // Fraktal [COUNTRY TO CONFIRM].\n\nSix performances across eight continuous hours on 12.03.27.\n\nCome early. Leave late.',
    productionNotes: 'Publish as Instagram Collab inviting Fraktal. Confirm country & descriptors before lock.',
    cornerTL: ['KHAOS PRESENTS', 'ARTIST 04 / 06'],
    cornerTR: ['REEL · 00:20', '12.03.27'],
    scrims: [{ type: 'bottom', height: 520, opacity: 0.92, hold: 0.58 }],
    wordmark: { enabled: false, variant: 'white', x: 540, y: 1226, width: 150, align: 'center', subline: '' },
    artistBadge: '04 / 06  //  SOLO SET',
    displayLines: ['FRAKTAL'],
    displayStyle: { x: 120, y: 956, size: 70, lineHeight: 78, tracking: 4, align: 'left', fill: 'white' },
    editorialLines: ['[COUNTRY TO CONFIRM] · ARTIST', '[MUSICAL DESCRIPTORS TO CONFIRM]'],
    editorialStyle: { x: 120, y: 1044, size: 15, lineHeight: 25, tracking: 4.5, align: 'left', weight: 400, color: '#B4BFCE' },
    detailsBlock: { x: 120, y: 1198, align: 'left', items: ['COME EARLY. LEAVE LATE.', '12.03.27  //  TRANSMISSION 01 · MAURITIUS'] },
    footerRight: '',
    crosshairs: [[120, 804], [960, 804]],
    hairlines: [{ x1: 120, y1: 1128, x2: 960, y2: 1128, opacity: 0.25 }]
  },
  {
    id: '09',
    slug: 'T01_POST_09_DJ_05_BLINDED_MIRROR',
    fileStem: 'T01_POST_09',
    phase: '02',
    phaseFull: 'PHASE 2 — THE 6 PERFORMANCES',
    phaseName: 'THE 6 PERFORMANCES',
    publishDate: '15 February 2027',
    timing: '15 Feb 2027',
    format: 'Instagram Reel (Collab)',
    isReel: true,
    isArtistPost: true,
    visualType: 'B',
    visualTypeLabel: 'DJ REEL — SYMMETRICAL CHROME FRAME (G4 #17)',
    visualWorld: 'HUMAN EXPERIENCE',
    template: 'T3',
    templateName: 'T3 — DJ Spotlight',
    status: 'Planned',
    canvasMode: 'photo-frame-both',
    artistName: 'Blinded Mirror',
    artistCountry: '[COUNTRY TO CONFIRM]',
    artistDescriptors: '[MUSICAL DESCRIPTORS TO CONFIRM]',
    photoLabel: '9:16 REEL / ARTIST PHOTO STAGE',
    photoHint: 'BLINDED MIRROR · 15–25s AUTHENTIC FOOTAGE + AUDIO',
    artwork: 'artworks/khaos_replicated_16/khaos_repl_17.jpg',
    artworkId: 'G4_REPL_17',
    artworkDims: '896x1200',
    artworkFit: 'xMidYMid slice',
    title: 'DJ 05 — BLINDED MIRROR',
    concept: 'Fifth performance reveal — Blinded Mirror.',
    creativeDirection: 'Locked Symmetrical G4 #17 Sculpted Liquid Crest Frame flanking the centered 9:16 Reel stage.',
    onScreenCopy: 'KHAOS PRESENTS\nBlinded Mirror\n[COUNTRY TO CONFIRM] · ARTIST\n[MUSICAL DESCRIPTORS TO CONFIRM]\nCOME EARLY. LEAVE LATE.\n12.03.27 · TRANSMISSION 01',
    caption: '05 / 06 // Blinded Mirror [COUNTRY TO CONFIRM].\n\nTransmission 01 — Friday, 12 March 2027, Mauritius.\n\nCome early. Leave late.',
    productionNotes: 'Publish as Instagram Collab inviting Blinded Mirror. Confirm country, track excerpt & descriptors.',
    cornerTL: ['KHAOS PRESENTS', 'ARTIST 05 / 06'],
    cornerTR: ['REEL · 00:20', '12.03.27'],
    scrims: [{ type: 'bottom', height: 520, opacity: 0.92, hold: 0.58 }],
    wordmark: { enabled: false, variant: 'white', x: 540, y: 1226, width: 150, align: 'center', subline: '' },
    artistBadge: '05 / 06  //  SOLO SET',
    displayLines: ['BLINDED', 'MIRROR'],
    displayStyle: { x: 120, y: 922, size: 54, lineHeight: 64, tracking: 3, align: 'left', fill: 'white' },
    editorialLines: ['[COUNTRY TO CONFIRM] · ARTIST', '[MUSICAL DESCRIPTORS TO CONFIRM]'],
    editorialStyle: { x: 120, y: 1052, size: 15, lineHeight: 25, tracking: 4.5, align: 'left', weight: 400, color: '#B4BFCE' },
    detailsBlock: { x: 120, y: 1198, align: 'left', items: ['COME EARLY. LEAVE LATE.', '12.03.27  //  TRANSMISSION 01 · MAURITIUS'] },
    footerRight: '',
    crosshairs: [[120, 804], [960, 804]],
    hairlines: [{ x1: 120, y1: 1128, x2: 960, y2: 1128, opacity: 0.25 }]
  },
  {
    id: '10',
    slug: 'T01_POST_10_DJ_06_DAKATZ_B2B_MATTEO',
    fileStem: 'T01_POST_10',
    phase: '02',
    phaseFull: 'PHASE 2 — THE 6 PERFORMANCES',
    phaseName: 'THE 6 PERFORMANCES',
    publishDate: '20 February 2027',
    timing: '20 Feb 2027',
    format: 'Instagram Reel (Collab)',
    isReel: true,
    isArtistPost: true,
    visualType: 'B',
    visualTypeLabel: 'DJ REEL — SYMMETRICAL CHROME FRAME (G4 #14)',
    visualWorld: 'HUMAN EXPERIENCE',
    template: 'T3',
    templateName: 'T3 — DJ Spotlight',
    status: 'Planned',
    canvasMode: 'photo-frame-both',
    artistName: 'Dakatz b2b Mattéo (Hardware set)',
    artistCountry: '[COUNTRY TO CONFIRM]',
    artistDescriptors: 'LIVE HARDWARE SET · [DESCRIPTORS TO CONFIRM]',
    photoLabel: '9:16 REEL / LIVE HARDWARE B2B STAGE',
    photoHint: 'DAKATZ b2b MATTÉO (HARDWARE SET) · MODULAR / SYNTHS IN ACTION · 15–25s',
    artwork: 'artworks/khaos_replicated_16/khaos_repl_14.jpg',
    artworkId: 'G4_REPL_14',
    artworkDims: '896x1200',
    artworkFit: 'xMidYMid slice',
    title: 'DJ 06 — DAKATZ b2b MATTÉO (HARDWARE SET)',
    concept: 'Sixth and final individual reveal — Dakatz b2b Mattéo (Live Hardware set).',
    creativeDirection: 'Locked Symmetrical G4 #14 Vertical Organic Column Frame flanking real modular/hardware B2B performance footage.',
    onScreenCopy: 'KHAOS PRESENTS\nDakatz b2b Mattéo (Hardware set)\n[COUNTRY TO CONFIRM] · LIVE HARDWARE B2B\n[MUSICAL DESCRIPTORS TO CONFIRM]\nCOME EARLY. LEAVE LATE.\n12.03.27 · TRANSMISSION 01',
    caption: '06 / 06 // Dakatz b2b Mattéo (Hardware set) [COUNTRY TO CONFIRM].\n\nCompleting the Transmission 01 lineup. Friday, 12 March 2027 — Mauritius.\n\nCome early. Leave late.',
    productionNotes: 'Publish as Instagram Collab inviting both artist handles. Feature authentic live hardware gear in action.',
    cornerTL: ['KHAOS PRESENTS', 'ARTIST 06 / 06'],
    cornerTR: ['REEL · 00:22', 'HARDWARE SET'],
    scrims: [{ type: 'bottom', height: 520, opacity: 0.92, hold: 0.58 }],
    wordmark: { enabled: false, variant: 'white', x: 540, y: 1226, width: 150, align: 'center', subline: '' },
    artistBadge: '06 / 06  //  LIVE HARDWARE B2B',
    displayLines: ['DAKATZ B2B', 'MATTÉO'],
    displayStyle: { x: 120, y: 922, size: 52, lineHeight: 62, tracking: 2.5, align: 'left', fill: 'white' },
    editorialLines: ['(HARDWARE SET) · [COUNTRY TO CONFIRM]', '[MUSICAL DESCRIPTORS TO CONFIRM]'],
    editorialStyle: { x: 120, y: 1052, size: 15, lineHeight: 25, tracking: 4.5, align: 'left', weight: 400, color: '#7AE7FF' },
    detailsBlock: { x: 120, y: 1198, align: 'left', items: ['COME EARLY. LEAVE LATE.', '12.03.27  //  TRANSMISSION 01 · MAURITIUS'] },
    footerRight: '',
    crosshairs: [[120, 804], [960, 804]],
    hairlines: [{ x1: 120, y1: 1128, x2: 960, y2: 1128, opacity: 0.25 }]
  },
  {
    id: '11',
    slug: 'T01_POST_11_FULL_LINEUP',
    fileStem: 'T01_POST_11',
    phase: '02',
    phaseFull: 'PHASE 2 — THE 6 PERFORMANCES',
    phaseName: 'THE 6 PERFORMANCES',
    publishDate: '25 February 2027',
    timing: '25 Feb 2027',
    format: 'Static poster (4:5)',
    isReel: false,
    visualType: 'A',
    visualTypeLabel: 'FULL G4 ARTWORK (#19 LINEUP)',
    visualWorld: 'KHAOS UNIVERSE',
    template: 'T4',
    templateName: 'T4 — Full Lineup Poster (6 Acts)',
    status: 'Planned',
    canvasMode: 'chrome-letterbox',
    artwork: 'artworks/khaos_replicated_16/khaos_repl_19.jpg',
    artworkId: 'G4_REPL_19',
    artworkDims: '1376x768',
    artworkFit: 'letterbox-center',
    letterboxX: 64,
    letterboxW: 952,
    letterboxY: 256,
    letterboxH: 312,
    letterboxPar: 'xMidYMid slice',
    title: 'FULL LINEUP REVEAL (6 PERFORMANCES)',
    concept: 'Definitive shareable poster showcasing all 6 Transmission 01 performances in one clean image.',
    creativeDirection: 'Edition G4 #19 liquid chrome wave aligned edge-to-edge above all 6 Transmission 01 performances cleanly stacked in architectural rows.',
    onScreenCopy: 'KHAOS\nTRANSMISSION 01 — THE LINEUP\n\n01 ANNOYING PROPHET b2b ACCENT AIGU\n02 MUTECELL b2b AL [X]\n03 LUCCA b2b DOKUS\n04 FRAKTAL\n05 BLINDED MIRROR\n06 DAKATZ b2b MATTÉO (HARDWARE SET)\n\nSIX PERFORMANCES · EIGHT HOURS · ONE DANCEFLOOR\n12.03.27 · WOLMAR · MAURITIUS',
    caption: 'Six performances. One dancefloor. Eight hours of sound.\n\nTransmission 01 — Friday, 12 March 2027 · Wolmar, Mauritius.\nAdvance passes only via link in bio.',
    productionNotes: 'Primary WhatsApp-shareable event poster. Verify final spelling of all 6 billing lines (including Lucca b2b Dokus confirmation) before publishing.',
    cornerTL: ['TRANSMISSION 01', 'THE LINEUP'],
    cornerTR: ['FRIDAY 12.03.27', 'WOLMAR · MAURITIUS'],
    scrims: [],
    wordmark: { enabled: true, variant: 'chrome', x: 1016, y: 152, width: 256, align: 'right', subline: '' },
    displayLines: ['LINEUP.'],
    displayStyle: { x: 64, y: 194, size: 58, lineHeight: 66, tracking: 3, align: 'left', fill: 'chrome' },
    editorialLines: ['TRANSMISSION 01  //  SIX PERFORMANCES · EIGHT HOURS'],
    editorialStyle: { x: 64, y: 230, size: 14, lineHeight: 22, tracking: 5, align: 'left', weight: 400, color: '#9BA5B5' },
    lineupList: [
      { index: '01', name: 'ANNOYING PROPHET b2b ACCENT AIGU', tag: 'B2B SET' },
      { index: '02', name: 'MUTECELL b2b AL [X]', tag: 'B2B SET' },
      { index: '03', name: 'LUCCA b2b DOKUS', tag: 'B2B SET' },
      { index: '04', name: 'FRAKTAL', tag: 'SOLO SET' },
      { index: '05', name: 'BLINDED MIRROR', tag: 'SOLO SET' },
      { index: '06', name: 'DAKATZ b2b MATTÉO', tag: 'HARDWARE SET' }
    ],
    lineupListY: 604,
    detailsBlock: { x: 64, y: 1218, align: 'left', items: ['ONE DANCEFLOOR · ~150–200 CAPACITY · ADVANCE PASSES ONLY', 'COME EARLY. LEAVE LATE.  //  FRIDAY 12 MARCH 2027'] },
    footerRight: '12.03.27',
    crosshairs: [[64, 256], [1016, 256], [64, 568], [1016, 568]],
    hairlines: [
      { x1: 64, y1: 256, x2: 1016, y2: 256, opacity: 0.35 },
      { x1: 64, y1: 568, x2: 1016, y2: 568, opacity: 0.35 }
    ]
  },

  // ================= PHASE 3 — LOGISTICS, COUNTDOWN & SELL-OUT (POSTS 12–15) =================
  {
    id: '12',
    slug: 'T01_POST_12_ESSENTIAL_GUIDE_AND_DISPATCH',
    fileStem: 'T01_POST_12',
    phase: '03',
    phaseFull: 'PHASE 3 — LOGISTICS, COUNTDOWN & SELL-OUT',
    phaseName: 'LOGISTICS, COUNTDOWN & SELL-OUT',
    publishDate: '2 March 2027',
    timing: '2 Mar 2027',
    format: '5-slide carousel',
    isReel: false,
    isCarousel: true,
    visualType: 'C',
    visualTypeLabel: 'NO CHROME — 5-SLIDE GUIDE & GPS DISPATCH',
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
    title: 'ESSENTIAL GUIDE & LOCATION DISPATCH',
    concept: 'Single high-utility 5-slide briefing covering secret Wolmar GPS dispatch, doors, bar, transport & respect.',
    creativeDirection: 'Zero chrome. Crisp Swiss/Berlin information deck designed for instant mobile readability and high save rate before event week.',
    onScreenCopy: 'SLIDE 01 — LOCATION DISPATCH & ENTRY\nSLIDE 02 — THE ESSENTIALS\nSLIDE 03 — BAR & FOOD\nSLIDE 04 — GETTING THERE (WOLMAR)\nSLIDE 05 — RESPECT THE SPACE',
    caption: 'Everything you need to know before entering Transmission 01.\n\nExact Wolmar GPS coordinates will be sent directly to advance ticket holders via SMS / WhatsApp.',
    productionNotes: 'Fill all [TO CONFIRM] operational items using Batch Fill in the Live SVG Customizer before exporting all 5 slides.',
    cornerTL: ['ESSENTIAL GUIDE', 'SLIDE 01 / 05'],
    cornerTR: ['12.03.27', 'SWIPE →'],
    scrims: [],
    wordmark: { enabled: false, variant: 'white', x: 64, y: 1226, width: 150, align: 'left', subline: '' },
    displayLines: ['ESSENTIAL', 'GUIDE & GPS.'],
    displayStyle: { x: 64, y: 278, size: 64, lineHeight: 78, tracking: 2, align: 'left', fill: 'white' },
    editorialLines: ['KHAOS — TRANSMISSION 01 · LOCATION DISPATCH & PRACTICALS'],
    editorialStyle: { x: 64, y: 422, size: 16, lineHeight: 26, tracking: 5.5, align: 'left', weight: 400, color: '#7AE7FF' },
    techRows: [
      { label: 'LOCATION', value: 'EXACT GPS VIA SMS / WHATSAPP' },
      { label: 'DISPATCH HOUR', value: 'EVENT DAY [HOUR TO CONFIRM]' },
      { label: 'DOORS', value: '22:00 [TO CONFIRM] · 8 HOURS' },
      { label: 'ENTRY', value: 'ADVANCE PASSES ONLY · NO DOOR SALES' }
    ],
    techRowsY: 640,
    detailsBlock: { x: 64, y: 1224, align: 'left', items: ['SWIPE FOR ESSENTIALS, BAR, TRANSPORT & RESPECT →'] },
    footerRight: '01 / 05',
    crosshairs: [[64, 520], [1016, 520]],
    hairlines: [
      { x1: 64, y1: 126, x2: 1016, y2: 126, opacity: 0.28 },
      { x1: 64, y1: 520, x2: 1016, y2: 520, opacity: 0.35 }
    ],
    slides: [
      {
        slide: '01', cornerTL: ['ESSENTIAL GUIDE', 'SLIDE 01 / 05'], cornerTR: ['12.03.27', 'SWIPE →'],
        displayLines: ['ESSENTIAL', 'GUIDE & GPS.'], editorialLines: ['KHAOS — TRANSMISSION 01 · LOCATION DISPATCH & PRACTICALS'],
        techRows: [
          { label: 'LOCATION', value: 'EXACT GPS VIA SMS / WHATSAPP' },
          { label: 'DISPATCH HOUR', value: 'EVENT DAY [HOUR TO CONFIRM]' },
          { label: 'DOORS', value: '22:00 [TO CONFIRM] · 8 HOURS' },
          { label: 'ENTRY', value: 'ADVANCE PASSES ONLY · NO DOOR SALES' }
        ],
        footerRight: '01 / 05'
      },
      {
        slide: '02', cornerTL: ['ESSENTIAL GUIDE', 'SLIDE 02 / 05'], cornerTR: ['12.03.27', 'SWIPE →'],
        displayLines: ['THE', 'ESSENTIALS.'], editorialLines: ['TIMING, AGE & ENTRY PROTOCOL'],
        techRows: [
          { label: 'DATE', value: 'FRIDAY, 12 MARCH 2027' },
          { label: 'DURATION', value: '8 HOURS · 6 PERFORMANCES' },
          { label: 'AGE LIMIT', value: '[AGE REQUIREMENT TO CONFIRM]' },
          { label: 'ENTRY NOTES', value: '[OTHER ENTRY INFO TO CONFIRM]' }
        ],
        footerRight: '02 / 05'
      },
      {
        slide: '03', cornerTL: ['ESSENTIAL GUIDE', 'SLIDE 03 / 05'], cornerTR: ['12.03.27', 'SWIPE →'],
        displayLines: ['BAR &', 'FOOD.'], editorialLines: ['ON-SITE REFRESHMENTS & PAYMENT'],
        techRows: [
          { label: 'BAR', value: '[BAR INFORMATION TO CONFIRM]' },
          { label: 'BYO POLICY', value: '[BYO POLICY TO CONFIRM]' },
          { label: 'FOOD', value: '[FOOD AVAILABILITY TO CONFIRM]' },
          { label: 'PAYMENT', value: '[PAYMENT METHODS TO CONFIRM]' }
        ],
        footerRight: '03 / 05'
      },
      {
        slide: '04', cornerTL: ['ESSENTIAL GUIDE', 'SLIDE 04 / 05'], cornerTR: ['12.03.27', 'SWIPE →'],
        displayLines: ['GETTING', 'THERE.'], editorialLines: ['WOLMAR SECRET LOCATION & TRANSIT'],
        techRows: [
          { label: 'COORDINATES', value: 'DO NOT SHARE PUBLICLY' },
          { label: 'SHUTTLES', value: '[SHUTTLE INFORMATION TO CONFIRM]' },
          { label: 'PARKING', value: '[PARKING INFORMATION TO CONFIRM]' },
          { label: 'ARRIVAL', value: 'COME EARLY. LEAVE LATE.' }
        ],
        footerRight: '04 / 05'
      },
      {
        slide: '05', cornerTL: ['ESSENTIAL GUIDE', 'SLIDE 05 / 05'], cornerTR: ['12.03.27', 'END'],
        displayLines: ['RESPECT', 'THE SPACE.'], editorialLines: ['SACRED DANCEFLOOR & VENUE CARE'],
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
    id: '13',
    slug: 'T01_POST_13_SEVEN_DAYS_TO_GO',
    fileStem: 'T01_POST_13',
    phase: '03',
    phaseFull: 'PHASE 3 — LOGISTICS, COUNTDOWN & SELL-OUT',
    phaseName: 'LOGISTICS, COUNTDOWN & SELL-OUT',
    publishDate: '5 March 2027',
    timing: '5 Mar 2027',
    format: 'Instagram Reel',
    isReel: true,
    visualType: 'D',
    visualTypeLabel: 'VIDEO REEL — 7 DAYS OUT (G4 #16)',
    visualWorld: 'KHAOS UNIVERSE',
    template: 'T7',
    templateName: 'T7 — Video Reel Cover',
    status: 'Planned',
    canvasMode: 'chrome-full',
    artwork: 'artworks/khaos_replicated_16/khaos_repl_16.jpg',
    artworkId: 'G4_REPL_16',
    artworkDims: '896x1200',
    artworkFit: 'xMidYMid slice',
    title: '7 DAYS TO GO',
    concept: 'High-energy T-minus 7 days countdown Reel.',
    creativeDirection: 'Edition G4 #16 sharp upward angular chrome shards paired with bold upper-left 7 DAYS OUT tension lockup.',
    onScreenCopy: '7 DAYS OUT.\nTRANSMISSION 01\n12.03.27\nADVANCE PASSES ONLY.',
    caption: 'One week until the first transmission.\n\nNo door sales. Secure your pass in advance via link in bio.',
    productionNotes: 'Fast, intense 10–14s edit with driving percussion transient cuts. Verify active ticket link in bio.',
    cornerTL: ['COUNTDOWN // T-07', 'ONE WEEK REMAINING'],
    cornerTR: ['REEL · 00:12', '12.03.27'],
    scrims: [
      { type: 'top', height: 480, opacity: 0.9, hold: 0.56 },
      { type: 'bottom', height: 280, opacity: 0.88, hold: 0.5 }
    ],
    wordmark: { enabled: false, variant: 'white', x: 540, y: 1218, width: 170, align: 'center', subline: '' },
    displayLines: ['7 DAYS', 'OUT.'],
    displayStyle: { x: 64, y: 244, size: 88, lineHeight: 98, tracking: 4, align: 'left', fill: 'chrome' },
    editorialLines: ['TRANSMISSION 01 · 12.03.27', 'ADVANCE PASSES ONLY · NO DOOR SALES'],
    editorialStyle: { x: 64, y: 406, size: 17, lineHeight: 28, tracking: 6.5, align: 'left', weight: 400, color: '#E5ECF5' },
    detailsBlock: { x: 64, y: 1252, align: 'left', items: ['ONE WEEK UNTIL THE FIRST TRANSMISSION'] },
    footerRight: '▶ 9:16 REEL',
    crosshairs: [[64, 166], [1016, 166]],
    hairlines: [{ x1: 64, y1: 372, x2: 420, y2: 372, opacity: 0.4 }],
    storyboard: [
      { shot: '01', time: '00:00 – 00:04', visual: 'Fast 6-frame cuts: raw concrete, angular G4 chrome shards, light sweep.', copy: '7 DAYS OUT.' },
      { shot: '02', time: '00:04 – 00:08', visual: 'Rig/soundcheck clip flashes intercut with metallic glint.', copy: 'TRANSMISSION 01 · 12.03.27' },
      { shot: '03', time: '00:08 – 00:12', visual: 'Hard drop to black.', copy: 'ADVANCE PASSES ONLY.' }
    ],
    audioSpec: 'High-pressure 142 BPM peak percussion cuts + industrial rumble crescendo'
  },
  {
    id: '14',
    slug: 'T01_POST_14_FINAL_CALL',
    fileStem: 'T01_POST_14',
    phase: '03',
    phaseFull: 'PHASE 3 — LOGISTICS, COUNTDOWN & SELL-OUT',
    phaseName: 'LOGISTICS, COUNTDOWN & SELL-OUT',
    publishDate: '9 March 2027',
    timing: '9 Mar 2027',
    format: 'Static poster (4:5)',
    isReel: false,
    visualType: 'A',
    visualTypeLabel: 'FULL G4 ARTWORK (#20 FINAL CALL)',
    visualWorld: 'KHAOS UNIVERSE',
    template: 'T1',
    templateName: 'T1 — Hero Statement',
    status: 'Planned',
    canvasMode: 'chrome-letterbox',
    artwork: 'artworks/khaos_replicated_16/khaos_repl_20.jpg',
    artworkId: 'G4_REPL_20',
    artworkDims: '1376x768',
    artworkFit: 'letterbox-center',
    letterboxY: 404,
    letterboxH: 540,
    title: 'FINAL CALL / LAST 50 TICKETS',
    concept: 'Urgent final pass announcement (~72h out).',
    creativeDirection: 'Edition G4 #20 crossed kinetic chrome beams unstretched inside obsidian monument bands. Edit headline to "LAST 50 TICKETS." in Live SVG Customizer once remaining count is verified.',
    onScreenCopy: 'FINAL CALL.\nLIMITED CAPACITY · NO DOOR SALES\nADVANCE PASSES ONLY · 12.03.27',
    caption: 'The final passes are available.\n\nOnce capacity is reached, ticket sales close. Strictly no door sales.',
    productionNotes: 'Only switch headline to "LAST 50 TICKETS." when actual remaining passes match (~50). Real-time sell-out updates go to Stories.',
    cornerTL: ['FINAL PASSES', 'T-MINUS 72H'],
    cornerTR: ['12.03.27', 'NO DOOR SALES'],
    scrims: [],
    wordmark: { enabled: true, variant: 'white', x: 540, y: 1202, width: 224, align: 'center', subline: '' },
    displayLines: ['FINAL CALL.'],
    displayStyle: { x: 540, y: 248, size: 80, lineHeight: 88, tracking: 4, align: 'center', fill: 'chrome' },
    editorialLines: ['LIMITED CAPACITY · NO DOOR SALES · ADVANCE PASSES ONLY'],
    editorialStyle: { x: 540, y: 318, size: 15, lineHeight: 24, tracking: 6.5, align: 'center', weight: 400, color: '#D8E0EC' },
    techRows: [
      { label: 'CAPACITY', value: '~150–200 · ONCE REACHED, SALES CLOSE' },
      { label: 'ACCESS', value: 'ADVANCE PASSES ONLY · LINK IN BIO' },
      { label: 'DATE', value: 'FRIDAY, 12 MARCH 2027 · WOLMAR' }
    ],
    techRowsY: 1022,
    detailsBlock: null,
    footerRight: '12.03.27',
    crosshairs: [[64, 382], [1016, 382], [64, 964], [1016, 964]],
    hairlines: [
      { x1: 64, y1: 382, x2: 1016, y2: 382, opacity: 0.35 },
      { x1: 64, y1: 964, x2: 1016, y2: 964, opacity: 0.35 }
    ]
  },
  {
    id: '15',
    slug: 'T01_POST_15_D_DAY_TONIGHT',
    fileStem: 'T01_POST_15',
    phase: '03',
    phaseFull: 'PHASE 3 — LOGISTICS, COUNTDOWN & SELL-OUT',
    phaseName: 'LOGISTICS, COUNTDOWN & SELL-OUT',
    publishDate: '12 March 2027',
    timing: '12 Mar 2027',
    format: 'Static graphic + Stories',
    isReel: false,
    visualType: 'C',
    visualTypeLabel: 'NO CHROME — D-DAY SLATE',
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
    title: 'D-DAY — TONIGHT.',
    concept: 'Final event-day feed communication backed by 5-step Stories dispatch runsheet.',
    creativeDirection: 'Zero chrome. Stark obsidian event-day typographic monument — immediate clarity for doors, GPS dispatch, and closing ethos.',
    onScreenCopy: 'TONIGHT.\nKHAOS — TRANSMISSION 01\nDOORS OPEN 22:00 [TO CONFIRM]\n12.03.27\n\nCOME WITH OPEN MINDS.\nLEAVE WITH RESONANCE.',
    caption: 'Tonight, we enter the first transmission.\n\nCheck your SMS / WhatsApp for exact Wolmar coordinates. See you on the dancefloor.',
    productionNotes: 'Event-Day Stories Runsheet: Morning (Announcement), Afternoon (Essentials reminder), 18:00 [TO CONFIRM] (Coordinates sent), Evening (Atmosphere glimpse), 22:00 [TO CONFIRM] (Doors open).',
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
      { label: 'DURATION', value: '8 HOURS · 6 PERFORMANCES' }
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
 * 4. STORIES & OPTIONAL SUPPORTING CONTENT (OUTSIDE THE 15 FEED POSTS)
 * ========================================================================== */

const SUPPORTING_CONTENT = [
  { id: 'SUP-A', code: 'A', title: 'VENUE TEASER (WOLMAR)', format: 'Instagram Story / Optional Reel', timing: 'Late Jan / Feb 2027', visualType: 'B', visualTypeLabel: 'STORIES — REAL FOOTAGE', visualWorld: 'HUMAN EXPERIENCE', status: 'Planned', artwork: 'artworks/khaos_replicated_16/khaos_repl_09.jpg', onScreenCopy: 'NOT EVERY SPACE IS MEANT TO BE FOUND.', caption: 'Tight architectural textures, concrete & banyan roots in Wolmar — Stories only so the main feed stays ultra-focused.', creativeDirection: 'Keep venue unrecognizable — shadow, texture, roots only.', productionNotes: 'Zero recognizable external landmarks.' },
  { id: 'SUP-B', code: 'B', title: 'SOUND SELECTION & SOUNDCHECK', format: 'Instagram Story / Optional Reel', timing: 'Feb 2027', visualType: 'B', visualTypeLabel: 'STORIES — REAL FOOTAGE', visualWorld: 'HUMAN EXPERIENCE', status: 'Planned', artwork: 'artworks/khaos_replicated_16/khaos_repl_10.jpg', onScreenCopy: 'SOUND IS NOT BACKGROUND. IT IS THE EXPERIENCE.', caption: '20–30s track excerpt or real mixer/rig calibration clips.', creativeDirection: 'No invented subwoofer or Hz specs unless verified.', productionNotes: 'Authentic audio/prep clips only.' },
  { id: 'SUP-C', code: 'C', title: 'LOAD-IN & PREPARATION', format: 'Instagram Story / Optional Reel', timing: 'Early March 2027', visualType: 'B', visualTypeLabel: 'STORIES — REAL FOOTAGE', visualWorld: 'HUMAN EXPERIENCE', status: 'Planned', artwork: 'artworks/khaos_replicated_16/khaos_repl_04.jpg', onScreenCopy: 'EVERY DETAIL MATTERS.', caption: 'Behind-the-scenes lighting tests, wiring and team preparation.', creativeDirection: 'Monochrome candid vertical documentary clips.', productionNotes: 'Shoot real load-in clips.' },
  { id: 'SUP-D', code: 'D', title: 'COUNTDOWN STORIES (72H / 48H / 24H / TONIGHT)', format: 'Instagram Stories (9:16 Template T8)', timing: '9–12 March 2027', visualType: 'C', visualTypeLabel: 'NO CHROME — EDITORIAL STORIES', visualWorld: 'INFORMATION SYSTEM', status: 'Planned', artwork: '', onScreenCopy: '72H / 48H / 24H / TONIGHT · TRANSMISSION 01 · 12.03.27', caption: 'Direct Link Sticker & ticket-status Stories suite.', creativeDirection: 'Export all 4 presets directly from Master Template T8 in the Live SVG Customizer.', productionNotes: 'Reserve lower-third Link Sticker zone.' },
  { id: 'SUP-E', code: 'E', title: 'PERSONAL ARTIST INVITATIONS', format: 'Instagram Stories', timing: 'Early March 2027', visualType: 'B', visualTypeLabel: 'STORIES — CANDID CLIPS', visualWorld: 'HUMAN EXPERIENCE', status: 'Planned', artwork: 'artworks/khaos_replicated_16/khaos_repl_01.jpg', onScreenCopy: 'THIS ONE IS FOR THE PEOPLE WHO GET IT.', caption: 'Candid 10–15s spoken invites from collective founders and Transmission 01 artists.', creativeDirection: 'Authentic, unscripted studio clips.', productionNotes: 'Keep natural and zero-hype.' }
];

/* ============================================================================
 * 5. EIGHT REUSABLE MASTER TEMPLATES (EDITION G4 ARTWORKS + 6-ACT LINEUP)
 * ========================================================================== */

const MASTER_TEMPLATES = [
  {
    id: 'T1',
    filename: 'T01_Template_T1_Hero_Statement',
    name: 'T1 — Hero Flyer / Brand Statement (G4 #12)',
    aspect: '4:5', width: 1080, height: 1350, visualType: 'A',
    useFor: 'Brand & Date Flyer (Post 03), Sacred Dancefloor (04), Final Call (14)',
    post: {
      id: 'T1', slug: 'T01_Template_T1_Hero_Statement', template: 'T1', templateName: 'T1 — Hero Flyer',
      canvasWidth: 1080, canvasHeight: 1350, canvasMode: 'chrome-full',
      artwork: 'artworks/khaos_replicated_16/khaos_repl_12.jpg', artworkFit: 'xMidYMax slice',
      cornerTL: ['TRANSMISSION 01', 'SAVE THE DATE'], cornerTR: ['12.03.27', 'WOLMAR · MAURITIUS'],
      scrims: [{ type: 'radial', cx: 510, cy: 645, r: 320, opacity: 0.78 }, { type: 'bottom', height: 280, opacity: 0.88, hold: 0.5 }],
      wordmark: { enabled: true, variant: 'chrome', x: 510, y: 516, width: 510, align: 'center', subline: 'TECHNO COLLECTIVE · MAURITIUS', sublineSize: 14, sublineTracking: 11 },
      displayLines: ['12.03.27'],
      displayStyle: { x: 510, y: 742, size: 62, lineHeight: 70, tracking: 8, align: 'center', fill: 'white' },
      editorialLines: ['FAST · HYPNOTIC · DRIVING · DARK', 'TRANSMISSION 01  //  6 ACTS · 8 HOURS'],
      editorialStyle: { x: 510, y: 794, size: 14, lineHeight: 26, tracking: 6.5, align: 'center', weight: 400, color: '#7AE7FF' },
      detailsBlock: { x: 64, y: 1226, align: 'left', items: ['FRIDAY 12 MARCH 2027 · SECRET INDUSTRIAL VENUE, WOLMAR', 'ADVANCE PASSES ONLY · PRE-REGISTRATION IN BIO'] },
      footerRight: '4:5 MASTER',
      crosshairs: [[510, 444], [510, 864]],
      hairlines: [{ x1: 310, y1: 656, x2: 710, y2: 656, opacity: 0.38 }]
    }
  },
  {
    id: 'T2',
    filename: 'T01_Template_T2_Manifesto_Carousel',
    name: 'T2 — Manifesto / Ethos Carousel (G4 #07)',
    aspect: '4:5', width: 1080, height: 1350, visualType: 'A',
    useFor: 'The Manifesto (Post 02 — 4 Slides) & Philosophy Carousels',
    post: {
      id: 'T2', slug: 'T01_Template_T2_Manifesto_Carousel', template: 'T2', templateName: 'T2 — Manifesto Carousel',
      canvasWidth: 1080, canvasHeight: 1350, canvasMode: 'chrome-full',
      artwork: 'artworks/khaos_replicated_16/khaos_repl_07.jpg', artworkFit: 'xMidYMid slice',
      cornerTL: ['THE MANIFESTO', 'SLIDE 01 / 04'], cornerTR: ['KHAOS ETHOS', 'SWIPE →'],
      scrims: [{ type: 'left', width: 520, opacity: 0.82, hold: 0.50 }, { type: 'bottom', height: 240, opacity: 0.74 }],
      wordmark: { enabled: false, variant: 'white', x: 64, y: 1226, width: 160, align: 'left', subline: '' },
      displayLines: ['WE DO NOT', 'REPEAT.', 'WE DO NOT', 'CONFORM.'],
      displayStyle: { x: 64, y: 508, size: 44, lineHeight: 58, tracking: 2, align: 'left', fill: 'white' },
      editorialLines: ['01 // SONIC INTEGRITY'],
      editorialStyle: { x: 64, y: 766, size: 19, lineHeight: 28, tracking: 8.5, align: 'left', weight: 400, color: '#7AE7FF' },
      detailsBlock: { x: 64, y: 1236, align: 'left', items: ['NO FORMULAS. NO BOXES. NO COMPROMISES.', 'KHAOS COLLECTIVE // MAURITIUS'] },
      footerRight: '01 / 04 →',
      crosshairs: [[64, 434], [1016, 1244]],
      hairlines: [{ x1: 64, y1: 724, x2: 350, y2: 724, opacity: 0.45 }]
    }
  },
  {
    id: 'T3',
    filename: 'T01_Template_T3_Artist_Spotlight',
    name: 'T3 — DJ Spotlight (Locked Symmetrical Chrome Frame)',
    aspect: '4:5', width: 1080, height: 1350, visualType: 'B',
    useFor: 'Posts 05–10 (All 6 Acts) — Locked Symmetrical Dual-Side G4 Chrome Frame + Photo Upload',
    post: {
      id: 'T3', slug: 'T01_Template_T3_Artist_Spotlight', template: 'T3', templateName: 'T3 — DJ Spotlight',
      canvasWidth: 1080, canvasHeight: 1350, canvasMode: 'photo-frame-both', isArtistPost: true,
      photoLabel: '9:16 REEL / ARTIST PHOTO STAGE',
      photoHint: 'UPLOAD REAL ARTIST PHOTO IN LIVE CUSTOMIZER → EXPORT PNG',
      artwork: 'artworks/khaos_replicated_16/khaos_repl_01.jpg', artworkFit: 'xMidYMid slice',
      cornerTL: ['KHAOS PRESENTS', 'ARTIST 01 / 06'], cornerTR: ['REEL · 00:20', '12.03.27'],
      scrims: [{ type: 'bottom', height: 520, opacity: 0.92, hold: 0.58 }],
      wordmark: { enabled: false, variant: 'white', x: 540, y: 1226, width: 150, align: 'center', subline: '' },
      artistBadge: '01 / 06  //  B2B SET',
      displayLines: ['ANNOYING PROPHET', 'B2B ACCENT AIGU'],
      displayStyle: { x: 120, y: 922, size: 39, lineHeight: 52, tracking: 2, align: 'left', fill: 'white' },
      editorialLines: ['[COUNTRY TO CONFIRM] · B2B SET', '[MUSICAL DESCRIPTORS TO CONFIRM]'],
      editorialStyle: { x: 120, y: 1044, size: 15, lineHeight: 25, tracking: 4.5, align: 'left', weight: 400, color: '#B4BFCE' },
      detailsBlock: { x: 120, y: 1198, align: 'left', items: ['COME EARLY. LEAVE LATE.', '12.03.27  //  TRANSMISSION 01 · MAURITIUS'] },
      footerRight: '',
      crosshairs: [[120, 804], [960, 804]],
      hairlines: [{ x1: 120, y1: 1128, x2: 960, y2: 1128, opacity: 0.25 }]
    }
  },
  {
    id: 'T4',
    filename: 'T01_Template_T4_Full_Lineup',
    name: 'T4 — Full Lineup Poster (G4 #19 · All 6 Acts)',
    aspect: '4:5', width: 1080, height: 1350, visualType: 'A',
    useFor: 'Full Lineup Reveal (Post 11) — All 6 Transmission 01 Performances',
    post: {
      id: 'T4', slug: 'T01_Template_T4_Full_Lineup', template: 'T4', templateName: 'T4 — Full Lineup Poster',
      canvasWidth: 1080, canvasHeight: 1350, canvasMode: 'chrome-letterbox',
      artwork: 'artworks/khaos_replicated_16/khaos_repl_19.jpg', artworkFit: 'letterbox-center',
      letterboxX: 64, letterboxW: 952, letterboxY: 256, letterboxH: 312, letterboxPar: 'xMidYMid slice',
      cornerTL: ['TRANSMISSION 01', 'THE LINEUP'], cornerTR: ['FRIDAY 12.03.27', 'WOLMAR · MAURITIUS'],
      scrims: [],
      wordmark: { enabled: true, variant: 'chrome', x: 1016, y: 152, width: 256, align: 'right', subline: '' },
      displayLines: ['LINEUP.'],
      displayStyle: { x: 64, y: 194, size: 58, lineHeight: 66, tracking: 3, align: 'left', fill: 'chrome' },
      editorialLines: ['TRANSMISSION 01  //  SIX PERFORMANCES · EIGHT HOURS'],
      editorialStyle: { x: 64, y: 230, size: 14, lineHeight: 22, tracking: 5, align: 'left', weight: 400, color: '#9BA5B5' },
      lineupList: [
        { index: '01', name: 'ANNOYING PROPHET b2b ACCENT AIGU', tag: 'B2B SET' },
        { index: '02', name: 'MUTECELL b2b AL [X]', tag: 'B2B SET' },
        { index: '03', name: 'LUCCA b2b DOKUS', tag: 'B2B SET' },
        { index: '04', name: 'FRAKTAL', tag: 'SOLO SET' },
        { index: '05', name: 'BLINDED MIRROR', tag: 'SOLO SET' },
        { index: '06', name: 'DAKATZ b2b MATTÉO', tag: 'HARDWARE SET' }
      ],
      lineupListY: 604,
      detailsBlock: { x: 64, y: 1218, align: 'left', items: ['ONE DANCEFLOOR · ~150–200 CAPACITY · ADVANCE PASSES ONLY', 'COME EARLY. LEAVE LATE.  //  FRIDAY 12 MARCH 2027'] },
      footerRight: '12.03.27',
      crosshairs: [[64, 256], [1016, 256], [64, 568], [1016, 568]],
      hairlines: [{ x1: 64, y1: 256, x2: 1016, y2: 256, opacity: 0.35 }, { x1: 64, y1: 568, x2: 1016, y2: 568, opacity: 0.35 }]
    }
  },
  {
    id: 'T5',
    filename: 'T01_Template_T5_Venue_Sound',
    name: 'T5 — Clean Standardized Cover (Zero-Chrome Option)',
    aspect: '4:5', width: 1080, height: 1350, visualType: 'B',
    useFor: 'Alternative Full-Bleed Zero-Chrome Cover for DJ Reels, Venue & Soundcheck Stories',
    post: {
      id: 'T5', slug: 'T01_Template_T5_Venue_Sound', template: 'T5', templateName: 'T5 — Clean Standardized Cover',
      canvasWidth: 1080, canvasHeight: 1350, canvasMode: 'photo-clean', isArtistPost: true,
      photoLabel: 'FULL-BLEED 9:16 REEL / PHOTO (ZERO CHROME)',
      photoHint: 'STANDARDIZED TYPOGRAPHIC COVER · UPLOAD PHOTO IN CUSTOMIZER',
      artwork: 'artworks/khaos_replicated_16/khaos_repl_14.jpg', artworkFit: 'xMidYMid slice',
      cornerTL: ['KHAOS PRESENTS', 'ARTIST 05 / 06'], cornerTR: ['REEL · 00:20', '12.03.27'],
      scrims: [{ type: 'bottom', height: 520, opacity: 0.92, hold: 0.58 }],
      wordmark: { enabled: false, variant: 'white', x: 540, y: 1226, width: 150, align: 'center', subline: '' },
      artistBadge: '05 / 06  //  SOLO SET',
      displayLines: ['BLINDED', 'MIRROR'],
      displayStyle: { x: 64, y: 922, size: 54, lineHeight: 64, tracking: 3, align: 'left', fill: 'white' },
      editorialLines: ['[COUNTRY TO CONFIRM] · ARTIST', '[MUSICAL DESCRIPTORS TO CONFIRM]'],
      editorialStyle: { x: 64, y: 1052, size: 15, lineHeight: 25, tracking: 5, align: 'left', weight: 400, color: '#B4BFCE' },
      detailsBlock: { x: 64, y: 1214, align: 'left', items: ['COME EARLY. LEAVE LATE.', '12.03.27  //  TRANSMISSION 01 · MAURITIUS'] },
      footerRight: '▶ REEL COVER',
      crosshairs: [[64, 804], [1016, 804]],
      hairlines: [{ x1: 64, y1: 1138, x2: 1016, y2: 1138, opacity: 0.25 }]
    }
  },
  {
    id: 'T6',
    filename: 'T01_Template_T6_Editorial_Info',
    name: 'T6 — Pure Editorial Info (Zero Chrome)',
    aspect: '4:5', width: 1080, height: 1350, visualType: 'C',
    useFor: 'Essential Guide & GPS Dispatch (Post 12, 5 Slides) & D-Day Tonight (Post 15)',
    post: {
      id: 'T6', slug: 'T01_Template_T6_Editorial_Info', template: 'T6', templateName: 'T6 — Pure Editorial Info',
      canvasWidth: 1080, canvasHeight: 1350, canvasMode: 'editorial-dark', editorialTheme: 'dark',
      artwork: '', artworkFit: '',
      cornerTL: ['INFORMATION SYSTEM', 'NO CHROME'], cornerTR: ['12.03.27', 'WOLMAR · MU'],
      scrims: [],
      wordmark: { enabled: false, variant: 'white', x: 64, y: 1226, width: 150, align: 'left', subline: '' },
      displayLines: ['ESSENTIAL', 'GUIDE & GPS.'],
      displayStyle: { x: 64, y: 278, size: 64, lineHeight: 78, tracking: 2, align: 'left', fill: 'white' },
      editorialLines: ['KHAOS — TRANSMISSION 01 · PRACTICAL INFORMATION'],
      editorialStyle: { x: 64, y: 422, size: 16, lineHeight: 26, tracking: 5.5, align: 'left', weight: 400, color: '#7AE7FF' },
      techRows: [
        { label: '01 // LOCATION', value: 'EXACT GPS VIA SMS / WHATSAPP' },
        { label: '02 // DOORS', value: '22:00 [TO CONFIRM] · 8 HOURS' },
        { label: '03 // ACCESS', value: 'ADVANCE PASSES ONLY · NO DOOR' },
        { label: '04 // LINEUP', value: '6 PERFORMANCES · ONE FLOOR' }
      ],
      techRowsY: 640,
      detailsBlock: { x: 64, y: 1220, align: 'left', items: ['PURE TYPOGRAPHIC SYSTEM — ZERO DECORATIVE CHROME'] },
      footerRight: 'TEMPLATE T6',
      crosshairs: [[64, 520], [1016, 520]],
      hairlines: [{ x1: 64, y1: 126, x2: 1016, y2: 126, opacity: 0.28 }, { x1: 64, y1: 520, x2: 1016, y2: 520, opacity: 0.35 }]
    }
  },
  {
    id: 'T7',
    filename: 'T01_Template_T7_Reel_Cover_9x16',
    name: 'T7 — 9:16 Reel Cover (G4 #03 Portal + Safe Zone)',
    aspect: '9:16', width: 1080, height: 1920, visualType: 'D',
    useFor: 'Vertical 9:16 Reel Covers with 4:5 Profile Grid Safe-Zone Guide (Posts 01 & 13)',
    post: {
      id: 'T7', slug: 'T01_Template_T7_Reel_Cover_9x16', template: 'T7', templateName: 'T7 — 9:16 Reel Cover',
      canvasWidth: 1080, canvasHeight: 1920, canvasMode: 'chrome-full',
      artwork: 'artworks/khaos_replicated_16/khaos_repl_03.jpg', artworkFit: 'xMidYMid slice',
      showSafeZoneGuide: true,
      cornerTL: ['KHAOS // REEL', 'TRANSMISSION 01'], cornerTR: ['9:16 COVER', '12.03.27'],
      scrims: [{ type: 'radial', cx: 485, cy: 960, r: 340, opacity: 0.7 }, { type: 'top', height: 260, opacity: 0.65 }, { type: 'bottom', height: 320, opacity: 0.8 }],
      wordmark: { enabled: true, variant: 'chrome', x: 485, y: 866, width: 410, align: 'center', subline: 'THE RITUAL STARTS HERE.', sublineSize: 15, sublineTracking: 10 },
      displayLines: [],
      displayStyle: { x: 485, y: 928, size: 58, lineHeight: 74, tracking: 4, align: 'center', fill: 'chrome' },
      editorialLines: ['SOMETHING IS SHIFTING.', 'NOT EVERYTHING NEEDS TO FOLLOW THE SAME PATTERN.'],
      editorialStyle: { x: 485, y: 1024, size: 15, lineHeight: 28, tracking: 6, align: 'center', weight: 300, color: '#DCE3ED' },
      detailsBlock: { x: 540, y: 1524, align: 'center', items: ['CENTER 1080×1350 SAFE ZONE PRESERVES IG FEED CROP'] },
      footerRight: '',
      crosshairs: [],
      hairlines: [{ x1: 360, y1: 980, x2: 610, y2: 980, opacity: 0.4 }]
    }
  },
  {
    id: 'T8',
    filename: 'T01_Template_T8_Countdown_Story',
    name: 'T8 — 9:16 Countdown Story Suite',
    aspect: '9:16', width: 1080, height: 1920, visualType: 'C',
    useFor: 'Supporting D (72H / 48H / 24H / TONIGHT) + Event-Day Dispatch Stories',
    post: {
      id: 'T8', slug: 'T01_Template_T8_Countdown_Story', template: 'T8', templateName: 'T8 — 9:16 Countdown Story Suite',
      canvasWidth: 1080, canvasHeight: 1920, canvasMode: 'editorial-dark', editorialTheme: 'dark',
      storyLinkStickerBox: true, artwork: '', artworkFit: '',
      cornerTL: ['KHAOS COLLECTIVE', 'TRANSMISSION 01'], cornerTR: ['FRIDAY 12.03.27', 'WOLMAR · MU'],
      scrims: [],
      wordmark: { enabled: true, variant: 'white', x: 64, y: 1742, width: 190, align: 'left', subline: '' },
      displayLines: ['72 HOURS', 'TO GO.'],
      displayStyle: { x: 64, y: 742, size: 96, lineHeight: 112, tracking: 4, align: 'left', fill: 'white' },
      editorialLines: ['SIX PERFORMANCES · EIGHT HOURS · ONE DANCEFLOOR', 'ADVANCE PASSES ONLY · NO DOOR SALES'],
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
      hairlines: [{ x1: 64, y1: 140, x2: 1016, y2: 140, opacity: 0.25 }, { x1: 64, y1: 590, x2: 1016, y2: 590, opacity: 0.35 }]
    }
  }
];

/* ============================================================================
 * 6. SHARED SVG RENDERER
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
      <stop offset="0%" stop-color="#13161E"/>
      <stop offset="52%" stop-color="#090B10"/>
      <stop offset="100%" stop-color="#040508"/>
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
    if (s.type === 'top') parts.push(`<linearGradient id="${prefix}Scrim${idx}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#000" stop-opacity="${op}"/><stop offset="${holdPct}" stop-color="#000" stop-opacity="${midOp}"/><stop offset="100%" stop-color="#000" stop-opacity="0"/></linearGradient>`);
    else if (s.type === 'bottom') parts.push(`<linearGradient id="${prefix}Scrim${idx}" x1="0" y1="1" x2="0" y2="0"><stop offset="0%" stop-color="#000" stop-opacity="${op}"/><stop offset="${holdPct}" stop-color="#000" stop-opacity="${midOp}"/><stop offset="100%" stop-color="#000" stop-opacity="0"/></linearGradient>`);
    else if (s.type === 'left') parts.push(`<linearGradient id="${prefix}Scrim${idx}" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#000" stop-opacity="${op}"/><stop offset="${holdPct}" stop-color="#000" stop-opacity="${midOp}"/><stop offset="100%" stop-color="#000" stop-opacity="0"/></linearGradient>`);
    else if (s.type === 'right') parts.push(`<linearGradient id="${prefix}Scrim${idx}" x1="1" y1="0" x2="0" y2="0"><stop offset="0%" stop-color="#000" stop-opacity="${op}"/><stop offset="${holdPct}" stop-color="#000" stop-opacity="${midOp}"/><stop offset="100%" stop-color="#000" stop-opacity="0"/></linearGradient>`);
    else if (s.type === 'radial') parts.push(`<radialGradient id="${prefix}Scrim${idx}" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#000" stop-opacity="${op}"/><stop offset="64%" stop-color="#000" stop-opacity="${(op * 0.52).toFixed(2)}"/><stop offset="100%" stop-color="#000" stop-opacity="0"/></radialGradient>`);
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
  const isSymFrame = post.canvasMode === 'photo-frame-both';
  const isCleanPhoto = post.canvasMode === 'photo-clean';
  const bgColor = isLight ? '#EAE8E2' : (post.canvasMode === 'editorial-dark' ? '#050608' : '#000000');
  const inkPrimary = isLight ? '#0C0D10' : '#FFFFFF';
  const inkSecondary = isLight ? '#3B404B' : '#C2CAD6';
  const inkMuted = isLight ? '#636976' : '#8B94A4';
  const lineCol = isLight ? '#181A20' : '#DDE3EC';
  const accentCol = isLight ? '#14171D' : '#7AE7FF';

  const defs = buildGradientDefs(prefix, post.scrims || []);
  const artHref = post.artwork ? `${relRootPrefix}/${post.artwork}` : '';

  let bgLayer = `<rect x="0" y="0" width="${W}" height="${H}" fill="${bgColor}"/>`;

  if (post.canvasMode === 'chrome-full' && artHref) {
    bgLayer += `<g id="layer-artwork"><image href="${escapeXml(artHref)}" x="0" y="0" width="${W}" height="${H}" preserveAspectRatio="${escapeXml(post.artworkFit || 'xMidYMid slice')}"/></g>`;
  } else if (post.canvasMode === 'chrome-letterbox' && artHref) {
    const lx = post.letterboxX ?? 0;
    const lw = post.letterboxW ?? W;
    const ly = post.letterboxY ?? 410;
    const lh = post.letterboxH ?? 530;
    const lPar = post.letterboxPar || 'xMidYMid meet';
    bgLayer += `<g id="layer-artwork">
      <image href="${escapeXml(artHref)}" x="${lx}" y="${ly}" width="${lw}" height="${lh}" preserveAspectRatio="${escapeXml(lPar)}"/>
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

    bgLayer += `
    <g id="layer-chrome-symmetrical-frame">
      <defs>
        <clipPath id="${prefix}LeftWing"><rect x="0" y="0" width="${fw}" height="${H}"/></clipPath>
        <clipPath id="${prefix}RightWing"><rect x="${W - fw}" y="0" width="${fw}" height="${H}"/></clipPath>
      </defs>
      ${artHref ? `
        <image href="${escapeXml(artHref)}" x="${-(W / 2 - fw / 2)}" y="0" width="${W}" height="${H}" preserveAspectRatio="xMidYMid slice" clip-path="url(#${prefix}LeftWing)"/>
        <g clip-path="url(#${prefix}RightWing)">
          <g transform="translate(${W}, 0) scale(-1, 1)">
            <image href="${escapeXml(artHref)}" x="${-(W / 2 - fw / 2)}" y="0" width="${W}" height="${H}" preserveAspectRatio="xMidYMid slice"/>
          </g>
        </g>
      ` : ''}
      <rect x="${winX}" y="${fy}" width="${winW}" height="${winH}" fill="url(#${prefix}PhotoStageGrad)"/>
      <rect x="${winX}" y="${fy}" width="${winW}" height="${winH}" fill="none" stroke="#FFFFFF" stroke-opacity="0.28" stroke-width="1.2"/>
      <g stroke="#FFFFFF" stroke-opacity="0.16" stroke-width="1" fill="none">
        <path d="M ${winX + 44},188 h 20 M ${winX + 44},188 v 20"/>
        <path d="M ${winX + winW - 44},188 h -20 M ${winX + winW - 44},188 v 20"/>
        <path d="M ${winX + 44},768 h 20 M ${winX + 44},768 v -20"/>
        <path d="M ${winX + winW - 44},768 h -20 M ${winX + winW - 44},768 v -20"/>
        <line x1="${cx - 12}" y1="474" x2="${cx + 12}" y2="474"/>
        <line x1="${cx}" y1="462" x2="${cx}" y2="486"/>
      </g>
      <text x="${cx}" y="526" text-anchor="middle" fill="#747E90" font-family="Montserrat, sans-serif" font-weight="500" font-size="13" letter-spacing="4.8">${escapeXml(post.photoLabel || '9:16 REEL / ARTIST PHOTO STAGE')}</text>
      <text x="${cx}" y="554" text-anchor="middle" fill="#4B5464" font-family="Montserrat, sans-serif" font-weight="400" font-size="10.5" letter-spacing="2.8">${escapeXml(post.photoHint || 'SYMMETRICAL G4 CHROME FRAME · UPLOAD ASSET IN CUSTOMIZER')}</text>
    </g>`;
  } else if (isCleanPhoto) {
    const cx = W / 2;
    bgLayer += `
    <g id="layer-photo-clean">
      <rect x="0" y="0" width="${W}" height="${H}" fill="url(#${prefix}PhotoStageGrad)"/>
      <rect x="28" y="28" width="${W - 56}" height="${H - 56}" fill="none" stroke="#FFFFFF" stroke-opacity="0.12" stroke-width="1"/>
      <g stroke="#FFFFFF" stroke-opacity="0.16" stroke-width="1" fill="none">
        <path d="M 64,174 h 20 M 64,174 v 20"/>
        <path d="M ${W - 64},174 h -20 M ${W - 64},174 v 20"/>
        <path d="M 64,768 h 20 M 64,768 v -20"/>
        <path d="M ${W - 64},768 h -20 M ${W - 64},768 v -20"/>
        <line x1="${cx - 12}" y1="470" x2="${cx + 12}" y2="470"/>
        <line x1="${cx}" y1="458" x2="${cx}" y2="482"/>
      </g>
      <text x="${cx}" y="524" text-anchor="middle" fill="#747E90" font-family="Montserrat, sans-serif" font-weight="500" font-size="13.5" letter-spacing="4.8">${escapeXml(post.photoLabel || 'FULL-BLEED 9:16 REEL / ARTIST PHOTO (ZERO CHROME)')}</text>
      <text x="${cx}" y="552" text-anchor="middle" fill="#4B5464" font-family="Montserrat, sans-serif" font-weight="400" font-size="11" letter-spacing="3">${escapeXml(post.photoHint || 'STANDARDIZED TYPOGRAPHIC COVER · UPLOAD ASSET IN CUSTOMIZER')}</text>
    </g>`;
  } else if (post.canvasMode === 'editorial-dark') {
    bgLayer += `<rect x="32" y="32" width="${W - 64}" height="${H - 64}" fill="none" stroke="${lineCol}" stroke-opacity="${isLight ? 0.14 : 0.1}" stroke-width="1"/>`;
  }

  const scrimClipOpen = isSymFrame ? `<g id="layer-scrim" clip-path="url(#${prefix}InnerWinClip)"><defs><clipPath id="${prefix}InnerWinClip"><rect x="76" y="44" width="${W - 152}" height="${H - 88}"/></clipPath></defs>` : '<g id="layer-scrim">';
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

  const hudParts = [];
  for (const l of (post.hairlines || [])) {
    hudParts.push(`<line x1="${l.x1}" y1="${l.y1}" x2="${l.x2}" y2="${l.y2}" stroke="${lineCol}" stroke-opacity="${l.opacity ?? 0.3}" stroke-width="1"/>`);
  }
  for (const [cx, cy] of (post.crosshairs || [])) {
    hudParts.push(`<g stroke="${inkMuted}" stroke-opacity="0.65" stroke-width="1"><line x1="${cx - 8}" y1="${cy}" x2="${cx + 8}" y2="${cy}"/><line x1="${cx}" y1="${cy - 8}" x2="${cx}" y2="${cy + 8}"/></g>`);
  }
  const hudLayer = hudParts.length ? `<g id="layer-hud">${hudParts.join('')}</g>` : '';

  const leftMargin = isSymFrame ? 120 : 64;
  const rightMargin = isSymFrame ? W - 120 : W - 64;
  const topY = isSymFrame ? 96 : 68;
  const tl = post.cornerTL || ['KHAOS', 'TRANSMISSION 01'];
  const tr = post.cornerTR || ['12.03.27', 'MAURITIUS'];
  const cornersLayer = `<g id="layer-micro-corners">
    <text x="${leftMargin}" y="${topY}" text-anchor="start" fill="${inkPrimary}" font-family="Montserrat, sans-serif" font-weight="500" font-size="14" letter-spacing="4.5">${escapeXml(tl[0] || '')}</text>
    <text x="${leftMargin}" y="${topY + 21}" text-anchor="start" fill="${inkMuted}" font-family="Montserrat, sans-serif" font-weight="400" font-size="13" letter-spacing="4.5">${escapeXml(tl[1] || '')}</text>
    <text x="${rightMargin}" y="${topY}" text-anchor="end" fill="${inkSecondary}" font-family="Montserrat, sans-serif" font-weight="500" font-size="14" letter-spacing="4.5">${escapeXml(tr[0] || '')}</text>
    <text x="${rightMargin}" y="${topY + 21}" text-anchor="end" fill="${inkMuted}" font-family="Montserrat, sans-serif" font-weight="400" font-size="13" letter-spacing="4.5">${escapeXml(tr[1] || '')}</text>
  </g>`;

  const wmLayer = post.wordmark?.enabled ? renderWordmarkGroup({ ...post.wordmark, prefix }) : '';

  const badgeGap = Math.round((post.displayStyle?.size || 44) * 0.88) + 24;
  const artistBadgeLayer = post.artistBadge
    ? `<text x="${post.displayStyle?.x || leftMargin}" y="${(post.displayStyle?.y || 922) - badgeGap}" text-anchor="start" fill="#7AE7FF" font-family="Montserrat, sans-serif" font-weight="500" font-size="14" letter-spacing="5">${escapeXml(post.artistBadge)}</text>`
    : '';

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

  let editorialLayer = '';
  if (post.editorialLines?.length && post.editorialStyle) {
    const st = post.editorialStyle;
    const anchor = resolveAnchor(st.align);
    const color = isLight ? '#252932' : (st.color || '#DCE3ED');
    editorialLayer = `<g id="layer-secondary-editorial">${post.editorialLines.map((line, i) =>
      `<text x="${st.x}" y="${st.y + i * st.lineHeight}" text-anchor="${anchor}" fill="${color}" font-family="Montserrat, sans-serif" font-weight="${st.weight ?? 400}" font-size="${st.size}" letter-spacing="${st.tracking ?? 6}">${escapeXml(line)}</text>`
    ).join('')}</g>`;
  }

  // Adaptive 5- or 6-row Lineup List
  let lineupLayer = '';
  if (post.lineupList?.length) {
    const isSix = post.lineupList.length >= 6;
    const baseY = post.lineupListY ?? (isSix ? 604 : 696);
    const rowH = isSix ? 84 : 92;
    const rectH = isSix ? 72 : 78;
    const textOff = isSix ? 44 : 49;
    const nodes = post.lineupList.map((item, idx) => {
      const y = baseY + idx * rowH;
      const isLong = (item.name || '').length > 26;
      const fontSize = isLong ? (isSix ? 21 : 22) : (isSix ? 25 : 27);
      return `
        <rect x="64" y="${y}" width="952" height="${rectH}" fill="#07080C" fill-opacity="0.92" stroke="#2D3340" stroke-width="1"/>
        <text x="88" y="${y + textOff - 2}" text-anchor="start" fill="#7AE7FF" font-family="Montserrat, sans-serif" font-weight="500" font-size="13.5" letter-spacing="4">${escapeXml(item.index)}</text>
        <text x="148" y="${y + textOff}" text-anchor="start" fill="#FFFFFF" font-family="KHAOS Display, sans-serif" font-weight="400" font-size="${fontSize}" letter-spacing="1.5">${escapeXml(item.name)}</text>
        <text x="992" y="${y + textOff - 2}" text-anchor="end" fill="#9AA4B4" font-family="Montserrat, sans-serif" font-weight="400" font-size="11.5" letter-spacing="4">${escapeXml(item.tag || '')}</text>
      `;
    });
    lineupLayer = `<g id="layer-lineup-list">${nodes.join('')}</g>`;
  }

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

  const detNodes = [];
  if (post.detailsBlock?.items?.length) {
    const d = post.detailsBlock;
    const anchor = resolveAnchor(d.align);
    d.items.forEach((line, idx) => {
      detNodes.push(`<text x="${d.x}" y="${d.y + idx * 26}" text-anchor="${anchor}" fill="${inkSecondary}" font-family="Montserrat, sans-serif" font-weight="400" font-size="14" letter-spacing="4">${escapeXml(line)}</text>`);
    });
  }
  if (post.footerRight) {
    detNodes.push(`<text x="${rightMargin}" y="${isSymFrame ? H - 90 : H - 64}" text-anchor="end" fill="${inkMuted}" font-family="Montserrat, sans-serif" font-weight="500" font-size="13" letter-spacing="4">${escapeXml(post.footerRight)}</text>`);
  }
  const detailsLayer = detNodes.length ? `<g id="layer-details">${detNodes.join('')}</g>` : '';

  let guideLayer = '';
  if (post.showSafeZoneGuide && H === 1920) {
    guideLayer += `<g id="layer-safe-zone-guide">
      <rect x="0" y="285" width="1080" height="1350" fill="none" stroke="#7AE7FF" stroke-opacity="0.38" stroke-width="1.5" stroke-dasharray="10 8"/>
      <text x="540" y="314" text-anchor="middle" fill="#7AE7FF" fill-opacity="0.7" font-family="Montserrat, sans-serif" font-weight="500" font-size="12" letter-spacing="5">4:5 IG PROFILE FEED SAFE CROP BOUNDARY (1080 × 1350)</text>
    </g>`;
  }
  if (post.storyLinkStickerBox && H === 1920) {
    guideLayer += `<g id="layer-story-sticker-zone">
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
  const beforeMtime = fs.existsSync(pngPath) ? fs.statSync(pngPath).mtimeMs : 0;
  try {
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
      { stdio: 'pipe', timeout: 45000 }
    );
  } catch (err) {
    // macOS Chrome headless occasionally exits non-zero during teardown AFTER writing the full PNG
    if (fs.existsSync(pngPath)) {
      const st = fs.statSync(pngPath);
      if (st.size > 5000 && st.mtimeMs > beforeMtime) return;
    }
    throw err;
  }
}

/* ============================================================================
 * 7. BUILD ALL 15 POSTS, 8 TEMPLATES, DATA BUNDLES & SYNC STUDIO EDITION
 * ========================================================================== */

function main() {
  const onlyArg = process.argv.find((a) => a.startsWith('--only='));
  const onlySet = onlyArg ? new Set(onlyArg.slice(7).split(',').map((s) => s.trim().toUpperCase()).filter(Boolean)) : null;
  console.log(`Building locked 15-post (5x3) KHAOS — TRANSMISSION 01${onlySet ? ` (render filter: ${[...onlySet].join(',')})` : ''}...`);

  const pyTasks = [];

  for (const post of T01_POSTS) {
    if (onlySet && !onlySet.has(post.id.toUpperCase())) continue;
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
    console.log(`  [POST ${post.id}] ${post.artworkId || 'EDITORIAL'} (${post.canvasMode}) -> ${post.fileStem}.png`);
  }

  if (pyTasks.length) {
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
  }

  for (const tpl of MASTER_TEMPLATES) {
    if (onlySet && !onlySet.has(tpl.id.toUpperCase())) continue;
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

  fs.rmSync(DIRS.tmpHtml, { recursive: true, force: true });

  const campaignConfig = {
    generatedAt: new Date().toISOString(),
    campaign: {
      id: EDITION_ID,
      name: 'KHAOS — TRANSMISSION 01',
      subtitle: '12 March 2027 · Wolmar, Mauritius · Locked 15-Post (5×3) Launch Plan · 6 Performances · Edition G4 Artworks',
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
    `/* Auto-generated by scripts/build_transmission_01_visuals.mjs (Locked 15-Post / 6-Act Edition G4 Plan) */\nwindow.KHAOS_T01_DATA = ${JSON.stringify(campaignConfig, null, 2)};\n`,
    'utf8'
  );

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
      { id: 'A', name: 'A. KHAOS UNIVERSE (EDITION G4 ARTWORKS)', role: 'Curated Edition G4 monochrome liquid chrome sculptures paired with architectural typography.', posts: ['01', '02', '03', '04', '11', '13', '14'] },
      { id: 'B', name: 'B. HUMAN EXPERIENCE (SYMMETRICAL CHROME FRAME)', role: 'All 6 DJ Collab Reels framed symmetrically on both sides by Edition G4 chrome wings + Stories-first venue/prep clips.', posts: ['05', '06', '07', '08', '09', '10', 'SUP-A', 'SUP-B', 'SUP-C', 'SUP-E'] },
      { id: 'C', name: 'C. INFORMATION SYSTEM (ZERO CHROME)', role: 'Minimal, ultra-legible Swiss/Berlin editorial typography for logistics, GPS dispatch & event-day slates.', posts: ['12', '15', 'SUP-D'] }
    ],
    placeholderLegend: [
      { type: 'A', label: 'FULL EDITION G4 ARTWORK', description: 'Curated Edition G4 liquid chrome sculpture dominates the 4:5 canvas with architectural typography.' },
      { type: 'B', label: 'SYMMETRICAL CHROME FRAME (LOCKED)', description: 'Centered 9:16 DJ Reel / artist photo framed symmetrically on both left & right sides by mirrored G4 chrome wings.' },
      { type: 'C', label: 'NO CHROME ARTWORK — CONTENT LED', description: 'Pure Swiss/Berlin typographic grid for Essential Guide, GPS Dispatch & Event Day — zero chrome.' },
      { type: 'D', label: 'VIDEO REEL COVER (G4 MOTION)', description: 'Vertical animated G4 liquid-chrome Reel with clean 4:5 safe-zone profile cover.' }
    ],
    creativeRules: [
      'Locked 15-post (5×3) symmetrical Instagram grid (~1 post every 4–5 days, 3 Jan → 12 Mar).',
      'Use Edition G4 curated liquid-chrome artworks exclusively (zero repeats across all main posts).',
      'All 6 DJ Collab announcements use the locked Symmetrical Dual-Side Chrome Frame (with optional zero-chrome toggle in Customizer).',
      'All 6 performances (10 artists) publish as Instagram Collabs to maximize organic Mauritius reach.',
      'Keep Essential Guide, GPS Dispatch and Event Day (Type C) 100% zero-chrome editorial typography.',
      'Never invent unverified ticket numbers or audio specs — print "LAST 50 TICKETS" only once verified; keep unconfirmed details marked [TO CONFIRM].'
    ],
    templatesSummary: MASTER_TEMPLATES.map((t) => ({
      id: t.id, filename: t.filename, name: t.name, aspect: t.aspect,
      visualType: t.visualType, useFor: t.useFor,
      previewPng: `/transmission01/templates/${t.filename}.png`,
      editableSvg: `/transmission01/templates/${t.filename}.svg`
    })),
    posts: T01_POSTS.map((p) => ({
      id: p.id, title: p.title, phase: p.phaseFull, timing: p.timing, publishDate: p.publishDate,
      format: p.format, isReel: Boolean(p.isReel), isCarousel: Boolean(p.isCarousel), isArtistPost: Boolean(p.isArtistPost),
      visualType: p.visualType, visualTypeLabel: p.visualTypeLabel, visualWorld: p.visualWorld,
      template: p.template, templateName: p.templateName, status: p.status,
      artistName: p.artistName, artistCountry: p.artistCountry, artistDescriptors: p.artistDescriptors,
      artwork: p.artwork ? path.basename(p.artwork) : '',
      artworkTitle: p.artworkId ? `${p.artworkId} (${p.templateName})` : p.templateName,
      video: p.video || '', videoPoster: p.videoPoster || '', fileStem: p.fileStem,
      imageUrl: `/campaign/editions/${EDITION_ID}/posts/${p.fileStem}.jpg`,
      squareUrl: `/campaign/editions/${EDITION_ID}/posts/${p.fileStem}_sq.jpg`,
      pngUrl: `/campaign/editions/${EDITION_ID}/posts/${p.fileStem}.png`,
      editableSvgUrl: `/campaign/editions/${EDITION_ID}/posts/${p.fileStem}.svg`,
      creativeDirection: p.creativeDirection, concept: p.concept, onScreenCopy: p.onScreenCopy,
      caption: p.caption, productionNotes: p.productionNotes,
      placeholderSpec: {
        kind: p.visualType === 'A' ? 'full-artwork' : p.visualType === 'B' ? 'symmetrical-frame' : p.visualType === 'C' ? 'no-artwork' : 'video-reel',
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
      chapter: 'Locked 15-Post (5×3) Launch Plan · 6 Performances · Edition G4 Artworks',
      tagline: 'Annoying Prophet b2b Accent Aigu · MUTECELL b2b AL [X] · Lucca b2b Dokus · Fraktal · Blinded Mirror · Dakatz b2b Mattéo (Hardware set) — 15 rendered posters, locked Symmetrical Chrome Frame DJ Reels & 8 live SVG templates.',
      conceptSummary: 'Lean 15-post (5×3) Instagram feed mockup powered exclusively by Edition G4 curated liquid-chrome artworks, locked Symmetrical Chrome Frame DJ Collab templates for all 6 performances (10 artists), 8 live SVG templates & January launch marketing plan.',
      status: 'ready',
      brand: 'KHAOS',
      isTransmission01: true,
      isRevampedKhaos: false,
      isDynamicGroup: false,
      campaignKind: 'editorial-planner',
      basePath: `/campaign/editions/${EDITION_ID}`,
      lookbookUrl: '/transmission01/overview/',
      postCount: 15,
      supportingCount: 5,
      templateCount: 8,
      createdAt: new Date().toISOString()
    };
    if (idx !== -1) man.editions[idx] = meta;
    else man.editions.unshift(meta);
    fs.writeFileSync(manPath, JSON.stringify(man, null, 2), 'utf8');
  }

  console.log('\n✓ Locked 15-post (5×3) / 6-performance Transmission 01 build complete.');
}

main();
