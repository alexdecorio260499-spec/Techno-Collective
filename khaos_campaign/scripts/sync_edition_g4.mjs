#!/usr/bin/env node
/**
 * Syncs the revamped 20-post KHAOS Collective campaign directly into
 * RUPTURE Studio's Edition G4 (edition_grp_04_khaos_16_replicated_refe_mwagv2fz)
 * across both campaign/ and public/campaign/ directories.
 */

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { buildPostSvg, buildPostHtml, renderHtmlToPng } from './build_khaos_campaign.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const CAMPAIGN_DIR = path.resolve(__dirname, '..');
const ROOT_DIR = path.resolve(CAMPAIGN_DIR, '..');

const EDITION_ID = 'edition_grp_04_khaos_16_replicated_refe_mwagv2fz';
const CONFIG_PATH = path.join(CAMPAIGN_DIR, 'data', 'campaign_config.json');
const GROUPS_PATH = path.join(ROOT_DIR, 'data', 'artwork_groups.json');
const PNG_DIR = path.join(CAMPAIGN_DIR, 'exports', 'png');

const EDITION_TARGETS = [
  {
    dir: path.join(ROOT_DIR, 'campaign', 'editions', EDITION_ID),
    relRootPrefix: '../../../..',
    fontPrefix: '../../../../public/fonts',
    manifestPath: path.join(ROOT_DIR, 'campaign', 'editions_manifest.json')
  },
  {
    dir: path.join(ROOT_DIR, 'public', 'campaign', 'editions', EDITION_ID),
    relRootPrefix: '../../../../..',
    fontPrefix: '../../../../fonts',
    manifestPath: path.join(ROOT_DIR, 'public', 'campaign', 'editions_manifest.json')
  }
];

function md5File(absPath) {
  return crypto.createHash('md5').update(fs.readFileSync(absPath)).digest('hex');
}

function buildMasterHashMap() {
  const mastersDir = path.join(ROOT_DIR, 'artworks', 'masters');
  const map = new Map();
  if (!fs.existsSync(mastersDir)) return map;
  for (const f of fs.readdirSync(mastersDir)) {
    if (!/\.(jpe?g|png)$/i.test(f)) continue;
    const h = md5File(path.join(mastersDir, f));
    if (!map.has(h)) {
      map.set(h, {
        file: f,
        id: f.replace(/_v\d+\.(jpe?g|png)$/i, '')
      });
    }
  }
  return map;
}

function headlineForPost(post) {
  if (post.splitDisplay) return `${post.splitDisplay.left} ${post.splitDisplay.right}`.trim();
  if (post.displayLines?.length) return post.displayLines.join(' ');
  if (post.editorialLines?.length) return post.editorialLines.join(' ');
  return post.slug;
}

function captionForPost(post) {
  const headline = headlineForPost(post);
  const sub = post.editorialLines?.length && post.displayLines?.length ? `\n${post.editorialLines.join(' ')}` : '';
  return [
    headline + sub,
    '',
    `PHASE ${post.phase} // ${post.phaseName}`,
    `COMPOSITION // ${post.templateName}`,
    '',
    'DATE: [DATE TBC] · VENUE: [VENUE TBC — MAURITIUS]',
    'LINEUP: [ARTIST ANNOUNCEMENT TBC]',
    '',
    '// KHAOS COLLECTIVE · MAURITIUS',
    '#khaoscollective #undergroundtechno #mauritiustechno #liquidchrome #architecturaltechno'
  ].join('\n');
}

export function syncEditionG4() {
  const cfg = JSON.parse(fs.readFileSync(CONFIG_PATH, 'utf8'));
  const groupsJson = JSON.parse(fs.readFileSync(GROUPS_PATH, 'utf8'));
  const collectionGroup = (groupsJson.groups || []).find((g) => g.id === 'group_khaos_16_replicated');
  const allowedIds = new Set(collectionGroup?.artworkIds || []);
  const masterMap = buildMasterHashMap();

  const pyTasks = [];
  const postEntries = [];
  const masterIds = [];

  for (const post of cfg.posts) {
    const fileStem = `KHAOS_IG_POST_${post.id}`;
    const srcPng = path.join(PNG_DIR, `${post.slug}.png`);
    if (!fs.existsSync(srcPng)) {
      throw new Error(`Missing rendered PNG for post ${post.id}: ${srcPng}`);
    }

    const artPath = path.join(ROOT_DIR, post.artwork);
    const artMatch = fs.existsSync(artPath) ? masterMap.get(md5File(artPath)) : null;
    if (!artMatch || (allowedIds.size && !allowedIds.has(artMatch.id))) {
      throw new Error(`Post ${post.id} artwork ${post.artwork} (${artMatch?.id || 'unknown'}) is NOT in KHAOS 16 Replicated References!`);
    }
    const masterFile = artMatch.file;
    const masterId = artMatch.id;
    masterIds.push(masterId);

    const svgByTarget = EDITION_TARGETS.map((t) => ({
      dir: path.join(t.dir, 'posts'),
      svg: buildPostSvg(post, {
        relRootPrefix: t.relRootPrefix,
        fontPrefix: t.fontPrefix,
        includeXmlHeader: true
      })
    }));

    pyTasks.push({
      fileStem,
      srcPng,
      destDirs: svgByTarget.map((x) => x.dir)
    });

    postEntries.push({
      id: post.id,
      fileStem,
      phase: `PHASE ${Number(post.phase)} — ${post.phaseName}`,
      title: headlineForPost(post),
      timing: `Post ${post.id} / ${cfg.posts.length} · Phase ${post.phase}`,
      theme: post.editorialLines?.join(' ') || post.artworkNote || post.phaseName,
      archetype: post.templateName,
      templateCode: post.template,
      reelAvailable: false,
      artwork: masterFile,
      artworkTitle: `${masterId} (${path.basename(post.artwork)})`,
      family: 'KHAOS 16 Replicated References',
      familyId: 'group_khaos_16_replicated',
      familyRole: 'Primary Curated Sculpture',
      palette: 'Void Black (#000000) + Metallic Chrome + Pure White (#FFFFFF) + Cool Slate',
      typography: 'KHAOS Vector Wordmark + KHAOS Display (Heavy Extended Stenciled) + Montserrat 300/400/500',
      safeArea: 'Full 4:5 (1080×1350) poster aligned to negative space; 1:1 grid mode uses lossless portrait-safe #000000 frame with zero clipped text.',
      editableSvgUrl: `/campaign/editions/${EDITION_ID}/posts/${fileStem}.svg`,
      caption: captionForPost(post),
      archetypeDescription: post.artworkNote || `${post.templateName} monochrome architectural layout.`,
      artworkUsage: `${post.artworkFit || 'xMidYMid slice'} non-destructive placement (${post.artworkDims || '896x1200'}).`
    });
  }

  for (const t of EDITION_TARGETS) {
    const postsDir = path.join(t.dir, 'posts');
    fs.mkdirSync(postsDir, { recursive: true });
    for (const existing of fs.readdirSync(postsDir)) {
      if (existing.startsWith('RUPTURE_IG_POST_')) {
        fs.unlinkSync(path.join(postsDir, existing));
      }
    }
  }

  for (let i = 0; i < cfg.posts.length; i++) {
    const post = cfg.posts[i];
    const fileStem = `KHAOS_IG_POST_${post.id}`;
    for (const t of EDITION_TARGETS) {
      const svgContent = buildPostSvg(post, {
        relRootPrefix: t.relRootPrefix,
        fontPrefix: t.fontPrefix,
        includeXmlHeader: true
      });
      fs.writeFileSync(path.join(t.dir, 'posts', `${fileStem}.svg`), svgContent, 'utf8');
    }
  }

  // Batch rasterize high-quality .jpg and portrait-safe 1080x1080 _sq.jpg + copy 1080x1350 .png via Pillow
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
    for d in t["destDirs"]:
        shutil.copyfile(src, f"{d}/{stem}.png")
        im.save(f"{d}/{stem}.jpg", "JPEG", quality=95, subsampling=0)
        sq_bg.save(f"{d}/{stem}_sq.jpg", "JPEG", quality=95, subsampling=0)
`;
  execFileSync('python3', ['-c', pyScript], { stdio: 'inherit' });

  for (const t of EDITION_TARGETS) {
    fs.writeFileSync(path.join(t.dir, 'edition_data.json'), JSON.stringify(postEntries, null, 2), 'utf8');

    if (fs.existsSync(t.manifestPath)) {
      const man = JSON.parse(fs.readFileSync(t.manifestPath, 'utf8'));
      man.activeEditionId = EDITION_ID;
      const idx = (man.editions || []).findIndex((e) => e.id === EDITION_ID);
      const updatedMeta = {
        id: EDITION_ID,
        editionNumber: 'G4',
        title: 'EDITION G4: KHAOS COLLECTIVE // 20-POST MONOCHROME REVAMP',
        chapter: 'KHAOS Collective — Underground Techno Identity & 20-Post Campaign',
        tagline: '20 unique monochrome 3D liquid-chrome artworks integrated with custom geometric KHAOS wordmark, KHAOS Display headlines, Montserrat editorial hierarchy, and 5 editable master templates (A–E).',
        status: 'ready',
        brand: 'KHAOS',
        isRevampedKhaos: true,
        isDynamicGroup: true,
        lookbookUrl: '/khaos_campaign/overview/',
        groupId: 'group_khaos_16_replicated',
        groupName: collectionGroup?.name || 'KHAOS 16 Replicated References',
        groupColor: '#E6EBF3',
        group: {
          id: 'group_khaos_16_replicated',
          name: collectionGroup?.name || 'KHAOS 16 Replicated References',
          description: collectionGroup?.description || '',
          color: '#E6EBF3',
          artworkIds: collectionGroup?.artworkIds || Array.from(new Set(masterIds)),
          updatedAt: new Date().toISOString()
        },
        basePath: `/campaign/editions/${EDITION_ID}`,
        primaryFamily: {
          id: 'group_khaos_16_replicated',
          name: 'KHAOS 16 Replicated References (14 Collection Works)'
        },
        secondaryFamilies: [],
        inactiveFamilies: [],
        conceptSummary: 'Revamped 20-post KHAOS Collective campaign built exclusively from the KHAOS 16 Replicated References collection: custom vector KHAOS wordmark, KHAOS Display headlines, Montserrat Light/Medium wide-tracked editorial system, 5 master composition templates (A–E), and editable .SVG + .PNG exports.',
        postCount: 20,
        createdAt: new Date().toISOString()
      };
      if (idx !== -1) man.editions[idx] = updatedMeta;
      else man.editions.unshift(updatedMeta);
      fs.writeFileSync(t.manifestPath, JSON.stringify(man, null, 2), 'utf8');
    }
  }

  console.log(`Synced revamped 20-post KHAOS Edition G4 -> ${EDITION_ID}`);
}

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function buildRandomisedKhaosEdition({ editionId, editionNumber, title, chapter, grp, edDir1, edDir2 }) {
  const cfg = JSON.parse(fs.readFileSync(CONFIG_PATH, 'utf8'));
  const allowedIds = Array.from(new Set(grp.artworkIds || []));
  if (!allowedIds.length) {
    throw new Error('Cannot randomise KHAOS edition: collection has zero artworkIds.');
  }

  const masterDims = new Map();
  const portraitPool = [];
  const widePool = [];
  for (const id of allowedIds) {
    const rel = `artworks/masters/${id}_v1.jpg`;
    const abs = path.join(ROOT_DIR, rel);
    if (!fs.existsSync(abs)) continue;
    let isWide = false;
    try {
      const info = execFileSync('sips', ['-g', 'pixelWidth', '-g', 'pixelHeight', abs], { encoding: 'utf8' });
      const w = Number(info.match(/pixelWidth:\s*(\d+)/)?.[1] || 896);
      const h = Number(info.match(/pixelHeight:\s*(\d+)/)?.[1] || 1200);
      isWide = w > h;
      masterDims.set(id, `${w}x${h}`);
    } catch {
      masterDims.set(id, '896x1200');
    }
    if (isWide) widePool.push(id);
    else portraitPool.push(id);
  }

  const pDeck = shuffleArray(portraitPool.length ? portraitPool : allowedIds);
  const wDeck = shuffleArray(widePool.length ? widePool : []);
  let pCursor = 0;
  let wCursor = 0;

  const tmpDir = path.join(CAMPAIGN_DIR, 'editable', 'html');
  fs.mkdirSync(tmpDir, { recursive: true });
  const postsDir1 = path.join(edDir1, 'posts');
  const postsDir2 = path.join(edDir2, 'posts');
  fs.mkdirSync(postsDir1, { recursive: true });
  fs.mkdirSync(postsDir2, { recursive: true });

  const pyTasks = [];
  const postEntries = [];
  let prevArtId = null;
  const maxWideReuses = widePool.length >= 3 ? widePool.length * 3 : Math.min(4, widePool.length * 2);

  for (const basePost of cfg.posts) {
    const isWideSlot = basePost.artworkFit === 'letterbox-center';
    const useWideDeck = isWideSlot && wDeck.length > 0 && wCursor < maxWideReuses;
    const deck = useWideDeck ? wDeck : pDeck;
    let pickedId;
    for (let attempt = 0; attempt < deck.length; attempt++) {
      const idx = (useWideDeck ? wCursor++ : pCursor++) % deck.length;
      pickedId = deck[idx];
      if (pickedId !== prevArtId) break;
    }
    prevArtId = pickedId;

    const artRel = `artworks/masters/${pickedId}_v1.jpg`;
    const cloned = JSON.parse(JSON.stringify(basePost));
    cloned.artwork = artRel;
    cloned.artworkDims = masterDims.get(pickedId) || cloned.artworkDims;
    if (isWideSlot && !useWideDeck) {
      cloned.letterboxPar = 'xMidYMid slice';
    }
    if (!isWideSlot) {
      const scrims = Array.isArray(cloned.scrims) ? [...cloned.scrims] : [];
      if (!scrims.length) {
        scrims.push(
          { type: 'top', height: 340, opacity: 0.78, hold: 0.45 },
          { type: 'bottom', height: 280, opacity: 0.84, hold: 0.48 }
        );
      }
      if (cloned.id === '01') {
        scrims.push({ type: 'radial', cx: 540, cy: 365, r: 440, opacity: 0.72 });
      } else if (cloned.template === 'D') {
        scrims.push({ type: 'radial', cx: 540, cy: 640, r: 420, opacity: 0.74 });
      }
      cloned.scrims = scrims;
    }

    const fileStem = `KHAOS_IG_POST_${cloned.id}`;
    const svgEd1 = buildPostSvg(cloned, { relRootPrefix: '../../../..', fontPrefix: '../../../../public/fonts', includeXmlHeader: true });
    const svgEd2 = buildPostSvg(cloned, { relRootPrefix: '../../../../..', fontPrefix: '../../../../fonts', includeXmlHeader: true });
    fs.writeFileSync(path.join(postsDir1, `${fileStem}.svg`), svgEd1, 'utf8');
    fs.writeFileSync(path.join(postsDir2, `${fileStem}.svg`), svgEd2, 'utf8');

    const tmpHtml = path.join(tmpDir, `_rand_${editionId}_${cloned.id}.html`);
    const tmpInlineSvg = buildPostSvg(cloned, { relRootPrefix: '../../..', fontPrefix: '../../../public/fonts', includeXmlHeader: false });
    fs.writeFileSync(tmpHtml, buildPostHtml(tmpInlineSvg, fileStem), 'utf8');
    const outPng = path.join(postsDir1, `${fileStem}.png`);
    renderHtmlToPng(tmpHtml, outPng);
    fs.unlinkSync(tmpHtml);

    pyTasks.push({ fileStem, srcPng: outPng, destDir1: postsDir1, destDir2: postsDir2 });
    postEntries.push({
      id: cloned.id,
      fileStem,
      phase: `PHASE ${Number(cloned.phase)} — ${cloned.phaseName}`,
      title: headlineForPost(cloned),
      timing: `Post ${cloned.id} / ${cfg.posts.length} · Phase ${cloned.phase}`,
      theme: cloned.editorialLines?.join(' ') || cloned.phaseName,
      archetype: cloned.templateName,
      templateCode: cloned.template,
      reelAvailable: false,
      artwork: `${pickedId}_v1.jpg`,
      artworkTitle: `${pickedId} (Collection: ${grp.name})`,
      family: grp.name,
      familyId: grp.id,
      familyRole: 'Primary Curated Sculpture',
      palette: 'Void Black (#000000) + Metallic Chrome + Pure White (#FFFFFF) + Cool Slate',
      typography: 'KHAOS Vector Wordmark + KHAOS Display (Heavy Extended Stenciled) + Montserrat 300/400/500',
      safeArea: 'Full 4:5 (1080×1350) poster; 1:1 grid mode uses lossless portrait-safe #000000 frame with zero clipped text.',
      editableSvgUrl: `/campaign/editions/${editionId}/posts/${fileStem}.svg`,
      caption: captionForPost(cloned),
      archetypeDescription: `${cloned.templateName} monochrome architectural layout.`,
      artworkUsage: `${cloned.artworkFit || 'xMidYMid slice'} non-destructive placement (${cloned.artworkDims}).`
    });
  }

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

  const entriesStr = JSON.stringify(postEntries, null, 2);
  fs.writeFileSync(path.join(edDir1, 'edition_data.json'), entriesStr, 'utf8');
  fs.writeFileSync(path.join(edDir2, 'edition_data.json'), entriesStr, 'utf8');

  const newEdition = {
    id: editionId,
    editionNumber,
    title,
    chapter,
    tagline: grp.description || '',
    status: 'ready',
    brand: 'KHAOS',
    isRevampedKhaos: true,
    isDynamicGroup: true,
    lookbookUrl: '/khaos_campaign/overview/',
    groupId: grp.id,
    groupName: grp.name,
    groupColor: '#E6EBF3',
    group: grp,
    basePath: `/campaign/editions/${editionId}`,
    primaryFamily: { id: grp.id, name: `${grp.name} (${allowedIds.length} Collection Works)` },
    secondaryFamilies: [],
    inactiveFamilies: [],
    conceptSummary: `Randomised 20-post KHAOS Collective campaign generated strictly from "${grp.name}" (${allowedIds.length} collection artworks only).`,
    postCount: postEntries.length,
    createdAt: new Date().toISOString()
  };

  return { posts: postEntries, edition: newEdition };
}

if (process.argv[1] === __filename) {
  syncEditionG4();
}
