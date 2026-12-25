// register_16_replicated_artworks.mjs
// Registers the 16 KHAOS reference-replicated artworks into Rupture Studio
// 12 generated artworks are placed in status: "draft" (Unapproved batch awaiting review)
// 4 pending artworks are registered into the generation queue awaiting the 08:38 UTC quota reset

import fs from 'node:fs/promises';
import { existsSync, copyFileSync } from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const ROOT = '/Users/alex/.gemini/antigravity/scratch/rupture-studio';
const REPL_DIR = path.join(ROOT, 'artworks/khaos_replicated_16');
const MASTERS_DIR = path.join(ROOT, 'artworks/masters');
const EXPORTS_DIR = path.join(ROOT, 'exports');

const ARTWORKS = [
  {
    id: 'RUPTURE_M156',
    panel: '01',
    name: 'Hourglass Liquid Chrome',
    ref: 'sheet1_r1_c1.jpg',
    replFile: 'khaos_repl_01.jpg',
    aspect: '3:4',
    status: 'draft',
    brief: 'Artwork 01: Symmetrical hourglass liquid chrome sculpture with twisting central constriction, sweeping flaring horns, and hyper-reflective specular silver highlights.',
    prompt: 'Large abstract 3D sculpture in highly reflective liquid chrome, based directly on reference panel 1 (sheet1_r1_c1). Symmetrical composition resembling a vertically oriented hourglass or abstract biological torso. Upper and lower sections flare outward into sweeping curved horns, connected by a narrow twisting central constriction. Deep black background, dramatic studio lighting with bright specular highlights, mirror reflections, subtle icy-blue accents. Standalone 3D render, strictly no typography, no letters, no logos, no posters, no borders.'
  },
  {
    id: 'RUPTURE_M157',
    panel: '03',
    name: 'Circular Liquid Chrome Portal',
    ref: 'sheet1_r1_c3.jpg',
    replFile: 'khaos_repl_03.jpg',
    aspect: '3:4',
    status: 'draft',
    brief: 'Artwork 03: Circular portal ring of flowing liquid chrome with smooth curved loops, bulbous mercury nodules, and deep cavernous central opening.',
    prompt: 'Abstract liquid-metal sculpture forming a large circular, wreath-like structure, based directly on reference panel 3 (sheet1_r1_c3). Fluid organic loops enclosing a deep black central opening. Smooth curved segments contrasting with bulbous nodules and flowing transitions. Ultra-reflective polished silver chrome with crisp white highlights and dark reflections. Standalone 3D render, strictly no typography, no letters, no logos, no posters, no borders.'
  },
  {
    id: 'RUPTURE_M158',
    panel: '04',
    name: 'Crystalline Chrome Explosion',
    ref: 'sheet1_r1_c4.jpg',
    replFile: 'khaos_repl_04.jpg',
    aspect: '3:4',
    status: 'draft',
    brief: 'Artwork 04: Explosive crystalline liquid chrome sculpture with intersecting angular planes, sharp blade extensions, and translucent glass-metal edges.',
    prompt: 'Abstract futuristic metallic sculpture resembling an explosion of frozen liquid chrome, based directly on reference panel 4 (sheet1_r1_c4). Multiple large, sharp, angular metallic sheets intersecting and folding into one another. Combination of liquid mercury, fractured glass and futuristic architectural metal. Pointed metallic extensions projecting outward. Pure pitch-black void. Standalone 3D render, strictly no typography, no letters, no logos, no borders.'
  },
  {
    id: 'RUPTURE_M159',
    panel: '05',
    name: 'Organic Chrome Tunnel',
    ref: 'sheet1_r2_c1.jpg',
    replFile: 'khaos_repl_05.jpg',
    aspect: '3:4',
    status: 'draft',
    brief: 'Artwork 05: Complex organic chrome cavern tunnel with ribbed cylindrical ridges, seeping molten folds, and deep hollow vortex.',
    prompt: 'Abstract 3D sculpture of a complex hollow metallic structure viewed straight-on, based directly on reference panel 5 (sheet1_r2_c1). Deep central cavity or tunnel with ribbed organic ridges, flowing molten folds, and hyper-polished silver chrome surfaces. Standalone 3D render, strictly no text, no typography, no letters, no logos, no borders.'
  },
  {
    id: 'RUPTURE_M160',
    panel: '06',
    name: 'Flowing Chrome Folds',
    ref: 'sheet1_r2_c2.jpg',
    replFile: 'khaos_repl_06.jpg',
    aspect: '3:4',
    status: 'draft',
    brief: 'Artwork 06: Cascading sheets and intertwined ribbons of flowing liquid chrome stretching diagonally across deep obsidian void.',
    prompt: 'Abstract 3D sculpture made from multiple enormous sheets of flowing reflective chrome, based directly on reference panel 6 (sheet1_r2_c2). Intertwined metallic ribbons stretching diagonally from upper-left to lower-right. Twisting, folding, overlapping liquid silver surfaces frozen mid-motion. Deep black background. Standalone 3D render, strictly no typography, no letters, no logos, no borders.'
  },
  {
    id: 'RUPTURE_M161',
    panel: '07',
    name: 'Minimal Chrome Tendril',
    ref: 'sheet1_r2_c3.jpg',
    replFile: 'khaos_repl_07.jpg',
    aspect: '3:4',
    status: 'draft',
    brief: 'Artwork 07: Minimalist sweeping chrome tendril arching diagonally through vast negative space with razor-thin tapered tip.',
    prompt: 'Minimalist abstract 3D sculpture dominated by a single sweeping curved metallic form, based directly on reference panel 7 (sheet1_r2_c3). Enters from left, curves dramatically upward and tapers to a fine needle-like point. Smooth, continuous, polished chrome ribbon isolated in pure black space. Standalone 3D render, strictly no typography, no letters, no logos, no borders.'
  },
  {
    id: 'RUPTURE_M162',
    panel: '09',
    name: 'Panoramic Intertwined Waves',
    ref: 'sheet1_r3_c1_wide.jpg',
    replFile: 'khaos_repl_09.jpg',
    aspect: '16:9',
    status: 'draft',
    brief: 'Artwork 09: Monumental panoramic 16:9 liquid-chrome wave ribbons sweeping horizontally across deep obsidian space.',
    prompt: 'Panoramic abstract 3D sculpture of enormous intertwined liquid-chrome ribbons stretching horizontally across entire composition, based directly on reference panel 9 (sheet1_r3_c1_wide). Dynamic left-to-right wave motion, delicate metallic bridges, ray-traced reflections, pitch-black background. Standalone 3D render, strictly no typography, no letters, no logos, no borders.'
  },
  {
    id: 'RUPTURE_M163',
    panel: '10',
    name: 'Sculptural Chrome Intersection',
    ref: 'sheet1_r3_c2_wide.jpg',
    replFile: 'khaos_repl_10.jpg',
    aspect: '16:9',
    status: 'draft',
    brief: 'Artwork 10: Panoramic 16:9 sculptural intersection of massive chrome arches, architectural bridges, and fluid metallic folds.',
    prompt: 'Panoramic abstract 3D sculpture showing dense architectural intersection of heavy liquid-chrome forms, based directly on reference panel 10 (sheet1_r3_c2_wide). Sweeping curved bridges, folded metallic sheets, complex cavernous spaces, pure black background. Standalone 3D render, strictly no typography, no letters, no logos, no borders.'
  },
  {
    id: 'RUPTURE_M164',
    panel: '11',
    name: 'Diagonal Chrome Membrane',
    ref: 'sheet2_r1_c1.jpg',
    replFile: 'khaos_repl_11.jpg',
    aspect: '3:4',
    status: 'draft',
    brief: 'Artwork 11: Broad diagonal liquid-chrome membrane with smooth fluid surface, sharp perimeter ridges, and subtle icy-blue caustics.',
    prompt: 'Monumental abstract 3D sculpture dominated by a large curved metallic sheet sweeping diagonally across frame, based directly on reference panel 11 (sheet2_r1_c1). Liquid chrome membrane with delicate surface ripples, crisp highlights, deep black background. Standalone 3D render, strictly no typography, no letters, no logos, no borders.'
  },
  {
    id: 'RUPTURE_M165',
    panel: '12',
    name: 'Circular Loop and Base',
    ref: 'sheet2_r1_c2.jpg',
    replFile: 'khaos_repl_12.jpg',
    aspect: '3:4',
    status: 'draft',
    brief: 'Artwork 12: Imperfect circular liquid-chrome ring floating above flowing molten metallic foundation in zero gravity.',
    prompt: 'Futuristic abstract sculpture dominated by a large imperfect circular chrome loop framing deep black void, based directly on reference panel 12 (sheet2_r1_c2). Lower section extends into flowing metallic forms sweeping lower-right. Polished silver chrome, sharp studio rim lights. Standalone 3D render, strictly no typography, no letters, no logos, no borders.'
  },
  {
    id: 'RUPTURE_M166',
    panel: '14',
    name: 'Organic Chrome Column',
    ref: 'sheet2_r1_c4.jpg',
    replFile: 'khaos_repl_14.jpg',
    aspect: '3:4',
    status: 'draft',
    brief: 'Artwork 14: Vertical architectural chrome column of stacked fluid pods, molten discs, and vertical liquid spires.',
    prompt: 'Monumental vertical abstract sculpture rising through composition like futuristic architectural column or totem, based directly on reference panel 14 (sheet2_r1_c4). Stacked discs, rounded metallic bulbs, intertwined fluid pillars. Polished chrome with subtle cool-blue highlights in pure black space. Standalone 3D render, strictly no typography, no letters, no logos, no borders.'
  },
  {
    id: 'RUPTURE_M167',
    panel: '15',
    name: 'Twisted Chrome Flow',
    ref: 'sheet2_r2_c1.jpg',
    replFile: 'khaos_repl_15.jpg',
    aspect: '3:4',
    status: 'draft',
    brief: 'Artwork 15: Elongated liquid-chrome ribbon twisting in high-velocity helical motion from upper-left to lower-right.',
    prompt: 'Large abstract liquid-metal sculpture featuring elongated twisted chrome ribbon, based directly on reference panel 15 (sheet2_r2_c1). Dramatic helical motion frozen in space, overlapping curved surfaces, thick rounded arch transitioning to razor edge. Pitch-black void. Standalone 3D render, strictly no typography, no letters, no logos, no borders.'
  },
  {
    id: 'RUPTURE_M168',
    panel: '16',
    name: 'Angular Shards and Floating Fragments',
    ref: 'sheet2_r2_c2.jpg',
    replFile: 'khaos_repl_16.jpg',
    aspect: '3:4',
    status: 'draft',
    brief: 'Artwork 16: Dynamic constellation of sharp metallic shards, fractured chrome planes, and levitating debris.',
    prompt: 'Dynamic abstract 3D composition of sharp, angular metallic shards and fragments frozen in space, based directly on reference panel 16 (sheet2_r2_c2). Large central faceted structure surrounded by smaller floating chrome debris. Razor-sharp mirror edges, deep black void. Standalone 3D render, strictly no typography, no letters, no logos, no borders.'
  },
  {
    id: 'RUPTURE_M169',
    panel: '17',
    name: 'Floating Reflective Spheres',
    ref: 'sheet2_r2_c3.jpg',
    replFile: 'khaos_repl_17.jpg',
    aspect: '3:4',
    status: 'draft',
    brief: 'Artwork 17: Constellation of perfect and warped liquid mercury spheres suspended weightlessly in obsidian black space.',
    prompt: 'Futuristic abstract 3D composition featuring multiple reflective spheres of varying sizes floating in zero gravity, based directly on reference panel 17 (sheet2_r2_c3). Mirror-like mercury globes reflecting one another and ambient studio lighting in pure black void. Standalone 3D render, strictly no typography, no letters, no logos, no borders.'
  },
  {
    id: 'RUPTURE_M170',
    panel: '19',
    name: 'Wave Formation Chrome Ribbons',
    ref: 'sheet2_r3_c1_wide.jpg',
    replFile: 'khaos_repl_19.jpg',
    aspect: '16:9',
    status: 'draft',
    brief: 'Artwork 19: Panoramic 16:9 wave formation of stratified liquid-chrome ribbons undulating horizontally.',
    prompt: 'Panoramic abstract 3D sculpture composed of parallel sweeping liquid-chrome ribbons undulating in harmonious wave formation, based directly on reference panel 19 (sheet2_r3_c1_wide). Dynamic horizontal flow, razor-sharp crests, mirror reflections across obsidian void. Standalone 3D render, strictly no typography, no letters, no logos, no borders.'
  },
  {
    id: 'RUPTURE_M171',
    panel: '20',
    name: 'Monumental Interwoven Formation',
    ref: 'sheet2_r3_c2_wide.jpg',
    replFile: 'khaos_repl_20.jpg',
    aspect: '16:9',
    status: 'draft',
    brief: 'Artwork 20: Monumental panoramic 16:9 composition of massive intersecting chrome membranes and architectural folds.',
    prompt: 'Monumental abstract 3D liquid-chrome sculpture featuring multiple massive metallic membranes intersecting in complex organic formation, based directly on reference panel 20 (sheet2_r3_c2_wide). Wide panoramic composition, sweeping diagonal structures, deep dimensionality, pure black background. Standalone 3D render, strictly no typography, no letters, no logos, no borders.'
  }
];

async function main() {
  console.log('Registering KHAOS 16 Replicated Artworks into Rupture Studio...');
  await fs.mkdir(MASTERS_DIR, { recursive: true });
  await fs.mkdir(EXPORTS_DIR, { recursive: true });

  const collectionPath = path.join(ROOT, 'data/collection.json');
  const manifestPath = path.join(ROOT, 'data/manifest.json');
  const queuePath = path.join(ROOT, 'queue/jobs.json');
  const groupsPath = path.join(ROOT, 'data/artwork_groups.json');

  const collection = JSON.parse(await fs.readFile(collectionPath, 'utf8'));
  const manifest = JSON.parse(await fs.readFile(manifestPath, 'utf8'));
  let queueData = JSON.parse(await fs.readFile(queuePath, 'utf8').catch(() => '{"jobs":[]}'));
  let queue = Array.isArray(queueData) ? queueData : (queueData.jobs || []);
  const groups = JSON.parse(await fs.readFile(groupsPath, 'utf8').catch(() => '{"groups":[]}'));

  const createdIds = [];
  const queuedIds = [];

  for (const art of ARTWORKS) {
    const isGenerated = art.replFile && existsSync(path.join(REPL_DIR, art.replFile));
    console.log(`Processing ${art.id} (Panel ${art.panel}) - ${art.name} [Generated: ${isGenerated}]`);

    // 1. Update collection entry
    const existingColIdx = collection.artworks.findIndex(a => a.id === art.id);
    const colRecord = {
      id: art.id,
      collection: '00',
      pillars: ['liquid-geometry'],
      accent: 'pale-cyan',
      secondary: 'lavender',
      treatment: 'sculptural-chrome',
      brief: art.brief,
      space: 'upper third',
      referencePanel: art.panel,
      referenceImage: `references/khaos/${art.ref}`,
      aspectRatio: art.aspect
    };
    if (existingColIdx >= 0) {
      collection.artworks[existingColIdx] = colRecord;
    } else {
      collection.artworks.push(colRecord);
    }

    if (isGenerated) {
      createdIds.push(art.id);
      const srcImg = path.join(REPL_DIR, art.replFile);
      const masterPath = path.join(MASTERS_DIR, `${art.id}_v1.jpg`);
      copyFileSync(srcImg, masterPath);

      // Generate standard exports for Rupture Studio (9:16 portrait: 1080x1920)
      // Using sips with black background letterboxing/padding
      const exportJpg = path.join(EXPORTS_DIR, `${art.id}.jpg`);
      const exportPng = path.join(EXPORTS_DIR, `${art.id}.png`);
      
      try {
        // First copy master to exportJpg
        copyFileSync(srcImg, exportJpg);
        // Pad to 1080x1920 on black background
        execFileSync('sips', ['--padToHeightWidth', '1920', '1080', '--padColor', '050505', exportJpg], { stdio: 'ignore' });
        // Also produce PNG
        execFileSync('sips', ['-s', 'format', 'png', exportJpg, '--out', exportPng], { stdio: 'ignore' });
      } catch (err) {
        console.warn(`sips padding fallback for ${art.id}:`, err.message);
        copyFileSync(srcImg, exportJpg);
        copyFileSync(srcImg, exportPng);
      }

      // 2. Update manifest entry with status: 'draft' (Unapproved batch awaiting review)
      manifest.artworks[art.id] = {
        id: art.id,
        collection: '00',
        status: 'draft',
        activeVersion: 1,
        approvedVersion: null,
        versions: [
          {
            v: 1,
            file: `artworks/masters/${art.id}_v1.jpg`,
            prompt: art.prompt,
            spec: {
              pillars: ['liquid-geometry'],
              accent: 'pale-cyan',
              secondary: 'lavender',
              treatment: 'sculptural-chrome',
              brief: art.brief
            },
            source: 'gemini-3.1-flash-image:conditioned',
            note: `KHAOS Replicated Panel ${art.panel}: ${art.name}`,
            createdAt: new Date().toISOString()
          }
        ]
      };
      // Remove from queue if present
      queue = queue.filter(j => j.id !== art.id);
    } else {
      queuedIds.push(art.id);
      const jobId = `job_${art.id.toLowerCase()}`;
      manifest.artworks[art.id] = {
        id: art.id,
        collection: '00',
        status: 'empty',
        activeVersion: null,
        approvedVersion: null,
        versions: [],
        pending: jobId
      };

      // Add to queue
      queue = queue.filter(j => j.id !== art.id);
      queue.push({
        jobId,
        id: art.id,
        prompt: art.prompt,
        aspectRatio: art.aspect,
        references: [`references/khaos/${art.ref}`],
        note: `Awaiting 08:38 UTC quota reset: ${art.name}`,
        createdAt: new Date().toISOString()
      });
    }
  }

  // 3. Update Artwork Group in data/artwork_groups.json
  const groupId = 'group_khaos_16_replicated';
  const groupName = 'KHAOS 16 Replicated References';
  const existingGroupIdx = groups.groups.findIndex(g => g.id === groupId);
  const all16Ids = ARTWORKS.map(a => a.id);
  const groupObj = {
    id: groupId,
    name: groupName,
    description: 'The 16 reference-replicated 3D liquid chrome master artworks for KHAOS Mauritius, faithful to the user-uploaded posters with zero typography, zero logos, and zero red scribbles.',
    color: '#7AE7FF',
    artworkIds: all16Ids,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  if (existingGroupIdx >= 0) {
    groups.groups[existingGroupIdx] = groupObj;
  } else {
    groups.groups.unshift(groupObj);
  }

  // Also ensure group_khaos_visual_identity contains all of them
  const khaosGroup = groups.groups.find(g => g.id === 'group_khaos_visual_identity');
  if (khaosGroup) {
    for (const id of all16Ids) {
      if (!khaosGroup.artworkIds.includes(id)) {
        khaosGroup.artworkIds.push(id);
      }
    }
  }

  // Write all updated JSON files
  await fs.writeFile(collectionPath, JSON.stringify(collection, null, 2), 'utf8');
  await fs.writeFile(manifestPath, JSON.stringify(manifest, null, 2), 'utf8');
  await fs.writeFile(queuePath, JSON.stringify({ jobs: queue }, null, 2), 'utf8');
  await fs.writeFile(groupsPath, JSON.stringify(groups, null, 2), 'utf8');

  console.log(`\nSuccessfully registered ${ARTWORKS.length} artworks:`);
  console.log(`- ${createdIds.length} active in Unapproved Batch (status: 'draft'):`, createdIds.join(', '));
  console.log(`- ${queuedIds.length} queued for 08:38 UTC quota reset:`, queuedIds.join(', '));
}

main().catch(console.error);
