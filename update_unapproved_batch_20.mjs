import fs from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

const run = promisify(execFile);
const ROOT = '/Users/alex/.gemini/antigravity/scratch/rupture-studio';

const MASTER_ARTWORKS_20 = [
  {
    id: 'RUPTURE_M156',
    num: '01',
    title: 'Twisted Liquid Chrome Hourglass',
    refPos: 'First collage, top row, first panel',
    refFile: 'references/khaos/sheet1_r1_c1.jpg',
    srcImage: '/Users/alex/.gemini/antigravity/scratch/rupture-studio/artworks/khaos_standalone_artworks/khaos_artwork_01_tectonic_pressure.jpg',
    brief: 'Twisted Liquid Chrome Hourglass — Flowing sheet of polished liquid chrome forming an hourglass ribbon twisting diagonally with bright white highlights against deep black void.',
    prompt: `Create a futuristic abstract 3D sculpture composed of an enormous flowing sheet of polished liquid chrome. The sculpture consists of a continuous, organic metallic ribbon that twists and bends through the composition, forming an elegant hourglass-like structure. The upper section enters from the top-left and curves inward towards the centre, narrowing dramatically before expanding again towards the lower-right area. Highly reflective liquid chrome, bright white highlights, deep black reflections, subtle cold blue reflections. Completely black background with large areas of negative space.`,
    accent: 'chrome',
    secondary: 'icy-blue',
    treatment: 'sculptural-chrome',
  },
  {
    id: 'RUPTURE_M157',
    num: '02',
    title: 'Vertical Digital Glitch Sculpture',
    refPos: 'First collage, top row, second panel',
    refFile: 'references/khaos/sheet1_r1_c2.jpg',
    srcImage: '/Users/alex/.gemini/antigravity/scratch/rupture-studio/artworks/new_main_artworks_20/khaos_main_artwork_02_cyberpunk_glitch.jpg',
    brief: 'Vertical Digital Glitch Sculpture — Tall central abstract metallic sculpture with aggressive digital glitch distortion, horizontal scanlines, and grayscale data blocks.',
    prompt: `Create a dark experimental digital artwork combining a vertically oriented abstract metallic sculpture with aggressive digital glitch distortion. The composition should be tall and narrow, with a central structure formed by fragmented, irregular silver and chrome surfaces. Behind and around the sculpture, introduce layers of monochromatic digital interference: horizontal scanlines, fragmented rectangular pixels, broken vertical structures and distorted grayscale blocks. Stark high-contrast lighting cutting through black void.`,
    accent: 'monochrome',
    secondary: null,
    treatment: 'glitch-datamosh',
  },
  {
    id: 'RUPTURE_M158',
    num: '03',
    title: 'Circular Chrome Portal',
    refPos: 'First collage, top row, third panel',
    refFile: 'references/khaos/sheet1_r1_c3.jpg',
    srcImage: '/Users/alex/.gemini/antigravity/scratch/rupture-studio/artworks/khaos_standalone_artworks/khaos_artwork_02_liquid_architecture.jpg',
    brief: 'Circular Chrome Portal — Imperfect organic circular chrome loop with fluid variations in thickness, surrounding a deep black central opening with secondary flowing chrome formations.',
    prompt: `Create a spectacular abstract liquid-metal sculpture dominated by an enormous circular chrome loop. The main structure resembles a thick, continuous metallic ribbon forming an imperfect circular ring, positioned slightly towards the left and centre of the image. Highly reflective silver surface capturing dramatic white studio highlights and deep black reflections. The centre of the ring must remain almost completely black. The lower-right portion features secondary flowing chrome formations curving diagonally.`,
    accent: 'chrome',
    secondary: 'icy-blue',
    treatment: 'sculptural-chrome',
  },
  {
    id: 'RUPTURE_M159',
    num: '04',
    title: 'Crystalline Chrome Explosion',
    refPos: 'First collage, top row, fourth panel',
    refFile: 'references/khaos/sheet1_r1_c4.jpg',
    srcImage: '/Users/alex/.gemini/antigravity/scratch/rupture-studio/artworks/khaos_standalone_artworks/khaos_artwork_12_structural_collision.jpg',
    brief: 'Crystalline Chrome Explosion — Frozen explosion of sharp angular metallic sheets, fractured glass-metal planes, and blade-like extensions stretching diagonally across pitch-black void.',
    prompt: `Create an abstract futuristic metallic sculpture resembling an explosion of frozen liquid chrome. The composition consists of multiple large, sharp, angular metallic sheets intersecting and folding into one another. Combination of liquid mercury, fractured glass and futuristic architectural metal. Stretches diagonally across the image with pointed extensions. Extremely reflective mirror finish with sharp specular highlights and deep black background.`,
    accent: 'chrome',
    secondary: 'icy-blue',
    treatment: 'sculptural-chrome',
  },
  {
    id: 'RUPTURE_M160',
    num: '05',
    title: 'Organic Chrome Tunnel',
    refPos: 'First collage, second row, first panel',
    refFile: 'references/khaos/sheet1_r2_c1.jpg',
    srcImage: '/Users/alex/.gemini/antigravity/scratch/rupture-studio/artworks/khaos_standalone_artworks/khaos_artwork_05_fluid_collapse.jpg',
    brief: 'Organic Chrome Tunnel — Massive flowing liquid-chrome membrane forming an irregular circular tunnel or vortex surrounding an extremely dark central core.',
    prompt: `Create a massive organic liquid-chrome structure forming an irregular circular tunnel or vortex. The main metallic structure enters from upper-left, curves around the centre, and expands into a broad sculptural formation towards lower-right. Highly reflective inner surfaces with multiple overlapping curved layers. Deep black central void, liquid mirror finish, silver-white highlights and graphite shadows.`,
    accent: 'chrome',
    secondary: 'icy-blue',
    treatment: 'sculptural-chrome',
  },
  {
    id: 'RUPTURE_M161',
    num: '06',
    title: 'Flowing Chrome Folds',
    refPos: 'First collage, second row, second panel',
    refFile: 'references/khaos/sheet1_r2_c2.jpg',
    srcImage: '/Users/alex/.gemini/antigravity/scratch/rupture-studio/artworks/khaos_standalone_artworks/khaos_artwork_04_chrome_entanglement.jpg',
    brief: 'Flowing Chrome Folds — Multiple intertwined metallic ribbons stretching diagonally from upper-left to lower-right with complex overlapping folds and mirror-like reflections.',
    prompt: `Create an abstract 3D sculpture made from multiple enormous sheets of flowing reflective chrome. Intertwined metallic ribbons stretch diagonally from upper-left to lower-right. Twisting, folding and intersecting surfaces. Highly realistic polished chrome with subtle icy-blue caustics against pitch-black void.`,
    accent: 'chrome',
    secondary: 'icy-blue',
    treatment: 'sculptural-chrome',
  },
  {
    id: 'RUPTURE_M162',
    num: '07',
    title: 'Minimal Liquid Chrome Tendril',
    refPos: 'First collage, second row, third panel',
    refFile: 'references/khaos/sheet1_r2_c3.jpg',
    srcImage: '/Users/alex/.gemini/antigravity/scratch/rupture-studio/artworks/khaos_standalone_artworks/khaos_artwork_10_liquid_tension.jpg',
    brief: 'Minimal Liquid Chrome Tendril — Elegant minimalist flowing metallic structure descending diagonally across extensive black negative space.',
    prompt: `Create a minimalist abstract liquid-metal sculpture against a completely black background. One dominant flowing metallic structure entering from upper-central portion and descending diagonally towards lower-right, gradually narrowing into an elegant organic curve. Suspended in darkness with large areas of pure black negative space.`,
    accent: 'chrome',
    secondary: 'icy-blue',
    treatment: 'sculptural-chrome',
  },
  {
    id: 'RUPTURE_M163',
    num: '08',
    title: 'Horizontal Digital Glitch Interference',
    refPos: 'First collage, second row, fourth panel',
    refFile: 'references/khaos/sheet1_r2_c4.jpg',
    srcImage: '/Users/alex/.gemini/antigravity/scratch/rupture-studio/artworks/new_main_artworks_20/khaos_main_artwork_08_pixel_sorting.jpg',
    brief: 'Horizontal Digital Glitch Interference — Aggressive horizontal pixel sorting and static bands cutting across black background with subtle metallic artifacts.',
    prompt: `Create a high-contrast monochromatic experimental digital artwork dominated by aggressive horizontal and vertical glitch distortion. Dark black background interrupted by dense horizontal bands of fragmented grayscale pixels, scanlines, and displaced data blocks. Monochromatic palette of pure black, graphite, silver and white.`,
    accent: 'monochrome',
    secondary: null,
    treatment: 'glitch-datamosh',
  },
  {
    id: 'RUPTURE_M164',
    num: '09',
    title: 'Interconnected Liquid Chrome Waves',
    refPos: 'First collage, bottom row, first wide panel',
    refFile: 'references/khaos/sheet1_r3_c1_wide.jpg',
    srcImage: '/Users/alex/.gemini/antigravity/scratch/rupture-studio/artworks/khaos_standalone_artworks/khaos_artwork_09_reflective_depth.jpg',
    brief: 'Interconnected Liquid Chrome Waves — Panoramic composition of enormous intertwined liquid-chrome ribbons sweeping horizontally across deep black void.',
    prompt: `Create a panoramic abstract 3D sculpture composed of enormous intertwined liquid-chrome ribbons stretching horizontally across the composition. Sweeping organic curves, delicate metallic bridges, and thick sculptural forms with a central intersection where ribbons twist and separate against an obsidian void.`,
    accent: 'chrome',
    secondary: 'icy-blue',
    treatment: 'sculptural-chrome',
  },
  {
    id: 'RUPTURE_M165',
    num: '10',
    title: 'Sculptural Chrome Intersection',
    refPos: 'First collage, bottom row, second wide panel',
    refFile: 'references/khaos/sheet1_r3_c2_wide.jpg',
    srcImage: '/Users/alex/.gemini/antigravity/scratch/rupture-studio/artworks/khaos_standalone_artworks/khaos_artwork_07_metallic_displacement.jpg',
    brief: 'Sculptural Chrome Intersection — Monumental liquid chrome sheets entering diagonally from the right and colliding at an intricate central multi-layer intersection.',
    prompt: `Create a monumental abstract sculpture made from several enormous sheets of liquid chrome intersecting in a dramatic 3D composition. Metallic structures enter from upper-right and lower-right, sweeping diagonally towards centre. Intricate folding, twisting and overlapping surfaces with substantial black negative space on the left.`,
    accent: 'chrome',
    secondary: 'icy-blue',
    treatment: 'sculptural-chrome',
  },
  {
    id: 'RUPTURE_M166',
    num: '11',
    title: 'Diagonal Chrome Membrane',
    refPos: 'Second collage, top row, first panel',
    refFile: 'references/khaos/sheet2_r1_c1.jpg',
    srcImage: '/Users/alex/.gemini/antigravity/scratch/rupture-studio/artworks/khaos_standalone_artworks/khaos_artwork_11_chrome_erosion.jpg',
    brief: 'Diagonal Chrome Membrane — Two intersecting organic metallic membranes stretching diagonally with smooth, stretched surfaces and micro-textured edges.',
    prompt: `Create a large futuristic abstract liquid-chrome sculpture composed of two or more intersecting organic metallic membranes. Primary structure stretches diagonally from upper-left to lower-right, intersected by a second broad metallic ribbon near the centre. Realistic mirror-polished silver metal with cold-blue highlights on pure black.`,
    accent: 'chrome',
    secondary: 'icy-blue',
    treatment: 'sculptural-chrome',
  },
  {
    id: 'RUPTURE_M167',
    num: '12',
    title: 'Circular Chrome Loop With Flowing Base',
    refPos: 'Second collage, top row, second panel',
    refFile: 'references/khaos/sheet2_r1_c2.jpg',
    srcImage: '/Users/alex/.gemini/antigravity/scratch/rupture-studio/artworks/khaos_standalone_artworks/khaos_artwork_06_abyssal_structure.jpg',
    brief: 'Circular Chrome Loop With Flowing Base — Organic circular chrome loop dominating upper composition, extending into sweeping fluid ribbons towards the lower-right.',
    prompt: `Create a futuristic abstract sculpture dominated by a large, imperfect circular chrome loop. The loop curves around a deep black central opening, with its lower section extending into flowing metallic forms sweeping towards lower-right. Single continuous piece of liquid metal suspended in darkness.`,
    accent: 'chrome',
    secondary: 'icy-blue',
    treatment: 'sculptural-chrome',
  },
  {
    id: 'RUPTURE_M168',
    num: '13',
    title: 'Vertical Monochrome Glitch Architecture',
    refPos: 'Second collage, top row, third panel',
    refFile: 'references/khaos/sheet2_r1_c3.jpg',
    srcImage: '/Users/alex/.gemini/antigravity/scratch/rupture-studio/artworks/new_main_artworks_20/khaos_main_artwork_13_blocky_vertical_glitch.jpg',
    brief: 'Vertical Monochrome Glitch Architecture — Tall vertical structure of fragmented silver digital planes interrupted by dense horizontal scanlines and data blocks.',
    prompt: `Create an experimental monochromatic digital artwork featuring an abstract vertical architectural structure distorted by intense electronic interference. Tall and narrow composition with fragmented silver digital structures and layers of horizontal glitch bands cutting through at different heights. Pure black, graphite, silver and white.`,
    accent: 'monochrome',
    secondary: null,
    treatment: 'glitch-datamosh',
  },
  {
    id: 'RUPTURE_M169',
    num: '14',
    title: 'Organic Chrome Column',
    refPos: 'Second collage, top row, fourth panel',
    refFile: 'references/khaos/sheet2_r1_c4.jpg',
    srcImage: '/Users/alex/.gemini/antigravity/scratch/rupture-studio/artworks/khaos_standalone_artworks/khaos_artwork_08_organic_fracture.jpg',
    brief: 'Organic Chrome Column — Monumental vertical column of flowing molten chrome with bulbous organic formations merging and stretching through darkness.',
    prompt: `Create a dramatic abstract sculpture composed of massive organic liquid-chrome formations. Vertical column of flowing metallic material with rounded bulbous structures merging into one another. Descends from upper area into narrower central zone, expanding below. Smooth transitions, liquid-glass characteristics and mirror reflections against black.`,
    accent: 'chrome',
    secondary: 'icy-blue',
    treatment: 'sculptural-chrome',
  },
  {
    id: 'RUPTURE_M170',
    num: '15',
    title: 'Twisted Vertical Chrome Flow',
    refPos: 'Second collage, second row, first panel',
    refFile: 'references/khaos/sheet2_r2_c1.jpg',
    srcImage: '/Users/alex/.gemini/antigravity/scratch/rupture-studio/artworks/khaos_standalone_artworks/khaos_artwork_15_unknown_material.jpg',
    brief: 'Twisted Vertical Chrome Flow — Elongated twisting chrome ribbon curving from upper-left through centre to lower-right with fluid arched crests.',
    prompt: `Create a large abstract liquid-metal sculpture featuring an elongated, twisted chrome ribbon. Enters from upper-left, descends through centre and curves towards lower-right. One portion forms a thick rounded metallic arch while another stretches into a thin flowing extension. Mirror-finish silver with subtle icy-blue accents.`,
    accent: 'chrome',
    secondary: 'icy-blue',
    treatment: 'sculptural-chrome',
  },
  {
    id: 'RUPTURE_M171',
    num: '16',
    title: 'Angular Liquid Chrome Shards',
    refPos: 'Second collage, second row, second panel',
    refFile: 'references/khaos/sheet2_r2_c2.jpg',
    srcImage: '/Users/alex/.gemini/antigravity/scratch/rupture-studio/artworks/khaos_standalone_artworks/khaos_artwork_03_fractured_monolith.jpg',
    brief: 'Angular Liquid Chrome Shards — Sharp elongated metallic planes crossing diagonally, combining fractured architectural glass facets with frozen liquid metal.',
    prompt: `Create an abstract futuristic metallic sculpture composed of large angular sheets of reflective liquid chrome. Sharp elongated metallic blade-like form extending from lower-left to upper-right, intersected by overlapping triangular and curved chrome sheets. Sharp specular edges and deep black shadows.`,
    accent: 'chrome',
    secondary: 'icy-blue',
    treatment: 'sculptural-chrome',
  },
  {
    id: 'RUPTURE_M172',
    num: '17',
    title: 'Floating Chrome Spheres',
    refPos: 'Second collage, second row, third panel',
    refFile: 'references/khaos/sheet2_r2_c3.jpg',
    srcImage: '/Users/alex/.gemini/antigravity/scratch/rupture-studio/artworks/masters/RUPTURE_M18_v1.jpg',
    brief: 'Floating Chrome Spheres — Two vertically aligned reflective chrome spheres surrounded by an organic flowing metallic ribbon in deep obsidian void.',
    prompt: `Create an elegant futuristic abstract sculpture featuring two large reflective chrome spheres suspended in a dark environment. Vertically aligned with a small separation between them, surrounded by a curving liquid-chrome ribbon partially wrapping around them. Controlled studio lighting, mirror reflections on pure black.`,
    accent: 'chrome',
    secondary: 'icy-blue',
    treatment: 'sculptural-chrome',
  },
  {
    id: 'RUPTURE_M173',
    num: '18',
    title: 'Horizontal Glitch Sculpture',
    refPos: 'Second collage, second row, fourth panel',
    refFile: 'references/khaos/sheet2_r2_c4.jpg',
    srcImage: '/Users/alex/.gemini/antigravity/scratch/rupture-studio/artworks/new_main_artworks_20/khaos_main_artwork_18_midfreq_glitch_texture.jpg',
    brief: 'Horizontal Glitch Sculpture — Layered horizontal digital scanlines and displacement blocks corrupting an abstract metallic sculpture in stark monochrome.',
    prompt: `Create an aggressive monochromatic experimental digital artwork combining horizontal glitch interference with fragmented metallic structures. Dense layers of horizontal scanlines, displaced rectangular blocks, and distorted vertical interruptions corrupting a reflective chrome structure on black.`,
    accent: 'monochrome',
    secondary: null,
    treatment: 'glitch-datamosh',
  },
  {
    id: 'RUPTURE_M174',
    num: '19',
    title: 'Flowing Chrome Wave Formation',
    refPos: 'Second collage, bottom row, first wide panel',
    refFile: 'references/khaos/sheet2_r3_c1_wide.jpg',
    srcImage: '/Users/alex/.gemini/antigravity/scratch/rupture-studio/artworks/masters/RUPTURE_M92_v1.jpg',
    brief: 'Flowing Chrome Wave Formation — Panoramic wave-like formation of liquid chrome ribbons intersecting and cresting mid-motion across obsidian void.',
    prompt: `Create a panoramic abstract sculpture composed of several elegant flowing liquid-chrome ribbons. Stretching horizontally from left to right, creating an organic wave-like composition. Two large ribbons intersect near centre forming an elongated circular opening, with delicate metallic bridges against pure black.`,
    accent: 'chrome',
    secondary: 'icy-blue',
    treatment: 'sculptural-chrome',
  },
  {
    id: 'RUPTURE_M175',
    num: '20',
    title: 'Monumental Interwoven Chrome Sculpture',
    refPos: 'Second collage, bottom row, second wide panel',
    refFile: 'references/khaos/sheet2_r3_c2_wide.jpg',
    srcImage: '/Users/alex/.gemini/antigravity/scratch/rupture-studio/artworks/masters/RUPTURE_M94_v1.jpg',
    brief: 'Monumental Interwoven Chrome Sculpture — Expansive panoramic network of sweeping liquid chrome structures folding and flowing through one another in deep space.',
    prompt: `Create a monumental abstract 3D liquid-chrome sculpture featuring multiple massive metallic membranes intersecting in a complex organic formation. Wide panoramic composition with enormous chrome structures sweeping from upper-left, upper-right and lower areas into an intricate central intersection of fluid sheets and architectural folds on black.`,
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

  const unapprovedIds = [];

  for (const art of MASTER_ARTWORKS_20) {
    const id = art.id;
    unapprovedIds.push(id);

    const targetFile = `artworks/masters/${id}_v1.jpg`;
    const targetFullPath = path.join(ROOT, targetFile);

    // Ensure the high-resolution image is copied into artworks/masters
    if (art.srcImage && existsSync(art.srcImage)) {
      await fs.copyFile(art.srcImage, targetFullPath);
      await exportImage(id, targetFullPath);
    }

    // Update collection record
    const existingColIdx = collection.artworks.findIndex((a) => a.id === id);
    const colEntry = {
      id,
      collection: '00',
      pillars: ['liquid-geometry'],
      accent: art.accent,
      secondary: art.secondary,
      treatment: art.treatment,
      brief: `[${art.num}] ${art.title} — ${art.brief}`,
      referencePanel: art.refPos,
      referenceFile: art.refFile,
      space: 'full bleed portrait',
    };
    if (existingColIdx >= 0) {
      collection.artworks[existingColIdx] = colEntry;
    } else {
      collection.artworks.push(colEntry);
    }

    // Update manifest: STRICTLY set to 'draft' so it is in the UNAPPROVED BATCH!
    manifest.artworks[id] = {
      id,
      collection: '00',
      status: 'draft', // <--- UNAPPROVED BATCH!
      activeVersion: 1,
      approvedVersion: null,
      versions: [
        {
          v: 1,
          file: targetFile,
          prompt: art.prompt,
          spec: {
            pillars: [{ id: 'liquid-geometry', weight: 1 }],
            accent: art.accent,
            secondary: art.secondary,
            treatment: art.treatment,
            referencePanel: art.refPos,
            referenceFile: art.refFile,
          },
          source: 'reference-synthesis',
          note: `[${art.num}] ${art.title} (Ref: ${art.refPos})`,
          createdAt: new Date().toISOString(),
        },
      ],
    };
  }

  // Update or Create the group "group_khaos_master_20"
  let unapprovedGroup = groupsData.groups.find((g) => g.id === 'group_khaos_unapproved_batch_20');
  if (!unapprovedGroup) {
    unapprovedGroup = {
      id: 'group_khaos_unapproved_batch_20',
      name: 'KHAOS 20 Master Artworks (Unapproved Batch)',
      description: 'The 20 standalone master artworks generated from the 20 reference panels, placed in draft status for team review and approval.',
      color: '#00F0FF',
      artworkIds: unapprovedIds,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    groupsData.groups.unshift(unapprovedGroup);
  } else {
    unapprovedGroup.artworkIds = unapprovedIds;
    unapprovedGroup.updatedAt = new Date().toISOString();
  }

  // Save changes
  await fs.writeFile(collectionPath, JSON.stringify(collection, null, 2));
  await fs.writeFile(manifestPath, JSON.stringify(manifest, null, 2));
  await fs.writeFile(groupsPath, JSON.stringify(groupsData, null, 2));

  console.log(`\n🎉 SUCCESS! All 20 KHAOS Master Artworks are in the UNAPPROVED BATCH!`);
  console.log(`- Total artworks placed in 'draft' status: ${unapprovedIds.length}`);
  console.log(`- IDs: ${unapprovedIds[0]} through ${unapprovedIds[unapprovedIds.length - 1]}`);
  console.log(`- Group created: "KHAOS 20 Master Artworks (Unapproved Batch)"`);
}

main().catch(console.error);
