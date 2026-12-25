// generate_remaining_4.mjs
// Helper script to generate the 4 remaining KHAOS artworks once the quota resets at 08:38 UTC:
// - RUPTURE_M166 (Panel 14: Organic Chrome Column, 3:4)
// - RUPTURE_M168 (Panel 16: Angular Shards, 3:4)
// - RUPTURE_M169 (Panel 17: Floating Reflective Spheres, 3:4)
// - RUPTURE_M170 (Panel 19: Wave Formation Chrome Ribbons, 16:9)

import fs from 'node:fs/promises';
import { existsSync, copyFileSync } from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const ROOT = '/Users/alex/.gemini/antigravity/scratch/rupture-studio';
const REPL_DIR = path.join(ROOT, 'artworks/khaos_replicated_16');
const MASTERS_DIR = path.join(ROOT, 'artworks/masters');
const EXPORTS_DIR = path.join(ROOT, 'exports');

const REMAINING = [
  {
    id: 'RUPTURE_M166',
    panel: '14',
    name: 'Organic Chrome Column',
    ref: 'sheet2_r1_c4.jpg',
    targetFile: 'khaos_repl_14.jpg',
    aspect: '3:4',
    prompt: 'Monumental vertical abstract sculpture rising through composition like futuristic architectural column or totem, based directly on reference panel 14 (sheet2_r1_c4). Stacked discs, rounded metallic bulbs, intertwined fluid pillars. Polished chrome with subtle cool-blue highlights in pure black space. Standalone 3D render, strictly no typography, no letters, no logos, no borders.'
  },
  {
    id: 'RUPTURE_M168',
    panel: '16',
    name: 'Angular Shards and Floating Fragments',
    ref: 'sheet2_r2_c2.jpg',
    targetFile: 'khaos_repl_16.jpg',
    aspect: '3:4',
    prompt: 'Dynamic abstract 3D composition of sharp, angular metallic shards and fragments frozen in space, based directly on reference panel 16 (sheet2_r2_c2). Large central faceted structure surrounded by smaller floating chrome debris. Razor-sharp mirror edges, deep black void. Standalone 3D render, strictly no typography, no letters, no logos, no borders.'
  },
  {
    id: 'RUPTURE_M169',
    panel: '17',
    name: 'Floating Reflective Spheres',
    ref: 'sheet2_r2_c3.jpg',
    targetFile: 'khaos_repl_17.jpg',
    aspect: '3:4',
    prompt: 'Futuristic abstract 3D composition featuring multiple reflective spheres of varying sizes floating in zero gravity, based directly on reference panel 17 (sheet2_r2_c3). Mirror-like mercury globes reflecting one another and ambient studio lighting in pure black void. Standalone 3D render, strictly no typography, no letters, no logos, no borders.'
  },
  {
    id: 'RUPTURE_M170',
    panel: '19',
    name: 'Wave Formation Chrome Ribbons',
    ref: 'sheet2_r3_c1_wide.jpg',
    targetFile: 'khaos_repl_19.jpg',
    aspect: '16:9',
    prompt: 'Panoramic abstract 3D sculpture composed of parallel sweeping liquid-chrome ribbons undulating in harmonious wave formation, based directly on reference panel 19 (sheet2_r3_c1_wide). Dynamic horizontal flow, razor-sharp crests, mirror reflections across obsidian void. Standalone 3D render, strictly no typography, no letters, no logos, no borders.'
  }
];

console.log('KHAOS Remaining 4 Artworks Generation Manifest ready.');
console.log('Quota Reset Timestamp: 08:38:00 UTC (~04:38 AM Mauritian / UTC+4: 12:38 PM).');
console.log('Artworks to generate:');
REMAINING.forEach(r => console.log(`- ${r.id} (Panel ${r.panel}): ${r.name} [Aspect: ${r.aspect}]`));
