import fs from 'node:fs/promises';
import path from 'node:path';

const ROOT = '/Users/alex/.gemini/antigravity/scratch/rupture-studio';

const KHAOS_20_SPECS = [
  { id: 'KHAOS_01', num: '01', title: 'Twisted Liquid Chrome Hourglass', refPos: 'Sheet 1, Top Row, Panel 1', refFile: 'references/khaos/sheet1_r1_c1.jpg' },
  { id: 'KHAOS_02', num: '02', title: 'Vertical Digital Glitch Sculpture', refPos: 'Sheet 1, Top Row, Panel 2', refFile: 'references/khaos/sheet1_r1_c2.jpg' },
  { id: 'KHAOS_03', num: '03', title: 'Circular Chrome Portal', refPos: 'Sheet 1, Top Row, Panel 3', refFile: 'references/khaos/sheet1_r1_c3.jpg' },
  { id: 'KHAOS_04', num: '04', title: 'Crystalline Chrome Explosion', refPos: 'Sheet 1, Top Row, Panel 4', refFile: 'references/khaos/sheet1_r1_c4.jpg' },
  { id: 'KHAOS_05', num: '05', title: 'Organic Chrome Tunnel', refPos: 'Sheet 1, Second Row, Panel 1', refFile: 'references/khaos/sheet1_r2_c1.jpg' },
  { id: 'KHAOS_06', num: '06', title: 'Flowing Chrome Folds', refPos: 'Sheet 1, Second Row, Panel 2', refFile: 'references/khaos/sheet1_r2_c2.jpg' },
  { id: 'KHAOS_07', num: '07', title: 'Minimal Liquid Chrome Tendril', refPos: 'Sheet 1, Second Row, Panel 3', refFile: 'references/khaos/sheet1_r2_c3.jpg' },
  { id: 'KHAOS_08', num: '08', title: 'Horizontal Digital Glitch Interference', refPos: 'Sheet 1, Second Row, Panel 4', refFile: 'references/khaos/sheet1_r2_c4.jpg' },
  { id: 'KHAOS_09', num: '09', title: 'Interconnected Liquid Chrome Waves', refPos: 'Sheet 1, Bottom Row, Wide Panel 1', refFile: 'references/khaos/sheet1_r3_c1_wide.jpg' },
  { id: 'KHAOS_10', num: '10', title: 'Sculptural Chrome Intersection', refPos: 'Sheet 1, Bottom Row, Wide Panel 2', refFile: 'references/khaos/sheet1_r3_c2_wide.jpg' },
  { id: 'KHAOS_11', num: '11', title: 'Diagonal Chrome Membrane', refPos: 'Sheet 2, Top Row, Panel 1', refFile: 'references/khaos/sheet2_r1_c1.jpg' },
  { id: 'KHAOS_12', num: '12', title: 'Circular Chrome Loop With Flowing Base', refPos: 'Sheet 2, Top Row, Panel 2', refFile: 'references/khaos/sheet2_r1_c2.jpg' },
  { id: 'KHAOS_13', num: '13', title: 'Vertical Monochrome Glitch Architecture', refPos: 'Sheet 2, Top Row, Panel 3', refFile: 'references/khaos/sheet2_r1_c3.jpg' },
  { id: 'KHAOS_14', num: '14', title: 'Organic Chrome Column', refPos: 'Sheet 2, Top Row, Panel 4', refFile: 'references/khaos/sheet2_r1_c4.jpg' },
  { id: 'KHAOS_15', num: '15', title: 'Twisted Vertical Chrome Flow', refPos: 'Sheet 2, Second Row, Panel 1', refFile: 'references/khaos/sheet2_r2_c1.jpg' },
  { id: 'KHAOS_16', num: '16', title: 'Angular Liquid Chrome Shards', refPos: 'Sheet 2, Second Row, Panel 2', refFile: 'references/khaos/sheet2_r2_c2.jpg' },
  { id: 'KHAOS_17', num: '17', title: 'Floating Chrome Spheres', refPos: 'Sheet 2, Second Row, Panel 3', refFile: 'references/khaos/sheet2_r2_c3.jpg' },
  { id: 'KHAOS_18', num: '18', title: 'Horizontal Glitch Sculpture', refPos: 'Sheet 2, Second Row, Panel 4', refFile: 'references/khaos/sheet2_r2_c4.jpg' },
  { id: 'KHAOS_19', num: '19', title: 'Flowing Chrome Wave Formation', refPos: 'Sheet 2, Bottom Row, Wide Panel 1', refFile: 'references/khaos/sheet2_r3_c1_wide.jpg' },
  { id: 'KHAOS_20', num: '20', title: 'Monumental Interwoven Chrome Sculpture', refPos: 'Sheet 2, Bottom Row, Wide Panel 2', refFile: 'references/khaos/sheet2_r3_c2_wide.jpg' },
];

async function clean() {
  const collectionPath = path.join(ROOT, 'data/collection.json');
  const manifestPath = path.join(ROOT, 'data/manifest.json');
  const groupsPath = path.join(ROOT, 'data/artwork_groups.json');

  const collection = JSON.parse(await fs.readFile(collectionPath, 'utf8'));
  const manifest = JSON.parse(await fs.readFile(manifestPath, 'utf8'));
  const groupsData = JSON.parse(await fs.readFile(groupsPath, 'utf8'));

  // Remove the RUPTURE_M156-M175 entries that had placeholder/reused images
  const idsToRemove = new Set(Array.from({ length: 20 }, (_, i) => `RUPTURE_M${156 + i}`));
  collection.artworks = collection.artworks.filter(a => !idsToRemove.has(a.id));
  for (const id of idsToRemove) {
    delete manifest.artworks[id];
  }

  // Also clean up any placeholder exports
  const exportsDir = path.join(ROOT, 'exports');
  for (const id of idsToRemove) {
    await fs.rm(path.join(exportsDir, `${id}.png`), { force: true });
    await fs.rm(path.join(exportsDir, `${id}.jpg`), { force: true });
  }

  // Remove the misleading group
  groupsData.groups = groupsData.groups.filter(g => g.id !== 'group_khaos_unapproved_batch_20');

  await fs.writeFile(collectionPath, JSON.stringify(collection, null, 2));
  await fs.writeFile(manifestPath, JSON.stringify(manifest, null, 2));
  await fs.writeFile(groupsPath, JSON.stringify(groupsData, null, 2));

  console.log('Cleaned up placeholder entries.');
}

clean().catch(console.error);
