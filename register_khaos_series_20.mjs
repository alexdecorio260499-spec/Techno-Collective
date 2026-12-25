// register_khaos_series_20.mjs
// Registers the KHAOS Series 02 collection (20 KHAOS-style liquid chrome artworks:
// RUPTURE_M172..RUPTURE_M183 generated on disk + RUPTURE_M184..RUPTURE_M191 queued awaiting quota reset).

import fs from 'node:fs/promises';
import { existsSync, copyFileSync } from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const ROOT = '/Users/alex/.gemini/antigravity/scratch/rupture-studio';
const BRAIN_DIR = '/Users/alex/.gemini/antigravity/brain/caf6c4ea-9b06-4d9f-9428-74b197be24de';
const SERIES_DIR = path.join(ROOT, 'artworks/khaos_series_20');
const MASTERS_DIR = path.join(ROOT, 'artworks/masters');
const EXPORTS_DIR = path.join(ROOT, 'exports');

const QUOTA_RESET_ISO = '2026-11-16T11:14:24Z';

const SERIES_20 = [
  {
    id: 'RUPTURE_M172',
    index: '01',
    name: 'Helical Chrome Coil',
    seriesFile: 'khaos_s2_01_helical_coil.jpg',
    srcArtifact: 'khaos_20_01_helical_coil_1794320100478.jpg',
    aspect: '3:4',
    space: 'upper-left & lower-left',
    brief: 'KHAOS Series II-01: Triple-stranded molten liquid-chrome corkscrew helix spiraling steeply along the right diagonal against generous pitch-black left negative space.',
    prompt: 'Triple-stranded molten liquid-chrome corkscrew helix spiraling gracefully along a steep diagonal from upper-right to lower-right, leaving generous clean #000000 void across the upper-left and lower-left corners. Hyper-reflective polished silver chrome, subtle steel highlights, zero typography.',
    references: ['artworks/masters/RUPTURE_M156_v1.jpg', 'artworks/masters/RUPTURE_M167_v1.jpg']
  },
  {
    id: 'RUPTURE_M173',
    index: '02',
    name: 'Split Chrome Eclipse',
    seriesFile: 'khaos_s2_02_split_eclipse.jpg',
    srcArtifact: 'khaos_20_02_split_eclipse_1794320088326.jpg',
    aspect: '3:4',
    space: 'center portal & outer margins',
    brief: 'KHAOS Series II-02: Asymmetric fractured liquid-chrome eclipse ring cleaved into two counter-balanced crescents framing an undisturbed pitch-black central void.',
    prompt: 'Fractured circular eclipse portal made of molten liquid chrome, cleaved asymmetrically into upper-left crisp crescent and heavier lower-right twin arc around an empty pure #000000 central void. Ultra-polished silver highlights, steel-blue shadow recesses, zero text.',
    references: ['artworks/masters/RUPTURE_M157_v1.jpg', 'artworks/masters/RUPTURE_M165_v1.jpg']
  },
  {
    id: 'RUPTURE_M174',
    index: '03',
    name: 'Chrome Glitch Monolith',
    seriesFile: 'khaos_s2_03_glitch_monolith.jpg',
    srcArtifact: 'khaos_20_03_glitch_monolith_1794320140574.jpg',
    aspect: '3:4',
    space: 'left column',
    brief: 'KHAOS Series II-03: Vertical brushed-titanium and mirror-chrome column aligned right-of-center, shattered horizontally by clean monochromatic scanline slices and floating shards.',
    prompt: 'Vertical mirror-chrome and brushed-titanium monolith placed center-right, shattered horizontally by crisp monochromatic digital glitch displacement slices and silver shards in pure #000000 black space, leaving clean negative space across the left side. Zero typography.',
    references: ['artworks/masters/RUPTURE_M158_v1.jpg', 'artworks/masters/RUPTURE_M168_v1.jpg']
  },
  {
    id: 'RUPTURE_M175',
    index: '04',
    name: 'Zero-G Mercury Droplets',
    seriesFile: 'khaos_s2_04_mercury_droplets.jpg',
    srcArtifact: 'khaos_20_04_mercury_droplets_1794320254964.jpg',
    aspect: '3:4',
    space: 'left half',
    brief: 'KHAOS Series II-04: Vertical chain of five elongated tear-shaped liquid mercury droplets suspended in tension along thin silver threads down the right-of-center axis.',
    prompt: 'Vertical chain of five elongated tear-shaped liquid mercury droplets pulling apart in zero gravity down the right-of-center axis, connected by viscoelastic silver filaments in pure #000000 void with vast dark space across the left. Zero typography.',
    references: ['artworks/masters/RUPTURE_M156_v1.jpg', 'artworks/masters/RUPTURE_M165_v1.jpg']
  },
  {
    id: 'RUPTURE_M176',
    index: '05',
    name: 'Brutalist Razor Fin Stack',
    seriesFile: 'khaos_s2_05_razor_fin_stack.jpg',
    srcArtifact: 'khaos_20_05_razor_fin_stack_1794320277491.jpg',
    aspect: '3:4',
    space: 'left & bottom-left',
    brief: 'KHAOS Series II-05: Stepped architectural louver stack of seven razor-thin brushed titanium and mirror chrome fins receding diagonally upper-right.',
    prompt: 'Brutalist architectural sculpture of seven knife-thin curved mirror-chrome and brushed titanium louver fins stacked in stepped diagonal perspective upper-right, sharp cold-white edge light against #000000 black left void. Zero typography.',
    references: ['artworks/masters/RUPTURE_M158_v1.jpg', 'artworks/masters/RUPTURE_M168_v1.jpg']
  },
  {
    id: 'RUPTURE_M177',
    index: '06',
    name: 'Molten Chrome Mobius Loop',
    seriesFile: 'khaos_s2_06_mobius_loop.jpg',
    srcArtifact: 'khaos_20_06_mobius_loop_1794320275013.jpg',
    aspect: '3:4',
    space: 'upper & lower thirds',
    brief: 'KHAOS Series II-06: Seamless continuous liquid-metal Mobius ribbon floating mid-frame with sweeping flat mirror bands against pure obsidian top and bottom bands.',
    prompt: 'Seamless continuous molten liquid-metal Mobius ribbon floating mid-frame in figure-eight arch with wide mirror-chrome highlights and fluid edges framed top and bottom by clean #000000 negative space. Zero typography.',
    references: ['artworks/masters/RUPTURE_M157_v1.jpg', 'artworks/masters/RUPTURE_M167_v1.jpg']
  },
  {
    id: 'RUPTURE_M178',
    index: '07',
    name: 'Shattered Mirror Prism',
    seriesFile: 'khaos_s2_07_shattered_prism.jpg',
    srcArtifact: 'khaos_20_07_shattered_prism_1794320275514.jpg',
    aspect: '3:4',
    space: 'upper-left quadrant',
    brief: 'KHAOS Series II-07: Explosive angular collision of triangular mirror-chrome prism facets and smoked quartz-metal blades surging lower-right with suspended splinters.',
    prompt: 'Explosive angular geometric collision of massive triangular mirror-chrome prism facets and smoked metal blades surging across lower-right and center-right with suspended splinters, leaving upper-left completely clean #000000 void. Zero typography.',
    references: ['artworks/masters/RUPTURE_M158_v1.jpg', 'artworks/masters/RUPTURE_M168_v1.jpg']
  },
  {
    id: 'RUPTURE_M179',
    index: '08',
    name: 'Liquid Mercury Draped Veil',
    seriesFile: 'khaos_s2_08_draped_veil.jpg',
    srcArtifact: 'khaos_20_08_draped_veil_1794320283808.jpg',
    aspect: '3:4',
    space: 'left half',
    brief: 'KHAOS Series II-08: Suspended vertical sheet of heavy liquid-mercury silk draped downward in deep sculptural chiaroscuro ripples along the right half.',
    prompt: 'Suspended vertical sheet of heavy liquid-mercury silk draped downward in deep chiaroscuro sculptural folds along the right side, tapering into spacious #000000 pure black void across the left half. Zero typography.',
    references: ['artworks/masters/RUPTURE_M160_v1.jpg', 'artworks/masters/RUPTURE_M164_v1.jpg']
  },
  {
    id: 'RUPTURE_M180',
    index: '09',
    name: 'Orbital Obsidian Mercury Halo',
    seriesFile: 'khaos_s2_09_orbital_halo.jpg',
    srcArtifact: 'khaos_20_09_orbital_halo_v3_1794320384888.jpg',
    extraVersions: [
      { artifact: 'khaos_20_09_orbital_halo_v2_1794320318790.jpg', note: 'Variant v2 — crisp studio softbox dual orbital ring' },
      { artifact: 'khaos_20_09_orbital_halo_1794320286286.jpg', note: 'Variant v3 — brushed gunmetal planet with broad liquid halo' }
    ],
    aspect: '3:4',
    space: 'upper & lower thirds',
    brief: 'KHAOS Series II-09: Levitating dark obsidian-chrome sphere ringed symmetrically by a razor-thin 28-degree tilted fluid mercury halo in deep blackness.',
    prompt: 'Dark polished obsidian-chrome sphere levitating at vertical center, encircled closely by a razor-thin 28-degree tilted annular ribbon of shimmering liquid silver mercury against symmetrical #000000 upper and lower voids. Zero typography.',
    references: ['artworks/masters/RUPTURE_M165_v1.jpg', 'artworks/masters/RUPTURE_M169_v1.jpg']
  },
  {
    id: 'RUPTURE_M181',
    index: '10',
    name: 'Horizontal Chrome Data Shear',
    seriesFile: 'khaos_s2_10_data_shear.jpg',
    srcArtifact: 'khaos_20_12_data_shear_1794320379662.jpg',
    aspect: '3:4',
    space: 'top & bottom quarters',
    brief: 'KHAOS Series II-10: Monochrome datamoshed liquid-chrome horizontal shear band slicing across the mid-frame between spacious pure-black upper and lower margins.',
    prompt: 'Aggressive horizontal kinetic shear sculpture across the middle third featuring folded liquid-chrome ribbons torn by crisp monochrome datamoshed scanline bars and silver fragments against clean #000000 upper and lower expanses. Zero typography.',
    references: ['artworks/masters/RUPTURE_M168_v1.jpg', 'artworks/masters/RUPTURE_M171_v1.jpg']
  },
  {
    id: 'RUPTURE_M182',
    index: '11',
    name: 'Coalescing Mercury Bridge',
    seriesFile: 'khaos_s2_11_mercury_bridge.jpg',
    srcArtifact: 'khaos_20_14_mercury_bridge_1794320379455.jpg',
    aspect: '3:4',
    space: 'upper-left & lower-right corners',
    brief: 'KHAOS Series II-11: Dual sculpted molten chrome masses anchored upper-right and lower-left, pulling taut viscoelastic liquid-silver filaments diagonally across the void.',
    prompt: 'Two heavy sculpted molten chrome masses anchored at upper-right and lower-left corners, connected diagonally by stretched viscoelastic mercury sinews and thin snapping silver bridges, keeping upper-left and lower-right corners clean #000000 void. Zero typography.',
    references: ['artworks/masters/RUPTURE_M156_v1.jpg', 'artworks/masters/RUPTURE_M160_v1.jpg']
  },
  {
    id: 'RUPTURE_M183',
    index: '12',
    name: 'Panoramic Acoustic Standing Wave',
    seriesFile: 'khaos_s2_12_panoramic_wave.jpg',
    srcArtifact: 'khaos_20_17_panoramic_wave_1794320119785.jpg',
    aspect: '16:9',
    space: 'widescreen top & bottom letterbox bands',
    brief: 'KHAOS Series II-12: Panoramic 16:9 ray-traced liquid-chrome acoustic standing wavecrest billowing from left before attenuating into taut silver filaments.',
    prompt: 'Panoramic 16:9 liquid-chrome acoustic standing wave sweeping horizontally edge-to-edge, billowing mercury crest peaking upper-center before tapering into taut silver harmonic filaments toward the right edge against #000000 black background. Zero typography.',
    references: ['artworks/masters/RUPTURE_M162_v1.jpg', 'artworks/masters/RUPTURE_M171_v1.jpg']
  },
  {
    id: 'RUPTURE_M184',
    index: '13',
    name: 'Tectonic Shear Wedge',
    seriesFile: 'khaos_s2_13_tectonic_wedge.jpg',
    srcArtifact: 'khaos_s2_13_tectonic_wedge_1794345461777.jpg',
    aspect: '3:4',
    space: 'upper-left & lower-right',
    brief: 'KHAOS Series II-13: Two cantilevered diagonal slabs of heavy mirror chrome hovering millimeters apart across a razor-thin diagonal void fault line.',
    prompt: 'Standalone 3D render: Two monumental cantilevered diagonal slabs of heavy liquid-forged mirror chrome hovering in tension millimeters apart across a razor-thin diagonal fault line from upper-right to lower-left against pure #000000 void. Crisp white bevel highlights, brushed steel undersides, zero typography.',
    references: ['artworks/masters/RUPTURE_M158_v1.jpg', 'artworks/masters/RUPTURE_M164_v1.jpg']
  },
  {
    id: 'RUPTURE_M185',
    index: '14',
    name: 'Cybernetic Ribbed Spine',
    seriesFile: 'khaos_s2_14_ribbed_spine.jpg',
    srcArtifact: 'khaos_s2_14_ribbed_spine_1794345470496.jpg',
    aspect: '3:4',
    space: 'left half',
    brief: 'KHAOS Series II-14: Articulated vertical totem of fluid liquid-titanium vertebrae ribs rising gently down the right third with hollow black intervals.',
    prompt: 'Standalone 3D render: Cybernetic abstract biomechanical spine totem rising along the right third, articulated fluid silver-chrome vertebrae ribs curving gently in S-form with dark intervals and wide #000000 negative space on the left. Zero typography.',
    references: ['artworks/masters/RUPTURE_M166_v1.jpg', 'artworks/masters/RUPTURE_M156_v1.jpg']
  },
  {
    id: 'RUPTURE_M186',
    index: '15',
    name: 'Inverted Chrome Apex',
    seriesFile: 'khaos_s2_15_inverted_apex.jpg',
    srcArtifact: 'khaos_s2_15_inverted_apex_v2_1794345520459.jpg',
    extraVersions: [
      { artifact: 'khaos_s2_15_inverted_apex_1794345472157.jpg', note: 'Variant v2 — crisp specular chevron summit' }
    ],
    aspect: '3:4',
    space: 'upper 45% canvas',
    brief: 'KHAOS Series II-15: Minimalist chevron pinnacle of heavy molten chrome converging sharply below center, leaving pure undisturbed upper black space.',
    prompt: 'Standalone 3D render: Minimalist architectural chevron sculpture in thick molten liquid chrome rising steeply from lower-left and lower-right into a sharp central pinnacle apex below mid-height, keeping upper 45% pure #000000 black void. Zero typography.',
    references: ['artworks/masters/RUPTURE_M161_v1.jpg', 'artworks/masters/RUPTURE_M164_v1.jpg']
  },
  {
    id: 'RUPTURE_M187',
    index: '16',
    name: 'Submerged Glass-Metal Vortex',
    seriesFile: 'khaos_s2_16_glass_vortex.jpg',
    srcArtifact: 'khaos_s2_16_glass_vortex_1794345478638.jpg',
    aspect: '3:4',
    space: 'upper & lower margins',
    brief: 'KHAOS Series II-16: Spiraling turbine blades of smoked silica glass and liquid mirror chrome curving inward around a deep pitch-black eye.',
    prompt: 'Standalone 3D render: Spiraling turbine vortex of translucent dark smoked silica and liquid mirror chrome blades curving inward around a deep pitch-black hollow core slightly right-of-axis, fading cleanly into #000000 top and bottom void. Zero typography.',
    references: ['artworks/masters/RUPTURE_M157_v1.jpg', 'artworks/masters/RUPTURE_M165_v1.jpg']
  },
  {
    id: 'RUPTURE_M188',
    index: '17',
    name: 'Minimalist Crescent Blade',
    seriesFile: 'khaos_s2_17_crescent_blade.jpg',
    aspect: '3:4',
    space: 'left 65% canvas',
    brief: 'KHAOS Series II-17 [QUEUED]: Ultra-clean single vertical crescent blade of mirror titanium slicing down the right margin amidst vast architectural darkness.',
    prompt: 'Standalone 3D render: Minimalist single razor-sharp vertical crescent blade of ultra-polished mirror titanium slicing gracefully down the right third against 65% undisturbed #000000 pitch-black space. Crisp white edge reflection, zero typography.',
    references: ['artworks/masters/RUPTURE_M161_v1.jpg', 'artworks/masters/RUPTURE_M167_v1.jpg']
  },
  {
    id: 'RUPTURE_M189',
    index: '18',
    name: 'Panoramic Brutalist Chrome Truss',
    seriesFile: 'khaos_s2_18_panoramic_truss.jpg',
    aspect: '16:9',
    space: 'widescreen top & bottom letterbox bands',
    brief: 'KHAOS Series II-18 [QUEUED]: Panoramic 16:9 cantilevering architectural liquid-chrome truss and angular mirror struts spanning horizon-to-horizon.',
    prompt: 'Standalone 16:9 panoramic 3D render: Brutalist cantilevering architectural liquid-chrome truss and intersecting mirror-titanium struts suspended horizontally in pitch #000000 void, crisp specular bevels, zero typography.',
    references: ['artworks/masters/RUPTURE_M163_v1.jpg', 'artworks/masters/RUPTURE_M171_v1.jpg']
  },
  {
    id: 'RUPTURE_M190',
    index: '19',
    name: 'Panoramic Twin Mercury Vortex',
    seriesFile: 'khaos_s2_19_panoramic_twin_vortex.jpg',
    srcArtifact: 'khaos_s2_19_panoramic_twin_vortex_1794345727534.jpg',
    aspect: '16:9',
    space: 'widescreen top & bottom letterbox bands',
    brief: 'KHAOS Series II-19: Dual interlocking horizontal liquid-chrome whirlpool eddies linked by taut filaments across a 16:9 obsidian stage.',
    prompt: 'Standalone 16:9 panoramic 3D render: Dual interlocking horizontal liquid-chrome vortices stretching left-to-right across #000000 black space, joined at the center by razor-thin fluid filament bridges and icy silver highlights. Zero typography.',
    references: ['artworks/masters/RUPTURE_M162_v1.jpg', 'artworks/masters/RUPTURE_M170_v1.jpg']
  },
  {
    id: 'RUPTURE_M191',
    index: '20',
    name: 'Panoramic Glitch Horizon Fracture',
    seriesFile: 'khaos_s2_20_panoramic_glitch.jpg',
    aspect: '16:9',
    space: 'widescreen top & bottom letterbox bands',
    brief: 'KHAOS Series II-20 [QUEUED]: Horizontal 16:9 chrome horizon sheet cleaved cleanly by monochrome digital displacement streaks and mirrored fractures.',
    prompt: 'Standalone 16:9 panoramic 3D render: Heavy undulating liquid-chrome horizon sheet bisected laterally by crisp monochrome pixel-displacement scanlines and fractured silver glass splinters against pure #000000 void. Zero typography.',
    references: ['artworks/masters/RUPTURE_M162_v1.jpg', 'artworks/masters/RUPTURE_M168_v1.jpg']
  }
];

function makeStudioExport(srcImg, exportJpg, exportPng) {
  copyFileSync(srcImg, exportJpg);
  try {
    const info = execFileSync('sips', ['-g', 'pixelWidth', '-g', 'pixelHeight', exportJpg], { encoding: 'utf8' });
    const w = Number(info.match(/pixelWidth:\s*(\d+)/)?.[1] || 896);
    if (w > 1080) {
      execFileSync('sips', ['--resampleWidth', '1080', exportJpg], { stdio: 'ignore' });
    }
    execFileSync('sips', ['--padToHeightWidth', '1920', '1080', '--padColor', '050505', exportJpg], { stdio: 'ignore' });
    execFileSync('sips', ['-s', 'format', 'png', exportJpg, '--out', exportPng], { stdio: 'ignore' });
  } catch (err) {
    console.warn(`sips fallback on ${path.basename(exportJpg)}: ${err.message}`);
    copyFileSync(srcImg, exportPng);
  }
}

async function main() {
  await fs.mkdir(SERIES_DIR, { recursive: true });
  await fs.mkdir(MASTERS_DIR, { recursive: true });
  await fs.mkdir(EXPORTS_DIR, { recursive: true });

  const collectionPath = path.join(ROOT, 'data/collection.json');
  const manifestPath = path.join(ROOT, 'data/manifest.json');
  const queuePath = path.join(ROOT, 'queue/jobs.json');
  const groupsPath = path.join(ROOT, 'data/artwork_groups.json');

  const collection = JSON.parse(await fs.readFile(collectionPath, 'utf8'));
  const manifest = JSON.parse(await fs.readFile(manifestPath, 'utf8'));
  const queueData = JSON.parse(await fs.readFile(queuePath, 'utf8').catch(() => '{"jobs":[]}'));
  let queue = Array.isArray(queueData) ? queueData : (queueData.jobs || []);
  const groups = JSON.parse(await fs.readFile(groupsPath, 'utf8').catch(() => '{"groups":[]}'));

  const generatedIds = [];
  const queuedIds = [];

  for (const item of SERIES_20) {
    const srcArtifactPath = item.srcArtifact ? path.join(BRAIN_DIR, item.srcArtifact) : null;
    const seriesFilePath = path.join(SERIES_DIR, item.seriesFile);
    if (srcArtifactPath && existsSync(srcArtifactPath)) {
      copyFileSync(srcArtifactPath, seriesFilePath);
    }

    const colRec = {
      id: item.id,
      collection: '00',
      pillars: ['liquid-geometry'],
      accent: 'pale-cyan',
      secondary: 'lavender',
      treatment: 'sculptural-chrome',
      brief: item.brief,
      space: item.space,
      series: 'KHAOS Series 02',
      aspectRatio: item.aspect
    };
    const existingColIdx = collection.artworks.findIndex((a) => a.id === item.id);
    if (existingColIdx >= 0) collection.artworks[existingColIdx] = colRec;
    else collection.artworks.push(colRec);

    if (existsSync(seriesFilePath)) {
      generatedIds.push(item.id);
      const masterRel = `artworks/masters/${item.id}_v1.jpg`;
      copyFileSync(seriesFilePath, path.join(ROOT, masterRel));
      makeStudioExport(seriesFilePath, path.join(EXPORTS_DIR, `${item.id}.jpg`), path.join(EXPORTS_DIR, `${item.id}.png`));

      const versions = [
        {
          v: 1,
          file: masterRel,
          prompt: item.prompt,
          spec: {
            pillars: ['liquid-geometry'],
            accent: 'pale-cyan',
            secondary: 'lavender',
            treatment: 'sculptural-chrome',
            brief: item.brief
          },
          source: 'gemini-3.1-flash-image:image-generator',
          note: `KHAOS Series II-${item.index}: ${item.name}`,
          createdAt: new Date().toISOString()
        }
      ];

      if (Array.isArray(item.extraVersions)) {
        item.extraVersions.forEach((ev, idx) => {
          const evSrc = path.join(BRAIN_DIR, ev.artifact);
          if (existsSync(evSrc)) {
            const vNum = idx + 2;
            const evRel = `artworks/masters/${item.id}_v${vNum}.jpg`;
            copyFileSync(evSrc, path.join(ROOT, evRel));
            versions.push({
              v: vNum,
              file: evRel,
              prompt: item.prompt,
              spec: versions[0].spec,
              source: 'gemini-3.1-flash-image:image-generator',
              note: `KHAOS Series II-${item.index}: ${item.name} (${ev.note})`,
              createdAt: new Date().toISOString()
            });
          }
        });
      }

      manifest.artworks[item.id] = {
        id: item.id,
        collection: '00',
        status: 'draft',
        activeVersion: 1,
        approvedVersion: null,
        versions
      };
      queue = queue.filter((j) => j.id !== item.id);
    } else {
      queuedIds.push(item.id);
      const jobId = `job_${item.id.toLowerCase()}`;
      manifest.artworks[item.id] = {
        id: item.id,
        collection: '00',
        status: 'empty',
        activeVersion: null,
        approvedVersion: null,
        versions: [],
        pending: jobId
      };
      queue = queue.filter((j) => j.id !== item.id);
      queue.push({
        jobId,
        id: item.id,
        prompt: item.prompt,
        aspectRatio: item.aspect,
        references: item.references,
        spec: {
          pillars: ['liquid-geometry'],
          accent: 'chrome',
          secondary: 'icy-steel',
          treatment: 'sculptural-chrome',
          brief: item.brief
        },
        note: `Blocked by gemini-3.1-flash-image 429 quota exhaustion; retry after ${QUOTA_RESET_ISO} (${item.name})`,
        createdAt: new Date().toISOString()
      });
    }
  }

  const groupId = 'group_khaos_series_02';
  const groupObj = {
    id: groupId,
    name: 'KHAOS Series 02 — Liquid Chrome',
    description: `Extended KHAOS liquid-chrome & monochrome sculptural collection (${generatedIds.length} generated ready on disk; ${queuedIds.length} remaining queued concepts (${queuedIds.join(', ')}) awaiting post-quota reset at ${QUOTA_RESET_ISO}).`,
    color: '#D8E0EB',
    artworkIds: generatedIds,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  const gIdx = groups.groups.findIndex((g) => g.id === groupId);
  if (gIdx >= 0) groups.groups[gIdx] = groupObj;
  else {
    // Place directly after group_khaos_16_replicated
    const g4Idx = groups.groups.findIndex((g) => g.id === 'group_khaos_16_replicated');
    if (g4Idx >= 0) groups.groups.splice(g4Idx + 1, 0, groupObj);
    else groups.groups.unshift(groupObj);
  }

  await fs.writeFile(collectionPath, JSON.stringify(collection, null, 2), 'utf8');
  await fs.writeFile(manifestPath, JSON.stringify(manifest, null, 2), 'utf8');
  await fs.writeFile(queuePath, JSON.stringify({ jobs: queue }, null, 2), 'utf8');
  await fs.writeFile(groupsPath, JSON.stringify(groups, null, 2), 'utf8');

  console.log(`Registered ${generatedIds.length} generated KHAOS Series 02 artworks: ${generatedIds.join(', ')}`);
  console.log(`Queued ${queuedIds.length} remaining KHAOS Series 02 artworks (quota reset ${QUOTA_RESET_ISO}): ${queuedIds.join(', ')}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
