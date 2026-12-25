// scripts/build_transmission_01.mjs
// Creates and registers the KHAOS — Transmission 01 editorial Instagram campaign edition
// inside the existing RUPTURE Studio campaign system.

import fs from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';

const ROOT = '/Users/alex/.gemini/antigravity/scratch/rupture-studio';
const EDITION_ID = 'edition_khaos_transmission_01';

const EVENT_INFO = {
  collective: 'KHAOS',
  event: 'TRANSMISSION 01',
  date: 'Friday, 12 March 2027',
  dateShort: '12.03.27',
  location: 'Secret industrial venue, Wolmar, Mauritius',
  locationContext: 'Industrial concrete architecture near a large banyan tree in Wolmar (exact details withheld until coordinate dispatch)',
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
  doors: 'Planned for 22:00 (TO CONFIRM)',
  ticketing: 'Advance tickets only, subject to final confirmation',
  conceptualNote: '12 March is Mauritius National Day — used subtly around themes of independence and freedom of expression without patriotic or national celebration.'
};

const VISUAL_WORLDS = [
  {
    id: 'A',
    name: 'A. KHAOS UNIVERSE',
    role: 'Full chrome artwork, abstract sculptures, identity statements, teasers & definitive posters.',
    posts: ['01', '02', '03', '04', '05', '06', '14', '17', '18']
  },
  {
    id: 'B',
    name: 'B. HUMAN EXPERIENCE',
    role: 'Real photography & cinematic footage: artists, venue industrial architecture, sound setup, lights & preparation.',
    posts: ['07', '08', '09', '10', '11', '12', '13', 'SUP-A', 'SUP-B', 'SUP-C', 'SUP-E']
  },
  {
    id: 'C',
    name: 'C. INFORMATION SYSTEM',
    role: 'Minimal, ultra-legible editorial & practical typography led by content — zero decorative chrome.',
    posts: ['15', '16', '19', 'SUP-D']
  }
];

const PLACEHOLDER_LEGEND = [
  {
    type: 'A',
    label: 'FULL KHAOS ARTWORK',
    description: 'Sculptural liquid chrome or folded metallic work dominates 100% of the visual canvas with restrained type.'
  },
  {
    type: 'B',
    label: 'MINIMAL KHAOS ARTWORK ACCENT',
    description: 'Real photo or 9:16 footage fills the main frame; chrome appears beside it only as a subtle corner crop or framing strip.'
  },
  {
    type: 'C',
    label: 'NO CHROME ARTWORK — CONTENT LED',
    description: 'Clean dark editorial layout built purely from typography and practical schedules — zero chrome elements.'
  },
  {
    type: 'D',
    label: 'VIDEO REEL PLACEHOLDER',
    description: 'Vertical 9:16 video motion frame paired with shot-by-shot storyboard, duration, audio brief, and animation notes.'
  }
];

const CREATIVE_RULES = [
  'Do not put the KHAOS logo on every post.',
  'Do not use the same chrome artwork repeatedly as the main visual.',
  'Use full artwork only where it genuinely adds value.',
  'Use minimal artwork accents for artist and content-led announcements.',
  'Let actual footage, artists, architecture and event preparation carry the human experience.',
  'Keep captions short, confident and intentional.',
  'Avoid generic marketing language.',
  'Avoid exaggerated claims about revolutionising the entire Mauritius scene.',
  'Do not invent technical specifications, venue details, artist descriptions or ticket statistics.',
  'Keep all unconfirmed details clearly marked as TO CONFIRM.',
  'Do not create fictional photos of the actual artists or venue.',
  'Preserve the distinction between KHAOS artwork, real-world footage and information graphics.'
];

const MAIN_POSTS = [
  // ================= PHASE 1 — AWAKENING & IDENTITY =================
  {
    id: '01',
    title: 'A NEW FREQUENCY',
    phase: 'PHASE 1 — AWAKENING & IDENTITY',
    phaseWindow: 'Launch: 3 January 2027',
    timing: '3 Jan 2027',
    publishDate: '3 January 2027',
    format: 'Instagram Reel',
    visualType: 'D',
    visualTypeLabel: 'VIDEO REEL PLACEHOLDER',
    visualWorld: 'KHAOS UNIVERSE',
    status: 'In Production',
    artwork: 'RUPTURE_M165_v1.jpg',
    artworkTitle: 'RUPTURE_M165 — Animated Concentric Vortex Portal (9:16 Reel)',
    video: '/campaign/editions/edition_khaos_transmission_01/posts/T01_POST_01_M165.mp4',
    videoPoster: '/campaign/editions/edition_khaos_transmission_01/posts/T01_POST_01_M165_poster.jpg',
    fileStem: 'T01_POST_01',
    creativeDirection: 'A 7–10 second cinematic animation of liquid chrome emerging, folding, shifting and subtly fracturing. Dark background, high contrast and minimal movement. The animation should feel mysterious and deliberate.',
    concept: 'The first signal that something different is coming.',
    onScreenCopy: 'A NEW FREQUENCY.\nMAURITIUS · 2027\nSTAND BY.',
    caption: 'A new chapter begins. Stay tuned.',
    productionNotes: 'Animated 9:16 liquid chrome prototype rendered from RUPTURE_M165 (9.5s @ 30fps, silent H.264). Add sub-bass pulse + 00:06 metallic transient audio before final Ready sign-off. No event information or artist names yet.',
    placeholderSpec: {
      kind: 'video-reel',
      aspect: '9:16',
      headline: '9:16 CINEMATIC MOTION REEL',
      requiredAsset: 'Animated M165 concentric liquid chrome sequence (1080×1920 H.264, obsidian #000000 void, sweeping studio rim lights, subtle surface-tension fractures)',
      chromeUsage: 'Animated RUPTURE_M165 chrome portal — clockwise rim emergence, viscous folding, surgical fractures & safe-zone lockup.',
      duration: '9.5 seconds',
      audioSpec: 'Low sub-bass pulse (40–55 Hz drone) + sparse metallic transient click at 00:06',
      storyboard: [
        { shot: '01', time: '00:00 – 00:03', visual: 'Pure obsidian darkness; hairline silver rim catches emerging liquid mercury ridge.', copy: '' },
        { shot: '02', time: '00:03 – 00:06', visual: 'Slow viscous folding & subtle surface tension fracture in center frame.', copy: 'A NEW FREQUENCY.' },
        { shot: '03', time: '00:06 – 00:10', visual: 'Metal settles into stillness; crisp minimal type locks into safe zone before hard cut.', copy: 'MAURITIUS · 2027 · STAND BY.' }
      ]
    }
  },
  {
    id: '02',
    title: 'BRAND ANCHOR',
    phase: 'PHASE 1 — AWAKENING & IDENTITY',
    phaseWindow: 'Launch: 3 January 2027',
    timing: '5 Jan 2027',
    publishDate: '5 January 2027',
    format: 'Static post',
    visualType: 'A',
    visualTypeLabel: 'FULL KHAOS ARTWORK',
    visualWorld: 'KHAOS UNIVERSE',
    status: 'Planned',
    artwork: 'RUPTURE_M176_v1.jpg',
    artworkTitle: 'RUPTURE_M176 — Brutalist Razor Fin Stack (KHAOS Series 02)',
    fileStem: 'T01_POST_02',
    creativeDirection: 'A strong chrome artwork with the KHAOS wordmark. This is the first definitive brand statement.',
    concept: 'The official introduction of KHAOS.',
    onScreenCopy: 'KHAOS\nUNDERGROUND TECHNO COLLECTIVE\nMAURITIUS · EST. 2026',
    caption: 'Independent. Underground. Open-minded. Welcome to KHAOS.',
    productionNotes: 'The wordmark and artwork must be balanced. Avoid excessive additional text.',
    placeholderSpec: {
      kind: 'full-artwork',
      aspect: '4:5',
      headline: 'FULL KHAOS ARTWORK // DEFINITIVE BRAND ANCHOR',
      requiredAsset: 'High-contrast sculptural brushed titanium / liquid chrome piece leaving clean dark negative space for the KHAOS wordmark.',
      identityRef: 'Use bespoke extended geometric KHAOS wordmark + KHAOS Display / Montserrat Light.',
      chromeUsage: 'Artwork dominates full 1080×1350 frame paired cleanly with primary wordmark lockup.'
    }
  },
  {
    id: '03',
    title: 'CORE ETHOS',
    phase: 'PHASE 1 — AWAKENING & IDENTITY',
    phaseWindow: 'Launch: 3 January 2027',
    timing: '8 Jan 2027',
    publishDate: '8 January 2027',
    format: '4-slide carousel',
    visualType: 'A',
    visualTypeLabel: 'FULL KHAOS ARTWORK',
    visualWorld: 'KHAOS UNIVERSE',
    status: 'Planned',
    artwork: 'RUPTURE_M173_v1.jpg',
    artworkTitle: 'RUPTURE_M173 — Split Chrome Eclipse (KHAOS Series 02)',
    fileStem: 'T01_POST_03',
    creativeDirection: 'Full KHAOS artwork used consistently across the slides with minimal, impactful editorial typography anchored to the four pillars.',
    concept: 'Communicate the collective\'s philosophy and values.',
    onScreenCopy: '01 — WE DO NOT REPEAT. [SONIC INTEGRITY]\n02 — WE DO NOT CONFORM. [FREEDOM OF EXPRESSION]\n03 — WE CHALLENGE THE EXPECTED. [RESPECT & CONNECTION]\n04 — WE CREATE OUR OWN SPACE. [CONSTANT EVOLUTION]',
    caption: 'No formulas. No boxes. No compromises. Just a space built around music, freedom and connection.',
    productionNotes: 'Create a consistent visual language across all four slides. Keep typography minimal and impactful.',
    placeholderSpec: {
      kind: 'full-artwork',
      aspect: '4:5',
      headline: '4-SLIDE CAROUSEL // FULL KHAOS ARTWORK CONTINUITY',
      requiredAsset: 'Cohesive liquid chrome form (or continuous panorama/detail crop across 4 slides) with centered dark sanctuary for crisp white manifesto statements.',
      identityRef: 'Monochrome silver/obsidian palette — no KHAOS logo repetition required across inner slides.',
      slides: [
        { slide: '01', headline: '01 — WE DO NOT REPEAT.', pillar: 'PILLAR 01 — SONIC INTEGRITY' },
        { slide: '02', headline: '02 — WE DO NOT CONFORM.', pillar: 'PILLAR 02 — FREEDOM OF EXPRESSION' },
        { slide: '03', headline: '03 — WE CHALLENGE THE EXPECTED.', pillar: 'PILLAR 03 — RESPECT & CONNECTION' },
        { slide: '04', headline: '04 — WE CREATE OUR OWN SPACE.', pillar: 'PILLAR 04 — CONSTANT EVOLUTION' }
      ]
    }
  },
  {
    id: '04',
    title: 'DATE DROP',
    phase: 'PHASE 1 — AWAKENING & IDENTITY',
    phaseWindow: 'Launch: 3 January 2027',
    timing: '11 Jan 2027',
    publishDate: '11 January 2027',
    format: 'Instagram Reel',
    visualType: 'D',
    visualTypeLabel: 'VIDEO REEL PLACEHOLDER',
    visualWorld: 'KHAOS UNIVERSE',
    status: 'Planned',
    artwork: '',
    artworkTitle: 'Metallic Movement & Industrial Forms Reel (9:16)',
    fileStem: 'T01_POST_04',
    creativeDirection: 'A short, dramatic animation combining metallic movement, abstract industrial forms and typography.',
    concept: 'Reveal the date of the first KHAOS event.',
    onScreenCopy: '12.03.27\nINDEPENDENCE DAY · MAURITIUS\nSAVE THE DATE\nKHAOS — TRANSMISSION 01\n\nOptional: INDEPENDENCE. IN ITS OWN FREQUENCY.',
    caption: 'A different kind of Independence Day gathering.\n\nFriday, 12 March 2027. Keep the date free.',
    productionNotes: 'Do not use generic flags or patriotic visuals. Focus on freedom, independence and the KHAOS identity.',
    placeholderSpec: {
      kind: 'video-reel',
      aspect: '9:16',
      headline: '9:16 DATE ANNOUNCEMENT REEL',
      requiredAsset: 'Kinetic dark metal / architectural shadow animation revealing 12.03.27 cleanly — zero national flags or patriotic clichés.',
      chromeUsage: 'Animated dark industrial steel + moving liquid-chrome reflection cuts.',
      duration: '10–14 seconds',
      audioSpec: 'Driving filtered techno kick intro building into dry metallic percussion hit on date reveal',
      storyboard: [
        { shot: '01', time: '00:00 – 00:04', visual: 'Dark concrete & brushed steel shadows sweeping fast across frame.', copy: 'INDEPENDENCE. IN ITS OWN FREQUENCY.' },
        { shot: '02', time: '00:04 – 00:08', visual: 'Hard kinetic cut as liquid mercury ring snaps tight into stillness.', copy: '12.03.27 · INDEPENDENCE DAY · MAURITIUS' },
        { shot: '03', time: '00:08 – 00:14', visual: 'Clean pitch-black hold with razor hairline brackets.', copy: 'SAVE THE DATE · KHAOS — TRANSMISSION 01' }
      ]
    }
  },
  {
    id: '05',
    title: 'EVENT CONCEPT',
    phase: 'PHASE 1 — AWAKENING & IDENTITY',
    phaseWindow: 'Launch: 3 January 2027',
    timing: '15 Jan 2027',
    publishDate: '15 January 2027',
    format: 'Instagram Reel',
    visualType: 'D',
    visualTypeLabel: 'VIDEO REEL PLACEHOLDER',
    visualWorld: 'KHAOS UNIVERSE',
    status: 'Planned',
    artwork: '',
    artworkTitle: 'Audiovisual Identity Film Placeholder (9:16)',
    fileStem: 'T01_POST_05',
    creativeDirection: 'Create an audiovisual identity film using liquid chrome animation, industrial textures, architectural details, moving light and atmospheric sound design. More substantial than the first teaser.',
    concept: 'Introduce the first KHAOS gathering and its scale.',
    onScreenCopy: 'TRANSMISSION 01\n5 PERFORMANCES\n8 HOURS OF SOUND\nONE DANCEFLOOR\n12.03.27',
    caption: 'Five performances. Eight hours of sound. One carefully curated space.\n\nThe first KHAOS gathering.',
    productionNotes: 'Do not use generic stock footage pretending to be the actual venue or event. Use abstract visuals and original animation.',
    placeholderSpec: {
      kind: 'video-reel',
      aspect: '9:16',
      headline: '9:16 AUDIOVISUAL IDENTITY FILM',
      requiredAsset: 'Original animation mixing fluid liquid chrome forms, real raw concrete micro-textures, cold directional light beams and atmospheric motion. Zero fake venue stock footage.',
      chromeUsage: 'Animated liquid chrome weaves alongside real industrial textures as the visual spine.',
      duration: '15–22 seconds',
      audioSpec: 'Original 138–142 BPM hypnotic modular groove stem with wide sub-bass sweep and cavernous industrial reverb',
      storyboard: [
        { shot: '01', time: '00:00 – 00:05', visual: 'Abstract raw concrete texture swept by cold narrow slit light.', copy: 'TRANSMISSION 01' },
        { shot: '02', time: '00:05 – 00:12', visual: 'Original liquid chrome sequence pulsing tightly to sub-bass tempo.', copy: '5 PERFORMANCES · 8 HOURS OF SOUND' },
        { shot: '03', time: '00:12 – 00:17', visual: 'Intercut geometric light shafts and dark silhouettes without faces.', copy: 'ONE DANCEFLOOR' },
        { shot: '04', time: '00:17 – 00:22', visual: 'Crisp black end-slate lockup.', copy: '12.03.27' }
      ]
    }
  },

  // ================= PHASE 2 — CULTURE & ENVIRONMENT =================
  {
    id: '06',
    title: 'THE DANCEFLOOR CODE',
    phase: 'PHASE 2 — CULTURE & ENVIRONMENT',
    phaseWindow: '18–31 January 2027',
    timing: '19 Jan 2027',
    publishDate: '19 January 2027',
    format: 'Static post or carousel',
    visualType: 'A',
    visualTypeLabel: 'FULL KHAOS ARTWORK',
    visualWorld: 'KHAOS UNIVERSE',
    status: 'Planned',
    artwork: 'RUPTURE_M165_v1.jpg',
    artworkTitle: 'RUPTURE_M165 — Dark Concentric Vortex Portal',
    fileStem: 'T01_POST_06',
    creativeDirection: 'Symmetrical obsidian vortex portal in liquid chrome framing the five non-negotiable dancefloor principles cleanly in white/silver uppercase type.',
    concept: 'Communicate the culture and expectations of the dancefloor.',
    onScreenCopy: 'THE DANCEFLOOR CODE.\n\n01 — RESPECT EVERYONE.\n02 — NO HARASSMENT. NO EXCEPTIONS.\n03 — LOOK OUT FOR ONE ANOTHER.\n04 — EXPRESS YOURSELF FREELY.\n05 — BE PRESENT. RESPECT THE SPACE.',
    caption: 'The dancefloor belongs to everyone. Respect is non-negotiable.',
    productionNotes: 'Do not introduce a blanket no-phone policy unless this has been officially decided. If there is a no-filming policy, communicate it clearly before ticket purchase.',
    placeholderSpec: {
      kind: 'full-artwork',
      aspect: '4:5',
      headline: 'FULL KHAOS ARTWORK // DANCEFLOOR CODE STATEMENT',
      requiredAsset: 'Centred dark obsidian aperture ringed by fluid silver chrome — zero distractions behind numbered rules 01–05.',
      identityRef: 'Ensure high legibility at mobile feed size. Confirm filming/phone policy before adding any camera rule.'
    }
  },
  {
    id: '07',
    title: 'VENUE TEASER',
    phase: 'PHASE 2 — CULTURE & ENVIRONMENT',
    phaseWindow: '18–31 January 2027',
    timing: '23 Jan 2027',
    publishDate: '23 January 2027',
    format: 'Instagram Reel or static post',
    visualType: 'B',
    visualTypeLabel: 'MINIMAL KHAOS ARTWORK ACCENT',
    visualWorld: 'HUMAN EXPERIENCE',
    status: 'Planned',
    artwork: 'RUPTURE_M185_v1.jpg',
    artworkTitle: 'RUPTURE_M185 — Minimalist Spine Accent Detail Only',
    fileStem: 'T01_POST_07',
    creativeDirection: 'Use actual venue photographs as reference material. Extract the architectural silhouette, concrete textures, cylindrical forms, tree roots, shadows and industrial details. Combine carefully with the KHAOS visual language without revealing the exact location.',
    concept: 'Reveal the atmosphere of the location without disclosing the exact venue.',
    onScreenCopy: 'NOT EVERY SPACE IS MEANT TO BE FOUND.\nA HIDDEN STRUCTURE.\nA DIFFERENT FREQUENCY.\nLOCATION: WOLMAR · MAURITIUS',
    caption: 'Hidden in plain sight. A place where nature and industrial architecture meet.\n\nThe coordinates will come later.',
    productionNotes: 'Secret industrial venue in Wolmar, Mauritius, near a large banyan tree. Keep the location mysterious. Do not invent architectural or historical details.',
    placeholderSpec: {
      kind: 'minimal-accent',
      aspect: '4:5',
      headline: 'REAL VENUE PHOTOGRAPHY / SHADOWS PLACEHOLDER',
      requiredAsset: 'Real cropped details from the Wolmar site: weathered concrete surfaces, cylindrical industrial structural elements, banyan roots entangled in shadow — framed close so the exact site remains unrecognizable.',
      accentNote: 'KHAOS chrome appears strictly as a thin corner crop or edge strip beside the raw photography — never covering the architectural detail.',
      accentPosition: 'right'
    }
  },
  {
    id: '08',
    title: 'SOUND IS THE EXPERIENCE',
    phase: 'PHASE 2 — CULTURE & ENVIRONMENT',
    phaseWindow: '18–31 January 2027',
    timing: '29 Jan 2027',
    publishDate: '29 January 2027',
    format: 'Reel or static editorial post',
    visualType: 'B',
    visualTypeLabel: 'MINIMAL KHAOS ARTWORK ACCENT',
    visualWorld: 'HUMAN EXPERIENCE',
    status: 'Planned',
    artwork: 'RUPTURE_M179_v1.jpg',
    artworkTitle: 'RUPTURE_M179 — Subtle Chrome Fold Edge Accent',
    fileStem: 'T01_POST_08',
    creativeDirection: 'Authentic close-up footage/stills of sound-system setup, mixer hardware, cables, calibration or soundcheck paired cleanly with a restrained chrome accent border.',
    concept: 'Communicate that sound is central to the experience.',
    onScreenCopy: 'SOUND IS NOT BACKGROUND.\nIT\'S THE EXPERIENCE.\nBUILT AROUND THE MUSIC.',
    caption: 'Every detail matters. The sound, the space, the atmosphere.\n\nWe\'re building the night around the music.',
    productionNotes: 'Use actual sound-system footage, equipment, soundcheck or technical preparation if available. Do not advertise specific subwoofer sizes, frequency response, acoustic specifications or custom equipment unless verified with the sound provider.',
    placeholderSpec: {
      kind: 'minimal-accent',
      aspect: '4:5',
      headline: 'SOUND HARDWARE / SOUNDCHECK FOOTAGE PLACEHOLDER',
      requiredAsset: 'Real monochrome photography or short Reel clip of speaker grilles, mixer rotary knobs, cabling, acoustic tuning or soundcheck preparation. Avoid unverified technical specs.',
      accentNote: 'Thin KHAOS chrome fold preview sits purely in the side trim/frame border for visual continuity.',
      accentPosition: 'left'
    }
  },

  // ================= PHASE 3 — THE ARTISTS =================
  {
    id: '09',
    title: 'ARTIST ANNOUNCEMENT 01 — ANNOYING PROPHET b2b ACCENT AIGU',
    phase: 'PHASE 3 — THE ARTISTS',
    phaseWindow: '2–28 February 2027',
    timing: '2 Feb 2027',
    publishDate: '2 February 2027',
    format: 'Instagram Reel',
    visualType: 'B',
    visualTypeLabel: 'MINIMAL KHAOS ARTWORK ACCENT',
    visualWorld: 'HUMAN EXPERIENCE',
    status: 'Planned',
    artistName: 'Annoying Prophet b2b Accent Aigu',
    artistCountry: '[COUNTRY TO CONFIRM]',
    artistDescriptors: '[MUSICAL DESCRIPTORS TO CONFIRM]',
    artwork: 'RUPTURE_M172_v1.jpg',
    artworkTitle: 'RUPTURE_M172 — Corner Chrome Helix Accent Only',
    fileStem: 'T01_POST_09',
    creativeDirection: 'Introduce Annoying Prophet b2b Accent Aigu through authentic studio/live DJ performance footage, strong 15–25s audio section reflecting their actual back-to-back musical identity, and consistent artist Reel template.',
    concept: 'First performance reveal — Annoying Prophet b2b Accent Aigu.',
    onScreenCopy: 'KHAOS PRESENTS\nAnnoying Prophet b2b Accent Aigu\n[COUNTRY] · B2B SET\n[MUSICAL DESCRIPTORS TO CONFIRM]\nCOME EARLY. LEAVE LATE.\n12.03.27 · TRANSMISSION 01',
    caption: '01 // Annoying Prophet b2b Accent Aigu [COUNTRY TO CONFIRM].\n\nOpening the artist series for the first KHAOS transmission on Friday, 12 March 2027.\n\nCome early. Leave late.',
    productionNotes: '15–25 second vertical 9:16 Reel. Use real footage provided by Annoying Prophet & Accent Aigu (zero AI-generated DJ visuals). Confirm country tag and verify final musical descriptors against artist tracks.',
    placeholderSpec: {
      kind: 'minimal-accent',
      aspect: '9:16',
      headline: '9:16 PERFORMANCE FOOTAGE PLACEHOLDER // Annoying Prophet b2b Accent Aigu',
      requiredAsset: 'Authentic vertical video clips of Annoying Prophet & Accent Aigu performing/in studio paired with an excerpt of their own set/production (15–25s). No generic AI or stock nightclub clips.',
      accentNote: 'Small KHAOS chrome detail appears only as a subtle bottom-right corner badge or vertical trim strip beside the footage.',
      accentPosition: 'right',
      duration: '15–25 seconds',
      audioSpec: 'Original track or live recorded b2b excerpt by Annoying Prophet & Accent Aigu [AUDIO TO CONFIRM]'
    }
  },
  {
    id: '10',
    title: 'ARTIST ANNOUNCEMENT 02 — MUTECELL b2b AL [X]',
    phase: 'PHASE 3 — THE ARTISTS',
    phaseWindow: '2–28 February 2027',
    timing: '7 Feb 2027',
    publishDate: '7 February 2027',
    format: 'Instagram Reel',
    visualType: 'B',
    visualTypeLabel: 'MINIMAL KHAOS ARTWORK ACCENT',
    visualWorld: 'HUMAN EXPERIENCE',
    status: 'Planned',
    artistName: 'MUTECELL b2b AL [X]',
    artistCountry: '[COUNTRY TO CONFIRM]',
    artistDescriptors: '[MUSICAL DESCRIPTORS TO CONFIRM]',
    artwork: 'RUPTURE_M175_v1.jpg',
    artworkTitle: 'RUPTURE_M175 — Subtle Droplet Chain Corner Accent',
    fileStem: 'T01_POST_10',
    creativeDirection: 'Use the exact same editing template structure while adapting pacing, visual grading, and audio stem to MUTECELL b2b AL [X]\'s authentic footage.',
    concept: 'Second performance reveal — MUTECELL b2b AL [X].',
    onScreenCopy: 'KHAOS PRESENTS\nMUTECELL b2b AL [X]\n[COUNTRY] · B2B SET\n[MUSICAL DESCRIPTORS TO CONFIRM]\nCOME EARLY. LEAVE LATE.\n12.03.27 · TRANSMISSION 01',
    caption: '02 // MUTECELL b2b AL [X] [COUNTRY TO CONFIRM].\n\nPart of the 8-hour sequence at Transmission 01 — 12.03.27, Wolmar, Mauritius.\n\nCome early. Leave late.',
    productionNotes: '15–25 second vertical 9:16 Reel. Confirm artist country & musical descriptors before publishing. Keep chrome accent minimal along side/corner.',
    placeholderSpec: {
      kind: 'minimal-accent',
      aspect: '9:16',
      headline: '9:16 PERFORMANCE FOOTAGE PLACEHOLDER // MUTECELL b2b AL [X]',
      requiredAsset: 'Real performance/studio footage of MUTECELL & AL [X] (15–25s). Adapt cut timing to their sound profile once confirmed.',
      accentNote: 'KHAOS Identity Accent stays restricted to a crisp edge crop or subtle lower-corner metallic framing detail.',
      accentPosition: 'right',
      duration: '15–25 seconds',
      audioSpec: 'Selected excerpt by MUTECELL & AL [X] [AUDIO & DESCRIPTORS TO CONFIRM]'
    }
  },
  {
    id: '11',
    title: 'ARTIST ANNOUNCEMENT 03 — LUCCA',
    phase: 'PHASE 3 — THE ARTISTS',
    phaseWindow: '2–28 February 2027',
    timing: '12 Feb 2027',
    publishDate: '12 February 2027',
    format: 'Instagram Reel',
    visualType: 'B',
    visualTypeLabel: 'MINIMAL KHAOS ARTWORK ACCENT',
    visualWorld: 'HUMAN EXPERIENCE',
    status: 'Planned',
    artistName: 'Lucca',
    artistCountry: '[COUNTRY TO CONFIRM]',
    artistDescriptors: '[MUSICAL DESCRIPTORS TO CONFIRM]',
    artwork: 'RUPTURE_M156_v1.jpg',
    artworkTitle: 'RUPTURE_M156 — Minimal Liquid Spiral Side Accent',
    fileStem: 'T01_POST_11',
    creativeDirection: 'Consistent artist series structure — distinct atmosphere, footage and musical character matching Lucca while keeping campaign cohesion.',
    concept: 'Third performance reveal — Lucca.',
    onScreenCopy: 'KHAOS PRESENTS\nLucca\n[COUNTRY] · ARTIST\n[MUSICAL DESCRIPTORS TO CONFIRM]\nCOME EARLY. LEAVE LATE.\n12.03.27 · TRANSMISSION 01',
    caption: '03 // Lucca [COUNTRY TO CONFIRM].\n\nTransmission 01 — Friday, 12 March 2027. Secret industrial venue, Wolmar.\n\nCome early. Leave late.',
    productionNotes: '15–25 second vertical 9:16 Reel. Confirm Lucca press footage, origin country and musical descriptors.',
    placeholderSpec: {
      kind: 'minimal-accent',
      aspect: '9:16',
      headline: '9:16 ARTIST FOOTAGE PLACEHOLDER // Lucca',
      requiredAsset: 'Real performance, modular hardware or studio portrait footage of Lucca (15–25s).',
      accentNote: 'Small KHAOS chrome accent strip positioned alongside main footage — zero full-screen graphic obstruction.',
      accentPosition: 'left',
      duration: '15–25 seconds',
      audioSpec: 'Original set/track stem from Lucca [TO CONFIRM]'
    }
  },
  {
    id: '12',
    title: 'ARTIST ANNOUNCEMENT 04 — FRAKTAL',
    phase: 'PHASE 3 — THE ARTISTS',
    phaseWindow: '2–28 February 2027',
    timing: '17 Feb 2027',
    publishDate: '17 February 2027',
    format: 'Instagram Reel',
    visualType: 'B',
    visualTypeLabel: 'MINIMAL KHAOS ARTWORK ACCENT',
    visualWorld: 'HUMAN EXPERIENCE',
    status: 'Planned',
    artistName: 'Fraktal',
    artistCountry: '[COUNTRY TO CONFIRM]',
    artistDescriptors: '[MUSICAL DESCRIPTORS TO CONFIRM]',
    artwork: 'RUPTURE_M167_v1.jpg',
    artworkTitle: 'RUPTURE_M167 — Chrome Ribbon Accent Strip',
    fileStem: 'T01_POST_12',
    creativeDirection: 'Authentic artist footage paired with a musical excerpt that captures Fraktal\'s actual sound within the consistent 5-performance reveal system.',
    concept: 'Fourth performance reveal — Fraktal.',
    onScreenCopy: 'KHAOS PRESENTS\nFraktal\n[COUNTRY] · ARTIST\n[MUSICAL DESCRIPTORS TO CONFIRM]\nCOME EARLY. LEAVE LATE.\n12.03.27 · TRANSMISSION 01',
    caption: '04 // Fraktal [COUNTRY TO CONFIRM].\n\nFive performances across eight continuous hours on 12.03.27.\n\nCome early. Leave late.',
    productionNotes: '15–25 second vertical 9:16 Reel. Confirm country label & musical descriptors with Fraktal before lock.',
    placeholderSpec: {
      kind: 'minimal-accent',
      aspect: '9:16',
      headline: '9:16 ARTIST FOOTAGE PLACEHOLDER // Fraktal',
      requiredAsset: 'Real video footage / press portrait motion for Fraktal tailored to 15–25s vertical frame.',
      accentNote: 'Subtle vertical chrome detail strip anchored at frame edge beside artist footage.',
      accentPosition: 'right',
      duration: '15–25 seconds',
      audioSpec: 'Audio excerpt by Fraktal [TO CONFIRM]'
    }
  },
  {
    id: '13',
    title: 'ARTIST ANNOUNCEMENT 05 — DAKATZ b2b MATTÉO (HARDWARE SET)',
    phase: 'PHASE 3 — THE ARTISTS',
    phaseWindow: '2–28 February 2027',
    timing: '22 Feb 2027',
    publishDate: '22 February 2027',
    format: 'Instagram Reel',
    visualType: 'B',
    visualTypeLabel: 'MINIMAL KHAOS ARTWORK ACCENT',
    visualWorld: 'HUMAN EXPERIENCE',
    status: 'Planned',
    artistName: 'Dakatz b2b Mattéo (Hardware set)',
    artistCountry: '[COUNTRY TO CONFIRM]',
    artistDescriptors: 'HARDWARE SET · [MUSICAL DESCRIPTORS TO CONFIRM]',
    artwork: 'RUPTURE_M160_v1.jpg',
    artworkTitle: 'RUPTURE_M160 — Corner Folded Silk Chrome Accent',
    fileStem: 'T01_POST_13',
    creativeDirection: 'Complete the five-performance introduction series highlighting live hardware performance footage of Dakatz b2b Mattéo while preserving typography grid alignment across all five posts.',
    concept: 'Fifth and final individual performance reveal — Dakatz b2b Mattéo (Hardware set).',
    onScreenCopy: 'KHAOS PRESENTS\nDakatz b2b Mattéo (Hardware set)\n[COUNTRY] · LIVE HARDWARE B2B\n[MUSICAL DESCRIPTORS TO CONFIRM]\nCOME EARLY. LEAVE LATE.\n12.03.27 · TRANSMISSION 01',
    caption: '05 // Dakatz b2b Mattéo (Hardware set) [COUNTRY TO CONFIRM].\n\nCompleting the Transmission 01 lineup. Friday, 12 March 2027 — Mauritius.\n\nCome early. Leave late.',
    productionNotes: '15–25 second vertical 9:16 Reel. Highlight real modular/hardware gear in action. Confirm Dakatz & Mattéo country label, audio clip and final musical descriptors.',
    placeholderSpec: {
      kind: 'minimal-accent',
      aspect: '9:16',
      headline: '9:16 LIVE HARDWARE B2B FOOTAGE PLACEHOLDER // Dakatz b2b Mattéo (Hardware set)',
      requiredAsset: 'Authentic vertical video footage of Dakatz & Mattéo performing on their hardware setup + live music excerpt (15–25s).',
      accentNote: 'Small folded chrome crop serves purely as a minimal KHAOS corner anchor beside the footage.',
      accentPosition: 'left',
      duration: '15–25 seconds',
      audioSpec: 'Live hardware excerpt by Dakatz & Mattéo [TO CONFIRM]'
    }
  },
  {
    id: '14',
    title: 'FULL LINEUP REVEAL',
    phase: 'PHASE 3 — THE ARTISTS',
    phaseWindow: '2–28 February 2027',
    timing: '27 Feb 2027',
    publishDate: '27 February 2027',
    format: 'Static poster',
    visualType: 'A',
    visualTypeLabel: 'FULL KHAOS ARTWORK',
    visualWorld: 'KHAOS UNIVERSE',
    status: 'Planned',
    artwork: 'RUPTURE_M184_v1.jpg',
    artworkTitle: 'RUPTURE_M184 — Tectonic Shear Wedge (KHAOS Series 02)',
    fileStem: 'T01_POST_14',
    creativeDirection: 'Monumental monochrome chrome sculpture framed against pitch obsidian void with clean vertical artist/b2b hierarchy. High contrast and architectural restraint.',
    concept: 'Bring all five performances together in one definitive lineup announcement.',
    onScreenCopy: 'KHAOS\nTRANSMISSION 01\nTHE LINEUP\n\nAnnoying Prophet b2b Accent Aigu\nMUTECELL b2b AL [X]\nLucca\nFraktal\nDakatz b2b Mattéo (Hardware set)\n\nFIVE PERFORMANCES. EIGHT HOURS.\nCOME EARLY. LEAVE LATE.\n12.03.27 · MAURITIUS',
    caption: 'Five performances. One dancefloor. Eight hours of sound.\n\nTransmission 01 — Friday, 12 March 2027.',
    productionNotes: 'Make all five billing lines easy to read including the b2b pairings and (Hardware set) designation. Country labels and musical descriptors can be included if accurate, without overcrowding the poster.',
    placeholderSpec: {
      kind: 'full-artwork',
      aspect: '4:5',
      headline: 'FULL KHAOS ARTWORK // DEFINITIVE LINEUP POSTER',
      requiredAsset: 'Architectural bevelled chrome monolith with open dark area accommodating the 5 billing lines (including b2b & Hardware set tags) cleanly without crowding.',
      identityRef: 'Maintain clear hierarchy: TRANSMISSION 01 · THE LINEUP -> 5 Performances -> 12.03.27 · MAURITIUS.'
    }
  },

  // ================= PHASE 4 — LOGISTICS & FINAL PUSH =================
  {
    id: '15',
    title: 'THE LOCATION DISPATCH',
    phase: 'PHASE 4 — LOGISTICS & FINAL PUSH',
    phaseWindow: '1–12 March 2027',
    timing: '2 Mar 2027',
    publishDate: '2 March 2027',
    format: 'Static editorial post',
    visualType: 'C',
    visualTypeLabel: 'NO CHROME ARTWORK — CONTENT LED',
    visualWorld: 'INFORMATION SYSTEM',
    status: 'Planned',
    artwork: '',
    artworkTitle: 'Minimal Information Typography System (No Chrome)',
    fileStem: 'T01_POST_15',
    creativeDirection: 'Strict pure black/charcoal grid, razor hairline dividers, Swiss/European editorial typography. Zero decorative liquid chrome so urgent practical information commands immediate clarity.',
    concept: 'Explain how ticket holders will receive the exact location.',
    onScreenCopy: 'THE LOCATION DISPATCH\n12.03.27\n\nEXACT LOCATION SENT TO TICKET HOLDERS.\n\nGPS COORDINATES VIA SMS / WHATSAPP.\n\nTRANSPORT & PARKING INFORMATION TO FOLLOW.',
    caption: 'The exact coordinates will be shared with ticket holders before the event.',
    productionNotes: 'Confirm the exact delivery method (SMS / WhatsApp) and dispatch time [TO CONFIRM]. Only include shuttle and parking information once confirmed.',
    placeholderSpec: {
      kind: 'no-artwork',
      aspect: '4:5',
      headline: 'NO CHROME ARTWORK — CONTENT LED // LOCATION DISPATCH SHEET',
      requiredAsset: 'Clean Swiss-grid editorial layout on pure obsidian/matte-black card: GPS dispatch protocol, hairline borders, high-contrast white/slate typography.',
      chromeUsage: 'ZERO chrome artwork or 3D renders allowed on this post.'
    }
  },
  {
    id: '16',
    title: 'THE ESSENTIAL GUIDE',
    phase: 'PHASE 4 — LOGISTICS & FINAL PUSH',
    phaseWindow: '1–12 March 2027',
    timing: '5 Mar 2027',
    publishDate: '5 March 2027',
    format: '5-slide carousel',
    visualType: 'C',
    visualTypeLabel: 'NO CHROME ARTWORK — CONTENT LED',
    visualWorld: 'INFORMATION SYSTEM',
    status: 'Planned',
    artwork: '',
    artworkTitle: '5-Slide Editorial Practical Information Carousel (No Chrome)',
    fileStem: 'T01_POST_16',
    creativeDirection: 'Pure functional typography and clean spacing. Optimised for quick mobile reading without visual noise or 3D chrome distractions.',
    concept: 'Give attendees everything they need to know before the event.',
    onScreenCopy: 'SLIDE 01 — BEFORE YOU ENTER\nSLIDE 02 — THE ESSENTIALS\nSLIDE 03 — BAR & FOOD\nSLIDE 04 — GETTING THERE\nSLIDE 05 — RESPECT THE SPACE',
    caption: 'Everything you need to know before entering Transmission 01.',
    productionNotes: 'Exceptionally clear and easy to read. Prioritise practical information over decoration. Do not advertise a zero-waste policy unless a real operational plan exists. Fill all [TO CONFIRM] operational brackets once finalised.',
    placeholderSpec: {
      kind: 'no-artwork',
      aspect: '4:5',
      headline: '5-SLIDE EDITORIAL GUIDE // NO CHROME ARTWORK',
      requiredAsset: 'Clean typographic multi-slide deck with high contrast tables, clear bullets, and verified logistics only.',
      chromeUsage: 'ZERO decorative chrome elements.',
      slides: [
        {
          slide: '01',
          headline: 'SLIDE 01 — BEFORE YOU ENTER',
          body: 'KHAOS — TRANSMISSION 01\nFriday, 12 March 2027\nDoors: 22:00 [TO CONFIRM]\n[AGE REQUIREMENT TO CONFIRM]\nAdvance passes only.'
        },
        {
          slide: '02',
          headline: 'SLIDE 02 — THE ESSENTIALS',
          body: 'Doors open: 22:00 [TO CONFIRM]\nDuration: 8 hours\nEntry: Advance ticket only\n[OTHER ENTRY INFORMATION TO CONFIRM]'
        },
        {
          slide: '03',
          headline: 'SLIDE 03 — BAR & FOOD',
          body: '[BAR INFORMATION TO CONFIRM]\n[BYO POLICY TO CONFIRM]\n[FOOD AVAILABILITY TO CONFIRM]\n[PAYMENT METHODS TO CONFIRM]'
        },
        {
          slide: '04',
          headline: 'SLIDE 04 — GETTING THERE',
          body: 'Exact GPS coordinates sent to ticket holders.\n[SHUTTLE INFORMATION TO CONFIRM]\n[PARKING INFORMATION TO CONFIRM]'
        },
        {
          slide: '05',
          headline: 'SLIDE 05 — RESPECT THE SPACE',
          body: 'Respect everyone.\nLook out for one another.\nNo harassment.\nRespect the venue and environment.'
        }
      ]
    }
  },
  {
    id: '17',
    title: 'SEVEN DAYS OUT',
    phase: 'PHASE 4 — LOGISTICS & FINAL PUSH',
    phaseWindow: '1–12 March 2027',
    timing: '5 Mar 2027',
    publishDate: '5 March 2027',
    format: 'Instagram Reel',
    visualType: 'D',
    visualTypeLabel: 'VIDEO REEL PLACEHOLDER',
    visualWorld: 'KHAOS UNIVERSE',
    status: 'Planned',
    artwork: '',
    artworkTitle: 'High-Energy Countdown Video Reel Placeholder (9:16)',
    fileStem: 'T01_POST_17',
    creativeDirection: 'Fast, precise cuts between chrome animation, industrial textures, shadows, light and authentic venue/event preparation details.',
    concept: 'A high-energy countdown Reel.',
    onScreenCopy: '7 DAYS OUT.\nTRANSMISSION 01\n12.03.27\nADVANCE PASSES ONLY.',
    caption: 'One week until the first transmission.\n\nNo door sales. Secure your pass in advance.',
    productionNotes: 'Use strong sound design and a more intense edit than the early campaign teasers. Confirm advance pass ticketing status/link before posting.',
    placeholderSpec: {
      kind: 'video-reel',
      aspect: '9:16',
      headline: '9:16 HIGH-INTENSITY COUNTDOWN REEL',
      requiredAsset: 'Rapid rhythmic montage combining animated chrome flashes, concrete/metal macro textures, moving shafts of light, and genuine venue preparation clips.',
      chromeUsage: 'Kinetic short chrome cutaways animated on beat.',
      duration: '12–16 seconds',
      audioSpec: 'High-pressure 142 BPM peak percussion transient cuts + industrial rumble crescendo',
      storyboard: [
        { shot: '01', time: '00:00 – 00:04', visual: 'Fast 6-frame flash cuts: raw concrete, metallic ridge, sharp shadow sweep.', copy: '7 DAYS OUT.' },
        { shot: '02', time: '00:04 – 00:09', visual: 'Strobing directional rig test / cable loom prep intercut with liquid chrome glint.', copy: 'TRANSMISSION 01 · 12.03.27' },
        { shot: '03', time: '00:09 – 00:14', visual: 'Sudden hard silence drop on pitch black screen.', copy: 'ADVANCE PASSES ONLY.' }
      ]
    }
  },
  {
    id: '18',
    title: 'FINAL CALL',
    phase: 'PHASE 4 — LOGISTICS & FINAL PUSH',
    phaseWindow: '1–12 March 2027',
    timing: '9 Mar 2027',
    publishDate: '9 March 2027',
    format: 'Static poster or graphic',
    visualType: 'A',
    visualTypeLabel: 'FULL KHAOS ARTWORK',
    visualWorld: 'KHAOS UNIVERSE',
    status: 'Planned',
    artwork: 'RUPTURE_M186_v1.jpg',
    artworkTitle: 'RUPTURE_M186 — Inverted Chrome Apex (KHAOS Series 02)',
    fileStem: 'T01_POST_18',
    creativeDirection: 'Stark symmetrical metallic apex beneath crisp urgent monochrome typography. Zero fabricated scarcity metrics.',
    concept: 'Create urgency without inventing ticket numbers or capacity statistics.',
    onScreenCopy: 'FINAL CALL.\nLIMITED CAPACITY.\nNO DOOR SALES.\nADVANCE PASSES ONLY.\n12.03.27',
    caption: 'The final passes are available.\n\nOnce capacity is reached, ticket sales close.',
    productionNotes: 'Only use phrases such as LAST 50 TICKETS or 90% CAPACITY when the figures are verified. Actual ticket availability can also be communicated through Stories.',
    placeholderSpec: {
      kind: 'full-artwork',
      aspect: '4:5',
      headline: 'FULL KHAOS ARTWORK // FINAL CALL POSTER',
      requiredAsset: 'Sharp upward chrome silhouette anchoring wide top negative space for FINAL CALL lockup (~150–200 verified venue capacity ceiling).',
      identityRef: 'Do NOT display unverified ticket counts or percentages.'
    }
  },
  {
    id: '19',
    title: 'EVENT DAY',
    phase: 'PHASE 4 — LOGISTICS & FINAL PUSH',
    phaseWindow: '1–12 March 2027',
    timing: '12 Mar 2027',
    publishDate: '12 March 2027',
    format: 'Static graphic + Instagram Stories',
    visualType: 'C',
    visualTypeLabel: 'NO CHROME ARTWORK — CONTENT LED',
    visualWorld: 'INFORMATION SYSTEM',
    status: 'Planned',
    artwork: '',
    artworkTitle: 'Minimal Event Day Editorial Slate + Stories Runsheet (No Chrome)',
    fileStem: 'T01_POST_19',
    creativeDirection: 'Minimal pitch-black typography slate engineered for zero distraction on event day, paired with live operational Story dispatches.',
    concept: 'The final event-day communication.',
    onScreenCopy: 'TONIGHT.\nKHAOS — TRANSMISSION 01\nDOORS OPEN 22:00\n12.03.27\n\nCOME WITH OPEN MINDS.\nLEAVE WITH RESONANCE.',
    caption: 'Tonight, we enter the first transmission.\n\nSee you on the dancefloor.',
    productionNotes: 'Prioritise Instagram Stories for real-time updates: Morning (Event-day announcement), Afternoon (Final practical reminders), 18:00 [TO CONFIRM] (Exact coordinates dispatch), Evening (Venue atmosphere & final reminders), 22:00 (Doors open — planned, TO CONFIRM).',
    placeholderSpec: {
      kind: 'no-artwork',
      aspect: '4:5',
      headline: 'NO CHROME ARTWORK — CONTENT LED // TONIGHT DISPATCH & STORIES',
      requiredAsset: 'High-contrast pure black/white static event-day feed tile + 5-step Story dispatch timeline.',
      chromeUsage: 'ZERO chrome artwork on feed tile — clean direct utility.',
      storySlots: [
        { time: 'MORNING', note: 'Event-day announcement — Transmission 01 tonight.' },
        { time: 'AFTERNOON', note: 'Final practical reminders (passes, arrival, essentials).' },
        { time: '18:00 [TO CONFIRM]', note: 'Coordinates dispatch confirmation sent to ticket holders.' },
        { time: 'EVENING', note: 'Brief atmospheric venue/light check glimpse — no full location giveaway.' },
        { time: '22:00 [TO CONFIRM]', note: 'Doors open notice.' }
      ]
    }
  }
];

const SUPPORTING_CONTENT = [
  {
    id: 'SUP-A',
    code: 'A',
    title: 'SOUND SELECTION',
    format: 'Instagram Reel',
    timing: 'Late January 2027',
    visualType: 'B',
    visualTypeLabel: 'MINIMAL KHAOS ARTWORK ACCENT',
    visualWorld: 'HUMAN EXPERIENCE',
    status: 'Planned',
    artwork: 'RUPTURE_M180_v1.jpg',
    artworkTitle: 'RUPTURE_M180 — Subtle Orbital Chrome Accent Edge',
    concept: 'A 20–30 second curated track selection that communicates the musical direction of KHAOS.',
    creativeDirection: 'Monochrome audio waveform or turntable/CDJ platter close-up with dark minimal grading and small KHAOS accent trim.',
    onScreenCopy: 'A FREQUENCY OF OUR OWN.',
    caption: 'Fast, hypnotic, driving. A signal of the sound shaping Transmission 01.',
    productionNotes: 'No artist announcement. This is purely about the sound (20–30 seconds). Confirm track clearance before posting.',
    placeholderSpec: {
      kind: 'minimal-accent',
      aspect: '9:16',
      headline: '9:16 CURATED AUDIO SELECTION PLACEHOLDER',
      requiredAsset: '20–30s vertical visual (studio deck/vinyl spin or minimal hardware macro) driven by a representative underground techno track.',
      accentNote: 'Small subtle orbital chrome strip at corner only.',
      duration: '20–30 seconds'
    }
  },
  {
    id: 'SUP-B',
    code: 'B',
    title: 'BEHIND THE SPACE',
    format: 'Instagram Reel',
    timing: 'February 2027',
    visualType: 'B',
    visualTypeLabel: 'MINIMAL KHAOS ARTWORK ACCENT',
    visualWorld: 'HUMAN EXPERIENCE',
    status: 'Planned',
    artwork: 'RUPTURE_M177_v1.jpg',
    artworkTitle: 'RUPTURE_M177 — Minimal Mobius Chrome Accent Strip',
    concept: 'Real footage of the venue, concrete textures, tree roots, shadows, industrial structures and architectural details.',
    creativeDirection: 'Handheld/stabilised dark natural-light studies around the Wolmar industrial structure and neighbouring banyan roots — tight framing.',
    onScreenCopy: 'SOMEWHERE BETWEEN NATURE AND INDUSTRY.',
    caption: 'Texture, shadow, concrete, roots. The environment takes shape.',
    productionNotes: 'Use authentic site footage only. Do not reveal landmarks or the complete venue too early.',
    placeholderSpec: {
      kind: 'minimal-accent',
      aspect: '9:16',
      headline: '9:16 REAL VENUE ATMOSPHERE FOOTAGE PLACEHOLDER',
      requiredAsset: 'Tight vertical shots of concrete columns, banyan tree roots, dust & daylight beams inside the Wolmar site.',
      accentNote: 'KHAOS Identity Accent appears discreetly alongside footage margin.'
    }
  },
  {
    id: 'SUP-C',
    code: 'C',
    title: 'PREPARATION',
    format: 'Instagram Reel',
    timing: 'Early March 2027',
    visualType: 'B',
    visualTypeLabel: 'MINIMAL KHAOS ARTWORK ACCENT',
    visualWorld: 'HUMAN EXPERIENCE',
    status: 'Planned',
    artwork: 'RUPTURE_M164_v1.jpg',
    artworkTitle: 'RUPTURE_M164 — Minimal Edge Chrome Detail',
    concept: 'Show the real preparation process: equipment, soundchecks, lighting tests, installation and the team working behind the scenes.',
    creativeDirection: 'Authentic documentary-style black-and-white / cold-grade vignettes of setup crew, lighting rig testing and cable work.',
    onScreenCopy: 'EVERY DETAIL MATTERS.',
    caption: 'Hours before doors. Testing, wiring, tuning every detail.',
    productionNotes: 'Shoot real behind-the-scenes setup during load-in/tests. Avoid staged stock shots or unverified rig claims.',
    placeholderSpec: {
      kind: 'minimal-accent',
      aspect: '9:16',
      headline: '9:16 SETUP & SOUNDCHECK DOCUMENTATION PLACEHOLDER',
      requiredAsset: 'Authentic vertical crew footage: rigging lighting bars, checking mixers, running power and spatial light checks.',
      accentNote: 'Small vertical KHAOS corner mark / edge strip beside raw crew video.'
    }
  },
  {
    id: 'SUP-D',
    code: 'D',
    title: 'COUNTDOWN STORIES',
    format: 'Instagram Stories (Reusable Templates)',
    timing: '9–12 March 2027',
    visualType: 'C',
    visualTypeLabel: 'NO CHROME ARTWORK — CONTENT LED',
    visualWorld: 'INFORMATION SYSTEM',
    status: 'Planned',
    artwork: '',
    artworkTitle: 'Reusable 9:16 Countdown Story Architecture (72h / 48h / 24h / Tonight)',
    concept: 'Reusable minimal editorial Story template system for 72 hours, 48 hours, 24 hours, and Tonight.',
    creativeDirection: 'Stark black editorial 9:16 Story canvas with hairline rules, live countdown interval stamp, advance-pass status tag and KHAOS header metadata.',
    onScreenCopy: '72 HOURS TO GO · TRANSMISSION 01\n48 HOURS TO GO · TRANSMISSION 01\n24 HOURS TO GO · TRANSMISSION 01\nTONIGHT · DOORS 22:00 [TO CONFIRM]',
    caption: 'Stories system — zero feed clutter; direct ticket-link & dispatch updates.',
    productionNotes: 'Export 4 editable 9:16 templates (72h, 48h, 24h, Tonight) leaving room for Instagram link stickers in lower third.',
    placeholderSpec: {
      kind: 'no-artwork',
      aspect: '9:16',
      headline: 'REUSABLE STORY SUITE // 72H · 48H · 24H · TONIGHT',
      requiredAsset: '4 minimal vertical 1080×1920 editorial Story frames reserving central/lower zone for native Instagram Link Sticker & pass status.',
      chromeUsage: 'Clean editorial layout matching KHAOS typography — minimal or zero chrome graphics.',
      storySlots: [
        { time: '72 HOURS TO GO', note: '9 March — Transmission 01 · 12.03.27 · Advance passes only' },
        { time: '48 HOURS TO GO', note: '10 March — Preparations underway · Wolmar, Mauritius' },
        { time: '24 HOURS TO GO', note: '11 March — Final pass reminder · Coordinate dispatch schedule' },
        { time: 'TONIGHT', note: '12 March — Doors planned 22:00 [TO CONFIRM] · Advance ticket holders only' }
      ]
    }
  },
  {
    id: 'SUP-E',
    code: 'E',
    title: 'PERSONAL INVITATION',
    format: 'Instagram Reel or Story',
    timing: 'Early March 2027',
    visualType: 'B',
    visualTypeLabel: 'MINIMAL KHAOS ARTWORK ACCENT',
    visualWorld: 'HUMAN EXPERIENCE',
    status: 'Planned',
    artwork: 'RUPTURE_M174_v1.jpg',
    artworkTitle: 'RUPTURE_M174 — Thin Corner Chrome Glitch Strip Accent',
    concept: 'Short clips of the organisers and artists inviting people to the first KHAOS gathering.',
    creativeDirection: 'Unscripted, intimate vertical video selfie / studio clips from collective founders and Transmission 01 artists.',
    onScreenCopy: 'THIS ONE IS FOR THE PEOPLE WHO GET IT.',
    caption: 'No hype. Just an open invitation to share eight hours together on the dancefloor.',
    productionNotes: 'Keep it authentic and personal. Short candid spoken-word clips or subtle subtitles paired with subtle KHAOS corner label.',
    placeholderSpec: {
      kind: 'minimal-accent',
      aspect: '9:16',
      headline: '9:16 ORGANISER / ARTIST INVITATION CLIPS PLACEHOLDER',
      requiredAsset: 'Real candid 9:16 clips from organisers and participating artists speaking directly or inviting community in studio.',
      accentNote: 'Corner chrome detail Strip only — faces/people appear in authentic real video (not AI-generated).'
    }
  }
];

async function writeEditionJson(targetPath, payload) {
  await fs.mkdir(path.dirname(targetPath), { recursive: true });
  await fs.writeFile(targetPath, JSON.stringify(payload, null, 2), 'utf8');
}

async function main() {
  const editionData = {
    id: EDITION_ID,
    brand: 'KHAOS',
    isTransmission01: true,
    campaignKind: 'editorial-planner',
    eventInfo: EVENT_INFO,
    visualWorlds: VISUAL_WORLDS,
    placeholderLegend: PLACEHOLDER_LEGEND,
    creativeRules: CREATIVE_RULES,
    posts: MAIN_POSTS,
    supportingContent: SUPPORTING_CONTENT
  };

  await writeEditionJson(path.join(ROOT, 'campaign/editions', EDITION_ID, 'edition_data.json'), editionData);
  await writeEditionJson(path.join(ROOT, 'public/campaign/editions', EDITION_ID, 'edition_data.json'), editionData);

  const metaEntry = {
    id: EDITION_ID,
    editionNumber: 'T01',
    title: 'KHAOS — TRANSMISSION 01 // 12 MARCH 2027 · MAURITIUS',
    chapter: 'Transmission 01 · Secret Industrial Venue, Wolmar · Launch 3 Jan 2027',
    tagline: 'First gathering by KHAOS: Annoying Prophet b2b Accent Aigu, MUTECELL b2b AL [X], Lucca, Fraktal, Dakatz b2b Mattéo (Hardware set) — 8 hours, ~150–200 cap, 19 main posts + 5 supporting pieces.',
    conceptSummary: 'Underground Mauritian techno campaign balancing Three Visual Worlds (KHAOS Universe, Human Experience, Information System) and Four Placeholder Types (A Full Artwork, B Minimal Accent, C Content-Led No Chrome, D Video Reel Storyboard).',
    status: 'planned',
    brand: 'KHAOS',
    isTransmission01: true,
    isRevampedKhaos: false,
    isDynamicGroup: false,
    campaignKind: 'editorial-planner',
    basePath: '',
    postCount: MAIN_POSTS.length,
    supportingCount: SUPPORTING_CONTENT.length,
    createdAt: new Date().toISOString()
  };

  const manPaths = [
    path.join(ROOT, 'campaign/editions_manifest.json'),
    path.join(ROOT, 'public/campaign/editions_manifest.json')
  ];

  for (const mp of manPaths) {
    if (!existsSync(path.dirname(mp))) continue;
    let man = { activeEditionId: EDITION_ID, editions: [] };
    try {
      man = JSON.parse(await fs.readFile(mp, 'utf8'));
    } catch {}
    man.editions = (man.editions || []).filter((e) => e.id !== EDITION_ID);
    man.editions.unshift(metaEntry);
    man.activeEditionId = EDITION_ID;
    await fs.writeFile(mp, JSON.stringify(man, null, 2), 'utf8');
  }

  console.log(`Built KHAOS Transmission 01 campaign edition (${MAIN_POSTS.length} main posts, ${SUPPORTING_CONTENT.length} supporting items) -> ${EDITION_ID}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
