import fs from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

const run = promisify(execFile);
const ROOT = '/Users/alex/.gemini/antigravity/scratch/rupture-studio';

const KHAOS_ABSTRACT_ARTWORKS = [
  {
    src: '/Users/alex/.gemini/antigravity/scratch/rupture-studio/artworks/khaos_standalone_artworks/khaos_artwork_01_tectonic_pressure.jpg',
    brief: 'KHAOS 01: Tectonic Pressure — Massive compressed metallic structures, sharp fractures, deep creases',
    accent: 'chrome',
    secondary: 'icy-blue',
    treatment: 'sculptural-chrome',
  },
  {
    src: '/Users/alex/.gemini/antigravity/scratch/rupture-studio/artworks/khaos_standalone_artworks/khaos_artwork_02_liquid_architecture.jpg',
    brief: 'KHAOS 02: Liquid Architecture — Fluid structural columns, suspended arches, cantilevering molten chrome',
    accent: 'chrome',
    secondary: 'icy-blue',
    treatment: 'sculptural-chrome',
  },
  {
    src: '/Users/alex/.gemini/antigravity/scratch/rupture-studio/artworks/khaos_standalone_artworks/khaos_artwork_03_fractured_monolith.jpg',
    brief: 'KHAOS 03: Fractured Monolith — Sheared brutalist monolith, crystalline facets, brushed steel',
    accent: 'chrome',
    secondary: 'icy-blue',
    treatment: 'sculptural-chrome',
  },
  {
    src: '/Users/alex/.gemini/antigravity/scratch/rupture-studio/artworks/khaos_standalone_artworks/khaos_artwork_04_chrome_entanglement.jpg',
    brief: 'KHAOS 04: Chrome Entanglement — Interconnected network of twisted liquid-metal ribbons and fluid tendrils',
    accent: 'chrome',
    secondary: 'icy-blue',
    treatment: 'sculptural-chrome',
  },
  {
    src: '/Users/alex/.gemini/antigravity/scratch/rupture-studio/artworks/khaos_standalone_artworks/khaos_artwork_05_fluid_collapse.jpg',
    brief: 'KHAOS 05: Fluid Collapse — Buckling sheet of liquid chrome, accordion pleats, cascading drapes',
    accent: 'chrome',
    secondary: 'icy-blue',
    treatment: 'sculptural-chrome',
  },
  {
    src: '/Users/alex/.gemini/antigravity/scratch/rupture-studio/artworks/khaos_standalone_artworks/khaos_artwork_06_abyssal_structure.jpg',
    brief: 'KHAOS 06: Abyssal Structure — Dark titanium and graphite mass emerging from infinite black void',
    accent: 'chrome',
    secondary: 'icy-blue',
    treatment: 'sculptural-chrome',
  },
  {
    src: '/Users/alex/.gemini/antigravity/scratch/rupture-studio/artworks/khaos_standalone_artworks/khaos_artwork_07_metallic_displacement.jpg',
    brief: 'KHAOS 07: Metallic Displacement — Heavy chrome slabs shifted along geometric fault lines',
    accent: 'chrome',
    secondary: 'icy-blue',
    treatment: 'sculptural-chrome',
  },
  {
    src: '/Users/alex/.gemini/antigravity/scratch/rupture-studio/artworks/khaos_standalone_artworks/khaos_artwork_08_organic_fracture.jpg',
    brief: 'KHAOS 08: Organic Fracture — Biomorphic mercury curves ruptured by razor-sharp crystalline tears',
    accent: 'chrome',
    secondary: 'icy-blue',
    treatment: 'sculptural-chrome',
  },
  {
    src: '/Users/alex/.gemini/antigravity/scratch/rupture-studio/artworks/khaos_standalone_artworks/khaos_artwork_09_reflective_depth.jpg',
    brief: 'KHAOS 09: Reflective Depth — Parabolic chrome sheets, recursive specular optical reflections',
    accent: 'chrome',
    secondary: 'icy-blue',
    treatment: 'sculptural-chrome',
  },
  {
    src: '/Users/alex/.gemini/antigravity/scratch/rupture-studio/artworks/khaos_standalone_artworks/khaos_artwork_10_liquid_tension.jpg',
    brief: 'KHAOS 10: Liquid Tension — Taut chrome sinews and stretched fluid ligaments under extreme pull',
    accent: 'chrome',
    secondary: 'icy-blue',
    treatment: 'sculptural-chrome',
  },
  {
    src: '/Users/alex/.gemini/antigravity/scratch/rupture-studio/artworks/khaos_standalone_artworks/khaos_artwork_11_chrome_erosion.jpg',
    brief: 'KHAOS 11: Chrome Erosion — Pitted honeycomb crystalline erosion and macro corroded edges',
    accent: 'chrome',
    secondary: 'icy-blue',
    treatment: 'sculptural-chrome',
  },
  {
    src: '/Users/alex/.gemini/antigravity/scratch/rupture-studio/artworks/khaos_standalone_artworks/khaos_artwork_12_structural_collision.jpg',
    brief: 'KHAOS 12: Structural Collision — Kinetic collision arrest of chrome slabs, suspended shards',
    accent: 'chrome',
    secondary: 'icy-blue',
    treatment: 'sculptural-chrome',
  },
  {
    src: '/Users/alex/.gemini/antigravity/scratch/rupture-studio/artworks/khaos_standalone_artworks/khaos_artwork_15_unknown_material.jpg',
    brief: 'KHAOS 15: Unknown Material — Non-Newtonian liquid mirror chrome, ferrofluid crystal spikes, dark titanium',
    accent: 'chrome',
    secondary: 'icy-blue',
    treatment: 'sculptural-chrome',
  },
];

const NEW_20_MAIN_ARTWORKS = [
  {
    num: 1,
    title: 'Sweeping Diagonal Chrome',
    brief: '3D abstract fluid liquid metal sculpture, sweeping diagonal organic chrome form, ultra-reflective polished silver and gunmetal surfaces, sharp folds, deep black background, dramatic studio rim lighting, high-contrast specular highlights, photorealistic 3D render',
    src: null, // pending quota reset
    accent: 'chrome',
    secondary: 'icy-blue',
    treatment: 'sculptural-chrome',
  },
  {
    num: 2,
    title: 'Cyberpunk Digital Glitch Art',
    brief: 'Cyberpunk digital glitch art background, heavy horizontal data moshing, monochrome black and white static noise, fragmented pixel distortion, scanline corruption, high-tech error aesthetic, moody and dark',
    src: '/Users/alex/.gemini/antigravity/scratch/rupture-studio/artworks/new_main_artworks_20/khaos_main_artwork_02_cyberpunk_glitch.jpg',
    accent: 'monochrome',
    secondary: null,
    treatment: 'glitch-datamosh',
  },
  {
    num: 3,
    title: 'Interlocking Toroidal Liquid Chrome Tubes',
    brief: 'Interlocking toroidal liquid chrome tubes, abstract zero-gravity metallic loops, amorphous organic silver blobs, hyper-reflective polished steel texture, deep black studio background, soft volumetric rim lighting',
    src: null,
    accent: 'chrome',
    secondary: 'icy-blue',
    treatment: 'sculptural-chrome',
  },
  {
    num: 4,
    title: 'Faceted Folded Sheet Metal Sculpture',
    brief: 'Faceted folded sheet metal sculpture, sharp geometric metallic ridges, crinkled liquid silver foil, diagonal composition, dark charcoal gradients, crisp specular highlights, industrial luxury 3D design',
    src: null,
    accent: 'chrome',
    secondary: 'icy-blue',
    treatment: 'sculptural-chrome',
  },
  {
    num: 5,
    title: 'Central Swirling Sphere of Liquid Mercury',
    brief: 'Central swirling sphere of liquid mercury, organic chrome orb, fluid vortex surface tension, warped mirror reflections, hyper-polished metallic silver texture, pure black background, cinematic contrast',
    src: null,
    accent: 'chrome',
    secondary: 'icy-blue',
    treatment: 'sculptural-chrome',
  },
  {
    num: 6,
    title: 'Interconnected Web of Liquid Metal Filaments',
    brief: 'Interconnected web of liquid metal filaments, organic cyber-organic chrome threads, stretched metallic membranes, high-tension fluid physics, dark moody background, highly detailed 3D render',
    src: null,
    accent: 'chrome',
    secondary: 'icy-blue',
    treatment: 'sculptural-chrome',
  },
  {
    num: 7,
    title: 'Minimalist Liquid Chrome Ribbon',
    brief: 'Minimalist liquid chrome ribbon, smooth curved metallic extrusion, clean futuristic industrial design, polished silver gradient, deep black void, soft studio lighting',
    src: null,
    accent: 'chrome',
    secondary: 'icy-blue',
    treatment: 'sculptural-chrome',
  },
  {
    num: 8,
    title: 'High-Contrast Pixel Sorting Art',
    brief: 'High-contrast pixel sorting art, heavy digital data corruption, stacked horizontal-vertical static noise bars, monochrome glitch texture, dark cyberpunk underground aesthetic',
    src: '/Users/alex/.gemini/antigravity/scratch/rupture-studio/artworks/new_main_artworks_20/khaos_main_artwork_08_pixel_sorting.jpg',
    accent: 'monochrome',
    secondary: null,
    treatment: 'glitch-datamosh',
  },
  {
    num: 9,
    title: 'Wide Horizontal Cascade of Liquid Chrome',
    brief: 'Wide horizontal cascade of heavy liquid chrome, complex fluid dynamics, deep metallic folds, rolling silver waves, ultra-reflective mirror finish, dark cinematic lighting',
    src: null,
    accent: 'chrome',
    secondary: 'icy-blue',
    treatment: 'sculptural-chrome',
  },
  {
    num: 10,
    title: 'Bottom-Anchored Pool with Rising Chrome Tendrils',
    brief: 'Bottom-anchored pool of liquid metal, rising organic chrome tendrils, high-gloss polished silver finish, clean dark studio backdrop, soft cinematic shadows',
    src: null,
    accent: 'chrome',
    secondary: 'icy-blue',
    treatment: 'sculptural-chrome',
  },
  {
    num: 11,
    title: 'Diagonal Cascading Sheet of Liquid Chrome',
    brief: 'Diagonal cascading sheet of liquid chrome, sharp fluid tension lines, mirror-like distortions, obsidian shadows, brilliant white specular highlights, dark background',
    src: null,
    accent: 'chrome',
    secondary: 'icy-blue',
    treatment: 'sculptural-chrome',
  },
  {
    num: 12,
    title: 'Circular Ring of Molten Chrome Portal',
    brief: 'Perfect circular ring of molten chrome, floating metallic portal, distorted hyper-reflective fluid surface, toroidal liquid silver, deep black void background',
    src: null,
    accent: 'chrome',
    secondary: 'icy-blue',
    treatment: 'sculptural-chrome',
  },
  {
    num: 13,
    title: 'Dense Blocky Vertical Glitch Art',
    brief: 'Dense blocky vertical glitch art, fragmented digital artifacts, severe white noise data blocks, experimental industrial techno aesthetic, stark black and white contrast',
    src: '/Users/alex/.gemini/antigravity/scratch/rupture-studio/artworks/new_main_artworks_20/khaos_main_artwork_13_blocky_vertical_glitch.jpg',
    accent: 'monochrome',
    secondary: null,
    treatment: 'glitch-datamosh',
  },
  {
    num: 14,
    title: 'Vertical Draped Liquid-Metal Sheets',
    brief: 'Vertical draped liquid-metal sheets, chrome fabric folds, soft ambient lighting, sharp linear reflections cascading downward, dark luxury cyber aesthetic',
    src: null,
    accent: 'chrome',
    secondary: 'icy-blue',
    treatment: 'sculptural-chrome',
  },
  {
    num: 15,
    title: 'Voluminous Wave of Liquid Chrome',
    brief: 'Voluminous wave of liquid chrome, sweeping diagonal composition, smooth organic curves, deep polished silver folds, high-end 3D metallic render',
    src: null,
    accent: 'chrome',
    secondary: 'icy-blue',
    treatment: 'sculptural-chrome',
  },
  {
    num: 16,
    title: 'Faceted Geometric Chrome Crystals',
    brief: 'Faceted geometric chrome crystals, colliding hard-edged metallic polygons, sharp crystalline reflections, rugged industrial abstract 3D sculpture, dark background',
    src: null,
    accent: 'chrome',
    secondary: 'icy-blue',
    treatment: 'sculptural-chrome',
  },
  {
    num: 17,
    title: 'Merging Spherical Chrome Droplets',
    brief: 'Merging spherical chrome droplets, liquid mercury globules, flawless distorted fish-eye reflections, hyper-polished silver surface tension, dark minimalist studio background',
    src: null,
    accent: 'chrome',
    secondary: 'icy-blue',
    treatment: 'sculptural-chrome',
  },
  {
    num: 18,
    title: 'Mid-Frequency Digital Glitch Texture',
    brief: 'Mid-frequency digital glitch texture, horizontal slicing, pixel displacement, structured black-and-white static lines, underground techno visual style',
    src: '/Users/alex/.gemini/antigravity/scratch/rupture-studio/artworks/new_main_artworks_20/khaos_main_artwork_18_midfreq_glitch_texture.jpg',
    accent: 'monochrome',
    secondary: null,
    treatment: 'glitch-datamosh',
  },
  {
    num: 19,
    title: 'Horizontal Wave-Form of Liquid Metal',
    brief: 'Horizontal wave-form of liquid metal, cresting metallic wave frozen mid-motion, gleaming chrome gradients, deep shadow valleys, high-contrast dark render',
    src: null,
    accent: 'chrome',
    secondary: 'icy-blue',
    treatment: 'sculptural-chrome',
  },
  {
    num: 20,
    title: 'Ultra-Wide Cinematic Landscape of Chrome Pools',
    brief: 'Ultra-wide cinematic landscape, expansive interconnected network of liquid chrome pools and webs, massive horizontal canvas, dramatic lighting gradients, polished silver texture',
    src: null,
    accent: 'chrome',
    secondary: 'icy-blue',
    treatment: 'sculptural-chrome',
  },
];

async function exportImage(id, src) {
  const outDir = path.join(ROOT, 'exports');
  await fs.mkdir(outDir, { recursive: true });
  const outPng = path.join(outDir, `${id}.png`);
  const outJpg = path.join(outDir, `${id}.jpg`);
  const tmp = path.join(outDir, `.tmp_${id}${path.extname(src)}`);

  try {
    const { stdout } = await run('sips', ['-g', 'pixelWidth', '-g', 'pixelHeight', src]);
    const w = Number(/pixelWidth: (\d+)/.exec(stdout)?.[1] || 1080);
    const h = Number(/pixelHeight: (\d+)/.exec(stdout)?.[1] || 1920);
    let cw = w, ch = h;
    if (w / h > 9 / 16) cw = Math.round((h * 9) / 16); else ch = Math.round((w * 16) / 9);

    await fs.copyFile(src, tmp);
    if (cw !== w || ch !== h) await run('sips', ['-c', String(ch), String(cw), tmp]);
    await run('sips', ['-z', '1920', '1080', '-s', 'format', 'png', tmp, '--out', outPng]);
    await run('sips', ['-z', '1920', '1080', '-s', 'format', 'jpeg', '-s', 'formatOptions', '95', tmp, '--out', outJpg]);
    await fs.rm(tmp, { force: true });
    console.log(`Exported 9:16 master for ${id}`);
  } catch (err) {
    console.error(`Export error for ${id}:`, err.message);
  }
}

async function main() {
  const collectionPath = path.join(ROOT, 'data/collection.json');
  const manifestPath = path.join(ROOT, 'data/manifest.json');
  const groupsPath = path.join(ROOT, 'data/artwork_groups.json');

  const collection = JSON.parse(await fs.readFile(collectionPath, 'utf8'));
  const manifest = JSON.parse(await fs.readFile(manifestPath, 'utf8'));
  const groupsData = JSON.parse(await fs.readFile(groupsPath, 'utf8'));

  const mastersDir = path.join(ROOT, 'artworks/masters');
  await fs.mkdir(mastersDir, { recursive: true });

  const addedIds = [];

  // 1. Process 13 KHAOS Abstract Artworks
  let masterNum = 143;
  for (const art of KHAOS_ABSTRACT_ARTWORKS) {
    const id = `RUPTURE_M${masterNum}`;
    masterNum++;
    addedIds.push(id);

    // Copy to artworks/masters
    const targetFile = `artworks/masters/${id}_v1.jpg`;
    const targetFullPath = path.join(ROOT, targetFile);
    await fs.copyFile(art.src, targetFullPath);

    // Export 9:16 crops for UI
    await exportImage(id, targetFullPath);

    // Update collection
    if (!collection.artworks.some((a) => a.id === id)) {
      collection.artworks.push({
        id,
        collection: '00',
        pillars: ['liquid-geometry'],
        accent: art.accent,
        secondary: art.secondary,
        treatment: art.treatment,
        brief: art.brief,
        space: 'full bleed portrait',
      });
    }

    // Update manifest -> status 'draft' so it appears in "Unapproved artwork / awaiting review"
    manifest.artworks[id] = {
      id,
      collection: '00',
      status: 'draft',
      activeVersion: 1,
      approvedVersion: null,
      versions: [
        {
          v: 1,
          file: targetFile,
          prompt: art.brief,
          spec: {
            pillars: [{ id: 'liquid-geometry', weight: 1 }],
            accent: art.accent,
            secondary: art.secondary,
            treatment: art.treatment,
          },
          source: 'agent-generated',
          note: art.brief,
          createdAt: new Date().toISOString(),
        },
      ],
    };
  }

  // 2. Process the 20 New Main Artworks
  for (const art of NEW_20_MAIN_ARTWORKS) {
    const id = `RUPTURE_M${masterNum}`;
    masterNum++;
    addedIds.push(id);

    // Update collection
    if (!collection.artworks.some((a) => a.id === id)) {
      collection.artworks.push({
        id,
        collection: '00',
        pillars: ['liquid-geometry'],
        accent: art.accent,
        secondary: art.secondary,
        treatment: art.treatment,
        brief: `[${art.num}] ${art.title} — ${art.brief}`,
        space: 'full bleed portrait',
      });
    }

    if (art.src && existsSync(art.src)) {
      // Generated artwork (e.g. glitch artworks 02, 08, 13, 18)
      const targetFile = `artworks/masters/${id}_v1.jpg`;
      const targetFullPath = path.join(ROOT, targetFile);
      await fs.copyFile(art.src, targetFullPath);
      await exportImage(id, targetFullPath);

      manifest.artworks[id] = {
        id,
        collection: '00',
        status: 'draft',
        activeVersion: 1,
        approvedVersion: null,
        versions: [
          {
            v: 1,
            file: targetFile,
            prompt: art.brief,
            spec: {
              pillars: [{ id: 'liquid-geometry', weight: 1 }],
              accent: art.accent,
              secondary: art.secondary,
              treatment: art.treatment,
            },
            source: 'algorithmic-glitch-engine',
            note: `[${art.num}] ${art.title}`,
            createdAt: new Date().toISOString(),
          },
        ],
      };
    } else {
      // Pending artwork (awaiting quota reset)
      manifest.artworks[id] = {
        id,
        collection: '00',
        status: 'empty',
        activeVersion: null,
        approvedVersion: null,
        versions: [],
        pending: true,
        spec: {
          pillars: [{ id: 'liquid-geometry', weight: 1 }],
          accent: art.accent,
          secondary: art.secondary,
          treatment: art.treatment,
          brief: art.brief,
        },
      };
    }
  }

  // 3. Update or Add KHAOS Artworks Group in data/artwork_groups.json
  let khaosGroup = groupsData.groups.find((g) => g.id === 'group_khaos_visual_identity');
  if (!khaosGroup) {
    khaosGroup = {
      id: 'group_khaos_visual_identity',
      name: 'KHAOS Visual Exploration',
      description: 'Newly generated KHAOS standalone sculptures and high-tech digital glitch artworks awaiting review and approval.',
      color: '#00F0FF',
      artworkIds: addedIds,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    groupsData.groups.unshift(khaosGroup);
  } else {
    khaosGroup.artworkIds = Array.from(new Set([...khaosGroup.artworkIds, ...addedIds]));
    khaosGroup.updatedAt = new Date().toISOString();
  }

  // Write updated files
  await fs.writeFile(collectionPath, JSON.stringify(collection, null, 2));
  await fs.writeFile(manifestPath, JSON.stringify(manifest, null, 2));
  await fs.writeFile(groupsPath, JSON.stringify(groupsData, null, 2));

  console.log(`✅ Successfully registered ${addedIds.length} artworks into Rupture Studio gallery!`);
  console.log(`- 17 artworks in 'draft' status (Awaiting Review & Approval)`);
  console.log(`- 16 artworks in 'empty/pending' status (Staged in Queue)`);
  console.log(`- Created/Updated artwork group: "KHAOS Visual Exploration"`);
}

main().catch(console.error);
