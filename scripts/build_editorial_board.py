#!/usr/bin/env python3
"""
KHAOS — Bold Editorial Typographic Campaign Board Generator
Constructs an interactive visual comparison board exploring 3 distinct typographic directions:
  - DIRECTION A: BRUTALIST TYPOGRAPHY (Aggressive scale, condensed grotesk, structural grid)
  - DIRECTION B: LUXURY EDITORIAL (High-contrast serif, vast negative space, haute couture aesthetic)
  - DIRECTION C: UNDERGROUND PRINT CULTURE (Disrupted monospace grid, extended grotesk, raw print zine)

Generates 18 realistic Instagram designs (6 per direction: 3 core posts, 1 artist announcement,
1 event lineup poster, 1 9:16 Instagram Story adaptation), complete with typographic hierarchy,
font pairings, color systems, and live side-by-side comparison matrix.
"""

import os
import json
import shutil

ROOT = "/Users/alex/.gemini/antigravity/scratch/rupture-studio"
PUBLIC_DIR = os.path.join(ROOT, "public", "editorial-board")
ARTIFACT_DIR = "/Users/alex/.gemini/antigravity/brain/caf6c4ea-9b06-4d9f-9428-74b197be24de"
OUT_PUBLIC_HTML = os.path.join(PUBLIC_DIR, "index.html")
OUT_ARTIFACT_HTML = os.path.join(ARTIFACT_DIR, "khaos_bold_editorial_board.html")

os.makedirs(PUBLIC_DIR, exist_ok=True)
os.makedirs(ARTIFACT_DIR, exist_ok=True)

# Master artwork paths (accessible via http://localhost:4747/artworks/masters/...)
ART_M165 = "/artworks/masters/RUPTURE_M165_v1.jpg"  # Dark Concentric Vortex Portal
ART_M176 = "/artworks/masters/RUPTURE_M176_v1.jpg"  # Razor Fin Stack
ART_M180 = "/artworks/masters/RUPTURE_M180_v1.jpg"  # Orbital Obsidian Mercury Halo
ART_M184 = "/artworks/masters/RUPTURE_M184_v1.jpg"  # Tectonic Shear Wedge
ART_M167 = "/artworks/masters/RUPTURE_M167_v1.jpg"  # Fluid Chrome Loop Ribbon
ART_M160 = "/artworks/masters/RUPTURE_M160_v1.jpg"  # Draped Chrome Fold

# ---------------------------------------------------------------------------
# SVG POST BUILDERS
# ---------------------------------------------------------------------------

def svg_wrap(content, w=1080, h=1350, bg="#050505"):
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="100%" height="100%" style="background:{bg}; display:block;">
  <defs>
    <style>
      @import url('https://fonts.googleapis.com/css2?family=Anton&amp;family=Barlow+Condensed:ital,wght@0,700;0,800;0,900;1,800&amp;family=Bebas+Neue&amp;family=Bodoni+Moda:ital,opsz,wght@0,6..96,400;0,6..96,700;0,6..96,900;1,6..96,400;1,6..96,700&amp;family=Cinzel:wght@400;700;900&amp;family=Inter:wght@200;300;400;500;600;700;800&amp;family=Italiana&amp;family=JetBrains+Mono:wght@400;500;700&amp;family=Michroma&amp;family=Playfair+Display:ital,wght@0,400;0,600;0,700;0,900;1,400;1,600;1,900&amp;family=Space+Grotesk:wght@400;500;600;700&amp;family=Syne:wght@700;800&amp;display=swap');
    </style>
    <linearGradient id="chromeSheen" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.8"/>
      <stop offset="50%" stop-color="#8a94a6" stop-opacity="0.2"/>
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0.6"/>
    </linearGradient>
    <linearGradient id="blueGlow" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#7ae7ff" stop-opacity="0.4"/>
      <stop offset="100%" stop-color="#7ae7ff" stop-opacity="0"/>
    </linearGradient>
  </defs>
  {content}
</svg>'''

# ----------------- DIRECTION A: BRUTALIST TYPOGRAPHY -----------------

def build_a1():
    # Concept 01 — The First Statement
    return svg_wrap('''
  <!-- Direction A1: The First Statement (Brutalist) -->
  <rect width="1080" height="1350" fill="#050505"/>
  
  <!-- Subtle Industrial Grid Lines -->
  <line x1="60" y1="0" x2="60" y2="1350" stroke="#1f232b" stroke-width="1"/>
  <line x1="1020" y1="0" x2="1020" y2="1350" stroke="#1f232b" stroke-width="1"/>
  <line x1="60" y1="90" x2="1020" y2="90" stroke="#1f232b" stroke-width="1"/>
  <line x1="60" y1="880" x2="1020" y2="880" stroke="#ffffff" stroke-width="3"/>
  <line x1="60" y1="1240" x2="1020" y2="1240" stroke="#1f232b" stroke-width="1"/>
  
  <!-- Header Bar -->
  <text x="60" y="65" fill="#8892a0" font-family="'JetBrains Mono', monospace" font-size="16" letter-spacing="4">KHAOS // TRANSMISSION 01</text>
  <text x="1020" y="65" fill="#7ae7ff" font-family="'JetBrains Mono', monospace" font-size="16" text-anchor="end" letter-spacing="4">[SYS.INIT]</text>
  
  <!-- Massive Monolithic Headline -->
  <g fill="#ffffff" font-family="'Barlow Condensed', 'Anton', sans-serif" font-weight="900" font-size="188" letter-spacing="-2" text-anchor="start">
    <text x="52" y="270">A NEW</text>
    <text x="52" y="445">FRE-</text>
    <text x="52" y="620">QUENCY.</text>
  </g>
  
  <!-- Inverted Block Statement -->
  <rect x="60" y="660" width="360" height="42" fill="#ffffff"/>
  <text x="75" y="688" fill="#000000" font-family="'Barlow Condensed', sans-serif" font-weight="800" font-size="28" letter-spacing="2">MAURITIUS · 2027</text>
  
  <text x="60" y="780" fill="#8892a0" font-family="'Inter', sans-serif" font-weight="500" font-size="22" letter-spacing="6">SIGNAL DISPATCH // FIRST TRANSMISSION</text>
  <text x="60" y="818" fill="#525c6a" font-family="'Inter', sans-serif" font-weight="400" font-size="18" letter-spacing="3">AN UNDERGROUND FREQUENCY EMERGES FROM THE VOID.</text>
  
  <!-- Bottom Chrome Artwork Letterbox Window (Approach A: Typography First) -->
  <g transform="translate(60, 915)">
    <clipPath id="a1_crop">
      <rect width="960" height="295" rx="0"/>
    </clipPath>
    <g clip-path="url(#a1_crop)">
      <image href="''' + ART_M176 + '''" x="-60" y="-120" width="1080" height="540" preserveAspectRatio="xMidYMid slice" style="filter: contrast(1.15) grayscale(1);"/>
      <rect width="960" height="295" fill="black" opacity="0.35"/>
      <rect x="0" y="0" width="960" height="295" stroke="#ffffff" stroke-width="1.5" fill="none"/>
      <!-- Internal Reticles -->
      <line x1="20" y1="20" x2="45" y2="20" stroke="#7ae7ff" stroke-width="2"/>
      <line x1="20" y1="20" x2="20" y2="45" stroke="#7ae7ff" stroke-width="2"/>
      <line x1="940" y1="275" x2="915" y2="275" stroke="#7ae7ff" stroke-width="2"/>
      <line x1="940" y1="275" x2="940" y2="250" stroke="#7ae7ff" stroke-width="2"/>
      <text x="35" y="260" fill="#ffffff" font-family="'Barlow Condensed', sans-serif" font-weight="900" font-size="74" letter-spacing="4">STAND BY.</text>
      <text x="925" y="260" fill="#7ae7ff" font-family="'JetBrains Mono', monospace" font-size="18" text-anchor="end" letter-spacing="3">12.03.2027</text>
    </g>
  </g>
  
  <!-- Footer Metadata -->
  <text x="60" y="1285" fill="#525c6a" font-family="'JetBrains Mono', monospace" font-size="15" letter-spacing="2">COORD: 20°22'S 57°22'E // WOLMAR INDUSTRIAL</text>
  <text x="1020" y="1285" fill="#8892a0" font-family="'JetBrains Mono', monospace" font-size="15" text-anchor="end" letter-spacing="2">PAGE 01/19</text>
''', 1080, 1350)

def build_a2():
    # Concept 02 — Brand Introduction
    return svg_wrap('''
  <!-- Direction A2: Brand Introduction (Brutalist) -->
  <rect width="1080" height="1350" fill="#050505"/>
  
  <!-- Architectural Massive Block Grid -->
  <rect x="50" y="50" width="980" height="1250" fill="none" stroke="#252a33" stroke-width="2"/>
  <line x1="50" y1="640" x2="1030" y2="640" stroke="#ffffff" stroke-width="4"/>
  
  <!-- Colossal KHAOS Headline Spanning Edge to Edge -->
  <text x="500" y="380" fill="#ffffff" font-family="'Barlow Condensed', 'Anton', sans-serif" font-weight="900" font-size="340" letter-spacing="-8" text-anchor="middle">KHAOS</text>
  
  <!-- Sub-headline Band Inside Top Block -->
  <rect x="50" y="470" width="980" height="70" fill="#ffffff"/>
  <text x="540" y="518" fill="#000000" font-family="'Barlow Condensed', sans-serif" font-weight="900" font-size="44" letter-spacing="8" text-anchor="middle">UNDERGROUND TECHNO COLLECTIVE</text>
  
  <text x="540" y="595" fill="#8892a0" font-family="'JetBrains Mono', monospace" font-size="20" letter-spacing="6" text-anchor="middle">MAURITIUS · EST. 2026 // FAST · HYPNOTIC · RAW</text>
  
  <!-- Bottom Split Grid: Artwork Crop + Brutalist Manifesto -->
  <g transform="translate(50, 644)">
    <!-- Left Column: Cropped Chrome Fin Stack M176 -->
    <clipPath id="a2_left">
      <rect x="0" y="0" width="460" height="652"/>
    </clipPath>
    <g clip-path="url(#a2_left)">
      <image href="''' + ART_M176 + '''" x="-80" y="-40" width="620" height="740" preserveAspectRatio="xMidYMid slice" style="filter: contrast(1.2) grayscale(1);"/>
      <rect width="460" height="652" fill="#000000" opacity="0.3"/>
      <!-- Brutalist Framing Overlay -->
      <text x="30" y="70" fill="#ffffff" font-family="'JetBrains Mono', monospace" font-size="14" letter-spacing="3">[SCULPTURE: M176]</text>
      <text x="30" y="615" fill="#7ae7ff" font-family="'JetBrains Mono', monospace" font-size="14" letter-spacing="3">SERIES 02 // RAW CHROME</text>
    </g>
    
    <!-- Vertical Divider -->
    <line x1="460" y1="0" x2="460" y2="656" stroke="#252a33" stroke-width="2"/>
    
    <!-- Right Column: Heavy Typographic Pillars -->
    <g transform="translate(490, 40)">
      <text x="0" y="40" fill="#7ae7ff" font-family="'JetBrains Mono', monospace" font-size="16" letter-spacing="4">01 // MANIFESTO</text>
      <text x="0" y="110" fill="#ffffff" font-family="'Barlow Condensed', sans-serif" font-weight="900" font-size="52" letter-spacing="-1">NOT A FESTIVAL.</text>
      <text x="0" y="165" fill="#ffffff" font-family="'Barlow Condensed', sans-serif" font-weight="900" font-size="52" letter-spacing="-1">A CULTURAL SHIFT.</text>
      
      <line x1="0" y1="210" x2="480" y2="210" stroke="#252a33" stroke-width="1"/>
      
      <text x="0" y="270" fill="#8892a0" font-family="'Inter', sans-serif" font-weight="400" font-size="20" width="460">
        <tspan x="0" dy="0">Fast, hypnotic, driving and dark.</tspan>
        <tspan x="0" dy="34">Drawing uncompromising inspiration</tspan>
        <tspan x="0" dy="34">from European underground techno</tspan>
        <tspan x="0" dy="34">culture and industrial spaces.</tspan>
      </text>
      
      <line x1="0" y1="440" x2="480" y2="440" stroke="#252a33" stroke-width="1"/>
      
      <text x="0" y="490" fill="#ffffff" font-family="'JetBrains Mono', monospace" font-size="28" font-weight="700" letter-spacing="2">12.03.2027</text>
      <text x="0" y="530" fill="#525c6a" font-family="'JetBrains Mono', monospace" font-size="16" letter-spacing="3">TRANSMISSION 01 · WOLMAR</text>
      <text x="0" y="565" fill="#7ae7ff" font-family="'JetBrains Mono', monospace" font-size="15" letter-spacing="3">150–200 CAPACITY ONLY</text>
    </g>
  </g>
''', 1080, 1350)

def build_a3():
    # Concept 03 — The Ethos
    return svg_wrap('''
  <!-- Direction A3: The Ethos (Brutalist) -->
  <rect width="1080" height="1350" fill="#050505"/>
  
  <!-- Monolithic Horizontal Strips -->
  <line x1="50" y1="70" x2="1030" y2="70" stroke="#1f232b" stroke-width="1"/>
  <text x="50" y="50" fill="#8892a0" font-family="'JetBrains Mono', monospace" font-size="16" letter-spacing="4">KHAOS CORE ETHOS // PILLARS</text>
  <text x="1030" y="50" fill="#7ae7ff" font-family="'JetBrains Mono', monospace" font-size="16" text-anchor="end" letter-spacing="4">[03/04]</text>
  
  <!-- Strip 01 -->
  <g transform="translate(50, 110)">
    <rect width="980" height="340" fill="#0d0f14" stroke="#252a33" stroke-width="1.5"/>
    <text x="40" y="80" fill="#7ae7ff" font-family="'JetBrains Mono', monospace" font-size="22" letter-spacing="4">01 // PRINCIPLE</text>
    <text x="40" y="210" fill="#ffffff" font-family="'Barlow Condensed', 'Anton', sans-serif" font-weight="900" font-size="112" letter-spacing="-2">WE DO NOT REPEAT.</text>
    <text x="40" y="280" fill="#8892a0" font-family="'Inter', sans-serif" font-size="22" letter-spacing="4">PILLAR: CONSTANT EVOLUTION &amp; SONIC INTEGRITY</text>
  </g>
  
  <!-- Strip 02 -->
  <g transform="translate(50, 480)">
    <rect width="980" height="340" fill="#0d0f14" stroke="#252a33" stroke-width="1.5"/>
    <text x="40" y="80" fill="#7ae7ff" font-family="'JetBrains Mono', monospace" font-size="22" letter-spacing="4">02 // PRINCIPLE</text>
    <text x="40" y="210" fill="#ffffff" font-family="'Barlow Condensed', 'Anton', sans-serif" font-weight="900" font-size="112" letter-spacing="-2">WE DO NOT CONFORM.</text>
    <text x="40" y="280" fill="#8892a0" font-family="'Inter', sans-serif" font-size="22" letter-spacing="4">PILLAR: FREEDOM OF INDIVIDUAL EXPRESSION</text>
  </g>
  
  <!-- Strip 03 (Inverted Highlight) -->
  <g transform="translate(50, 850)">
    <rect width="980" height="380" fill="#ffffff"/>
    <text x="40" y="70" fill="#000000" font-family="'JetBrains Mono', monospace" font-size="22" font-weight="700" letter-spacing="4">03 // THE MISSION</text>
    <g fill="#000000" font-family="'Barlow Condensed', 'Anton', sans-serif" font-weight="900" font-size="112" letter-spacing="-2">
      <text x="40" y="190">WE CREATE</text>
      <text x="40" y="295">OUR OWN SPACE.</text>
    </g>
    <text x="40" y="348" fill="#444444" font-family="'Inter', sans-serif" font-weight="700" font-size="20" letter-spacing="3">NO FORMULAS · NO COMMERCIAL BOXES · NO COMPROMISE</text>
  </g>
  
  <text x="50" y="1290" fill="#525c6a" font-family="'JetBrains Mono', monospace" font-size="16" letter-spacing="3">KHAOS COLLECTIVE · MAURITIUS · EST. 2026</text>
''', 1080, 1350)

def build_a4():
    # Concept 08 — Artist Announcement Template
    return svg_wrap('''
  <!-- Direction A4: Artist Announcement (Brutalist) -->
  <rect width="1080" height="1350" fill="#050505"/>
  
  <!-- Top Frame -->
  <rect x="50" y="50" width="980" height="1250" fill="none" stroke="#252a33" stroke-width="2"/>
  
  <g transform="translate(80, 95)">
    <text x="0" y="30" fill="#8892a0" font-family="'JetBrains Mono', monospace" font-size="18" letter-spacing="4">KHAOS PRESENTS // TRANSMISSION 01</text>
    <text x="920" y="30" fill="#7ae7ff" font-family="'JetBrains Mono', monospace" font-size="18" text-anchor="end" letter-spacing="4">[ARTIST 01/05]</text>
  </g>
  
  <line x1="50" y1="150" x2="1030" y2="150" stroke="#ffffff" stroke-width="3"/>
  
  <!-- Monumental Artist Name -->
  <text x="80" y="330" fill="#ffffff" font-family="'Barlow Condensed', 'Anton', sans-serif" font-weight="900" font-size="180" letter-spacing="-4">CLAIR</text>
  
  <!-- Acoustic / Genre Pill -->
  <rect x="80" y="370" width="580" height="48" fill="#1b202a"/>
  <text x="98" y="403" fill="#7ae7ff" font-family="'JetBrains Mono', monospace" font-size="20" font-weight="700" letter-spacing="4">FAST · HYPNOTIC · RELENTLESS</text>
  
  <!-- Artist Visual Frame (Simulated Industrial Photography + Chrome Detail Accent) -->
  <g transform="translate(80, 450)">
    <rect width="920" height="640" fill="#0c0e14" stroke="#252a33" stroke-width="1"/>
    
    <!-- Simulated Dark Silhouetted Artist Portrait -->
    <rect x="40" y="40" width="840" height="560" fill="#141720"/>
    <circle cx="460" cy="270" r="140" fill="#1a1f2c"/>
    <path d="M 320 540 Q 460 380 600 540 Z" fill="#1f2536"/>
    
    <!-- High-Contrast Monochrome Overlay Text -->
    <text x="60" y="500" fill="#ffffff" font-family="'Barlow Condensed', sans-serif" font-weight="900" font-size="74" opacity="0.85">HARDWARE &amp; DECKS</text>
    
    <!-- Accent Chrome Corner (Approach B/A) -->
    <g transform="translate(680, 40)">
      <clipPath id="a4_accent">
        <rect width="200" height="200"/>
      </clipPath>
      <g clip-path="url(#a4_accent)">
        <image href="''' + ART_M184 + '''" x="-60" y="-40" width="320" height="300" preserveAspectRatio="xMidYMid slice" style="filter: contrast(1.3) grayscale(1);"/>
        <rect width="200" height="200" stroke="#7ae7ff" stroke-width="2" fill="none"/>
        <text x="10" y="185" fill="#ffffff" font-family="'JetBrains Mono', monospace" font-size="11" letter-spacing="2">KHAOS ACCENT</text>
      </g>
    </g>
  </g>
  
  <!-- Footer Grid Info -->
  <line x1="50" y1="1120" x2="1030" y2="1120" stroke="#252a33" stroke-width="1.5"/>
  <g transform="translate(80, 1170)">
    <text x="0" y="30" fill="#ffffff" font-family="'Barlow Condensed', sans-serif" font-weight="800" font-size="44" letter-spacing="2">12 MARCH 2027</text>
    <text x="0" y="68" fill="#8892a0" font-family="'JetBrains Mono', monospace" font-size="18" letter-spacing="2">WOLMAR SECRET INDUSTRIAL VENUE</text>
    
    <text x="920" y="30" fill="#7ae7ff" font-family="'JetBrains Mono', monospace" font-size="28" font-weight="700" text-anchor="end" letter-spacing="4">DOORS 22:00</text>
    <text x="920" y="68" fill="#525c6a" font-family="'JetBrains Mono', monospace" font-size="18" text-anchor="end" letter-spacing="2">ADVANCE TICKETS ONLY</text>
  </g>
''', 1080, 1350)

def build_a5():
    # Concept 09 — Full Lineup Poster
    return svg_wrap('''
  <!-- Direction A5: Full Lineup Poster (Brutalist) -->
  <rect width="1080" height="1350" fill="#050505"/>
  
  <!-- Outer Double Line Frame -->
  <rect x="40" y="40" width="1000" height="1270" fill="none" stroke="#252a33" stroke-width="2"/>
  <rect x="48" y="48" width="984" height="1254" fill="none" stroke="#ffffff" stroke-width="1" opacity="0.2"/>
  
  <!-- Masthead -->
  <g transform="translate(80, 100)">
    <text x="0" y="40" fill="#7ae7ff" font-family="'JetBrains Mono', monospace" font-size="18" letter-spacing="6">TRANSMISSION 01 // MAURITIUS</text>
    <text x="0" y="140" fill="#ffffff" font-family="'Barlow Condensed', 'Anton', sans-serif" font-weight="900" font-size="110" letter-spacing="-2">THE LINEUP.</text>
    <text x="920" y="130" fill="#ffffff" font-family="'Barlow Condensed', sans-serif" font-weight="900" font-size="64" text-anchor="end" letter-spacing="2">12.03.27</text>
  </g>
  
  <line x1="80" y1="270" x2="1000" y2="270" stroke="#ffffff" stroke-width="4"/>
  
  <!-- 5 Artists Monolithic Stack -->
  <g transform="translate(80, 310)" fill="#ffffff" font-family="'Barlow Condensed', 'Anton', sans-serif" font-weight="900" font-size="108" letter-spacing="-2">
    <!-- Artist 1 -->
    <text x="0" y="90">01 // CLAIR</text>
    <line x1="0" y1="125" x2="920" y2="125" stroke="#1f232b" stroke-width="1.5"/>
    
    <!-- Artist 2 -->
    <text x="0" y="225">02 // KALT</text>
    <line x1="0" y1="260" x2="920" y2="260" stroke="#1f232b" stroke-width="1.5"/>
    
    <!-- Artist 3 -->
    <text x="0" y="360">03 // ANIMA</text>
    <line x1="0" y1="395" x2="920" y2="395" stroke="#1f232b" stroke-width="1.5"/>
    
    <!-- Artist 4 -->
    <text x="0" y="495">04 // AXEL</text>
    <line x1="0" y1="530" x2="920" y2="530" stroke="#1f232b" stroke-width="1.5"/>
    
    <!-- Artist 5 -->
    <text x="0" y="630">05 // NVRMND</text>
    <line x1="0" y1="665" x2="920" y2="665" stroke="#ffffff" stroke-width="3"/>
  </g>
  
  <!-- Footer Statement Block -->
  <g transform="translate(80, 1030)">
    <rect x="0" y="0" width="920" height="90" fill="#ffffff"/>
    <text x="460" y="60" fill="#000000" font-family="'Barlow Condensed', sans-serif" font-weight="900" font-size="52" letter-spacing="4" text-anchor="middle">FIVE ARTISTS · EIGHT HOURS · ONE DANCEFLOOR</text>
    
    <text x="0" y="160" fill="#8892a0" font-family="'JetBrains Mono', monospace" font-size="19" letter-spacing="3">LOCATION: SECRET INDUSTRIAL VENUE · WOLMAR</text>
    <text x="0" y="200" fill="#525c6a" font-family="'JetBrains Mono', monospace" font-size="16" letter-spacing="2">STRICT CAPACITY 150–200 // NO TICKETS AT DOOR</text>
    
    <text x="920" y="175" fill="#7ae7ff" font-family="'JetBrains Mono', monospace" font-size="28" font-weight="700" text-anchor="end" letter-spacing="4">KHAOS.MU</text>
  </g>
''', 1080, 1350)

def build_a6():
    # Concept 04/Story — 9:16 Instagram Story Adaptation
    return svg_wrap('''
  <!-- Direction A6: 9:16 Story Adaptation (Brutalist) -->
  <rect width="1080" height="1920" fill="#050505"/>
  
  <!-- Outer Story Margin -->
  <line x1="60" y1="120" x2="1020" y2="120" stroke="#1f232b" stroke-width="1.5"/>
  <line x1="60" y1="1800" x2="1020" y2="1800" stroke="#1f232b" stroke-width="1.5"/>
  
  <!-- Top Story Dispatch -->
  <text x="60" y="90" fill="#8892a0" font-family="'JetBrains Mono', monospace" font-size="20" letter-spacing="5">KHAOS // TRANSMISSION 01</text>
  <text x="1020" y="90" fill="#7ae7ff" font-family="'JetBrains Mono', monospace" font-size="20" text-anchor="end" letter-spacing="4">[STORY // SAVE DATE]</text>
  
  <!-- Towering Monumental Date Headline -->
  <g fill="#ffffff" font-family="'Barlow Condensed', 'Anton', sans-serif" font-weight="900" letter-spacing="-6">
    <text x="50" y="380" font-size="280">12.</text>
    <text x="50" y="640" font-size="280">03.</text>
    <text x="50" y="900" font-size="280">27</text>
  </g>
  
  <line x1="60" y1="960" x2="1020" y2="960" stroke="#ffffff" stroke-width="4"/>
  
  <!-- Inverted Strip -->
  <rect x="60" y="1000" width="960" height="85" fill="#ffffff"/>
  <text x="90" y="1060" fill="#000000" font-family="'Barlow Condensed', sans-serif" font-weight="900" font-size="54" letter-spacing="3">INDEPENDENCE DAY · MAURITIUS</text>
  
  <!-- Mid Industrial Window (Approach A: Cropped Chrome Fin Stack M176) -->
  <g transform="translate(60, 1130)">
    <clipPath id="a6_mid">
      <rect width="960" height="430"/>
    </clipPath>
    <g clip-path="url(#a6_mid)">
      <image href="''' + ART_M176 + '''" x="-60" y="-80" width="1080" height="600" preserveAspectRatio="xMidYMid slice" style="filter: contrast(1.2) grayscale(1);"/>
      <rect width="960" height="430" fill="black" opacity="0.4"/>
      <rect width="960" height="430" stroke="#252a33" stroke-width="2" fill="none"/>
      <text x="40" y="380" fill="#ffffff" font-family="'Barlow Condensed', sans-serif" font-weight="900" font-size="82" letter-spacing="4">STAND BY.</text>
      <text x="920" y="380" fill="#7ae7ff" font-family="'JetBrains Mono', monospace" font-size="24" text-anchor="end" letter-spacing="3">ADVANCE PASS ONLY</text>
    </g>
  </g>
  
  <!-- Bottom Story Footer -->
  <g transform="translate(60, 1630)">
    <text x="0" y="30" fill="#ffffff" font-family="'Barlow Condensed', sans-serif" font-weight="800" font-size="44" letter-spacing="2">WOLMAR INDUSTRIAL ZONE</text>
    <text x="0" y="70" fill="#8892a0" font-family="'Inter', sans-serif" font-size="20" letter-spacing="3">5 ARTISTS · 8 HOURS OF SOUND · 150–200 CAPACITY</text>
    <text x="0" y="110" fill="#525c6a" font-family="'JetBrains Mono', monospace" font-size="18" letter-spacing="2">INDEPENDENCE. IN ITS OWN FREQUENCY.</text>
  </g>
''', 1080, 1920)

# ----------------- DIRECTION B: LUXURY EDITORIAL -----------------

def build_b1():
    # Concept 01 — The First Statement (Luxury Editorial, Inverted Warm Bone)
    return svg_wrap('''
  <!-- Direction B1: The First Statement (Luxury Editorial) -->
  <rect width="1080" height="1350" fill="#ebeae5"/>
  
  <!-- Outer Delicate Editorial Margins -->
  <rect x="70" y="70" width="940" height="1210" fill="none" stroke="#d5d2c7" stroke-width="1"/>
  
  <!-- Top Magazine Masthead -->
  <text x="100" y="130" fill="#111111" font-family="'Cinzel', serif" font-weight="700" font-size="26" letter-spacing="12">K H A O S</text>
  <text x="980" y="130" fill="#666666" font-family="'Inter', sans-serif" font-weight="300" font-size="13" text-anchor="end" letter-spacing="4">ISSUE NO. 01 / MAURITIUS 2027</text>
  
  <!-- Centered Metallic Chrome Jewel (Approach B: Image + Editorial Typography) -->
  <g transform="translate(240, 260)">
    <clipPath id="b1_portal">
      <circle cx="300" cy="300" r="280"/>
    </clipPath>
    <g clip-path="url(#b1_portal)">
      <image href="''' + ART_M165 + '''" x="0" y="-80" width="600" height="800" preserveAspectRatio="xMidYMid slice" style="filter: contrast(1.1) grayscale(1);"/>
      <rect width="600" height="600" fill="#000000" opacity="0.2"/>
    </g>
    <circle cx="300" cy="300" r="280" stroke="#111111" stroke-width="1" fill="none"/>
    <circle cx="300" cy="300" r="288" stroke="#d5d2c7" stroke-width="1" fill="none"/>
  </g>
  
  <!-- High Fashion Editorial Serif Typography Overlaying & Flowing Below Portal -->
  <g fill="#111111" font-family="'Playfair Display', 'Bodoni Moda', serif" text-anchor="center">
    <text x="540" y="930" font-size="78" font-style="italic" font-weight="400" letter-spacing="2" text-anchor="middle">A New Frequency.</text>
  </g>
  
  <line x1="440" y1="970" x2="640" y2="970" stroke="#111111" stroke-width="0.75"/>
  
  <!-- Refined Editorial Body & Metadata -->
  <text x="540" y="1030" fill="#333333" font-family="'Inter', sans-serif" font-weight="300" font-size="18" letter-spacing="6" text-anchor="middle">MAURITIUS · 2027</text>
  <text x="540" y="1075" fill="#555555" font-family="'Playfair Display', serif" font-style="italic" font-size="22" letter-spacing="2" text-anchor="middle">An underground gathering for sonic purity and freedom.</text>
  
  <text x="540" y="1160" fill="#111111" font-family="'Cinzel', serif" font-weight="700" font-size="18" letter-spacing="10" text-anchor="middle">S T A N D &nbsp; B Y .</text>
  
  <text x="100" y="1245" fill="#888888" font-family="'Inter', sans-serif" font-weight="300" font-size="12" letter-spacing="3">TRANSMISSION 01 // WOLMAR</text>
  <text x="980" y="1245" fill="#888888" font-family="'Inter', sans-serif" font-weight="300" font-size="12" text-anchor="end" letter-spacing="3">12 MARCH 2027</text>
''', 1080, 1350, bg="#ebeae5")

def build_b2():
    # Concept 02 — Brand Introduction (Luxury Editorial, Deep Obsidian)
    return svg_wrap('''
  <!-- Direction B2: Brand Introduction (Luxury Editorial) -->
  <rect width="1080" height="1350" fill="#080809"/>
  
  <!-- Delicate Platinum Hairline Frame -->
  <rect x="60" y="60" width="960" height="1230" fill="none" stroke="#22242a" stroke-width="1"/>
  
  <!-- Couture Masthead -->
  <g transform="translate(540, 150)">
    <text x="0" y="0" fill="#ffffff" font-family="'Bodoni Moda', 'Playfair Display', serif" font-weight="400" font-size="110" letter-spacing="18" text-anchor="middle">KHAOS</text>
    <text x="0" y="42" fill="#7ae7ff" font-family="'Inter', sans-serif" font-weight="200" font-size="13" letter-spacing="10" text-anchor="middle">UNDERGROUND TECHNO COLLECTIVE</text>
  </g>
  
  <line x1="200" y1="230" x2="880" y2="230" stroke="#333742" stroke-width="0.75"/>
  
  <!-- Sculptural Centerpiece: Orbital Halo M180 -->
  <g transform="translate(190, 280)">
    <clipPath id="b2_sculpture">
      <rect width="700" height="620" rx="4"/>
    </clipPath>
    <g clip-path="url(#b2_sculpture)">
      <image href="''' + ART_M180 + '''" x="-50" y="-80" width="800" height="780" preserveAspectRatio="xMidYMid slice" style="filter: contrast(1.15) grayscale(1);"/>
      <rect width="700" height="620" fill="black" opacity="0.15"/>
    </g>
  </g>
  
  <!-- Poetic High Fashion Metadata Block -->
  <g transform="translate(540, 970)" text-anchor="middle">
    <text x="0" y="0" fill="#e8ecef" font-family="'Playfair Display', serif" font-style="italic" font-weight="400" font-size="36" letter-spacing="2">"We do not repeat. We do not conform."</text>
    
    <text x="0" y="70" fill="#8892a0" font-family="'Inter', sans-serif" font-weight="300" font-size="16" letter-spacing="4">MAURITIUS · ESTABLISHED 2026</text>
    <text x="0" y="105" fill="#525c6a" font-family="'Inter', sans-serif" font-weight="300" font-size="14" letter-spacing="3">EUROPEAN UNDERGROUND DIRECTION · PRIVATE CURATION</text>
    
    <line x1="-120" y1="150" x2="120" y2="150" stroke="#ffffff" stroke-width="1" opacity="0.6"/>
    
    <text x="0" y="200" fill="#ffffff" font-family="'Cinzel', serif" font-weight="700" font-size="20" letter-spacing="8">TRANSMISSION 01</text>
    <text x="0" y="235" fill="#7ae7ff" font-family="'Inter', sans-serif" font-weight="400" font-size="13" letter-spacing="4">FRIDAY · 12 MARCH 2027 · WOLMAR</text>
  </g>
''', 1080, 1350, bg="#080809")

def build_b3():
    # Concept 03 — The Ethos (Luxury Editorial, Triptych Editorial Typography)
    return svg_wrap('''
  <!-- Direction B3: The Ethos (Luxury Editorial) -->
  <rect width="1080" height="1350" fill="#080809"/>
  
  <text x="90" y="110" fill="#666a75" font-family="'Inter', sans-serif" font-weight="300" font-size="13" letter-spacing="5">KHAOS // THE PHILOSOPHY</text>
  <text x="990" y="110" fill="#e8ecef" font-family="'Bodoni Moda', serif" font-size="18" text-anchor="end" letter-spacing="4">ISSUE 01</text>
  <line x1="90" y1="140" x2="990" y2="140" stroke="#22252d" stroke-width="1"/>
  
  <!-- Column 1 -->
  <g transform="translate(90, 220)">
    <text x="0" y="0" fill="#7ae7ff" font-family="'Inter', sans-serif" font-weight="400" font-size="14" letter-spacing="4">I.</text>
    <text x="0" y="55" fill="#ffffff" font-family="'Playfair Display', serif" font-style="italic" font-size="54" letter-spacing="1">We do not</text>
    <text x="0" y="115" fill="#ffffff" font-family="'Bodoni Moda', serif" font-weight="700" font-size="56" letter-spacing="2">REPEAT.</text>
    <text x="0" y="180" fill="#8892a0" font-family="'Inter', sans-serif" font-weight="300" font-size="16" letter-spacing="2">
      <tspan x="0" dy="0">Rejecting mechanical formulas.</tspan>
      <tspan x="0" dy="28">Every sonic encounter is unique,</tspan>
      <tspan x="0" dy="28">uncompromising and ephemeral.</tspan>
    </text>
  </g>
  
  <line x1="90" y1="520" x2="990" y2="520" stroke="#22252d" stroke-width="1"/>
  
  <!-- Column 2 -->
  <g transform="translate(90, 600)">
    <text x="0" y="0" fill="#7ae7ff" font-family="'Inter', sans-serif" font-weight="400" font-size="14" letter-spacing="4">II.</text>
    <text x="0" y="55" fill="#ffffff" font-family="'Playfair Display', serif" font-style="italic" font-size="54" letter-spacing="1">We do not</text>
    <text x="0" y="115" fill="#ffffff" font-family="'Bodoni Moda', serif" font-weight="700" font-size="56" letter-spacing="2">CONFORM.</text>
    <text x="0" y="180" fill="#8892a0" font-family="'Inter', sans-serif" font-weight="300" font-size="16" letter-spacing="2">
      <tspan x="0" dy="0">Disregarding commercial expectations.</tspan>
      <tspan x="0" dy="28">Challenging conventions through music,</tspan>
      <tspan x="0" dy="28">individuality and raw atmosphere.</tspan>
    </text>
  </g>
  
  <line x1="90" y1="900" x2="990" y2="900" stroke="#22252d" stroke-width="1"/>
  
  <!-- Column 3 -->
  <g transform="translate(90, 980)">
    <text x="0" y="0" fill="#7ae7ff" font-family="'Inter', sans-serif" font-weight="400" font-size="14" letter-spacing="4">III.</text>
    <text x="0" y="55" fill="#ffffff" font-family="'Playfair Display', serif" font-style="italic" font-size="54" letter-spacing="1">We create</text>
    <text x="0" y="115" fill="#ffffff" font-family="'Bodoni Moda', serif" font-weight="700" font-size="56" letter-spacing="2">OUR OWN SPACE.</text>
    <text x="0" y="180" fill="#8892a0" font-family="'Inter', sans-serif" font-weight="300" font-size="16" letter-spacing="2">
      <tspan x="0" dy="0">An intimate dancefloor built around</tspan>
      <tspan x="0" dy="28">freedom of expression and connection.</tspan>
    </text>
  </g>
  
  <text x="540" y="1285" fill="#525c6a" font-family="'Cinzel', serif" font-size="14" letter-spacing="8" text-anchor="middle">KHAOS · TRANSMISSION 01 · 12.03.2027</text>
''', 1080, 1350, bg="#080809")

def build_b4():
    # Concept 08 — Artist Announcement Template (Luxury Editorial)
    return svg_wrap('''
  <!-- Direction B4: Artist Announcement Template (Luxury Editorial) -->
  <rect width="1080" height="1350" fill="#ebeae5"/>
  
  <!-- Magazine Editorial Layout Frame -->
  <rect x="60" y="60" width="960" height="1230" fill="none" stroke="#d5d2c7" stroke-width="1"/>
  
  <!-- Header -->
  <text x="100" y="125" fill="#111111" font-family="'Cinzel', serif" font-weight="700" font-size="20" letter-spacing="8">KHAOS PRESENTS</text>
  <text x="980" y="125" fill="#777777" font-family="'Inter', sans-serif" font-weight="300" font-size="13" text-anchor="end" letter-spacing="4">TRANSMISSION 01 // ARTIST PROFILE</text>
  
  <line x1="100" y1="155" x2="980" y2="155" stroke="#111111" stroke-width="0.75"/>
  
  <!-- High Fashion Portrait Window -->
  <g transform="translate(100, 200)">
    <rect width="880" height="660" fill="#121418"/>
    <!-- Simulated Editorial Lighting Portrait -->
    <circle cx="440" cy="300" r="160" fill="#1a1e26"/>
    <path d="M 280 620 Q 440 420 600 620 Z" fill="#222834"/>
    
    <!-- Subtle Metallic Refraction Overlay -->
    <rect width="880" height="660" stroke="#d5d2c7" stroke-width="1" fill="none"/>
    <text x="40" y="615" fill="#ffffff" font-family="'Inter', sans-serif" font-weight="200" font-size="14" letter-spacing="4">PHOTOGRAPHY: STUDIO ARCHIVE</text>
  </g>
  
  <!-- Editorial Typography Below Portrait -->
  <g transform="translate(100, 940)">
    <text x="0" y="55" fill="#111111" font-family="'Bodoni Moda', 'Playfair Display', serif" font-weight="700" font-size="88" letter-spacing="2">CLAIR</text>
    <text x="0" y="115" fill="#555555" font-family="'Playfair Display', serif" font-style="italic" font-size="28" letter-spacing="3">Fast. Hypnotic. Relentless.</text>
    
    <line x1="0" y1="160" x2="880" y2="160" stroke="#d5d2c7" stroke-width="0.75"/>
    
    <text x="0" y="210" fill="#222222" font-family="'Inter', sans-serif" font-weight="400" font-size="17" letter-spacing="3">FRIDAY, 12 MARCH 2027 · WOLMAR INDUSTRIAL VENUE</text>
    <text x="0" y="245" fill="#777777" font-family="'Inter', sans-serif" font-weight="300" font-size="14" letter-spacing="2">DOORS: 22:00 · 8 HOURS OF SOUND · ADVANCE PASS ONLY</text>
    
    <text x="880" y="225" fill="#111111" font-family="'Cinzel', serif" font-weight="700" font-size="22" text-anchor="end" letter-spacing="6">K H A O S</text>
  </g>
''', 1080, 1350, bg="#ebeae5")

def build_b5():
    # Concept 09 — Full Lineup Poster (Luxury Editorial)
    return svg_wrap('''
  <!-- Direction B5: Full Lineup Poster (Luxury Editorial) -->
  <rect width="1080" height="1350" fill="#080809"/>
  
  <!-- Refined Outer Hairline Frame -->
  <rect x="70" y="70" width="940" height="1210" fill="none" stroke="#262933" stroke-width="1"/>
  
  <!-- Masthead -->
  <g transform="translate(540, 150)" text-anchor="middle">
    <text x="0" y="0" fill="#ffffff" font-family="'Cinzel', serif" font-weight="700" font-size="32" letter-spacing="14">TRANSMISSION 01</text>
    <text x="0" y="42" fill="#7ae7ff" font-family="'Inter', sans-serif" font-weight="300" font-size="13" letter-spacing="8">THE LINEUP · 12 MARCH 2027</text>
  </g>
  
  <line x1="240" y1="230" x2="840" y2="230" stroke="#333742" stroke-width="0.75"/>
  
  <!-- Elegant Serif Lineup List -->
  <g transform="translate(540, 320)" text-anchor="middle" font-family="'Bodoni Moda', 'Playfair Display', serif">
    <text x="0" y="60" fill="#ffffff" font-size="64" letter-spacing="4">CLAIR</text>
    <text x="0" y="110" fill="#666d7c" font-family="'Inter', sans-serif" font-weight="300" font-size="14" letter-spacing="6">MODULAR HARDWARE // PARIS</text>
    
    <text x="0" y="195" fill="#ffffff" font-size="64" letter-spacing="4">KALT</text>
    <text x="0" y="245" fill="#666d7c" font-family="'Inter', sans-serif" font-weight="300" font-size="14" letter-spacing="6">DRIVING HYPNOTIC // BERLIN</text>
    
    <text x="0" y="330" fill="#ffffff" font-size="64" letter-spacing="4">ANIMA</text>
    <text x="0" y="380" fill="#666d7c" font-family="'Inter', sans-serif" font-weight="300" font-size="14" letter-spacing="6">DEEP ATMOSPHERIC // LONDON</text>
    
    <text x="0" y="465" fill="#ffffff" font-size="64" letter-spacing="4">AXEL</text>
    <text x="0" y="515" fill="#666d7c" font-family="'Inter', sans-serif" font-weight="300" font-size="14" letter-spacing="6">DARK INDUSTRIAL // BRUSSELS</text>
    
    <text x="0" y="600" fill="#ffffff" font-size="64" letter-spacing="4">NVRMND</text>
    <text x="0" y="650" fill="#666d7c" font-family="'Inter', sans-serif" font-weight="300" font-size="14" letter-spacing="6">FAST GROOVE // MAURITIUS</text>
  </g>
  
  <line x1="240" y1="1060" x2="840" y2="1060" stroke="#333742" stroke-width="0.75"/>
  
  <!-- Footer Editorial Statement -->
  <g transform="translate(540, 1130)" text-anchor="middle">
    <text x="0" y="0" fill="#e8ecef" font-family="'Playfair Display', serif" font-style="italic" font-size="28" letter-spacing="2">Five Artists. Eight Hours. One Dancefloor.</text>
    <text x="0" y="50" fill="#8892a0" font-family="'Inter', sans-serif" font-weight="300" font-size="15" letter-spacing="5">SECRET INDUSTRIAL VENUE · WOLMAR · MAURITIUS</text>
    <text x="0" y="85" fill="#525c6a" font-family="'Cinzel', serif" font-size="13" letter-spacing="6">ADVANCE INVITATION ONLY · STRICT 150–200 CAPACITY</text>
  </g>
''', 1080, 1350, bg="#080809")

def build_b6():
    # Concept 04/Story — 9:16 Instagram Story Adaptation (Luxury Editorial)
    return svg_wrap('''
  <!-- Direction B6: 9:16 Story Adaptation (Luxury Editorial) -->
  <rect width="1080" height="1920" fill="#ebeae5"/>
  
  <!-- Vertical Story Margin -->
  <rect x="70" y="100" width="940" height="1720" fill="none" stroke="#d5d2c7" stroke-width="1"/>
  
  <!-- Top Magazine Header -->
  <text x="120" y="180" fill="#111111" font-family="'Cinzel', serif" font-weight="700" font-size="26" letter-spacing="12">K H A O S</text>
  <text x="960" y="180" fill="#666666" font-family="'Inter', sans-serif" font-weight="300" font-size="14" text-anchor="end" letter-spacing="4">TRANSMISSION 01</text>
  <line x1="120" y1="220" x2="960" y2="220" stroke="#111111" stroke-width="0.75"/>
  
  <!-- Center Liquid Chrome Sculpture Crop (M167 Fluid Ribbon) -->
  <g transform="translate(140, 340)">
    <clipPath id="b6_sculpture">
      <rect width="800" height="780" rx="2"/>
    </clipPath>
    <g clip-path="url(#b6_sculpture)">
      <image href="''' + ART_M167 + '''" x="-60" y="-80" width="920" height="920" preserveAspectRatio="xMidYMid slice" style="filter: contrast(1.15) grayscale(1);"/>
      <rect width="800" height="780" fill="black" opacity="0.15"/>
    </g>
    <rect width="800" height="780" stroke="#d5d2c7" stroke-width="1" fill="none"/>
  </g>
  
  <!-- Date & Statement Typography -->
  <g transform="translate(540, 1260)" text-anchor="middle">
    <text x="0" y="0" fill="#111111" font-family="'Bodoni Moda', serif" font-weight="700" font-size="110" letter-spacing="4">12.03.27</text>
    <text x="0" y="65" fill="#333333" font-family="'Cinzel', serif" font-weight="700" font-size="22" letter-spacing="10">INDEPENDENCE DAY</text>
    <text x="0" y="115" fill="#555555" font-family="'Playfair Display', serif" font-style="italic" font-size="32" letter-spacing="2">Independence in its own frequency.</text>
    
    <line x1="-140" y1="170" x2="140" y2="170" stroke="#111111" stroke-width="0.75"/>
    
    <text x="0" y="230" fill="#222222" font-family="'Inter', sans-serif" font-weight="400" font-size="18" letter-spacing="6">SECRET INDUSTRIAL VENUE · WOLMAR</text>
    <text x="0" y="270" fill="#777777" font-family="'Inter', sans-serif" font-weight="300" font-size="15" letter-spacing="4">5 ARTISTS · 8 HOURS OF SOUND · 150–200 CAPACITY</text>
    <text x="0" y="320" fill="#111111" font-family="'Cinzel', serif" font-weight="700" font-size="16" letter-spacing="8">S T A N D &nbsp; B Y .</text>
  </g>
''', 1080, 1920, bg="#ebeae5")

# ----------------- DIRECTION C: UNDERGROUND PRINT CULTURE -----------------

def build_c1():
    # Concept 01 — The First Statement (Underground Print Culture)
    return svg_wrap('''
  <!-- Direction C1: The First Statement (Underground Print Culture) -->
  <rect width="1080" height="1350" fill="#0b0d11"/>
  
  <!-- Technical Perimeter Registration Marks -->
  <line x1="30" y1="40" x2="55" y2="40" stroke="#7ae7ff" stroke-width="2"/>
  <line x1="30" y1="40" x2="30" y2="65" stroke="#7ae7ff" stroke-width="2"/>
  <line x1="1050" y1="40" x2="1025" y2="40" stroke="#7ae7ff" stroke-width="2"/>
  <line x1="1050" y1="40" x2="1050" y2="65" stroke="#7ae7ff" stroke-width="2"/>
  <line x1="30" y1="1310" x2="55" y2="1310" stroke="#7ae7ff" stroke-width="2"/>
  <line x1="30" y1="1310" x2="30" y2="1285" stroke="#7ae7ff" stroke-width="2"/>
  <line x1="1050" y1="1310" x2="1025" y2="1310" stroke="#7ae7ff" stroke-width="2"/>
  <line x1="1050" y1="1310" x2="1050" y2="1285" stroke="#7ae7ff" stroke-width="2"/>
  
  <!-- Vertical Technical Text Rail (Left Edge) -->
  <text x="35" y="420" fill="#566070" font-family="'JetBrains Mono', monospace" font-size="14" letter-spacing="4" transform="rotate(-90 35 420)">KHAOS.SYS // DISPATCH 01 // 2027.01.03</text>
  <text x="35" y="960" fill="#566070" font-family="'JetBrains Mono', monospace" font-size="14" letter-spacing="4" transform="rotate(-90 35 960)">SIGNAL PROTOCOL: TECHNO_UNDERGROUND</text>
  
  <!-- Header Box -->
  <g transform="translate(80, 60)">
    <rect width="920" height="52" fill="#141822" stroke="#252c3c" stroke-width="1.5"/>
    <text x="25" y="33" fill="#7ae7ff" font-family="'JetBrains Mono', monospace" font-size="16" letter-spacing="3">[KHAOS TRANSMISSION 01]</text>
    <text x="900" y="33" fill="#ffffff" font-family="'JetBrains Mono', monospace" font-size="16" text-anchor="end" letter-spacing="3">REF: #01-A_FREQ</text>
  </g>
  
  <!-- Extended Geometric Headline with Horizontal Glitch Offset -->
  <g transform="translate(80, 160)">
    <text x="0" y="85" fill="#ffffff" font-family="'Michroma', 'Space Grotesk', sans-serif" font-weight="700" font-size="72" letter-spacing="4">A NEW</text>
    <rect x="0" y="115" width="920" height="2" fill="#7ae7ff" opacity="0.6"/>
    <text x="18" y="200" fill="#f8fafc" font-family="'Michroma', 'Space Grotesk', sans-serif" font-weight="700" font-size="72" letter-spacing="4">FREQUENCY.</text>
    <text x="0" y="200" fill="#7ae7ff" font-family="'Michroma', sans-serif" font-weight="700" font-size="72" letter-spacing="4" opacity="0.25">FREQUENCY.</text>
  </g>
  
  <!-- Technical Grid Section: Cropped Circular Chrome Aperture + Barcode Metadata -->
  <g transform="translate(80, 440)">
    <!-- Aperture Window to M165 -->
    <clipPath id="c1_aperture">
      <circle cx="260" cy="260" r="240"/>
    </clipPath>
    <rect x="20" y="20" width="480" height="480" fill="#10131a" stroke="#252c3c" stroke-width="1.5"/>
    <g clip-path="url(#c1_aperture)">
      <image href="''' + ART_M165 + '''" x="0" y="0" width="520" height="520" preserveAspectRatio="xMidYMid slice" style="filter: contrast(1.25) grayscale(1);"/>
      <circle cx="260" cy="260" r="240" fill="black" opacity="0.15"/>
    </g>
    <circle cx="260" cy="260" r="240" stroke="#7ae7ff" stroke-width="1" stroke-dasharray="8 6" fill="none"/>
    <circle cx="260" cy="260" r="60" stroke="#ffffff" stroke-width="1" fill="none" opacity="0.6"/>
    <line x1="260" y1="180" x2="260" y2="340" stroke="#ffffff" stroke-width="1" opacity="0.4"/>
    <line x1="180" y1="260" x2="340" y2="260" stroke="#ffffff" stroke-width="1" opacity="0.4"/>
    
    <!-- Right Technical Metadata Column -->
    <g transform="translate(540, 20)">
      <rect width="380" height="480" fill="#10131a" stroke="#252c3c" stroke-width="1.5"/>
      <text x="25" y="45" fill="#7ae7ff" font-family="'JetBrains Mono', monospace" font-size="14" letter-spacing="3">// SYSTEM TELEMETRY</text>
      
      <text x="25" y="100" fill="#8892a0" font-family="'JetBrains Mono', monospace" font-size="13" letter-spacing="2">EVENT ID:</text>
      <text x="25" y="125" fill="#ffffff" font-family="'JetBrains Mono', monospace" font-size="16" font-weight="700">TR-01_WOLMAR</text>
      
      <text x="25" y="180" fill="#8892a0" font-family="'JetBrains Mono', monospace" font-size="13" letter-spacing="2">LAUNCH DATE:</text>
      <text x="25" y="205" fill="#ffffff" font-family="'JetBrains Mono', monospace" font-size="16" font-weight="700">03.01.2027</text>
      
      <text x="25" y="260" fill="#8892a0" font-family="'JetBrains Mono', monospace" font-size="13" letter-spacing="2">LOCATION GPS:</text>
      <text x="25" y="285" fill="#ffffff" font-family="'JetBrains Mono', monospace" font-size="15" font-weight="700">20°22'41"S 57°22'18"E</text>
      
      <line x1="25" y1="320" x2="355" y2="320" stroke="#252c3c" stroke-width="1"/>
      
      <!-- Simulated Barcode Graphic -->
      <g transform="translate(25, 345)" fill="#ffffff">
        <rect x="0" y="0" width="4" height="45"/>
        <rect x="8" y="0" width="8" height="45"/>
        <rect x="20" y="0" width="2" height="45"/>
        <rect x="26" y="0" width="6" height="45"/>
        <rect x="36" y="0" width="10" height="45"/>
        <rect x="50" y="0" width="4" height="45"/>
        <rect x="58" y="0" width="2" height="45"/>
        <rect x="64" y="0" width="8" height="45"/>
        <rect x="76" y="0" width="12" height="45"/>
        <rect x="92" y="0" width="4" height="45"/>
        <rect x="100" y="0" width="6" height="45"/>
        <rect x="110" y="0" width="10" height="45"/>
        <rect x="124" y="0" width="2" height="45"/>
        <rect x="130" y="0" width="8" height="45"/>
        <rect x="142" y="0" width="6" height="45"/>
        <rect x="152" y="0" width="4" height="45"/>
        <rect x="160" y="0" width="10" height="45"/>
        <rect x="174" y="0" width="4" height="45"/>
        <rect x="182" y="0" width="8" height="45"/>
        <rect x="194" y="0" width="4" height="45"/>
        <rect x="202" y="0" width="10" height="45"/>
        <rect x="216" y="0" width="4" height="45"/>
        <rect x="224" y="0" width="8" height="45"/>
        <rect x="236" y="0" width="2" height="45"/>
        <rect x="242" y="0" width="6" height="45"/>
        <rect x="252" y="0" width="10" height="45"/>
        <rect x="266" y="0" width="4" height="45"/>
        <rect x="274" y="0" width="8" height="45"/>
        <rect x="286" y="0" width="4" height="45"/>
        <rect x="294" y="0" width="10" height="45"/>
        <rect x="308" y="0" width="4" height="45"/>
        <rect x="316" y="0" width="8" height="45"/>
      </g>
      <text x="25" y="420" fill="#566070" font-family="'JetBrains Mono', monospace" font-size="11" letter-spacing="3">*KHAOS-TR01-2027*</text>
      <text x="25" y="450" fill="#7ae7ff" font-family="'JetBrains Mono', monospace" font-size="14" font-weight="700">STATUS: [STAND BY]</text>
    </g>
  </g>
  
  <!-- Bottom Bold Editorial Manifesto -->
  <g transform="translate(80, 980)">
    <rect width="920" height="150" fill="#141822" stroke="#252c3c" stroke-width="1.5"/>
    <text x="35" y="55" fill="#ffffff" font-family="'Space Grotesk', sans-serif" font-weight="700" font-size="34">MAURITIUS · 2027 · TRANSMISSION 01</text>
    <text x="35" y="105" fill="#8892a0" font-family="'Inter', sans-serif" font-weight="400" font-size="18" letter-spacing="2">A NEW CHAPTER BEGINS. FIVE ARTISTS. EIGHT HOURS OF SOUND.</text>
  </g>
  
  <g transform="translate(80, 1170)">
    <rect width="920" height="95" fill="#ffffff"/>
    <text x="460" y="65" fill="#000000" font-family="'Michroma', 'Space Grotesk', sans-serif" font-weight="700" font-size="38" letter-spacing="8" text-anchor="middle">STAND BY FOR SIGNAL.</text>
  </g>
''', 1080, 1350, bg="#0b0d11")

def build_c2():
    # Concept 02 — Brand Introduction (Underground Print Culture)
    return svg_wrap('''
  <!-- Direction C2: Brand Introduction (Underground Print Culture) -->
  <rect width="1080" height="1350" fill="#0b0d11"/>
  
  <!-- Grid Matrix Layer -->
  <line x1="80" y1="0" x2="80" y2="1350" stroke="#181c26" stroke-width="1"/>
  <line x1="1000" y1="0" x2="1000" y2="1350" stroke="#181c26" stroke-width="1"/>
  <line x1="0" y1="180" x2="1080" y2="180" stroke="#181c26" stroke-width="1"/>
  <line x1="0" y1="780" x2="1080" y2="780" stroke="#181c26" stroke-width="1"/>
  
  <!-- Top Technical Header -->
  <g transform="translate(80, 80)">
    <text x="0" y="30" fill="#7ae7ff" font-family="'JetBrains Mono', monospace" font-size="18" letter-spacing="4">[ DOSSIER 01 // KHAOS CORE ]</text>
    <text x="920" y="30" fill="#8892a0" font-family="'JetBrains Mono', monospace" font-size="18" text-anchor="end" letter-spacing="4">MAURITIUS · EST. 2026</text>
    <line x1="0" y1="55" x2="920" y2="55" stroke="#252c3c" stroke-width="1.5"/>
  </g>
  
  <!-- Fractured Wordmark Box -->
  <g transform="translate(80, 190)">
    <rect width="920" height="260" fill="#10131a" stroke="#ffffff" stroke-width="2"/>
    <text x="460" y="180" fill="#ffffff" font-family="'Michroma', 'Space Grotesk', sans-serif" font-weight="700" font-size="160" letter-spacing="14" text-anchor="middle">[KHAOS]</text>
    <!-- Crosshairs on Corners -->
    <line x1="0" y1="15" x2="25" y2="15" stroke="#7ae7ff" stroke-width="3"/>
    <line x1="15" y1="0" x2="15" y2="25" stroke="#7ae7ff" stroke-width="3"/>
    <line x1="920" y1="15" x2="895" y2="15" stroke="#7ae7ff" stroke-width="3"/>
    <line x1="905" y1="0" x2="905" y2="25" stroke="#7ae7ff" stroke-width="3"/>
  </g>
  
  <!-- Sub-Header Bar -->
  <g transform="translate(80, 480)">
    <rect width="920" height="60" fill="#ffffff"/>
    <text x="460" y="42" fill="#000000" font-family="'Space Grotesk', sans-serif" font-weight="700" font-size="28" letter-spacing="6" text-anchor="middle">UNDERGROUND TECHNO COLLECTIVE</text>
  </g>
  
  <!-- Middle Split: Technical Data Grid + Chrome Glitch Texture -->
  <g transform="translate(80, 580)">
    <!-- Chrome Crop (M180 Orbital Mercury Halo) with Dither/Screen Effect -->
    <clipPath id="c2_crop">
      <rect width="480" height="420"/>
    </clipPath>
    <g clip-path="url(#c2_crop)">
      <image href="''' + ART_M180 + '''" x="-60" y="-80" width="600" height="580" preserveAspectRatio="xMidYMid slice" style="filter: contrast(1.3) grayscale(1);"/>
      <rect width="480" height="420" fill="#0b0d11" opacity="0.25"/>
    </g>
    <rect width="480" height="420" stroke="#252c3c" stroke-width="1.5" fill="none"/>
    <text x="25" y="45" fill="#7ae7ff" font-family="'JetBrains Mono', monospace" font-size="13" letter-spacing="2">[ARTIFACT: M180_HALO]</text>
    
    <!-- Right Technical Dossier -->
    <g transform="translate(510, 0)">
      <rect width="410" height="420" fill="#141822" stroke="#252c3c" stroke-width="1.5"/>
      <text x="25" y="45" fill="#7ae7ff" font-family="'JetBrains Mono', monospace" font-size="14" letter-spacing="3">// CULTURAL INDEX</text>
      
      <text x="25" y="100" fill="#8892a0" font-family="'JetBrains Mono', monospace" font-size="13">SONIC IDENTITY:</text>
      <text x="25" y="125" fill="#ffffff" font-family="'Space Grotesk', sans-serif" font-weight="700" font-size="18">FAST · HYPNOTIC · DRIVING</text>
      
      <text x="25" y="180" fill="#8892a0" font-family="'JetBrains Mono', monospace" font-size="13">CULTURAL ETHOS:</text>
      <text x="25" y="205" fill="#ffffff" font-family="'Space Grotesk', sans-serif" font-weight="700" font-size="17">OPEN-MINDED · INCLUSIVE</text>
      
      <text x="25" y="260" fill="#8892a0" font-family="'JetBrains Mono', monospace" font-size="13">GEOGRAPHIC LOCUS:</text>
      <text x="25" y="285" fill="#ffffff" font-family="'Space Grotesk', sans-serif" font-weight="700" font-size="18">WOLMAR · MAURITIUS</text>
      
      <line x1="25" y1="320" x2="385" y2="320" stroke="#252c3c" stroke-width="1"/>
      
      <text x="25" y="360" fill="#ffffff" font-family="'JetBrains Mono', monospace" font-size="20" font-weight="700">12 MARCH 2027</text>
      <text x="25" y="390" fill="#7ae7ff" font-family="'JetBrains Mono', monospace" font-size="13" letter-spacing="2">TRANSMISSION 01</text>
    </g>
  </g>
  
  <!-- Bottom Statement -->
  <g transform="translate(80, 1040)">
    <rect width="920" height="210" fill="#10131a" stroke="#252c3c" stroke-width="1.5"/>
    <text x="40" y="60" fill="#ffffff" font-family="'Space Grotesk', sans-serif" font-weight="700" font-size="34">INDEPENDENT. UNDERGROUND. OPEN-MINDED.</text>
    <text x="40" y="110" fill="#8892a0" font-family="'Inter', sans-serif" font-size="20">We challenge the expected. We build spaces around music and freedom.</text>
    <line x1="40" y1="140" x2="880" y2="140" stroke="#252c3c" stroke-width="1"/>
    <text x="40" y="180" fill="#566070" font-family="'JetBrains Mono', monospace" font-size="15" letter-spacing="3">REF: #KHAOS-BRAND-EST2026 // MAURITIUS</text>
  </g>
''', 1080, 1350, bg="#0b0d11")

def build_c3():
    # Concept 03 — The Ethos (Underground Print Culture)
    return svg_wrap('''
  <!-- Direction C3: The Ethos (Underground Print Culture) -->
  <rect width="1080" height="1350" fill="#0b0d11"/>
  
  <text x="70" y="70" fill="#7ae7ff" font-family="'JetBrains Mono', monospace" font-size="16" letter-spacing="4">[MANIFESTO SHEET // 03]</text>
  <text x="1010" y="70" fill="#8892a0" font-family="'JetBrains Mono', monospace" font-size="16" text-anchor="end" letter-spacing="4">KHAOS.SYS</text>
  <line x1="70" y1="95" x2="1010" y2="95" stroke="#252c3c" stroke-width="1.5"/>
  
  <!-- Manifesto Item 01 -->
  <g transform="translate(70, 140)">
    <rect width="940" height="320" fill="#141822" stroke="#252c3c" stroke-width="1.5"/>
    <rect x="0" y="0" width="160" height="42" fill="#7ae7ff"/>
    <text x="80" y="28" fill="#000000" font-family="'JetBrains Mono', monospace" font-weight="700" font-size="18" text-anchor="middle">RULE 01</text>
    <text x="900" y="30" fill="#8892a0" font-family="'JetBrains Mono', monospace" font-size="16" text-anchor="end">SYS.ETHOS.01</text>
    
    <text x="40" y="145" fill="#ffffff" font-family="'Michroma', 'Space Grotesk', sans-serif" font-weight="700" font-size="52" letter-spacing="2">WE DO NOT REPEAT.</text>
    <line x1="40" y1="185" x2="900" y2="185" stroke="#252c3c" stroke-width="1"/>
    
    <text x="40" y="240" fill="#8892a0" font-family="'Inter', sans-serif" font-size="22" letter-spacing="1">No formulas. No regurgitated commercial trends.</text>
    <text x="40" y="275" fill="#566070" font-family="'JetBrains Mono', monospace" font-size="16" letter-spacing="2">PILLAR: SONIC INTEGRITY // CONSTANT EVOLUTION</text>
  </g>
  
  <!-- Manifesto Item 02 -->
  <g transform="translate(70, 500)">
    <rect width="940" height="320" fill="#141822" stroke="#252c3c" stroke-width="1.5"/>
    <rect x="0" y="0" width="160" height="42" fill="#7ae7ff"/>
    <text x="80" y="28" fill="#000000" font-family="'JetBrains Mono', monospace" font-weight="700" font-size="18" text-anchor="middle">RULE 02</text>
    <text x="900" y="30" fill="#8892a0" font-family="'JetBrains Mono', monospace" font-size="16" text-anchor="end">SYS.ETHOS.02</text>
    
    <text x="40" y="145" fill="#ffffff" font-family="'Michroma', 'Space Grotesk', sans-serif" font-weight="700" font-size="52" letter-spacing="2">WE DO NOT CONFORM.</text>
    <line x1="40" y1="185" x2="900" y2="185" stroke="#252c3c" stroke-width="1"/>
    
    <text x="40" y="240" fill="#8892a0" font-family="'Inter', sans-serif" font-size="22" letter-spacing="1">Challenging conventions through music and authenticity.</text>
    <text x="40" y="275" fill="#566070" font-family="'JetBrains Mono', monospace" font-size="16" letter-spacing="2">PILLAR: FREEDOM OF EXPRESSION // INCLUSIVITY</text>
  </g>
  
  <!-- Manifesto Item 03 (Inverted White Background) -->
  <g transform="translate(70, 860)">
    <rect width="940" height="340" fill="#ffffff"/>
    <rect x="0" y="0" width="160" height="42" fill="#000000"/>
    <text x="80" y="28" fill="#ffffff" font-family="'JetBrains Mono', monospace" font-weight="700" font-size="18" text-anchor="middle">RULE 03</text>
    <text x="900" y="30" fill="#333333" font-family="'JetBrains Mono', monospace" font-size="16" text-anchor="end">SYS.ETHOS.03</text>
    
    <text x="40" y="145" fill="#000000" font-family="'Michroma', 'Space Grotesk', sans-serif" font-weight="700" font-size="50" letter-spacing="2">WE CREATE OUR OWN SPACE.</text>
    <line x1="40" y1="185" x2="900" y2="185" stroke="#cccccc" stroke-width="1.5"/>
    
    <text x="40" y="240" fill="#222222" font-family="'Inter', sans-serif" font-weight="600" font-size="22" letter-spacing="1">An intimate sanctuary built around connection, sound and freedom.</text>
    <text x="40" y="285" fill="#555555" font-family="'JetBrains Mono', monospace" font-weight="700" font-size="16" letter-spacing="2">PILLAR: RESPECT &amp; CONNECTION // TRANSMISSION 01</text>
  </g>
  
  <text x="70" y="1255" fill="#566070" font-family="'JetBrains Mono', monospace" font-size="15" letter-spacing="3">12.03.2027 · SECRET INDUSTRIAL VENUE · WOLMAR · MAURITIUS</text>
''', 1080, 1350, bg="#0b0d11")

def build_c4():
    # Concept 08 — Artist Announcement Template (Underground Print Culture)
    return svg_wrap('''
  <!-- Direction C4: Artist Announcement Template (Underground Print Culture) -->
  <rect width="1080" height="1350" fill="#0b0d11"/>
  
  <!-- Outer Technical Box -->
  <rect x="60" y="60" width="960" height="1230" fill="#10131a" stroke="#252c3c" stroke-width="2"/>
  
  <!-- Top Dossier Header -->
  <g transform="translate(90, 110)">
    <text x="0" y="30" fill="#7ae7ff" font-family="'JetBrains Mono', monospace" font-size="18" letter-spacing="4">[ARTIST DOSSIER // TRANSMISSION 01]</text>
    <text x="900" y="30" fill="#8892a0" font-family="'JetBrains Mono', monospace" font-size="18" text-anchor="end" letter-spacing="4">FILE: #CL-01</text>
    <line x1="0" y1="60" x2="900" y2="60" stroke="#252c3c" stroke-width="1.5"/>
  </g>
  
  <!-- Middle Artist Photography Block + Technical Overlay Frame -->
  <g transform="translate(90, 200)">
    <rect width="900" height="580" fill="#151922"/>
    <!-- Duotone Artist Photo Silhouette -->
    <circle cx="450" cy="270" r="150" fill="#1f2536"/>
    <path d="M 280 560 Q 450 360 620 560 Z" fill="#293248"/>
    
    <!-- Crosshairs & Grid Lines -->
    <line x1="30" y1="30" x2="60" y2="30" stroke="#7ae7ff" stroke-width="2"/>
    <line x1="30" y1="30" x2="30" y2="60" stroke="#7ae7ff" stroke-width="2"/>
    <line x1="870" y1="550" x2="840" y2="550" stroke="#7ae7ff" stroke-width="2"/>
    <line x1="870" y1="550" x2="870" y2="520" stroke="#7ae7ff" stroke-width="2"/>
    
    <!-- Chrome Texture Corner Accent -->
    <g transform="translate(660, 30)">
      <clipPath id="c4_crop">
        <rect width="210" height="180"/>
      </clipPath>
      <g clip-path="url(#c4_crop)">
        <image href="''' + ART_M184 + '''" x="-40" y="-30" width="290" height="240" preserveAspectRatio="xMidYMid slice" style="filter: contrast(1.25) grayscale(1);"/>
      </g>
      <rect width="210" height="180" stroke="#7ae7ff" stroke-width="1.5" fill="none"/>
      <text x="15" y="160" fill="#ffffff" font-family="'JetBrains Mono', monospace" font-size="11" letter-spacing="2">KHAOS // M184</text>
    </g>
    
    <!-- Bottom Photo Bar -->
    <rect x="0" y="520" width="900" height="60" fill="#000000" opacity="0.7"/>
    <text x="30" y="558" fill="#ffffff" font-family="'JetBrains Mono', monospace" font-size="16" letter-spacing="3">STATUS: CONFIRMED LIVE // PARIS</text>
    <text x="870" y="558" fill="#7ae7ff" font-family="'JetBrains Mono', monospace" font-size="16" text-anchor="end" letter-spacing="3">BPM: 142–148</text>
  </g>
  
  <!-- Artist Name & Technical Specs -->
  <g transform="translate(90, 830)">
    <text x="0" y="65" fill="#ffffff" font-family="'Michroma', 'Space Grotesk', sans-serif" font-weight="700" font-size="82" letter-spacing="6">CLAIR</text>
    
    <rect x="0" y="95" width="460" height="38" fill="#1f2636"/>
    <text x="18" y="121" fill="#7ae7ff" font-family="'JetBrains Mono', monospace" font-size="16" font-weight="700" letter-spacing="3">FAST · HYPNOTIC · RELENTLESS</text>
    
    <line x1="0" y1="165" x2="900" y2="165" stroke="#252c3c" stroke-width="1.5"/>
    
    <text x="0" y="215" fill="#ffffff" font-family="'Space Grotesk', sans-serif" font-weight="700" font-size="28">12.03.2027 // WOLMAR INDUSTRIAL VENUE</text>
    <text x="0" y="250" fill="#8892a0" font-family="'Inter', sans-serif" font-size="18">8 HOURS OF SOUND · ADVANCE PASSES ONLY · STRICT CAPACITY</text>
    
    <text x="900" y="235" fill="#7ae7ff" font-family="'JetBrains Mono', monospace" font-size="24" font-weight="700" text-anchor="end" letter-spacing="3">KHAOS.MU</text>
  </g>
''', 1080, 1350, bg="#0b0d11")

def build_c5():
    # Concept 09 — Event Lineup Poster (Underground Print Culture)
    return svg_wrap('''
  <!-- Direction C5: Event Lineup Poster (Underground Print Culture) -->
  <rect width="1080" height="1350" fill="#0b0d11"/>
  
  <!-- Industrial Dossier Frame -->
  <rect x="50" y="50" width="980" height="1250" fill="#10131a" stroke="#252c3c" stroke-width="2"/>
  
  <!-- Top Technical Masthead -->
  <g transform="translate(80, 100)">
    <rect width="920" height="60" fill="#181d28" stroke="#2b3345" stroke-width="1.5"/>
    <text x="25" y="38" fill="#7ae7ff" font-family="'JetBrains Mono', monospace" font-size="18" font-weight="700" letter-spacing="4">[KHAOS // TRANSMISSION 01]</text>
    <text x="895" y="38" fill="#ffffff" font-family="'JetBrains Mono', monospace" font-size="18" text-anchor="end" letter-spacing="4">DATE: 12.03.2027</text>
  </g>
  
  <g transform="translate(80, 200)">
    <text x="0" y="65" fill="#ffffff" font-family="'Michroma', 'Space Grotesk', sans-serif" font-weight="700" font-size="78" letter-spacing="4">THE LINEUP.</text>
    <text x="920" y="65" fill="#8892a0" font-family="'JetBrains Mono', monospace" font-size="20" text-anchor="end" letter-spacing="3">FIVE ARTISTS // 8 HOURS</text>
  </g>
  
  <line x1="80" y1="295" x2="1000" y2="295" stroke="#ffffff" stroke-width="2"/>
  
  <!-- Lineup Matrix Table -->
  <g transform="translate(80, 330)">
    <!-- Slot 1 -->
    <rect x="0" y="0" width="920" height="110" fill="#141822" stroke="#252c3c" stroke-width="1"/>
    <text x="30" y="68" fill="#7ae7ff" font-family="'JetBrains Mono', monospace" font-size="24" font-weight="700">[01]</text>
    <text x="120" y="70" fill="#ffffff" font-family="'Space Grotesk', sans-serif" font-weight="700" font-size="44" letter-spacing="2">CLAIR</text>
    <text x="890" y="68" fill="#8892a0" font-family="'JetBrains Mono', monospace" font-size="18" text-anchor="end" letter-spacing="2">PARIS // MODULAR HYPNOTIC</text>
    
    <!-- Slot 2 -->
    <rect x="0" y="130" width="920" height="110" fill="#141822" stroke="#252c3c" stroke-width="1"/>
    <text x="30" y="198" fill="#7ae7ff" font-family="'JetBrains Mono', monospace" font-size="24" font-weight="700">[02]</text>
    <text x="120" y="200" fill="#ffffff" font-family="'Space Grotesk', sans-serif" font-weight="700" font-size="44" letter-spacing="2">KALT</text>
    <text x="890" y="198" fill="#8892a0" font-family="'JetBrains Mono', monospace" font-size="18" text-anchor="end" letter-spacing="2">BERLIN // DRIVING TECHNO</text>
    
    <!-- Slot 3 -->
    <rect x="0" y="260" width="920" height="110" fill="#141822" stroke="#252c3c" stroke-width="1"/>
    <text x="30" y="328" fill="#7ae7ff" font-family="'JetBrains Mono', monospace" font-size="24" font-weight="700">[03]</text>
    <text x="120" y="330" fill="#ffffff" font-family="'Space Grotesk', sans-serif" font-weight="700" font-size="44" letter-spacing="2">ANIMA</text>
    <text x="890" y="328" fill="#8892a0" font-family="'JetBrains Mono', monospace" font-size="18" text-anchor="end" letter-spacing="2">LONDON // DEEP AMBIENT TECH</text>
    
    <!-- Slot 4 -->
    <rect x="0" y="390" width="920" height="110" fill="#141822" stroke="#252c3c" stroke-width="1"/>
    <text x="30" y="458" fill="#7ae7ff" font-family="'JetBrains Mono', monospace" font-size="24" font-weight="700">[04]</text>
    <text x="120" y="460" fill="#ffffff" font-family="'Space Grotesk', sans-serif" font-weight="700" font-size="44" letter-spacing="2">AXEL</text>
    <text x="890" y="458" fill="#8892a0" font-family="'JetBrains Mono', monospace" font-size="18" text-anchor="end" letter-spacing="2">BRUSSELS // INDUSTRIAL ACID</text>
    
    <!-- Slot 5 -->
    <rect x="0" y="520" width="920" height="110" fill="#141822" stroke="#252c3c" stroke-width="1"/>
    <text x="30" y="588" fill="#7ae7ff" font-family="'JetBrains Mono', monospace" font-size="24" font-weight="700">[05]</text>
    <text x="120" y="590" fill="#ffffff" font-family="'Space Grotesk', sans-serif" font-weight="700" font-size="44" letter-spacing="2">NVRMND</text>
    <text x="890" y="588" fill="#8892a0" font-family="'JetBrains Mono', monospace" font-size="18" text-anchor="end" letter-spacing="2">MAURITIUS // FAST GROOVE</text>
  </g>
  
  <!-- Bottom Specification Grid -->
  <g transform="translate(80, 1020)">
    <rect width="920" height="180" fill="#181d28" stroke="#2b3345" stroke-width="1.5"/>
    <text x="35" y="50" fill="#ffffff" font-family="'Michroma', 'Space Grotesk', sans-serif" font-weight="700" font-size="28">ONE DANCEFLOOR. EIGHT HOURS OF SOUND.</text>
    <text x="35" y="95" fill="#8892a0" font-family="'Inter', sans-serif" font-size="18">LOCATION: SECRET INDUSTRIAL CONCRETE VENUE · WOLMAR</text>
    <text x="35" y="135" fill="#7ae7ff" font-family="'JetBrains Mono', monospace" font-size="16" letter-spacing="2">CAPACITY: 150–200 STRICT // ADVANCE PASSES ONLY</text>
    <text x="885" y="135" fill="#ffffff" font-family="'JetBrains Mono', monospace" font-size="20" font-weight="700" text-anchor="end">KHAOS.MU</text>
  </g>
''', 1080, 1350, bg="#0b0d11")

def build_c6():
    # Concept 04/Story — 9:16 Instagram Story Adaptation (Underground Print Culture)
    return svg_wrap('''
  <!-- Direction C6: 9:16 Story Adaptation (Underground Print Culture) -->
  <rect width="1080" height="1920" fill="#0b0d11"/>
  
  <!-- Perimeter Reticles & Story Margins -->
  <rect x="50" y="80" width="980" height="1760" fill="#10131a" stroke="#252c3c" stroke-width="2"/>
  
  <!-- Top Technical Banner -->
  <g transform="translate(90, 130)">
    <rect width="900" height="55" fill="#181d28" stroke="#2b3345" stroke-width="1"/>
    <text x="25" y="35" fill="#7ae7ff" font-family="'JetBrains Mono', monospace" font-size="18" letter-spacing="4">[SYSTEM DISPATCH // 04]</text>
    <text x="875" y="35" fill="#ffffff" font-family="'JetBrains Mono', monospace" font-size="18" text-anchor="end" letter-spacing="4">KHAOS · TRANSMISSION 01</text>
  </g>
  
  <!-- Date Block with Rotated Secondary Rail -->
  <g transform="translate(90, 240)">
    <text x="0" y="160" fill="#ffffff" font-family="'Michroma', 'Space Grotesk', sans-serif" font-weight="700" font-size="170" letter-spacing="6">12.03</text>
    <text x="0" y="340" fill="#ffffff" font-family="'Michroma', 'Space Grotesk', sans-serif" font-weight="700" font-size="170" letter-spacing="6">.2027</text>
    
    <rect x="0" y="390" width="900" height="60" fill="#ffffff"/>
    <text x="450" y="432" fill="#000000" font-family="'Space Grotesk', sans-serif" font-weight="700" font-size="32" letter-spacing="6" text-anchor="middle">INDEPENDENCE DAY · MAURITIUS</text>
  </g>
  
  <!-- Center Technical Blueprint Grid + Chrome Fragment (M165) -->
  <g transform="translate(90, 750)">
    <rect width="900" height="560" fill="#141822" stroke="#252c3c" stroke-width="1.5"/>
    <clipPath id="c6_crop">
      <rect width="900" height="560"/>
    </clipPath>
    <g clip-path="url(#c6_crop)">
      <image href="''' + ART_M165 + '''" x="0" y="-120" width="900" height="800" preserveAspectRatio="xMidYMid slice" style="filter: contrast(1.2) grayscale(1);"/>
      <rect width="900" height="560" fill="black" opacity="0.35"/>
      <!-- Grid Crosshairs Over Chrome -->
      <line x1="450" y1="0" x2="450" y2="560" stroke="#7ae7ff" stroke-width="1" stroke-dasharray="6 6" opacity="0.6"/>
      <line x1="0" y1="280" x2="900" y2="280" stroke="#7ae7ff" stroke-width="1" stroke-dasharray="6 6" opacity="0.6"/>
      <circle cx="450" cy="280" r="120" stroke="#ffffff" stroke-width="1" fill="none" opacity="0.5"/>
    </g>
    <text x="30" y="50" fill="#7ae7ff" font-family="'JetBrains Mono', monospace" font-size="16" letter-spacing="3">[LOCUS: WOLMAR INDUSTRIAL SECTOR]</text>
    <text x="30" y="520" fill="#ffffff" font-family="'Michroma', sans-serif" font-size="28" font-weight="700">FIVE ARTISTS · 8 HOURS</text>
    <text x="870" y="520" fill="#7ae7ff" font-family="'JetBrains Mono', monospace" font-size="18" text-anchor="end">DOORS 22:00</text>
  </g>
  
  <!-- Bottom Story Footer -->
  <g transform="translate(90, 1370)">
    <rect width="900" height="380" fill="#181d28" stroke="#2b3345" stroke-width="1.5"/>
    <text x="40" y="60" fill="#7ae7ff" font-family="'JetBrains Mono', monospace" font-size="18" letter-spacing="4">// DISPATCH NOTES</text>
    
    <text x="40" y="120" fill="#ffffff" font-family="'Space Grotesk', sans-serif" font-weight="700" font-size="34">INDEPENDENCE. IN ITS OWN FREQUENCY.</text>
    
    <text x="40" y="180" fill="#8892a0" font-family="'Inter', sans-serif" font-size="20">
      <tspan x="40" dy="0">A different kind of Independence Day gathering.</tspan>
      <tspan x="40" dy="32">Secret concrete venue. Strictly 150–200 advance tickets.</tspan>
      <tspan x="40" dy="32">No commercial formulas. Just sound, freedom and connection.</tspan>
    </text>
    
    <line x1="40" y1="290" x2="860" y2="290" stroke="#2b3345" stroke-width="1"/>
    
    <text x="40" y="340" fill="#ffffff" font-family="'JetBrains Mono', monospace" font-size="20" font-weight="700">SAVE THE DATE · 12.03.2027</text>
    <text x="860" y="340" fill="#7ae7ff" font-family="'JetBrains Mono', monospace" font-size="22" font-weight="700" text-anchor="end">SWIPE UP / REGISTER ↗</text>
  </g>
''', 1080, 1920, bg="#0b0d11")

# ---------------------------------------------------------------------------
# HTML COMPARISON BOARD BUILDER
# ---------------------------------------------------------------------------

POSTS_DATA = [
    # Direction A
    {"dir": "A", "id": "A1", "title": "A1 · THE FIRST STATEMENT", "concept": "Concept 01 — A New Frequency", "format": "4:5 Post (1080×1350)", "svg": build_a1()},
    {"dir": "A", "id": "A2", "title": "A2 · BRAND INTRODUCTION", "concept": "Concept 02 — Underground Techno Collective", "format": "4:5 Post (1080×1350)", "svg": build_a2()},
    {"dir": "A", "id": "A3", "title": "A3 · THE ETHOS", "concept": "Concept 03 — We Do Not Repeat / Conform", "format": "4:5 Post (1080×1350)", "svg": build_a3()},
    {"dir": "A", "id": "A4", "title": "A4 · ARTIST ANNOUNCEMENT", "concept": "Concept 08 — CLAIR Artist Template", "format": "4:5 Post (1080×1350)", "svg": build_a4()},
    {"dir": "A", "id": "A5", "title": "A5 · EVENT LINEUP POSTER", "concept": "Concept 09 — Full Lineup (5 Artists)", "format": "4:5 Post (1080×1350)", "svg": build_a5()},
    {"dir": "A", "id": "A6", "title": "A6 · INSTAGRAM STORY", "concept": "Concept 04 — 12.03.27 Date Reveal", "format": "9:16 Story (1080×1920)", "svg": build_a6()},
    
    # Direction B
    {"dir": "B", "id": "B1", "title": "B1 · THE FIRST STATEMENT", "concept": "Concept 01 — A New Frequency", "format": "4:5 Post (1080×1350)", "svg": build_b1()},
    {"dir": "B", "id": "B2", "title": "B2 · BRAND INTRODUCTION", "concept": "Concept 02 — Masthead & Sculpture", "format": "4:5 Post (1080×1350)", "svg": build_b2()},
    {"dir": "B", "id": "B3", "title": "B3 · THE ETHOS", "concept": "Concept 03 — Poetic Triptych Columns", "format": "4:5 Post (1080×1350)", "svg": build_b3()},
    {"dir": "B", "id": "B4", "title": "B4 · ARTIST ANNOUNCEMENT", "concept": "Concept 08 — CLAIR Fashion Editorial", "format": "4:5 Post (1080×1350)", "svg": build_b4()},
    {"dir": "B", "id": "B5", "title": "B5 · EVENT LINEUP POSTER", "concept": "Concept 09 — Gallery Catalog Lineup", "format": "4:5 Post (1080×1350)", "svg": build_b5()},
    {"dir": "B", "id": "B6", "title": "B6 · INSTAGRAM STORY", "concept": "Concept 04 — Minimalist Story Spine", "format": "9:16 Story (1080×1920)", "svg": build_b6()},
    
    # Direction C
    {"dir": "C", "id": "C1", "title": "C1 · THE FIRST STATEMENT", "concept": "Concept 01 — Signal Telemetry & Aperture", "format": "4:5 Post (1080×1350)", "svg": build_c1()},
    {"dir": "C", "id": "C2", "title": "C2 · BRAND INTRODUCTION", "concept": "Concept 02 — Technical Dossier [KHAOS]", "format": "4:5 Post (1080×1350)", "svg": build_c2()},
    {"dir": "C", "id": "C3", "title": "C3 · THE ETHOS", "concept": "Concept 03 — Manifesto Rules Sheet", "format": "4:5 Post (1080×1350)", "svg": build_c3()},
    {"dir": "C", "id": "C4", "title": "C4 · ARTIST ANNOUNCEMENT", "concept": "Concept 08 — CLAIR Dossier Template", "format": "4:5 Post (1080×1350)", "svg": build_c4()},
    {"dir": "C", "id": "C5", "title": "C5 · EVENT LINEUP POSTER", "concept": "Concept 09 — Timetable Matrix Sheet", "format": "4:5 Post (1080×1350)", "svg": build_c5()},
    {"dir": "C", "id": "C6", "title": "C6 · INSTAGRAM STORY", "concept": "Concept 04 — 9:16 Technical Dispatch", "format": "9:16 Story (1080×1920)", "svg": build_c6()},
]

def generate_full_html():
    posts_json = json.dumps([
        {
            "id": p["id"],
            "dir": p["dir"],
            "title": p["title"],
            "concept": p["concept"],
            "format": p["format"]
        } for p in POSTS_DATA
    ])
    
    html = f'''<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>KHAOS — Bold Editorial Typographic Campaign Board</title>
  <meta name="color-scheme" content="dark">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Anton&amp;family=Barlow+Condensed:ital,wght@0,700;0,800;0,900;1,800&amp;family=Bodoni+Moda:ital,opsz,wght@0,6..96,400;0,6..96,700;0,6..96,900;1,6..96,400;1,6..96,700&amp;family=Cinzel:wght@400;700;900&amp;family=Inter:wght@200;300;400;500;600;700;800&amp;family=JetBrains+Mono:wght@400;500;700&amp;family=Michroma&amp;family=Playfair+Display:ital,wght@0,400;0,600;0,700;0,900;1,400;1,600;1,900&amp;family=Space+Grotesk:wght@400;500;600;700&amp;display=swap" rel="stylesheet">
  <style>
    :root {{
      --bg: #07080a;
      --card: #0d0f14;
      --card-border: #1a1e28;
      --line: #222736;
      --text: #f0f3f8;
      --muted: #8b95a5;
      --cyan: #7ae7ff;
      --white: #ffffff;
      --mono: 'JetBrains Mono', monospace;
      --sans: 'Inter', -apple-system, sans-serif;
    }}
    
    * {{ box-sizing: border-box; margin: 0; padding: 0; }}
    body {{
      background: var(--bg);
      color: var(--text);
      font-family: var(--sans);
      line-height: 1.5;
      -webkit-font-smoothing: antialiased;
      padding-bottom: 80px;
    }}
    
    header.board-header {{
      position: sticky;
      top: 0;
      z-index: 50;
      background: rgba(7, 8, 10, 0.92);
      backdrop-filter: blur(12px);
      border-bottom: 1px solid var(--line);
      padding: 16px 32px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 16px;
    }}
    
    .brand-wrap {{ display: flex; align-items: baseline; gap: 12px; }}
    .brand-mark {{ font-family: var(--mono); font-size: 14px; font-weight: 700; letter-spacing: 0.15em; color: var(--cyan); }}
    .brand-title {{ font-size: 17px; font-weight: 600; letter-spacing: 0.04em; color: var(--white); }}
    .brand-badge {{ font-family: var(--mono); font-size: 11px; padding: 3px 8px; border-radius: 4px; background: rgba(122,231,255,0.12); color: var(--cyan); border: 1px solid rgba(122,231,255,0.3); }}
    
    .nav-controls {{ display: flex; gap: 8px; align-items: center; flex-wrap: wrap; }}
    .chip-btn {{
      background: #11141c;
      border: 1px solid var(--card-border);
      color: var(--muted);
      font-family: var(--mono);
      font-size: 11.5px;
      font-weight: 500;
      padding: 6px 14px;
      border-radius: 4px;
      cursor: pointer;
      transition: all 0.15s ease;
    }}
    .chip-btn:hover {{ background: #181d28; color: var(--text); }}
    .chip-btn.active {{ background: var(--white); color: #000; border-color: var(--white); font-weight: 700; }}
    .chip-btn.cyan.active {{ background: var(--cyan); color: #000; border-color: var(--cyan); }}
    
    .home-link {{
      color: var(--muted);
      text-decoration: none;
      font-family: var(--mono);
      font-size: 12px;
      padding: 6px 12px;
      border: 1px solid var(--card-border);
      border-radius: 4px;
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }}
    .home-link:hover {{ color: var(--cyan); border-color: var(--cyan); }}
    
    main.container {{
      max-width: 1560px;
      margin: 0 auto;
      padding: 28px 32px;
    }}
    
    .intro-banner {{
      background: #0b0e14;
      border: 1px solid var(--card-border);
      border-radius: 6px;
      padding: 24px 28px;
      margin-bottom: 32px;
      display: grid;
      grid-template-columns: 2fr 1fr;
      gap: 24px;
    }}
    @media (max-width: 900px) {{ .intro-banner {{ grid-template-columns: 1fr; }} }}
    .intro-kicker {{ font-family: var(--mono); font-size: 11px; color: var(--cyan); letter-spacing: 0.15em; margin-bottom: 6px; text-transform: uppercase; }}
    .intro-title {{ font-size: 26px; font-weight: 700; color: var(--white); letter-spacing: -0.01em; margin-bottom: 8px; }}
    .intro-desc {{ font-size: 14px; color: #a2acbd; line-height: 1.6; max-width: 820px; }}
    .intro-stats {{ display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; }}
    .stat-box {{ background: #121620; padding: 12px 16px; border: 1px solid rgba(255,255,255,0.06); border-radius: 4px; }}
    .stat-label {{ font-family: var(--mono); font-size: 10px; color: var(--muted); letter-spacing: 0.08em; display: block; }}
    .stat-val {{ font-size: 16px; font-weight: 700; color: var(--white); margin-top: 2px; }}
    
    /* Direction Comparison Cards */
    .directions-summary-grid {{
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 20px;
      margin-bottom: 40px;
    }}
    @media (max-width: 1100px) {{ .directions-summary-grid {{ grid-template-columns: 1fr; }} }}
    
    .dir-card {{
      background: var(--card);
      border: 1px solid var(--card-border);
      border-radius: 6px;
      padding: 22px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      position: relative;
      overflow: hidden;
    }}
    .dir-card::before {{
      content: '';
      position: absolute;
      top: 0; left: 0; right: 0;
      height: 3px;
    }}
    .dir-card.dir-a::before {{ background: #ffffff; }}
    .dir-card.dir-b::before {{ background: #ebeae5; }}
    .dir-card.dir-c::before {{ background: var(--cyan); }}
    
    .dir-tag {{ font-family: var(--mono); font-size: 11px; font-weight: 700; letter-spacing: 0.12em; margin-bottom: 6px; }}
    .dir-a .dir-tag {{ color: #ffffff; }}
    .dir-b .dir-tag {{ color: #d5d2c7; }}
    .dir-c .dir-tag {{ color: var(--cyan); }}
    
    .dir-title {{ font-size: 20px; font-weight: 700; color: var(--white); margin-bottom: 8px; }}
    .dir-desc {{ font-size: 13px; color: #9da7b8; line-height: 1.5; margin-bottom: 16px; }}
    
    .dir-specs {{ font-family: var(--mono); font-size: 11px; display: grid; gap: 6px; border-top: 1px solid var(--line); padding-top: 14px; margin-top: auto; }}
    .dir-spec-row {{ display: grid; grid-template-columns: 85px 1fr; gap: 8px; }}
    .dir-spec-label {{ color: var(--muted); }}
    .dir-spec-val {{ color: var(--text); font-weight: 500; }}
    
    /* Post Grids */
    .section-header {{
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      margin-bottom: 18px;
      margin-top: 24px;
      padding-bottom: 10px;
      border-bottom: 1px solid var(--line);
    }}
    .section-title {{ font-size: 18px; font-weight: 700; color: var(--white); letter-spacing: 0.04em; }}
    .section-sub {{ font-family: var(--mono); font-size: 12px; color: var(--cyan); }}
    
    .posts-grid {{
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 24px;
      margin-bottom: 48px;
    }}
    @media (max-width: 1024px) {{ .posts-grid {{ grid-template-columns: repeat(2, 1fr); }} }}
    @media (max-width: 640px) {{ .posts-grid {{ grid-template-columns: 1fr; }} }}
    
    .post-card {{
      background: var(--card);
      border: 1px solid var(--card-border);
      border-radius: 6px;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      transition: transform 0.18s ease, border-color 0.18s ease;
    }}
    .post-card:hover {{
      transform: translateY(-3px);
      border-color: rgba(122,231,255,0.4);
    }}
    
    .post-thumb {{
      position: relative;
      width: 100%;
      background: #000000;
      overflow: hidden;
      cursor: pointer;
    }}
    .post-thumb.ratio-4-5 {{ aspect-ratio: 4 / 5; }}
    .post-thumb.ratio-9-16 {{ aspect-ratio: 9 / 16; max-height: 580px; margin: 0 auto; }}
    
    .post-meta {{
      padding: 14px 16px;
      display: flex;
      flex-direction: column;
      gap: 4px;
      border-top: 1px solid var(--line);
      background: #0b0d13;
    }}
    .post-badge-row {{ display: flex; justify-content: space-between; align-items: center; }}
    .post-id-tag {{ font-family: var(--mono); font-size: 11px; font-weight: 700; color: var(--cyan); }}
    .post-fmt-tag {{ font-family: var(--mono); font-size: 10px; color: var(--muted); }}
    .post-name {{ font-size: 14px; font-weight: 600; color: var(--white); margin-top: 2px; }}
    .post-concept {{ font-size: 12px; color: #8e98a8; }}
    
    /* Side-by-Side Comparison Matrix */
    .matrix-section {{
      background: #0a0c12;
      border: 1px solid var(--card-border);
      border-radius: 6px;
      padding: 24px;
      margin-bottom: 40px;
    }}
    .matrix-row {{
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 20px;
      margin-top: 16px;
    }}
    @media (max-width: 900px) {{ .matrix-row {{ grid-template-columns: 1fr; }} }}
    .matrix-col-head {{ font-family: var(--mono); font-size: 12px; font-weight: 700; padding-bottom: 8px; border-bottom: 1px solid var(--line); margin-bottom: 12px; }}
    
    /* Lightbox Modal */
    dialog#inspect-modal {{
      background: transparent;
      border: none;
      max-width: 95vw;
      max-height: 95vh;
      margin: auto;
      outline: none;
    }}
    dialog#inspect-modal::backdrop {{
      background: rgba(0, 0, 0, 0.88);
      backdrop-filter: blur(8px);
    }}
    .modal-box {{
      background: #0b0d12;
      border: 1px solid var(--card-border);
      border-radius: 8px;
      max-width: 1180px;
      width: 92vw;
      max-height: 90vh;
      display: grid;
      grid-template-columns: minmax(0, 520px) minmax(0, 1fr);
      overflow: hidden;
      box-shadow: 0 24px 64px rgba(0,0,0,0.8);
    }}
    @media (max-width: 860px) {{ .modal-box {{ grid-template-columns: 1fr; overflow-y: auto; }} }}
    .modal-preview-pane {{
      background: #000;
      padding: 20px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-right: 1px solid var(--line);
    }}
    .modal-preview-svg {{ max-height: 80vh; width: 100%; height: auto; }}
    .modal-details-pane {{
      padding: 28px 32px;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }}
    .modal-close-bar {{ display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; }}
    .close-btn {{ background: transparent; border: 1px solid var(--card-border); color: var(--text); padding: 6px 12px; border-radius: 4px; cursor: pointer; font-family: var(--mono); font-size: 12px; }}
    .close-btn:hover {{ border-color: var(--cyan); color: var(--cyan); }}
  </style>
</head>
<body>

  <header class="board-header">
    <div class="brand-wrap">
      <span class="brand-mark">KHAOS // LAB</span>
      <span class="brand-title">Bold Editorial Typographic Campaign Board</span>
      <span class="brand-badge">TRANSMISSION 01 · 2027</span>
    </div>
    
    <div class="nav-controls">
      <button type="button" class="chip-btn active" data-filter-dir="ALL">ALL DIRECTIONS (18)</button>
      <button type="button" class="chip-btn" data-filter-dir="A">DIR A · BRUTALIST</button>
      <button type="button" class="chip-btn" data-filter-dir="B">DIR B · LUXURY EDITORIAL</button>
      <button type="button" class="chip-btn" data-filter-dir="C">DIR C · UNDERGROUND PRINT</button>
      <button type="button" class="chip-btn cyan" data-filter-view="matrix">MATRIX VIEW</button>
      <a href="http://localhost:4747/#campaign" class="home-link">← RUPTURE Studio</a>
    </div>
  </header>

  <main class="container">
    
    <!-- Intro Banner -->
    <div class="intro-banner">
      <div>
        <div class="intro-kicker">Exploration Phase // Visual Identity Evolution</div>
        <h1 class="intro-title">From Pure Chrome to Bold Typographic Authority</h1>
        <p class="intro-desc">
          Testing three distinct visual directions for KHAOS (Underground Techno Collective, Mauritius). 
          Moving beyond ambient liquid chrome toward a powerful, publication-grade editorial identity that bridges 
          Berlin/European club culture, avant-garde print design, and contemporary high-fashion typography.
        </p>
      </div>
      <div class="intro-stats">
        <div class="stat-box">
          <span class="stat-label">EXPLORATION</span>
          <span class="stat-val">3 DIRECTIONS</span>
        </div>
        <div class="stat-box">
          <span class="stat-label">TOTAL DESIGNS</span>
          <span class="stat-val">18 POSTERS</span>
        </div>
        <div class="stat-box">
          <span class="stat-label">CAMPAIGN DATE</span>
          <span class="stat-val">12.03.2027</span>
        </div>
        <div class="stat-box">
          <span class="stat-label">LINEUP FOCUS</span>
          <span class="stat-val">5 PERFORMANCES</span>
        </div>
      </div>
    </div>

    <!-- Direction Summary Cards -->
    <div class="directions-summary-grid">
      <!-- Direction A -->
      <div class="dir-card dir-a">
        <div>
          <div class="dir-tag">DIRECTION A // HEAVY GROTESK</div>
          <h2 class="dir-title">BRUTALIST TYPOGRAPHY</h2>
          <p class="dir-desc">
            Aggressive scale, ultra-condensed monolithic letterforms, tight tracking and architectural structural grids. 
            The typography dominates 75–85% of the frame; chrome artwork acts as a sharp geometric crop or letterbox intervention.
          </p>
        </div>
        <div class="dir-specs">
          <div class="dir-spec-row"><span class="dir-spec-label">HEADLINE:</span><span class="dir-spec-val">Barlow Condensed / DIN 1451 / Impact (Black)</span></div>
          <div class="dir-spec-row"><span class="dir-spec-label">SECONDARY:</span><span class="dir-spec-val">Inter 600 + JetBrains Mono (Technical)</span></div>
          <div class="dir-spec-row"><span class="dir-spec-label">PALETTE:</span><span class="dir-spec-val">Obsidian (#050505), Stark White (#FFF), Raw Steel</span></div>
          <div class="dir-spec-row"><span class="dir-spec-label">CHROME ROLE:</span><span class="dir-spec-val">Approach A (Typography First — 80% type, 20% crop)</span></div>
        </div>
      </div>

      <!-- Direction B -->
      <div class="dir-card dir-b">
        <div>
          <div class="dir-tag">DIRECTION B // HAUTE COUTURE</div>
          <h2 class="dir-title">LUXURY EDITORIAL</h2>
          <p class="dir-desc">
            Contemporary fashion-magazine influence (032c, Self Service). High-contrast high-fashion serifs with extreme stem/hairline contrast, 
            vast negative space, and dual palette options (Warm Bleached Bone with Charcoal Ink, or Deep Obsidian with Platinum).
          </p>
        </div>
        <div class="dir-specs">
          <div class="dir-spec-row"><span class="dir-spec-label">HEADLINE:</span><span class="dir-spec-val">Playfair Display / Bodoni Moda / Cinzel (Italic)</span></div>
          <div class="dir-spec-row"><span class="dir-spec-label">SECONDARY:</span><span class="dir-spec-val">Inter 200/300 Light (Wide Tracking +0.25em)</span></div>
          <div class="dir-spec-row"><span class="dir-spec-label">PALETTE:</span><span class="dir-spec-val">Bleached Bone (#EBEAE5), Charcoal (#111), Platinum</span></div>
          <div class="dir-spec-row"><span class="dir-spec-label">CHROME ROLE:</span><span class="dir-spec-val">Approach B (Sculptural Jewel overlapping typography)</span></div>
        </div>
      </div>

      <!-- Direction C -->
      <div class="dir-card dir-c">
        <div>
          <div class="dir-tag">DIRECTION C // EXPERIMENTAL ZINE</div>
          <h2 class="dir-title">UNDERGROUND PRINT CULTURE</h2>
          <p class="dir-desc">
            Independent music zine and cassette sleeve aesthetic. Geometric extended grotesk paired with raw monospaced terminal metadata, 
            vertical rail copy, registration crosshairs, boxed data cells, barcodes, and industrial telemetry.
          </p>
        </div>
        <div class="dir-specs">
          <div class="dir-spec-row"><span class="dir-spec-label">HEADLINE:</span><span class="dir-spec-val">Michroma / Space Grotesk / KHAOS Display (Extended)</span></div>
          <div class="dir-spec-row"><span class="dir-spec-label">SECONDARY:</span><span class="dir-spec-val">JetBrains Mono 500 (Dossier Tags, Coordinates)</span></div>
          <div class="dir-spec-row"><span class="dir-spec-label">PALETTE:</span><span class="dir-spec-val">Graphite (#0B0D11), Signal White, Raw Alum, Cyan</span></div>
          <div class="dir-spec-row"><span class="dir-spec-label">CHROME ROLE:</span><span class="dir-spec-val">Approach C &amp; Circular Apertures / Halftone Crops</span></div>
        </div>
      </div>
    </div>

    <!-- Side-by-Side Comparison Matrix -->
    <div class="matrix-section" id="matrix-container" style="display: none;">
      <div class="section-header">
        <div>
          <h3 class="section-title">SIDE-BY-SIDE MATRIX // DIRECT CONCEPT COMPARISON</h3>
          <p class="intro-desc" style="font-size:12px; margin-top:4px;">Compare how the three distinct directions interpret the exact same campaign concepts.</p>
        </div>
        <span class="section-sub">COMPARATIVE GRID</span>
      </div>

      <!-- Matrix Row 1: The First Statement -->
      <h4 style="font-family:var(--mono); font-size:13px; color:var(--cyan); margin: 24px 0 8px;">CONCEPT 01 // "A NEW FREQUENCY"</h4>
      <div class="matrix-row">
        <div>
          <div class="matrix-col-head" style="color:#ffffff;">DIR A · BRUTALIST (A1)</div>
          <div class="post-thumb ratio-4-5" onclick="inspectPost('A1')">{POSTS_DATA[0]["svg"]}</div>
        </div>
        <div>
          <div class="matrix-col-head" style="color:#d5d2c7;">DIR B · LUXURY EDITORIAL (B1)</div>
          <div class="post-thumb ratio-4-5" onclick="inspectPost('B1')">{POSTS_DATA[6]["svg"]}</div>
        </div>
        <div>
          <div class="matrix-col-head" style="color:var(--cyan);">DIR C · PRINT CULTURE (C1)</div>
          <div class="post-thumb ratio-4-5" onclick="inspectPost('C1')">{POSTS_DATA[12]["svg"]}</div>
        </div>
      </div>

      <!-- Matrix Row 2: Event Lineup Poster -->
      <h4 style="font-family:var(--mono); font-size:13px; color:var(--cyan); margin: 36px 0 8px;">CONCEPT 09 // EVENT LINEUP POSTER</h4>
      <div class="matrix-row">
        <div>
          <div class="matrix-col-head" style="color:#ffffff;">DIR A · BRUTALIST LINEUP (A5)</div>
          <div class="post-thumb ratio-4-5" onclick="inspectPost('A5')">{POSTS_DATA[4]["svg"]}</div>
        </div>
        <div>
          <div class="matrix-col-head" style="color:#d5d2c7;">DIR B · LUXURY CATALOG LINEUP (B5)</div>
          <div class="post-thumb ratio-4-5" onclick="inspectPost('B5')">{POSTS_DATA[10]["svg"]}</div>
        </div>
        <div>
          <div class="matrix-col-head" style="color:var(--cyan);">DIR C · PRINT TIMETABLE (C5)</div>
          <div class="post-thumb ratio-4-5" onclick="inspectPost('C5')">{POSTS_DATA[16]["svg"]}</div>
        </div>
      </div>

      <!-- Matrix Row 3: 9:16 Instagram Story Adaptation -->
      <h4 style="font-family:var(--mono); font-size:13px; color:var(--cyan); margin: 36px 0 8px;">CONCEPT 04 // 9:16 STORY ADAPTATION (12.03.27)</h4>
      <div class="matrix-row">
        <div>
          <div class="matrix-col-head" style="color:#ffffff;">DIR A · BRUTALIST 9:16 STORY (A6)</div>
          <div class="post-thumb ratio-9-16" onclick="inspectPost('A6')">{POSTS_DATA[5]["svg"]}</div>
        </div>
        <div>
          <div class="matrix-col-head" style="color:#d5d2c7;">DIR B · LUXURY 9:16 STORY (B6)</div>
          <div class="post-thumb ratio-9-16" onclick="inspectPost('B6')">{POSTS_DATA[11]["svg"]}</div>
        </div>
        <div>
          <div class="matrix-col-head" style="color:var(--cyan);">DIR C · PRINT 9:16 STORY (C6)</div>
          <div class="post-thumb ratio-9-16" onclick="inspectPost('C6')">{POSTS_DATA[17]["svg"]}</div>
        </div>
      </div>
    </div>

    <!-- Direction A Grid -->
    <div class="dir-section" data-dir-section="A">
      <div class="section-header">
        <div>
          <h3 class="section-title">DIRECTION A // BRUTALIST TYPOGRAPHY</h3>
          <p class="intro-desc" style="font-size:12px; margin-top:2px;">Condensed industrial sans serif · Aggressive scale · Architectural structure · 6 Posters</p>
        </div>
        <span class="section-sub">BARLOW CONDENSED + JETBRAINS MONO</span>
      </div>
      <div class="posts-grid">
'''
    
    # Append posts for Direction A
    for p in POSTS_DATA[:6]:
        aspect_cls = "ratio-9-16" if "Story" in p["format"] else "ratio-4-5"
        html += f'''
        <div class="post-card" data-post-id="{p["id"]}">
          <div class="post-thumb {aspect_cls}" onclick="inspectPost('{p["id"]}')">
            {p["svg"]}
          </div>
          <div class="post-meta">
            <div class="post-badge-row">
              <span class="post-id-tag">{p["id"]}</span>
              <span class="post-fmt-tag">{p["format"]}</span>
            </div>
            <div class="post-name">{p["title"]}</div>
            <div class="post-concept">{p["concept"]}</div>
          </div>
        </div>
'''
        
    html += '''
      </div>
    </div>

    <!-- Direction B Grid -->
    <div class="dir-section" data-dir-section="B">
      <div class="section-header">
        <div>
          <h3 class="section-title">DIRECTION B // LUXURY EDITORIAL</h3>
          <p class="intro-desc" style="font-size:12px; margin-top:2px;">High-contrast editorial serif · Vast negative space · Haute couture layout · 6 Posters</p>
        </div>
        <span class="section-sub">BODONI MODA + PLAYFAIR + INTER LIGHT</span>
      </div>
      <div class="posts-grid">
'''
    
    # Append posts for Direction B
    for p in POSTS_DATA[6:12]:
        aspect_cls = "ratio-9-16" if "Story" in p["format"] else "ratio-4-5"
        html += f'''
        <div class="post-card" data-post-id="{p["id"]}">
          <div class="post-thumb {aspect_cls}" onclick="inspectPost('{p["id"]}')">
            {p["svg"]}
          </div>
          <div class="post-meta">
            <div class="post-badge-row">
              <span class="post-id-tag">{p["id"]}</span>
              <span class="post-fmt-tag">{p["format"]}</span>
            </div>
            <div class="post-name">{p["title"]}</div>
            <div class="post-concept">{p["concept"]}</div>
          </div>
        </div>
'''
        
    html += '''
      </div>
    </div>

    <!-- Direction C Grid -->
    <div class="dir-section" data-dir-section="C">
      <div class="section-header">
        <div>
          <h3 class="section-title">DIRECTION C // UNDERGROUND PRINT CULTURE</h3>
          <p class="intro-desc" style="font-size:12px; margin-top:2px;">Extended geometric grotesk · Technical monospaced grid · Disrupted zine dossier · 6 Posters</p>
        </div>
        <span class="section-sub">MICHROMA + SPACE GROTESK + JETBRAINS MONO</span>
      </div>
      <div class="posts-grid">
'''
    
    # Append posts for Direction C
    for p in POSTS_DATA[12:18]:
        aspect_cls = "ratio-9-16" if "Story" in p["format"] else "ratio-4-5"
        html += f'''
        <div class="post-card" data-post-id="{p["id"]}">
          <div class="post-thumb {aspect_cls}" onclick="inspectPost('{p["id"]}')">
            {p["svg"]}
          </div>
          <div class="post-meta">
            <div class="post-badge-row">
              <span class="post-id-tag">{p["id"]}</span>
              <span class="post-fmt-tag">{p["format"]}</span>
            </div>
            <div class="post-name">{p["title"]}</div>
            <div class="post-concept">{p["concept"]}</div>
          </div>
        </div>
'''
        
    html += f'''
      </div>
    </div>

  </main>

  <!-- Inspect Modal -->
  <dialog id="inspect-modal">
    <div class="modal-box">
      <div class="modal-preview-pane" id="modal-svg-slot"></div>
      <div class="modal-details-pane">
        <div class="modal-close-bar">
          <span class="brand-badge" id="modal-dir-badge">DIRECTION A</span>
          <button type="button" class="close-btn" onclick="document.getElementById('inspect-modal').close()">Close ✕</button>
        </div>
        <div>
          <h3 id="modal-title" style="font-size:22px; font-weight:700; color:var(--white);"></h3>
          <div id="modal-concept" style="font-size:13px; color:var(--cyan); margin-top:2px; font-family:var(--mono);"></div>
        </div>
        
        <div style="border-top:1px solid var(--line); padding-top:14px; font-size:13px; line-height:1.6; color:#a2acbd;">
          <h4 style="font-family:var(--mono); font-size:11px; color:var(--white); margin-bottom:6px; letter-spacing:0.08em;">TYPOGRAPHIC SPECIFICATIONS:</h4>
          <div id="modal-specs" style="display:grid; gap:8px;"></div>
        </div>
        
        <div style="border-top:1px solid var(--line); padding-top:14px;">
          <h4 style="font-family:var(--mono); font-size:11px; color:var(--white); margin-bottom:6px; letter-spacing:0.08em;">ART DIRECTION NOTES:</h4>
          <p id="modal-notes" style="font-size:13px; color:#a2acbd; line-height:1.5;"></p>
        </div>
        
        <div style="margin-top:auto; padding-top:16px; border-top:1px solid var(--line); display:flex; gap:10px;">
          <button type="button" class="chip-btn active" onclick="alert('Vector SVG is fully scalable and ready for production export.')">Production Ready ✓</button>
          <button type="button" class="close-btn" onclick="document.getElementById('inspect-modal').close()">Done</button>
        </div>
      </div>
    </div>
  </dialog>

  <script>
    const postsData = {posts_json};
    const postSVGs = {{}};
    
    // Cache SVGs from DOM on load
    document.querySelectorAll('.post-card').forEach(card => {{
      const pid = card.dataset.postId;
      const svg = card.querySelector('svg');
      if (svg) postSVGs[pid] = svg.outerHTML;
    }});
    
    const dirInfo = {{
      'A': {{
        badge: 'DIRECTION A // BRUTALIST TYPOGRAPHY',
        headlineFont: 'Barlow Condensed / DIN 1451 / Impact',
        bodyFont: 'Inter 600 + JetBrains Mono',
        scale: 'Massive (110–280px)',
        leading: 'Ultra-tight (0.84–0.88 line-height)',
        tracking: 'Tight (-0.02em to -0.04em)',
        chromeRole: 'Approach A: Typography occupies 75–85% of composition; chrome artwork is cropped in letterbox windows.',
        notes: 'Constructs an unyielding, architectural presence that commands attention in the Instagram feed. Designed for immediate visual authority.'
      }},
      'B': {{
        badge: 'DIRECTION B // LUXURY EDITORIAL',
        headlineFont: 'Playfair Display / Bodoni Moda / Cinzel',
        bodyFont: 'Inter 200/300 Ultra-Light',
        scale: 'Dynamic (54–110px)',
        leading: 'Generous / Airy (1.15–1.25 line-height)',
        tracking: 'Wide (+0.18em to +0.28em)',
        chromeRole: 'Approach B: Liquid chrome sculpture acts as a couture centerpiece interacting with delicate italic serifs.',
        notes: 'Evokes independent European high-fashion publishing (032c, Self Service). Balances underground techno integrity with avant-garde luxury.'
      }},
      'C': {{
        badge: 'DIRECTION C // UNDERGROUND PRINT CULTURE',
        headlineFont: 'Michroma / Space Grotesk / KHAOS Display',
        bodyFont: 'JetBrains Mono 500 (Terminal / Dossier)',
        scale: 'Wide geometric (44–82px)',
        leading: 'Disciplined modular (1.00–1.10 line-height)',
        tracking: 'Wide technical (+0.08em to +0.14em)',
        chromeRole: 'Approach C & Circular Apertures: Chrome artwork is treated with high contrast, dither, or circular viewports.',
        notes: 'Rooted in underground cassette culture, experimental Swiss/Dutch print, and industrial data sheets. Feels authentic, insider, and non-commercial.'
      }}
    }};
    
    function inspectPost(id) {{
      const p = postsData.find(item => item.id === id);
      if (!p) return;
      const info = dirInfo[p.dir];
      
      document.getElementById('modal-dir-badge').textContent = info.badge;
      document.getElementById('modal-title').textContent = p.title;
      document.getElementById('modal-concept').textContent = p.concept + ' · ' + p.format;
      
      const svgHTML = postSVGs[id] || '';
      document.getElementById('modal-svg-slot').innerHTML = svgHTML;
      
      document.getElementById('modal-specs').innerHTML = `
        <div><strong style="color:#fff;">Headline Typeface:</strong> ${{info.headlineFont}}</div>
        <div><strong style="color:#fff;">Secondary Typography:</strong> ${{info.bodyFont}}</div>
        <div><strong style="color:#fff;">Type Scale &amp; Tracking:</strong> ${{info.scale}} · ${{info.tracking}}</div>
        <div><strong style="color:#fff;">Chrome Usage:</strong> ${{info.chromeRole}}</div>
      `;
      document.getElementById('modal-notes').textContent = info.notes;
      
      const modal = document.getElementById('inspect-modal');
      modal.showModal();
    }}
    
    // Filter controls
    document.querySelectorAll('[data-filter-dir]').forEach(btn => {{
      btn.addEventListener('click', () => {{
        document.querySelectorAll('.nav-controls .chip-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const dir = btn.dataset.filterDir;
        
        document.getElementById('matrix-container').style.display = 'none';
        
        document.querySelectorAll('.dir-section').forEach(sec => {{
          if (dir === 'ALL' || sec.dataset.dirSection === dir) {{
            sec.style.display = 'block';
          }} else {{
            sec.style.display = 'none';
          }}
        }});
      }});
    }});
    
    document.querySelector('[data-filter-view="matrix"]').addEventListener('click', (e) => {{
      document.querySelectorAll('.nav-controls .chip-btn').forEach(b => b.classList.remove('active'));
      e.target.classList.add('active');
      
      document.querySelectorAll('.dir-section').forEach(sec => sec.style.display = 'none');
      document.getElementById('matrix-container').style.display = 'block';
      window.scrollTo({{ top: 380, behavior: 'smooth' }});
    }});
    
    // Modal backdrop click close
    document.getElementById('inspect-modal').addEventListener('click', (e) => {{
      if (e.target === e.currentTarget) e.currentTarget.close();
    }});
  </script>
</body>
</html>
'''
    return html

def main():
    print("Building KHAOS Bold Editorial Comparison Board...")
    full_html = generate_full_html()
    
    # 1. Write to public directory for live browser view
    with open(OUT_PUBLIC_HTML, "w", encoding="utf-8") as f:
        f.write(full_html)
    print(f"✓ Wrote public web view -> {OUT_PUBLIC_HTML}")
    
    # 2. Write to artifact directory for chat review
    with open(OUT_ARTIFACT_HTML, "w", encoding="utf-8") as f:
        f.write(full_html)
    print(f"✓ Wrote conversation artifact -> {OUT_ARTIFACT_HTML}")
    
    print(f"Total designs generated: {len(POSTS_DATA)} posters across 3 directions.")

if __name__ == "__main__":
    main()
