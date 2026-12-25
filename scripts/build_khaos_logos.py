#!/usr/bin/env python3
"""
KHAOS LOGO FOUNDRY — 6 Original Production Vector SVG Logo Systems
Generates crisp, mathematically aligned, production-ready vector .SVG logo assets in:
  public/logos/
    - KHAOS_Logo_01_Fractured_Monolith_mark.svg  & _lockup.svg
    - KHAOS_Logo_02_Event_Horizon_mark.svg       & _lockup.svg
    - KHAOS_Logo_03_Tectonic_Sigil_mark.svg      & _lockup.svg
    - KHAOS_Logo_04_Frequency_Rupture_mark.svg   & _lockup.svg
    - KHAOS_Logo_05_Liquid_Dagger_mark.svg       & _lockup.svg
    - KHAOS_Logo_06_Industrial_Seal_mark.svg     & _lockup.svg
    - khaos_logos_manifest.json

Every symbol is engineered on a strict 512x512 grid so it scales cleanly from a 24px favicon
and IG avatar up to massive stage banners, vinyl labels, and laser projections.
"""

import json
import os

ROOT = "/Users/alex/.gemini/antigravity/scratch/rupture-studio"
LOGOS_DIR = os.path.join(ROOT, "public", "logos")
os.makedirs(LOGOS_DIR, exist_ok=True)

# Exact KHAOS custom vector wordmark paths (972 x 130 coordinate system)
WORDMARK_PATHS = [
    "M 0,0 H 28 V 130 H 0 Z M 35,54 V 78 L 130,130 H 170 L 62,65 L 170,0 H 130 Z",
    "M 196,0 H 224 V 130 H 196 Z M 231,52 H 331 V 78 H 231 Z M 338,0 H 366 V 130 H 338 Z",
    "M 394,130 L 466,0 H 502 L 574,130 H 540 L 484,26 L 428,130 Z",
    "M 625,0 H 747 L 772,25 V 105 L 747,130 H 625 L 600,105 V 25 Z M 635,25 L 628,32 V 98 L 635,105 H 737 L 744,98 V 32 L 737,25 Z",
    "M 825,0 H 966 L 972,6 V 25 H 835 L 828,32 V 45 L 835,52 H 947 L 972,77 V 105 L 947,130 H 806 L 800,124 V 105 H 937 L 944,98 V 84 L 937,77 H 825 L 800,52 V 25 Z"
]


def chrome_defs(uid):
    return f'''  <defs>
    <linearGradient id="{uid}_chrome" x1="10%" y1="0%" x2="90%" y2="100%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="24%" stop-color="#DCE3EE"/>
      <stop offset="48%" stop-color="#6F7888"/>
      <stop offset="60%" stop-color="#F8FAFC"/>
      <stop offset="80%" stop-color="#9BA5B6"/>
      <stop offset="100%" stop-color="#E8EEF6"/>
    </linearGradient>
    <linearGradient id="{uid}_sheen" x1="0%" y1="0%" x2="100%" y2="25%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.9"/>
      <stop offset="50%" stop-color="#7AE7FF" stop-opacity="0.25"/>
      <stop offset="100%" stop-color="#C8D2E0" stop-opacity="0.75"/>
    </linearGradient>
  </defs>'''


# =============================================================================
# 6 DISTINCT VECTOR SYMBOL MARKS (512 x 512 GRID, USE fill="currentColor" OR FILL VAR)
# =============================================================================

def mark_01_fractured_monolith(fill="currentColor", accent="#7AE7FF"):
    """
    CONCEPT 01 — THE FRACTURED MONOLITH (Split-K Architectural Emblem)
    A brutalist geometric K cleaved cleanly across a 18° oblique tectonic fault line,
    with suspended upper blade and heavy lower anchor pillar.
    """
    return f'''  <g fill="{fill}">
    <!-- Upper-left fractured pillar (sheared slightly right above fault line) -->
    <polygon points="122,74 202,74 202,226 122,256"/>
    <!-- Lower-left grounded monolith stem -->
    <polygon points="104,296 184,266 184,438 104,438"/>
    <!-- Upper-right detached diagonal blade -->
    <polygon points="228,216 346,74 426,74 282,248 228,236"/>
    <!-- Lower-right heavy kicking wedge -->
    <polygon points="214,274 294,254 416,438 326,438 214,298"/>
    <!-- Precision registration notch at upper right -->
    <rect x="386" y="74" width="22" height="12" fill="{accent}" opacity="0.9"/>
  </g>'''


def mark_02_event_horizon(fill="currentColor", accent="#7AE7FF"):
    """
    CONCEPT 02 — THE EVENT HORIZON (Orbital Chrome Portal & Frequency Split)
    Two opposing razor-tapered orbital arcs enclosing a deep obsidian void,
    intersected by an asymmetric vertical signal blade forming an abstract K/O portal.
    """
    return f'''  <g fill="{fill}">
    <!-- Outer left-top eccentric orbital arc -->
    <path d="M 244,64 C 132,70 58,158 64,268 C 68,342 110,404 174,434 L 194,382 C 148,358 118,314 116,262 C 112,184 166,120 244,114 Z"/>
    <!-- Outer right-bottom eccentric orbital arc (counter-phase) -->
    <path d="M 268,448 C 380,442 454,354 448,244 C 444,170 402,108 338,78 L 318,130 C 364,154 394,198 396,250 C 400,328 346,392 268,398 Z"/>
    <!-- Central vertical monolithic axis needle + K chevron vector inside the portal -->
    <polygon points="208,144 242,144 242,368 208,368"/>
    <polygon points="256,246 336,162 374,162 284,256 376,350 336,350 256,266"/>
    <!-- Subtle icy-blue frequency phase dot on orbital gap -->
    <circle cx="256" cy="89" r="9" fill="{accent}"/>
    <circle cx="256" cy="423" r="9" fill="{accent}"/>
  </g>'''


def mark_03_tectonic_sigil(fill="currentColor", accent="#7AE7FF"):
    """
    CONCEPT 03 — THE TECTONIC SIGIL (Symmetrical Mirrored K-Crest / Hourglass)
    Two razor-sharp opposing K chevrons mirrored around a central obsidian diamond void.
    Iconic occult-industrial Berlin techno stamp.
    """
    return f'''  <g fill="{fill}">
    <!-- Left vertical blade pillar -->
    <polygon points="88,88 144,88 144,424 88,424"/>
    <!-- Right vertical blade pillar -->
    <polygon points="368,88 424,88 424,424 368,424"/>
    <!-- Upper converging V-chevron (forms top arms of dual K) -->
    <polygon points="158,88 214,88 256,192 298,88 354,88 274,242 238,242"/>
    <!-- Lower diverging inverted chevron (forms bottom legs of dual K) -->
    <polygon points="238,270 274,270 354,424 298,424 256,320 214,424 158,424"/>
    <!-- Central diamond void core spark -->
    <polygon points="256,232 276,256 256,280 236,256" fill="{accent}"/>
  </g>'''


def mark_04_frequency_rupture(fill="currentColor", accent="#7AE7FF"):
    """
    CONCEPT 04 — THE FREQUENCY RUPTURE (Phase-Shift Standing Wave Crest)
    Five precision architectural bars sheared along a central diagonal fault line —
    evoking hypnotic 142 BPM groove, modular oscillators, and tectonic strata.
    """
    return f'''  <g fill="{fill}">
    <!-- Bar 1 (top) -->
    <polygon points="94,104 282,104 264,148 94,148"/>
    <polygon points="304,104 422,104 422,148 286,148"/>
    <!-- Bar 2 -->
    <polygon points="74,168 254,168 236,212 74,212"/>
    <polygon points="276,168 438,168 438,212 258,212"/>
    <!-- Bar 3 (center phase rupture with icy-blue accent pulse) -->
    <polygon points="94,232 226,232 208,276 94,276"/>
    <polygon points="248,232 418,232 418,276 230,276"/>
    <!-- Bar 4 -->
    <polygon points="74,296 254,296 236,340 74,340"/>
    <polygon points="276,296 438,296 438,340 258,340"/>
    <!-- Bar 5 (bottom) -->
    <polygon points="94,360 282,360 264,404 94,404"/>
    <polygon points="304,360 422,360 422,404 286,404"/>
    <!-- Razor fault-line signal slash -->
    <polygon points="292,82 308,82 220,428 204,428" fill="{accent}" opacity="0.88"/>
  </g>'''


def mark_05_liquid_dagger(fill="currentColor", accent="#7AE7FF"):
    """
    CONCEPT 05 — THE LIQUID DAGGER (High-Contrast Couture Astroid + K Slash)
    Sculptural concave 4-point chrome star / blade pierced by an asymmetric K-axis needle.
    Bridges Berlin underground techno with Rick Owens / Mugler high-fashion severity.
    """
    return f'''  <g fill="{fill}">
    <!-- Sculptural 4-point concave liquid star with hollow diamond center -->
    <path fill-rule="evenodd" d="
      M 256,56
      Q 274,218 456,256
      Q 274,294 256,456
      Q 238,294 56,256
      Q 238,218 256,56 Z
      M 256,168
      Q 266,240 344,256
      Q 266,272 256,344
      Q 246,272 168,256
      Q 246,240 256,168 Z
    "/>
    <!-- Diagonal couture knife-blade slashing through the star -->
    <polygon points="118,412 372,102 396,102 142,412"/>
    <!-- Fine needle crosshair accent -->
    <polygon points="256,232 280,256 256,280 232,256" fill="{accent}"/>
  </g>'''


def mark_06_industrial_seal(fill="currentColor", accent="#7AE7FF"):
    """
    CONCEPT 06 — THE INDUSTRIAL SEAL (Octagonal Modular Collective Stamp)
    Chamfered octagonal technical housing enclosing an architectural K·H monogram
    with modular corner notches — built for white-label 12" vinyl & ticket stamps.
    """
    return f'''  <g fill="{fill}">
    <!-- Outer chamfered octagonal frame with top/bottom stencil breaks -->
    <path d="M 164,68 H 236 V 92 H 174 L 92,174 V 338 L 174,420 H 236 V 444 H 164 L 68,348 V 164 Z"/>
    <path d="M 276,68 H 348 L 444,164 V 348 L 348,444 H 276 V 420 H 338 L 420,338 V 174 L 338,92 H 276 Z"/>
    <!-- Interlocked architectural K-H core inside octagon -->
    <polygon points="150,154 186,154 186,358 150,358"/>
    <polygon points="196,242 292,154 342,154 232,256 342,358 292,358 196,270"/>
    <polygon points="326,154 362,154 362,358 326,358"/>
    <!-- Precision coordinate notch bars -->
    <rect x="248" y="68" width="16" height="24" fill="{accent}"/>
    <rect x="248" y="420" width="16" height="24" fill="{accent}"/>
  </g>'''


LOGO_SPECS = [
    {
        "id": "01",
        "slug": "KHAOS_Logo_01_Fractured_Monolith",
        "name": "01 // THE FRACTURED MONOLITH",
        "subtitle": "Split-K Tectonic Emblem",
        "vibe": "Brutalist · Industrial · Architectural",
        "story": "A monolithic geometric K cleaved cleanly across an 18° oblique fault line — the upper blade hovers detached above a grounded concrete stem. Reads instantly at 24px (IG avatar) and hits like concrete at 10m.",
        "best_for": "Primary collective avatar, concrete stencils, wristbands, & Fracture/Monolith posters",
        "builder": mark_01_fractured_monolith,
        "recommended": True
    },
    {
        "id": "02",
        "slug": "KHAOS_Logo_02_Event_Horizon",
        "name": "02 // THE EVENT HORIZON",
        "subtitle": "Orbital Chrome Portal & Frequency Core",
        "vibe": "Hypnotic · Circular · Edition G4 DNA",
        "story": "Directly translates KHAOS's iconic Edition G4 circular chrome portals into a pure vector emblem: opposing counter-phase orbital arcs framing an inner K frequency vector and twin phase nodes.",
        "best_for": "Vinyl center labels, motion Reel portal intros (Post 01), & IG circular profile avatar",
        "builder": mark_02_event_horizon,
        "recommended": True
    },
    {
        "id": "03",
        "slug": "KHAOS_Logo_03_Tectonic_Sigil",
        "name": "03 // THE TECTONIC SIGIL",
        "subtitle": "Symmetrical Dual-K Hourglass Crest",
        "vibe": "Occult-Industrial · Monumental · Symmetrical",
        "story": "Two razor-sharp K chevrons mirrored around a hollow obsidian diamond core. Symmetrical, monumental, and immediately recognizable as a heavy Berlin techno label crest or back-of-hoodie emblem.",
        "best_for": "Heavyweight black merch, stage projection backdrop, DJ booth flag, & album sleeves",
        "builder": mark_03_tectonic_sigil,
        "recommended": False
    },
    {
        "id": "04",
        "slug": "KHAOS_Logo_04_Frequency_Rupture",
        "name": "04 // THE FREQUENCY RUPTURE",
        "subtitle": "Phase-Shift Standing Wave Emblem",
        "vibe": "Minimalist · Modular · 142 BPM Pulse",
        "story": "Five staggered architectural bars sheared across a single diagonal interference slash — evoking raw modular synthesis, sub-bass pressure, and breaking predictable patterns without relying on literal letters.",
        "best_for": "Sound-system branding, modular live sets, minimalist stickers & cassette/vinyl spines",
        "builder": mark_04_frequency_rupture,
        "recommended": False
    },
    {
        "id": "05",
        "slug": "KHAOS_Logo_05_Liquid_Dagger",
        "name": "05 // THE LIQUID DAGGER",
        "subtitle": "High-Contrast Couture Chrome Star",
        "vibe": "Avant-Garde · High-Fashion Underground · Dark Elegance",
        "story": "A concave 4-point sculpted metallic blade pierced by an asymmetric razor slash — pairs effortlessly with KHAOS Liquid Blade typography for an elevated 032c / European couture-underground aura.",
        "best_for": "Fashion capsules, chrome jewelry/keychains, editorial lookbooks & VIP-free passes",
        "builder": mark_05_liquid_dagger,
        "recommended": False
    },
    {
        "id": "06",
        "slug": "KHAOS_Logo_06_Industrial_Seal",
        "name": "06 // THE INDUSTRIAL SEAL",
        "subtitle": "Octagonal Collective Authentication Stamp",
        "vibe": "Contraband White-Label · Technical · Authentic",
        "story": "Chamfered octagonal modular housing enclosing an interlocked K·H ligature with split stencil gates — engineered as an official Mauritius underground record-label stamp & ticket verification seal.",
        "best_for": "Advance ticket passes, door hand-stamps, vinyl catalog stamps & poster corner marks",
        "builder": mark_06_industrial_seal,
        "recommended": False
    }
]


def build_standalone_mark_svg(spec, mode="white"):
    uid = f"logo_{spec['id']}_{mode}"
    if mode == "chrome":
        fill = f"url(#{uid}_chrome)"
        bg = '<rect width="512" height="512" fill="#000000"/>'
        accent = "#7AE7FF"
    elif mode == "bone":
        fill = "#0C0D10"
        bg = '<rect width="512" height="512" fill="#EAE8E2"/>'
        accent = "#14171D"
    else:
        fill = "#FFFFFF"
        bg = ""
        accent = "#7AE7FF"

    return f'''<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
{chrome_defs(uid)}
  {bg}
{spec["builder"](fill=fill, accent=accent)}
</svg>
'''


def build_lockup_svg(spec, mode="white"):
    uid = f"lock_{spec['id']}_{mode}"
    if mode == "chrome":
        fill = f"url(#{uid}_chrome)"
        sub_fill = "#B4BFCE"
        bg = '<rect width="1200" height="360" fill="#000000"/>'
        accent = "#7AE7FF"
    elif mode == "bone":
        fill = "#0C0D10"
        sub_fill = "#4A505C"
        bg = '<rect width="1200" height="360" fill="#EAE8E2"/>'
        accent = "#14171D"
    else:
        fill = "#FFFFFF"
        sub_fill = "#9AA4B4"
        bg = ""
        accent = "#7AE7FF"

    wm_paths = "".join(f'<path d="{d}" fill-rule="evenodd"/>' for d in WORDMARK_PATHS)
    return f'''<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 360" width="1200" height="360">
{chrome_defs(uid)}
  {bg}
  <!-- Emblem Mark -->
  <g transform="translate(64, 52) scale(0.50)">
{spec["builder"](fill=fill, accent=accent)}
  </g>
  <!-- Vertical technical divider -->
  <line x1="358" y1="96" x2="358" y2="264" stroke="{sub_fill}" stroke-opacity="0.35" stroke-width="1.5"/>
  <!-- KHAOS Vector Wordmark -->
  <g transform="translate(402, 114) scale(0.75)" fill="{fill}">
    {wm_paths}
  </g>
  <!-- Sub-signature -->
  <text x="404" y="254" fill="{sub_fill}" font-family="Montserrat, -apple-system, sans-serif" font-weight="400" font-size="14" letter-spacing="7.2">UNDERGROUND TECHNO COLLECTIVE  ·  MAURITIUS</text>
</svg>
'''


def main():
    print("Generating 6 KHAOS Original Vector Logo Systems...")
    manifest = []
    for spec in LOGO_SPECS:
        mark_svg_w = build_standalone_mark_svg(spec, "white")
        mark_svg_c = build_standalone_mark_svg(spec, "chrome")
        lock_svg_w = build_lockup_svg(spec, "white")
        lock_svg_c = build_lockup_svg(spec, "chrome")

        f_mark = f"{spec['slug']}_mark.svg"
        f_mark_c = f"{spec['slug']}_mark_chrome.svg"
        f_lock = f"{spec['slug']}_lockup.svg"
        f_lock_c = f"{spec['slug']}_lockup_chrome.svg"

        with open(os.path.join(LOGOS_DIR, f_mark), "w", encoding="utf-8") as f:
            f.write(mark_svg_w)
        with open(os.path.join(LOGOS_DIR, f_mark_c), "w", encoding="utf-8") as f:
            f.write(mark_svg_c)
        with open(os.path.join(LOGOS_DIR, f_lock), "w", encoding="utf-8") as f:
            f.write(lock_svg_w)
        with open(os.path.join(LOGOS_DIR, f_lock_c), "w", encoding="utf-8") as f:
            f.write(lock_svg_c)

        print(f"  ✓ {spec['name']} -> public/logos/{f_mark} & {f_lock}")
        manifest.append({
            "id": spec["id"],
            "slug": spec["slug"],
            "name": spec["name"],
            "subtitle": spec["subtitle"],
            "vibe": spec["vibe"],
            "story": spec["story"],
            "bestFor": spec["best_for"],
            "recommended": spec["recommended"],
            "markSvgUrl": f"/logos/{f_mark}",
            "markChromeUrl": f"/logos/{f_mark_c}",
            "lockupSvgUrl": f"/logos/{f_lock}",
            "lockupChromeUrl": f"/logos/{f_lock_c}"
        })

    man_path = os.path.join(LOGOS_DIR, "khaos_logos_manifest.json")
    with open(man_path, "w", encoding="utf-8") as f:
        json.dump({"collective": "KHAOS", "logos": manifest}, f, indent=2)
    print(f"✓ Logo manifest written -> {man_path}")


if __name__ == "__main__":
    main()
