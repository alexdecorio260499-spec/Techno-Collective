#!/usr/bin/env python3
"""
KHAOS ORIGINAL TYPE FOUNDRY — Zero-Dependency TrueType (.ttf) Compiler
Generates 5 completely original, proprietary KHAOS display typefaces in public/fonts/:
  1. KHAOS-Monolith.ttf     ("KHAOS Monolith")     — Ultra-condensed brutalist razor-cut slab monolith
  2. KHAOS-Fracture.ttf     ("KHAOS Fracture")     — Oblique tectonic fault-line split stencil
  3. KHAOS-LiquidBlade.ttf  ("KHAOS Liquid Blade") — High-contrast sharp-blade couture techno
  4. KHAOS-Signal.ttf       ("KHAOS Signal")       — Ultra-wide modular synth stencil telemetry
  5. KHAOS-Vortex.ttf       ("KHAOS Vortex")       — 14° forward-slant kinetic velocity display

Every compiled .ttf includes full A-Z (mapped to a-z as all-caps), 0-9, É/é, and core punctuation,
with valid TrueType checksums, strict CW outer / CCW inner contour winding, OS/2 v3, and cmap format 4.
"""

import math
import os
import struct
import json

ROOT = "/Users/alex/.gemini/antigravity/scratch/rupture-studio"
FONTS_DIR = os.path.join(ROOT, "public", "fonts")
os.makedirs(FONTS_DIR, exist_ok=True)


# =============================================================================
# 1. GEOMETRY & POLYGON UTILITIES (STRICT WINDING + HALF-PLANE SLICER)
# =============================================================================

def signed_area(pts):
    """Shoelace signed area in Y-up coords. Positive = CCW, Negative = CW."""
    n = len(pts)
    if n < 3:
        return 0.0
    a = 0.0
    for i in range(n):
        x1, y1 = pts[i]
        x2, y2 = pts[(i + 1) % n]
        a += x1 * y2 - x2 * y1
    return a * 0.5


def clean_poly(pts):
    """Round to integer font units and remove consecutive duplicate/collinear vertices."""
    out = []
    for x, y in pts:
        p = (int(round(x)), int(round(y)))
        if not out or out[-1] != p:
            out.append(p)
    if len(out) > 1 and out[0] == out[-1]:
        out.pop()
    # Remove strictly collinear consecutive points
    if len(out) >= 3:
        pruned = []
        n = len(out)
        for i in range(n):
            p0 = out[(i - 1) % n]
            p1 = out[i]
            p2 = out[(i + 1) % n]
            cross = (p1[0] - p0[0]) * (p2[1] - p1[1]) - (p1[1] - p0[1]) * (p2[0] - p1[0])
            if cross != 0:
                pruned.append(p1)
        out = pruned
    return out


def cw(pts):
    """Return outer solid contour guaranteed CLOCKWISE (negative signed area in Y-up)."""
    p = clean_poly(pts)
    if len(p) < 3:
        return []
    if signed_area(p) > 0:
        p.reverse()
    return p


def ccw(pts):
    """Return inner hole contour guaranteed COUNTER-CLOCKWISE (positive signed area in Y-up)."""
    p = clean_poly(pts)
    if len(p) < 3:
        return []
    if signed_area(p) < 0:
        p.reverse()
    return p


def rect(x0, y0, x1, y1):
    if x1 <= x0 or y1 <= y0:
        return []
    return cw([(x0, y0), (x0, y1), (x1, y1), (x1, y0)])


def chamfer_rect(x0, y0, x1, y1, tl=0, tr=0, br=0, bl=0):
    """CW chamfered rectangle."""
    pts = []
    pts.append((x0, y0 + bl))
    pts.append((x0, y1 - tl))
    if tl > 0:
        pts.append((x0 + tl, y1))
    pts.append((x1 - tr, y1))
    if tr > 0:
        pts.append((x1, y1 - tr))
    pts.append((x1, y0 + br))
    if br > 0:
        pts.append((x1 - br, y0))
    pts.append((x0 + bl, y0))
    return cw(pts)


def shear_contours(contours, factor=0.25, pivot_y=0.0):
    """Apply horizontal slant shear x' = x + factor * (y - pivot_y) preserving winding."""
    res = []
    for c in contours:
        if len(c) < 3:
            continue
        area_before = signed_area(c)
        shifted = clean_poly([(x + factor * (y - pivot_y), y) for (x, y) in c])
        if len(shifted) < 3:
            continue
        if (area_before < 0 and signed_area(shifted) > 0) or (area_before > 0 and signed_area(shifted) < 0):
            shifted.reverse()
        res.append(shifted)
    return res


def clip_poly_halfplane(poly, a, b, c):
    """
    Sutherland-Hodgman clip keeping region where a*x + b*y + c >= 0.
    Works on any simple polygon (convex or concave slices of bars/plates cleanly).
    """
    if len(poly) < 3:
        return []
    out = []
    n = len(poly)
    for i in range(n):
        p1 = poly[i]
        p2 = poly[(i + 1) % n]
        d1 = a * p1[0] + b * p1[1] + c
        d2 = a * p2[0] + b * p2[1] + c
        in1 = d1 >= -1e-6
        in2 = d2 >= -1e-6
        if in1 and in2:
            out.append(p2)
        elif in1 and not in2:
            t = d1 / (d1 - d2)
            out.append((p1[0] + t * (p2[0] - p1[0]), p1[1] + t * (p2[1] - p1[1])))
        elif not in1 and in2:
            t = d1 / (d1 - d2)
            out.append((p1[0] + t * (p2[0] - p1[0]), p1[1] + t * (p2[1] - p1[1])))
            out.append(p2)
    return out


def fracture_solid_polys(polys, y_mid=360.0, slope=0.14, gap=38.0, top_dx=50.0, bot_dx=-16.0, x_ref=320.0):
    """
    Takes a list of purely SOLID CW polygons (no holes!) and slices every polygon
    cleanly along the oblique fault line y = y_mid + slope * (x - x_ref):
      - Upper half: y >= fault + gap/2, shifted (+top_dx, +8)
      - Lower half: y <= fault - gap/2, shifted (+bot_dx, -6)
    Guaranteed clean CW non-intersecting TrueType contours!
    """
    out = []
    half_g = gap * 0.5
    # Upper: -slope*x + 1*y - (y_mid - slope*x_ref + half_g) >= 0
    c_top = -(y_mid - slope * x_ref + half_g)
    # Lower: +slope*x - 1*y + (y_mid - slope*x_ref - half_g) >= 0
    c_bot = (y_mid - slope * x_ref - half_g)
    for poly in polys:
        if len(poly) < 3:
            continue
        top = clip_poly_halfplane(poly, -slope, 1.0, c_top)
        if len(top) >= 3:
            tp = cw([(x + top_dx, y + 6) for (x, y) in top])
            if len(tp) >= 3 and abs(signed_area(tp)) > 150:
                out.append(tp)
        bot = clip_poly_halfplane(poly, slope, -1.0, c_bot)
        if len(bot) >= 3:
            bp = cw([(x + bot_dx, y - 4) for (x, y) in bot])
            if len(bp) >= 3 and abs(signed_area(bp)) > 150:
                out.append(bp)
    return out


def diag_bar(x0, y0, x1, y1, thickness):
    """Solid CW thick bar connecting (x0,y0) to (x1,y1) clipped horizontally at y0 and y1."""
    dx = x1 - x0
    dy = y1 - y0
    L = math.hypot(dx, dy)
    if L < 1e-3:
        return []
    # Horizontal half-width needed so perpendicular thickness == thickness
    if abs(dy) > 1e-3:
        hx = thickness * L / (2.0 * abs(dy))
    else:
        hx = thickness * 0.5
    return cw([
        (x0 - hx, y0),
        (x1 - hx, y1),
        (x1 + hx, y1),
        (x0 + hx, y0)
    ])


def diag_bar_perp(x0, y0, x1, y1, thickness):
    """Solid CW thick bar with perpendicular end-caps."""
    dx = x1 - x0
    dy = y1 - y0
    L = math.hypot(dx, dy)
    if L < 1e-3:
        return []
    nx = -dy / L * (thickness * 0.5)
    ny = dx / L * (thickness * 0.5)
    return cw([
        (x0 + nx, y0 + ny),
        (x1 + nx, y1 + ny),
        (x1 - nx, y1 - ny),
        (x0 - nx, y0 - ny)
    ])


def add_poly(acc, poly):
    if poly and len(poly) >= 3 and abs(signed_area(poly)) > 80:
        acc.append(poly)


# =============================================================================
# 2. SHARED MODULAR SOLID-PIECE GLYPH ENGINE
#    Builds clean, non-overlapping solid CW polygons (zero hole clipping bugs!)
#    parameterized across proportion, stroke contrast, chamfers, stencil cuts,
#    flared blade terminals, fracture shear, and kinetic slant!
# =============================================================================

def build_glyph_solid_bars(char, cfg):
    """
    Constructs a character purely from crisp solid CW architectural bars & bevels.
    cfg keys:
      w: glyph box width
      h: cap height
      st: vertical stroke width
      hst: horizontal stroke thickness
      ch: chamfer size
      gap: stencil cut gap between stem and bars (0 for connected)
      blade: blade flare extension (for Liquid Blade)
      open_a: bool (open chevron A without crossbar)
      opposing_bevel: bool (brutalist asymmetric TR/BL deep bevels)
      notch: leading-edge aerodynamic notch (for Vortex)
      center_split: bool (center vertical split on top/bottom horizontals for Signal)
    """
    w = cfg["w"]
    h = cfg["h"]
    st = cfg["st"]
    hst = cfg["hst"]
    ch = cfg["ch"]
    gap = cfg.get("gap", 0)
    blade = cfg.get("blade", 0)
    opposing = cfg.get("opposing_bevel", False)
    notch = cfg.get("notch", 0)
    csplit = cfg.get("center_split", False)
    open_a = cfg.get("open_a", True)

    x0, y0 = 0.0, 0.0
    x1, y1 = float(w), float(h)
    cx = w * 0.5
    cy = h * 0.5
    c = char.upper()
    out = []

    def hbar(ax, bx, ay, by, bevel_l=0, bevel_r=0):
        """Horizontal bar with optional center-split or blade flare."""
        if csplit and (bx - ax) > w * 0.55:
            sg = max(24, gap * 0.85)
            mid = (ax + bx) * 0.5
            add_poly(out, chamfer_rect(ax, ay, mid - sg * 0.5, by, tl=bevel_l, bl=bevel_l))
            add_poly(out, chamfer_rect(mid + sg * 0.5, ay, bx, by, tr=bevel_r, br=bevel_r))
        else:
            add_poly(out, chamfer_rect(ax, ay, bx, by, tl=bevel_l, bl=bevel_l, tr=bevel_r, br=bevel_r))

    def vstem(ax, bx, ay, by, flare_top=False, flare_bot=False):
        """Vertical stem with optional opposing bevel, wing notch, or blade flare."""
        if blade > 0:
            # Couture vertical pillar with razor-dagger spurs
            pts = []
            if flare_bot:
                pts.extend([(ax - blade * 0.7, ay), (ax, ay + hst * 1.4)])
            else:
                pts.append((ax, ay))
            if flare_top:
                pts.extend([(ax, by - hst * 1.4), (ax - blade * 0.85, by)])
            else:
                pts.append((ax, by))
            pts.append((bx, by))
            if flare_bot:
                pts.extend([(bx, ay + hst * 1.4), (bx + blade * 0.65, ay)])
            else:
                pts.append((bx, ay))
            add_poly(out, cw(pts))
        elif notch > 0:
            # Leading aerodynamic wing-cut notch on top-left
            add_poly(out, cw([
                (ax, ay), (ax, by - notch), (ax + notch * 0.85, by),
                (bx, by), (bx, ay)
            ]))
        else:
            add_poly(out, rect(ax, ay, bx, by))

    def loop_box(lx0, ly0, lx1, ly1, closed_left=True, closed_right=True, open_top_left=False):
        """4-bar octagonal/beveled architectural frame made of clean solid CW plates."""
        c_tl = ch * (0.35 if opposing else 1.0)
        c_tr = ch * (1.25 if opposing else 1.0)
        c_bl = ch * (1.25 if opposing else 1.0)
        c_br = ch * (0.35 if opposing else 1.0)

        if blade > 0:
            # Sculptural pointed diamond-counter enclosure (Liquid Blade)
            # Left thick pillar + right thick pillar + needle top/bottom bridges
            if closed_left:
                add_poly(out, cw([
                    (lx0, ly0 + ch), (lx0, ly1 - ch),
                    (lx0 + ch, ly1), (lx0 + st, ly1 - hst),
                    (lx0 + st, ly0 + hst), (lx0 + ch, ly0)
                ]))
            if closed_right:
                add_poly(out, cw([
                    (lx1 - ch, ly1), (lx1, ly1 - ch),
                    (lx1, ly0 + ch), (lx1 - ch, ly0),
                    (lx1 - st, ly0 + hst), (lx1 - st, ly1 - hst)
                ]))
            # Top & bottom razor bridges
            add_poly(out, rect(lx0 + (ch * 0.8 if closed_left else 0), ly1 - hst, lx1 - (ch * 0.8 if closed_right else 0), ly1))
            add_poly(out, rect(lx0 + (ch * 0.8 if closed_left else 0), ly0, lx1 - (ch * 0.8 if closed_right else 0), ly0 + hst))
            return

        # Left vertical plate
        if closed_left:
            add_poly(out, cw([
                (lx0, ly0 + c_bl),
                (lx0, ly1 - (0 if open_top_left else c_tl)),
                (lx0 + (0 if open_top_left else c_tl), ly1),
                (lx0 + st, ly1),
                (lx0 + st, ly0),
                (lx0 + c_bl, ly0)
            ]))
        # Right vertical plate
        if closed_right:
            add_poly(out, cw([
                (lx1 - st, ly0),
                (lx1 - st, ly1),
                (lx1 - c_tr, ly1),
                (lx1, ly1 - c_tr),
                (lx1, ly0 + c_br),
                (lx1 - c_br, ly0)
            ]))
        # Top plate (between stems, respecting stencil gap)
        tx0 = lx0 + (st + gap if closed_left else 0)
        tx1 = lx1 - (st + gap if closed_right else 0)
        if tx1 > tx0 + 10:
            hbar(tx0, tx1, ly1 - hst, ly1)
        # Bottom plate
        bx0 = lx0 + (st + gap if closed_left else 0)
        bx1 = lx1 - (st + gap if closed_right else 0)
        if bx1 > bx0 + 10:
            hbar(bx0, bx1, ly0, ly0 + hst)

    # ---------------- LETTERS A-Z ----------------

    if c == 'A':
        if blade > 0:
            # Couture knife-blade A: needle left diagonal, heavy sculptural right pillar, sharp apex
            add_poly(out, cw([(0, 0), (cx - st * 0.15, h), (cx + st * 0.15, h), (hst * 1.4, 0)]))
            add_poly(out, cw([(cx - st * 0.1, h), (cx + st * 0.42, h), (w + blade * 0.35, 0), (w - st * 1.05, 0)]))
            add_poly(out, rect(w * 0.22, h * 0.27, w * 0.72, h * 0.27 + hst))
        else:
            # Open architectural chevron A (signature KHAOS DNA!)
            apex_w = st * 0.52
            add_poly(out, cw([
                (0, 0), (cx - apex_w, h), (cx - gap * 0.25, h),
                (cx - gap * 0.25, h - st * 1.35), (st * 1.08, 0)
            ]))
            add_poly(out, cw([
                (cx + gap * 0.25, h), (cx + apex_w, h), (w, 0),
                (w - st * 1.08, 0), (cx + gap * 0.25, h - st * 1.35)
            ]))
            if not open_a:
                # Floating center signal bar inside chevron
                add_poly(out, rect(w * 0.30, h * 0.28, w * 0.70, h * 0.28 + hst))

    elif c == 'B':
        vstem(0, st, 0, h, flare_top=True, flare_bot=True)
        mid_y = h * 0.51
        sx = st + gap
        # Top bowl (slightly narrower for optical balance)
        rx_top = w - st * 0.22
        add_poly(out, chamfer_rect(sx, h - hst, rx_top - ch * 0.5, h))
        add_poly(out, chamfer_rect(sx, mid_y - hst * 0.45, rx_top - ch * 0.4, mid_y + hst * 0.45))
        add_poly(out, cw([
            (rx_top - st, mid_y + hst * 0.45), (rx_top - st, h - hst),
            (rx_top - ch * 0.5, h), (rx_top, h - ch * 0.75),
            (rx_top, mid_y + ch * 0.55), (rx_top - ch * 0.4, mid_y)
        ]))
        # Bottom bowl
        add_poly(out, chamfer_rect(sx, 0, w - ch * 0.6, hst))
        add_poly(out, cw([
            (w - st, hst), (w - st, mid_y - hst * 0.45),
            (w - ch * 0.5, mid_y), (w, mid_y - ch * 0.65),
            (w, ch * 0.75), (w - ch * 0.6, 0)
        ]))

    elif c == 'C':
        loop_box(0, 0, w, h, closed_left=True, closed_right=False)
        # Short angular top & bottom hooks on right edge
        add_poly(out, rect(w - st * 0.9, h - hst * 1.9, w, h - hst))
        add_poly(out, rect(w - st * 0.9, hst, w, hst * 1.9))

    elif c == 'D':
        vstem(0, st, 0, h, flare_top=True, flare_bot=True)
        sx = st + gap
        c_tr = ch * 1.35
        c_br = ch * 1.35
        if blade > 0:
            add_poly(out, rect(sx, h - hst, w - c_tr, h))
            add_poly(out, rect(sx, 0, w - c_br, hst))
            add_poly(out, cw([
                (w - c_tr, h), (w, h - c_tr), (w, c_br), (w - c_br, 0),
                (w - st, hst), (w - st, h - hst)
            ]))
        else:
            hbar(sx, w - st - gap, h - hst, h)
            hbar(sx, w - st - gap, 0, hst)
            add_poly(out, cw([
                (w - st, 0), (w - st, h), (w - c_tr, h),
                (w, h - c_tr), (w, c_br), (w - c_br, 0)
            ]))

    elif c == 'E':
        vstem(0, st, 0, h, flare_top=True, flare_bot=True)
        sx = st + gap
        hbar(sx, w, h - hst, h)
        hbar(sx, w * 0.82, cy - hst * 0.5, cy + hst * 0.5)
        hbar(sx, w, 0, hst)

    elif c == 'F':
        vstem(0, st, 0, h, flare_top=True, flare_bot=True)
        sx = st + gap
        hbar(sx, w, h - hst, h)
        hbar(sx, w * 0.80, cy - hst * 0.45, cy + hst * 0.55)

    elif c == 'G':
        loop_box(0, 0, w, h, closed_left=True, closed_right=False)
        # Right lower riser + inward crossbar
        add_poly(out, cw([
            (w - st, 0), (w - st, cy + hst * 0.5),
            (w, cy + hst * 0.5), (w, ch), (w - ch, 0)
        ]))
        add_poly(out, rect(cx - st * 0.1, cy - hst * 0.5, w - st - gap * 0.5, cy + hst * 0.5))
        add_poly(out, rect(w - st * 0.9, h - hst * 1.85, w, h - hst))

    elif c == 'H':
        vstem(0, st, 0, h, flare_top=True, flare_bot=True)
        vstem(w - st, w, 0, h, flare_top=True, flare_bot=True)
        hbar(st + gap, w - st - gap, cy - hst * 0.5, cy + hst * 0.5)

    elif c == 'I':
        # Narrower optical box centered
        iw = max(st * 1.15, w * 0.42)
        ix0 = (w - iw) * 0.5
        if blade > 0:
            vstem(cx - st * 0.5, cx + st * 0.5, 0, h, flare_top=True, flare_bot=True)
            add_poly(out, rect(cx - st * 1.15, h - hst, cx + st * 1.15, h))
            add_poly(out, rect(cx - st * 1.15, 0, cx + st * 1.15, hst))
        else:
            vstem(cx - st * 0.52, cx + st * 0.52, 0, h)

    elif c == 'J':
        vstem(w - st, w, ch, h, flare_top=True, flare_bot=False)
        add_poly(out, cw([(w - st, 0), (w - st, ch), (w, ch), (w - ch, 0)]))
        hbar(ch, w - st - gap, 0, hst)
        add_poly(out, cw([(0, ch), (0, h * 0.30), (st, h * 0.30), (st, 0), (ch, 0)]))

    elif c == 'K':
        vstem(0, st, 0, h, flare_top=True, flare_bot=True)
        sx = st + gap
        if blade > 0:
            # Couture Liquid Blade K: razor-needle upper arm + heavy sculpted lower dagger leg
            add_poly(out, cw([
                (sx - hst * 0.4, cy - hst * 0.2), (w - hst * 1.45, h), (w + blade * 0.2, h),
                (sx + hst * 1.1, cy - hst * 0.2)
            ]))
            add_poly(out, cw([
                (sx + st * 0.2, cy + hst * 0.6), (sx + st * 1.18, cy + hst * 0.6),
                (w + blade * 0.45, 0), (w - st * 1.05, 0)
            ]))
        else:
            # Upper diagonal arm
            add_poly(out, cw([
                (sx, cy - hst * 0.15), (w - st * 1.15, h), (w, h),
                (sx + st * 1.15, cy - hst * 0.15)
            ]))
            # Lower kicking blade
            add_poly(out, cw([
                (sx + st * 0.35, cy + hst * 0.35), (sx + st * 1.35, cy + hst * 0.35),
                (w + blade * 0.4, 0), (w - st * 1.15, 0)
            ]))

    elif c == 'L':
        vstem(0, st, 0, h, flare_top=True, flare_bot=True)
        hbar(st + gap, w, 0, hst)

    elif c == 'M':
        if blade > 0:
            vstem(0, hst * 1.5, 0, h, flare_top=True, flare_bot=True)
            vstem(w - st, w, 0, h, flare_top=True, flare_bot=True)
            add_poly(out, cw([(0, h), (st * 1.05, h), (cx + st * 0.1, h * 0.16), (cx - st * 0.45, h * 0.16)]))
            add_poly(out, cw([(w - st, h), (w - st + hst * 1.4, h), (cx + st * 0.15, h * 0.16), (cx - st * 0.15, h * 0.16)]))
        else:
            vstem(0, st, 0, h)
            vstem(w - st, w, 0, h)
            add_poly(out, cw([(st + gap * 0.4, h), (st + gap * 0.4 + st * 0.9, h), (cx, h * 0.22), (cx - st * 0.45, h * 0.22)]))
            add_poly(out, cw([(w - st - gap * 0.4 - st * 0.9, h), (w - st - gap * 0.4, h), (cx + st * 0.45, h * 0.22), (cx, h * 0.22)]))

    elif c == 'N':
        if blade > 0:
            vstem(0, hst * 1.5, 0, h, flare_top=True, flare_bot=True)
            vstem(w - hst * 1.5, w, 0, h, flare_top=True, flare_bot=True)
            add_poly(out, cw([(0, h), (st * 1.15, h), (w, 0), (w - st * 1.15, 0)]))
        else:
            vstem(0, st, 0, h)
            vstem(w - st, w, 0, h)
            add_poly(out, cw([
                (st + gap * 0.35, h), (st + gap * 0.35 + st * 0.95, h),
                (w - st - gap * 0.35, 0), (w - st - gap * 0.35 - st * 0.95, 0)
            ]))

    elif c == 'O':
        loop_box(0, 0, w, h, closed_left=True, closed_right=True)

    elif c == 'P':
        vstem(0, st, 0, h, flare_top=True, flare_bot=True)
        sx = st + gap
        mid_y = h * 0.44
        hbar(sx, w - st - gap * 0.5, h - hst, h)
        hbar(sx, w - st - gap * 0.5, mid_y, mid_y + hst)
        add_poly(out, cw([
            (w - st, mid_y), (w - st, h), (w - ch, h),
            (w, h - ch), (w, mid_y + ch), (w - ch, mid_y)
        ]))

    elif c == 'Q':
        loop_box(0, 0, w, h, closed_left=True, closed_right=True)
        # Diagonal blade tail
        add_poly(out, cw([
            (w * 0.56, h * 0.24), (w * 0.72, h * 0.24),
            (w + st * 0.35, -h * 0.11), (w - st * 0.45, -h * 0.11)
        ]))

    elif c == 'R':
        vstem(0, st, 0, h, flare_top=True, flare_bot=True)
        sx = st + gap
        mid_y = h * 0.45
        hbar(sx, w - st - gap * 0.5, h - hst, h)
        hbar(sx, w - st - gap * 0.5, mid_y, mid_y + hst)
        add_poly(out, cw([
            (w - st, mid_y), (w - st, h), (w - ch, h),
            (w, h - ch), (w, mid_y + ch), (w - ch, mid_y)
        ]))
        # Kicking architectural leg
        add_poly(out, cw([
            (w * 0.46, mid_y), (w * 0.46 + st * 1.1, mid_y),
            (w + blade * 0.35, 0), (w - st * 1.1, 0)
        ]))

    elif c == 'S':
        # 5-segment angular Z-S architectural construction (clean solid bars!)
        mid_lo = cy - hst * 0.5
        mid_hi = cy + hst * 0.5
        # Top bar
        hbar(ch, w, h - hst, h)
        # Upper left vertical
        add_poly(out, cw([(0, mid_hi), (0, h - ch), (ch, h), (st, h - hst), (st, mid_hi), (ch * 0.6, mid_lo)]))
        # Center spine
        hbar(ch * 0.6, w - ch * 0.6, mid_lo, mid_hi)
        # Lower right vertical
        add_poly(out, cw([(w - st, hst), (w - st, mid_lo), (w - ch * 0.6, mid_hi), (w, mid_lo), (w, ch), (w - ch, 0)]))
        # Bottom bar
        hbar(0, w - ch, 0, hst)

    elif c == 'T':
        hbar(0, w, h - hst, h)
        vstem(cx - st * 0.52, cx + st * 0.52, 0, h - hst - gap, flare_bot=True)

    elif c == 'U':
        vstem(0, st, ch, h, flare_top=True)
        vstem(w - st, w, ch, h, flare_top=True)
        add_poly(out, cw([(0, ch), (st, ch), (st, 0), (ch, 0)]))
        add_poly(out, cw([(w - st, 0), (w - st, ch), (w, ch), (w - ch, 0)]))
        hbar(st + gap, w - st - gap, 0, hst)

    elif c == 'V':
        if blade > 0:
            add_poly(out, cw([(-blade * 0.25, h), (st * 1.05, h), (cx + st * 0.05, 0), (cx - st * 0.42, 0)]))
            add_poly(out, cw([(w - hst * 1.4, h), (w + blade * 0.25, h), (cx + st * 0.35, 0), (cx - st * 0.05, 0)]))
        else:
            apex_w = st * 0.52
            add_poly(out, cw([(0, h), (st * 1.08, h), (cx - gap * 0.2, st * 1.35), (cx - gap * 0.2, 0), (cx - apex_w, 0)]))
            add_poly(out, cw([(w - st * 1.08, h), (w, h), (cx + apex_w, 0), (cx + gap * 0.2, 0), (cx + gap * 0.2, st * 1.35)]))

    elif c == 'W':
        # Wide dual-chevron W
        ww = w * 1.18
        q1 = ww * 0.25
        q2 = ww * 0.50
        q3 = ww * 0.75
        if blade > 0:
            # Couture high-contrast W: thick downstrokes, razor-needle upstrokes
            add_poly(out, cw([(-blade * 0.2, h), (st * 0.92, h), (q1 + st * 0.15, 0), (q1 - st * 0.48, 0)]))
            add_poly(out, cw([(q1 - st * 0.08, 0), (q2 - hst * 0.7, h * 0.76), (q2 + hst * 0.75, h * 0.76), (q1 + hst * 1.35, 0)]))
            add_poly(out, cw([(q2 - st * 0.25, h * 0.76), (q2 + st * 0.62, h * 0.76), (q3 + st * 0.15, 0), (q3 - st * 0.48, 0)]))
            add_poly(out, cw([(ww - hst * 1.35, h), (ww + blade * 0.2, h), (q3 + st * 0.3, 0), (q3 - hst * 1.0, 0)]))
        else:
            add_poly(out, cw([(0, h), (st * 0.95, h), (q1 + st * 0.35, 0), (q1 - st * 0.45, 0)]))
            add_poly(out, cw([(q1 + st * 0.1, 0), (q2 - st * 0.35, h * 0.72), (q2 + st * 0.35, h * 0.72), (q1 + st * 0.75, 0)]))
            add_poly(out, cw([(q2 - st * 0.15, h * 0.72), (q2 + st * 0.45, h * 0.72), (q3 + st * 0.1, 0), (q3 - st * 0.55, 0)]))
            add_poly(out, cw([(ww - st * 0.95, h), (ww, h), (q3 + st * 0.45, 0), (q3 - st * 0.35, 0)]))

    elif c == 'X':
        if blade > 0:
            # Couture Liquid Blade X: heavy main descending blade + razor needle ascending diagonal
            add_poly(out, cw([(-blade * 0.2, h), (st * 1.08, h), (w + blade * 0.2, 0), (w - st * 1.08, 0)]))
            add_poly(out, cw([(w - hst * 1.45, h), (w + blade * 0.2, h), (hst * 1.45, 0), (-blade * 0.2, 0)]))
        else:
            add_poly(out, cw([(0, h), (st * 1.18, h), (w, 0), (w - st * 1.18, 0)]))
            # Second diagonal split cleanly around center if gap > 0
            if gap > 0:
                add_poly(out, cw([(w - st * 1.18, h), (w, h), (cx + st * 0.55 + gap, cy + hst * 0.3), (cx - st * 0.25 + gap, cy + hst * 0.3)]))
                add_poly(out, cw([(cx + st * 0.25 - gap, cy - hst * 0.3), (cx - st * 0.55 - gap, cy - hst * 0.3), (0, 0), (st * 1.18, 0)]))
            else:
                add_poly(out, cw([(w - st * 1.18, h), (w, h), (st * 1.18, 0), (0, 0)]))

    elif c == 'Y':
        add_poly(out, cw([(0, h), (st * 1.1, h), (cx, cy - hst * 0.1), (cx - st * 0.52, cy - hst * 0.1)]))
        add_poly(out, cw([(w - st * 1.1, h), (w, h), (cx + st * 0.52, cy - hst * 0.1), (cx, cy - hst * 0.1)]))
        vstem(cx - st * 0.52, cx + st * 0.52, 0, cy - hst * 0.1 - gap * 0.5, flare_bot=True)

    elif c == 'Z':
        hbar(0, w, h - hst, h)
        hbar(0, w, 0, hst)
        add_poly(out, cw([
            (w - st * 1.15, h - hst - gap * 0.4), (w, h - hst - gap * 0.4),
            (st * 1.15, hst + gap * 0.4), (0, hst + gap * 0.4)
        ]))

    elif c == 'É':
        # E + floating acute accent blade above capHeight
        out.extend(build_glyph_solid_bars('E', cfg))
        add_poly(out, cw([
            (cx - st * 0.35, h + 58), (cx + st * 0.65, h + 150),
            (cx + st * 1.25, h + 150), (cx + st * 0.18, h + 58)
        ]))

    # ---------------- NUMERALS 0-9 ----------------

    elif c == '0':
        loop_box(0, 0, w, h, closed_left=True, closed_right=True)
        # Signature technical slash dot inside zero
        add_poly(out, cw([
            (cx - st * 0.55, cy - st * 0.65),
            (cx + st * 0.35, cy + st * 0.65),
            (cx + st * 0.65, cy + st * 0.65),
            (cx - st * 0.25, cy - st * 0.65)
        ]))

    elif c == '1':
        vstem(cx - st * 0.42, cx + st * 0.62, 0, h, flare_bot=True)
        # Angled architectural flag
        add_poly(out, cw([
            (cx - st * 1.35, h - st * 1.45), (cx - st * 0.42 - gap * 0.4, h),
            (cx - st * 0.42 - gap * 0.4, h - hst * 1.15), (cx - st * 1.35, h - st * 1.45 - hst)
        ]))

    elif c == '2':
        hbar(ch, w - ch, h - hst, h)
        add_poly(out, cw([(w - st, cy), (w - st, h), (w - ch, h), (w, h - ch), (w, cy + ch * 0.6), (w - ch * 0.6, cy)]))
        hbar(ch, w - ch * 0.6, cy - hst * 0.5, cy + hst * 0.5)
        add_poly(out, cw([(0, hst), (0, cy - ch * 0.5), (ch * 0.6, cy), (st, cy - hst * 0.5), (st, hst)]))
        hbar(0, w, 0, hst)

    elif c == '3':
        hbar(0, w - ch, h - hst, h)
        hbar(w * 0.24, w - st - gap * 0.4, cy - hst * 0.5, cy + hst * 0.5)
        hbar(0, w - ch, 0, hst)
        add_poly(out, cw([(w - st, cy + hst * 0.3), (w - st, h), (w - ch, h), (w, h - ch), (w, cy + ch * 0.45), (w - ch * 0.5, cy)]))
        add_poly(out, cw([(w - st, 0), (w - st, cy - hst * 0.3), (w - ch * 0.5, cy), (w, cy - ch * 0.45), (w, ch), (w - ch, 0)]))

    elif c == '4':
        vstem(w - st * 1.25, w - st * 0.25, 0, h)
        hbar(0, w, h * 0.32, h * 0.32 + hst)
        add_poly(out, cw([
            (0, h * 0.32 + hst), (w - st * 1.35 - gap * 0.5, h),
            (w - st * 1.35 - gap * 0.5, h - st * 1.15), (st * 1.05, h * 0.32 + hst)
        ]))

    elif c == '5':
        hbar(0, w, h - hst, h)
        vstem(0, st, cy, h - hst - gap * 0.35)
        hbar(0, w - ch, cy - hst * 0.45, cy + hst * 0.55)
        add_poly(out, cw([(w - st, 0), (w - st, cy + hst * 0.4), (w - ch, cy + hst * 0.55), (w, cy - ch * 0.5), (w, ch), (w - ch, 0)]))
        hbar(0, w - ch, 0, hst)

    elif c == '6':
        loop_box(0, 0, w, cy + hst * 0.55, closed_left=True, closed_right=True)
        vstem(0, st, cy + hst * 0.55, h - ch)
        add_poly(out, cw([(0, h - ch), (ch, h), (st, h), (st, h - ch)]))
        hbar(st + gap, w, h - hst, h)

    elif c == '7':
        hbar(0, w, h - hst, h)
        add_poly(out, cw([
            (w - st * 1.15, h - hst - gap * 0.4), (w, h - hst - gap * 0.4),
            (w * 0.42 + st * 0.6, 0), (w * 0.42 - st * 0.55, 0)
        ]))

    elif c == '8':
        mid_y = cy
        # Top frame + bottom frame
        loop_box(st * 0.1, mid_y - hst * 0.45, w - st * 0.1, h, closed_left=True, closed_right=True)
        loop_box(0, 0, w, mid_y + hst * 0.45, closed_left=True, closed_right=True)

    elif c == '9':
        loop_box(0, cy - hst * 0.55, w, h, closed_left=True, closed_right=True)
        vstem(w - st, w, ch, cy - hst * 0.55)
        add_poly(out, cw([(w - st, 0), (w - st, ch), (w, ch), (w - ch, 0)]))
        hbar(0, w - st - gap, 0, hst)

    # ---------------- PUNCTUATION ----------------

    elif c == '.':
        s = max(st * 0.95, 76)
        add_poly(out, chamfer_rect(cx - s * 0.5, 0, cx + s * 0.5, s, tl=s * 0.18, br=s * 0.18))

    elif c == ',':
        s = max(st * 0.9, 72)
        add_poly(out, cw([(cx - s * 0.45, 0), (cx - s * 0.45, s), (cx + s * 0.5, s), (cx + s * 0.5, 0), (cx - s * 0.2, -s * 0.95), (cx - s * 0.65, -s * 0.95)]))

    elif c == ':':
        s = max(st * 0.9, 72)
        add_poly(out, rect(cx - s * 0.5, h * 0.64, cx + s * 0.5, h * 0.64 + s))
        add_poly(out, rect(cx - s * 0.5, h * 0.12, cx + s * 0.5, h * 0.12 + s))

    elif c == ';':
        s = max(st * 0.9, 72)
        add_poly(out, rect(cx - s * 0.5, h * 0.64, cx + s * 0.5, h * 0.64 + s))
        add_poly(out, cw([(cx - s * 0.45, 0), (cx - s * 0.45, s), (cx + s * 0.5, s), (cx + s * 0.5, 0), (cx - s * 0.2, -s * 0.9), (cx - s * 0.65, -s * 0.9)]))

    elif c == '!':
        vstem(cx - st * 0.5, cx + st * 0.5, st * 1.65, h)
        s = max(st * 0.95, 76)
        add_poly(out, rect(cx - s * 0.5, 0, cx + s * 0.5, s))

    elif c == '?':
        hbar(ch, w - ch, h - hst, h)
        add_poly(out, cw([(w - st, cy), (w - st, h), (w - ch, h), (w, h - ch), (w, cy + ch * 0.6), (w - ch * 0.6, cy)]))
        hbar(cx - st * 0.5, w - ch * 0.5, cy - hst * 0.4, cy + hst * 0.6)
        vstem(cx - st * 0.5, cx + st * 0.5, st * 1.65, cy - hst * 0.4)
        s = max(st * 0.95, 76)
        add_poly(out, rect(cx - s * 0.5, 0, cx + s * 0.5, s))

    elif c in ('-', '–', '—'):
        bw = w * (0.68 if c == '-' else 0.92)
        add_poly(out, rect(cx - bw * 0.5, cy - hst * 0.5, cx + bw * 0.5, cy + hst * 0.5))

    elif c == '/':
        add_poly(out, cw([(w * 0.66, h + 30), (w * 0.66 + st * 0.9, h + 30), (w * 0.14 + st * 0.9, -40), (w * 0.14, -40)]))

    elif c == '·':
        s = max(st * 0.95, 78)
        add_poly(out, chamfer_rect(cx - s * 0.5, cy - s * 0.5, cx + s * 0.5, cy + s * 0.5, tl=s * 0.28, tr=s * 0.28, br=s * 0.28, bl=s * 0.28))

    elif c == '&':
        # Geometric architectural ampersand
        loop_box(st * 0.2, h * 0.52, w * 0.72, h, closed_left=True, closed_right=True)
        loop_box(0, 0, w * 0.78, h * 0.52, closed_left=True, closed_right=False)
        add_poly(out, cw([(w * 0.36, h * 0.54), (w * 0.36 + st * 0.9, h * 0.54), (w, 0), (w - st * 0.95, 0)]))
        add_poly(out, cw([(w * 0.85, h * 0.44), (w, h * 0.44), (w * 0.74, 0), (w * 0.60, 0)]))

    elif c == '[':
        vstem(cx - st * 0.8, cx + st * 0.15, -50, h + 40)
        add_poly(out, rect(cx - st * 0.8, h + 40 - hst, cx + st * 1.4, h + 40))
        add_poly(out, rect(cx - st * 0.8, -50, cx + st * 1.4, -50 + hst))

    elif c == ']':
        vstem(cx - st * 0.15, cx + st * 0.8, -50, h + 40)
        add_poly(out, rect(cx - st * 1.4, h + 40 - hst, cx + st * 0.8, h + 40))
        add_poly(out, rect(cx - st * 1.4, -50, cx + st * 0.8, -50 + hst))

    elif c == '(':
        add_poly(out, cw([(cx + st * 0.8, h + 40), (cx + st * 0.1, h + 40), (cx - st * 0.9, cy), (cx + st * 0.1, -50), (cx + st * 0.8, -50), (cx - st * 0.15, cy)]))

    elif c == ')':
        add_poly(out, cw([(cx - st * 0.8, h + 40), (cx - st * 0.1, h + 40), (cx + st * 0.9, cy), (cx - st * 0.1, -50), (cx - st * 0.8, -50), (cx + st * 0.15, cy)]))

    elif c == '+':
        bw = w * 0.72
        add_poly(out, rect(cx - bw * 0.5, cy - hst * 0.5, cx + bw * 0.5, cy + hst * 0.5))
        add_poly(out, rect(cx - hst * 0.5, cy - bw * 0.5, cx + hst * 0.5, cy + bw * 0.5))

    elif c == "'":
        add_poly(out, rect(cx - st * 0.45, h * 0.68, cx + st * 0.45, h))

    elif c == '"':
        add_poly(out, rect(cx - st * 1.05, h * 0.68, cx - st * 0.25, h))
        add_poly(out, rect(cx + st * 0.25, h * 0.68, cx + st * 1.05, h))

    elif c == '#':
        add_poly(out, cw([(w * 0.25, 0), (w * 0.34, h), (w * 0.34 + hst, h), (w * 0.25 + hst, 0)]))
        add_poly(out, cw([(w * 0.62, 0), (w * 0.71, h), (w * 0.71 + hst, h), (w * 0.62 + hst, 0)]))
        add_poly(out, rect(w * 0.08, h * 0.62, w * 0.94, h * 0.62 + hst))
        add_poly(out, rect(w * 0.04, h * 0.28, w * 0.90, h * 0.28 + hst))

    elif c == '~':
        add_poly(out, cw([(0, cy - hst), (w * 0.35, cy + hst * 1.2), (w * 0.65, cy - hst * 0.2), (w, cy + hst * 1.2), (w, cy), (w * 0.65, cy - hst * 1.4), (w * 0.35, cy), (0, cy - hst * 2.1)]))

    return out


# =============================================================================
# 3. FIVE PROPRIETARY KHAOS TYPEFACE SPECIFICATIONS
# =============================================================================

NARROW_CHARS = set("I1!.,:;'[]()")
WIDE_CHARS = set("MW")
MED_PUNCT = set("-–—/·+#~\"")


def build_font_glyphs(spec):
    """Generates complete glyph dictionary {char: (contours, advance_width)}."""
    base_w = spec["w"]
    h = spec["h"]
    lsb = spec["lsb"]
    rsb = spec["rsb"]
    slant = spec.get("slant", 0.0)
    do_fracture = spec.get("fracture", False)

    charset = (
        "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
        "0123456789"
        "É.,:;!?-–—/·&[]()+'\"#~"
    )
    glyphs = {}

    # Space
    glyphs[" "] = ([], int(round(base_w * 0.44)))

    for ch_char in charset:
        w = base_w
        if ch_char in NARROW_CHARS:
            w = max(spec["st"] * 2.1, base_w * 0.42)
        elif ch_char in MED_PUNCT:
            w = base_w * 0.64
        elif ch_char == 'M':
            w = base_w * 1.16
        elif ch_char == 'W':
            w = base_w * 1.02  # W builder already scales internal box by 1.18

        cfg = dict(spec)
        cfg["w"] = w
        polys = build_glyph_solid_bars(ch_char, cfg)

        if do_fracture and ch_char not in set(".,:;'\"·"):
            polys = fracture_solid_polys(
                polys,
                y_mid=h * 0.50,
                slope=0.14,
                gap=40.0,
                top_dx=54.0,
                bot_dx=-16.0,
                x_ref=w * 0.5
            )

        if slant != 0.0:
            polys = shear_contours(polys, factor=slant, pivot_y=0.0)

        # Normalize horizontal origin so bbox xmin == lsb
        if polys:
            min_x = min(p[0] for c in polys for p in c)
            max_x = max(p[0] for c in polys for p in c)
            shift_x = lsb - min_x
            norm_polys = []
            for c in polys:
                area_orig = signed_area(c)
                nc = clean_poly([(x + shift_x, y) for (x, y) in c])
                if len(nc) >= 3:
                    if (area_orig < 0 and signed_area(nc) > 0) or (area_orig > 0 and signed_area(nc) < 0):
                        nc.reverse()
                    norm_polys.append(nc)
            adv = int(round((max_x - min_x) + lsb + rsb))
            glyphs[ch_char] = (norm_polys, max(adv, 160))
        else:
            glyphs[ch_char] = ([], int(round(w + lsb + rsb)))

    return glyphs


# =============================================================================
# 4. PURE-PYTHON TRUETYPE (.TTF) BINARY COMPILER
# =============================================================================

def calc_checksum(data):
    padded = data + b"\x00" * ((4 - (len(data) % 4)) % 4)
    total = 0
    for i in range(0, len(padded), 4):
        total = (total + struct.unpack(">I", padded[i:i + 4])[0]) & 0xFFFFFFFF
    return total


def encode_simple_glyph(contours):
    """Encodes list of contours [(x,y), ...] into a valid TrueType simple glyf record."""
    if not contours:
        return b""
    all_pts = [pt for c in contours for pt in c]
    xs = [p[0] for p in all_pts]
    ys = [p[1] for p in all_pts]
    xmin, xmax = min(xs), max(xs)
    ymin, ymax = min(ys), max(ys)

    num_contours = len(contours)
    end_pts = []
    idx = -1
    for c in contours:
        idx += len(c)
        end_pts.append(idx)

    buf = bytearray()
    buf += struct.pack(">hhhhh", num_contours, xmin, ymin, xmax, ymax)
    for ep in end_pts:
        buf += struct.pack(">H", ep)
    buf += struct.pack(">H", 0)  # instructionLength = 0

    # Flags: bit 0 = ON_CURVE (1). We encode all coordinates as 16-bit signed deltas (simplest & 100% OTS-safe).
    total_pts = len(all_pts)
    buf += bytes([0x01] * total_pts)

    prev_x = 0
    for x, _ in all_pts:
        dx = x - prev_x
        buf += struct.pack(">h", dx)
        prev_x = x

    prev_y = 0
    for _, y in all_pts:
        dy = y - prev_y
        buf += struct.pack(">h", dy)
        prev_y = y

    # Pad to 4-byte boundary for clean loca Format 1 offsets
    while len(buf) % 4 != 0:
        buf.append(0)
    return bytes(buf)


def build_cmap_format4(char_to_gid):
    """Builds a valid TrueType cmap table with Format 4 subtable (Platform 0/3 & Platform 3/1)."""
    codes = sorted(char_to_gid.keys())
    # Group contiguous runs where gid increments by 1 (or singletons)
    segments = []
    i = 0
    while i < len(codes):
        start = codes[i]
        end = start
        gid_start = char_to_gid[start]
        while (
            i + 1 < len(codes)
            and codes[i + 1] == end + 1
            and char_to_gid[codes[i + 1]] == gid_start + (codes[i + 1] - start)
        ):
            i += 1
            end = codes[i]
        delta = (gid_start - start) & 0xFFFF
        segments.append((start, end, delta))
        i += 1
    segments.append((0xFFFF, 0xFFFF, 1))

    seg_count = len(segments)
    seg_count_x2 = seg_count * 2
    search_range = 2 * (2 ** int(math.floor(math.log2(seg_count))))
    entry_selector = int(math.floor(math.log2(search_range // 2)))
    range_shift = seg_count_x2 - search_range

    sub = bytearray()
    sub += struct.pack(">HHHHHHH", 4, 0, 0, seg_count_x2, search_range, entry_selector, range_shift)
    for _, end, _ in segments:
        sub += struct.pack(">H", end)
    sub += struct.pack(">H", 0)  # reservedPad
    for start, _, _ in segments:
        sub += struct.pack(">H", start)
    for _, _, delta in segments:
        sub += struct.pack(">H", delta)
    for _ in segments:
        sub += struct.pack(">H", 0)  # idRangeOffset = 0

    struct.pack_into(">H", sub, 2, len(sub))
    sub_bytes = bytes(sub)

    # cmap header with 2 encoding records pointing to the same format 4 subtable:
    # (0, 3) Unicode BMP and (3, 1) Windows Unicode BMP
    header_len = 4 + 2 * 8
    cmap = bytearray()
    cmap += struct.pack(">HH", 0, 2)
    cmap += struct.pack(">HHI", 0, 3, header_len)
    cmap += struct.pack(">HHI", 3, 1, header_len)
    cmap += sub_bytes
    return bytes(cmap)


def build_name_table(family, subfamily, ps_name, version="Version 1.000", copyright_str="Copyright (c) 2026 KHAOS Collective Mauritius. Original Proprietary Typeface."):
    full_name = family if subfamily == "Regular" else f"{family} {subfamily}"
    unique_id = f"KHAOS:{ps_name}:2026"
    entries = [
        (0, copyright_str),
        (1, family),
        (2, subfamily),
        (3, unique_id),
        (4, full_name),
        (5, version),
        (6, ps_name),
    ]
    records = []
    str_blob = bytearray()
    # Emit Windows Unicode BMP (3, 1, 0x0409) AND Mac Roman (1, 0, 0)
    for name_id, text in entries:
        b_mac = text.encode("ascii", errors="replace")
        records.append((1, 0, 0, name_id, len(b_mac), len(str_blob)))
        str_blob += b_mac
    for name_id, text in entries:
        b_win = text.encode("utf-16-be")
        records.append((3, 1, 0x0409, name_id, len(b_win), len(str_blob)))
        str_blob += b_win

    records.sort(key=lambda r: (r[0], r[1], r[2], r[3]))
    header_size = 6 + len(records) * 12
    tbl = bytearray()
    tbl += struct.pack(">HHH", 0, len(records), header_size)
    for pid, eid, lid, nid, length, offset in records:
        tbl += struct.pack(">HHHHHH", pid, eid, lid, nid, length, offset)
    tbl += str_blob
    return bytes(tbl)


def compile_ttf(family_name, ps_name, glyphs_map, ascender=880, descender=-140, cap_height=720, italic_angle=0.0):
    """Assembles a complete, OTS-compliant TrueType .ttf binary."""
    upm = 1000
    # Glyph 0 = .notdef (empty outline box)
    notdef_contours = [
        cw([(60, 0), (60, 680), (460, 680), (460, 0)]),
        ccw([(110, 50), (110, 630), (410, 630), (410, 50)])
    ]
    ordered_chars = [None] + sorted(glyphs_map.keys(), key=lambda ch: ord(ch))
    gid_records = []
    char_to_gid = {}

    for gid, ch in enumerate(ordered_chars):
        if ch is None:
            contours, adv = notdef_contours, 520
        else:
            contours, adv = glyphs_map[ch]
            char_to_gid[ord(ch)] = gid
            # Map lowercase a-z & é directly to uppercase display glyphs!
            if 'A' <= ch <= 'Z':
                char_to_gid[ord(ch.lower())] = gid
            elif ch == 'É':
                char_to_gid[ord('é')] = gid
        gid_records.append((contours, adv))

    # Build glyf & loca (Format 1 = 32-bit offsets)
    glyf_buf = bytearray()
    loca_offsets = []
    all_xmin, all_ymin, all_xmax, all_ymax = 0, 0, 0, 0
    max_pts = 0
    max_ctrs = 0
    max_adv = 0
    min_lsb = 0
    min_rsb = 0
    max_x_ext = 0
    hmtx_buf = bytearray()

    for contours, adv in gid_records:
        loca_offsets.append(len(glyf_buf))
        raw_g = encode_simple_glyph(contours)
        glyf_buf += raw_g

        pts_n = sum(len(c) for c in contours)
        ctrs_n = len(contours)
        max_pts = max(max_pts, pts_n)
        max_ctrs = max(max_ctrs, ctrs_n)
        max_adv = max(max_adv, adv)

        if contours:
            xs = [p[0] for c in contours for p in c]
            ys = [p[1] for c in contours for p in c]
            gx0, gx1, gy0, gy1 = min(xs), max(xs), min(ys), max(ys)
            lsb = gx0
            rsb = adv - gx1
            all_xmin = min(all_xmin, gx0)
            all_ymin = min(all_ymin, gy0)
            all_xmax = max(all_xmax, gx1)
            all_ymax = max(all_ymax, gy1)
            min_lsb = min(min_lsb, lsb)
            min_rsb = min(min_rsb, rsb)
            max_x_ext = max(max_x_ext, gx1)
        else:
            lsb = 0

        hmtx_buf += struct.pack(">Hh", adv, lsb)

    loca_offsets.append(len(glyf_buf))
    loca_bytes = b"".join(struct.pack(">I", off) for off in loca_offsets)
    glyf_bytes = bytes(glyf_buf)
    hmtx_bytes = bytes(hmtx_buf)

    num_glyphs = len(gid_records)
    avg_adv = int(round(sum(a for _, a in gid_records) / max(1, num_glyphs)))

    # head table (54 bytes; checksumAdjustment at bytes 8..12 filled last)
    head_bytes = bytearray(struct.pack(
        ">IIIIHHqqhhhhHHhhh",
        0x00010000,  # version
        0x00010000,  # fontRevision
        0,           # checkSumAdjustment placeholder
        0x5F0F3CF5,  # magicNumber
        0x000B,      # flags
        upm,
        0, 0,        # created / modified timestamps
        all_xmin, all_ymin, all_xmax, all_ymax,
        0,           # macStyle
        8,           # lowestRecPPEM
        2,           # fontDirectionHint
        1,           # indexToLocFormat = 1 (long 32-bit offsets)
        0            # glyphDataFormat
    ))

    # hhea table (36 bytes)
    hhea_bytes = struct.pack(
        ">IhhhHhhhhhhhhhhhH",
        0x00010000,
        ascender, descender, 0,
        max_adv, min_lsb, min_rsb, max_x_ext,
        1, 0, 0,  # caretSlopeRise, caretSlopeRun, caretOffset
        0, 0, 0, 0,  # reserved
        0,  # metricDataFormat
        num_glyphs
    )

    # maxp table v1.0 (32 bytes)
    maxp_bytes = struct.pack(
        ">IHHHHHHHHHHHHHH",
        0x00010000,
        num_glyphs, max_pts, max_ctrs,
        0, 0,  # composite
        2, 0, 0, 0, 0, 0, 0, 0, 0
    )

    # OS/2 table v3 (96 bytes)
    first_ch = min(char_to_gid.keys())
    last_ch = min(0xFFFF, max(char_to_gid.keys()))
    os2_bytes = struct.pack(
        ">HhHHHhhhhhhhhhhh10sIIII4sHHHhhhHHIIhhHHH",
        3,              # version 3
        avg_adv,
        400,            # usWeightClass (Regular - no synthetic bold!)
        5,              # usWidthClass (Medium)
        0,              # fsType (installable embedding)
        650, 600, 0, 75,
        650, 600, 0, 350,
        50, 260,        # strikeout
        0,              # sFamilyClass
        b"\x02\x0b\x06\x03\x02\x02\x02\x02\x02\x04",  # panose
        0x00000003, 0, 0, 0,  # ulUnicodeRange1..4 (Basic Latin + Latin-1)
        b"KHAS",        # achVendID
        0x0040,         # fsSelection (REGULAR)
        first_ch,
        last_ch,
        ascender,
        descender,
        0,
        ascender,
        abs(descender),
        0x00000001, 0,  # ulCodePageRange
        int(cap_height * 0.72),  # sxHeight
        cap_height,
        0,
        32,
        1
    )

    # post table v3.0 (32 bytes — no glyph names needed, 100% OTS valid)
    italic_fixed = int(round(italic_angle * 65536))
    post_bytes = struct.pack(
        ">IihhIIIII",
        0x00030000,
        italic_fixed,
        -80, 50,  # underlinePosition, underlineThickness
        0, 0, 0, 0, 0
    )

    cmap_bytes = build_cmap_format4(char_to_gid)
    name_bytes = build_name_table(family_name, "Regular", ps_name)

    tables = {
        "OS/2": os2_bytes,
        "cmap": cmap_bytes,
        "glyf": glyf_bytes,
        "head": bytes(head_bytes),
        "hhea": hhea_bytes,
        "hmtx": hmtx_bytes,
        "loca": loca_bytes,
        "maxp": maxp_bytes,
        "name": name_bytes,
        "post": post_bytes,
    }

    sorted_tags = sorted(tables.keys())
    num_tables = len(sorted_tags)
    max_pow2 = 2 ** int(math.floor(math.log2(num_tables)))
    search_range = max_pow2 * 16
    entry_selector = int(math.floor(math.log2(max_pow2)))
    range_shift = num_tables * 16 - search_range

    offset = 12 + num_tables * 16
    table_records = []
    body = bytearray()
    head_offset = 0

    for tag in sorted_tags:
        raw = tables[tag]
        if tag == "head":
            head_offset = offset
        chk = calc_checksum(raw)
        table_records.append((tag.encode("ascii"), chk, offset, len(raw)))
        body += raw
        pad = (4 - (len(raw) % 4)) % 4
        body += b"\x00" * pad
        offset += len(raw) + pad

    font_buf = bytearray()
    font_buf += struct.pack(">IHHHH", 0x00010000, num_tables, search_range, entry_selector, range_shift)
    for tag_b, chk, off, length in table_records:
        font_buf += struct.pack(">4sIII", tag_b, chk, off, length)
    font_buf += body

    full_chk = calc_checksum(bytes(font_buf))
    chk_adj = (0xB1B0AFBA - full_chk) & 0xFFFFFFFF
    struct.pack_into(">I", font_buf, head_offset + 8, chk_adj)
    return bytes(font_buf)


# =============================================================================
# 5. DEFINE & COMPILE THE 5 NEW PROPRIETARY KHAOS TYPEFACES
# =============================================================================

FOUNDRY_SPECS = [
    {
        "id": "monolith",
        "filename": "KHAOS-Monolith.ttf",
        "family": "KHAOS Monolith",
        "ps_name": "KHAOS-Monolith",
        "tagline": "Ultra-Condensed Brutalist Razor-Cut Concrete Tower",
        "dna": "Narrow 0.56 aspect ratio, heavy vertical slabs, opposing 45° top-right/bottom-left concrete bevels, and razor 24u stem-disconnect slits.",
        "best_for": "Giant stacked headlines, Date Drops (12.03.27), Manifesto banners & 9:16 Reels",
        "w": 420, "h": 750, "st": 106, "hst": 74, "ch": 68, "gap": 24,
        "lsb": 46, "rsb": 46, "opposing_bevel": True, "open_a": True,
        "slant": 0.0, "fracture": False, "blade": 0, "notch": 0, "center_split": False,
        "italic_angle": 0.0, "scale_factor": 1.15
    },
    {
        "id": "fracture",
        "filename": "KHAOS-Fracture.ttf",
        "family": "KHAOS Fracture",
        "ps_name": "KHAOS-Fracture",
        "tagline": "Seismic Oblique Fault-Line Split Stencil",
        "dna": "Solid industrial capitals surgically cleaved along an oblique 14° tectonic fault plane — upper plates sheared +54 units right across a 40u sub-bass fissure.",
        "best_for": "Hero statements (THE SIGNAL, TRANSMISSION 01), glitch motion covers & vinyl stamps",
        "w": 640, "h": 720, "st": 112, "hst": 94, "ch": 86, "gap": 0,
        "lsb": 48, "rsb": 54, "opposing_bevel": False, "open_a": True,
        "slant": 0.0, "fracture": True, "blade": 0, "notch": 0, "center_split": False,
        "italic_angle": 0.0, "scale_factor": 0.94
    },
    {
        "id": "liquidblade",
        "filename": "KHAOS-LiquidBlade.ttf",
        "family": "KHAOS Liquid Blade",
        "ps_name": "KHAOS-LiquidBlade",
        "tagline": "High-Contrast Dagger-Terminal Couture Techno",
        "dna": "4.2:1 extreme stroke contrast (124u vertical pillars vs 30u needle hairlines), flared liquid-mercury blade spurs, and chiseled diamond-cut inner counters.",
        "best_for": "Avant-garde artist spotlights, luxury editorial posters & chrome-sculpture lockups",
        "w": 610, "h": 740, "st": 122, "hst": 30, "ch": 110, "gap": 0,
        "lsb": 54, "rsb": 54, "opposing_bevel": False, "open_a": False,
        "slant": 0.0, "fracture": False, "blade": 44, "notch": 0, "center_split": False,
        "italic_angle": 0.0, "scale_factor": 1.02
    },
    {
        "id": "signal",
        "filename": "KHAOS-Signal.ttf",
        "family": "KHAOS Signal",
        "ps_name": "KHAOS-Signal",
        "tagline": "Ultra-Wide Modular Analog Synth Telemetry Stencil",
        "dna": "Low-slung 1.32 wide-aspect octagonal frames with precision center-axis modular stencil splits and disconnected horizontal signal bus bars.",
        "best_for": "Full Lineup headers, Hardware Set highlights (DAKATZ B2B MATTÉO) & technical dossiers",
        "w": 780, "h": 600, "st": 92, "hst": 76, "ch": 94, "gap": 34,
        "lsb": 52, "rsb": 52, "opposing_bevel": False, "open_a": False,
        "slant": 0.0, "fracture": False, "blade": 0, "notch": 0, "center_split": True,
        "italic_angle": 0.0, "scale_factor": 0.86
    },
    {
        "id": "vortex",
        "filename": "KHAOS-Vortex.ttf",
        "family": "KHAOS Vortex",
        "ps_name": "KHAOS-Vortex",
        "tagline": "14° Forward Kinetic Velocity Display",
        "dna": "Aggressive 14° forward-italic shear with leading-edge aerodynamic wing-notches and razor stem cuts — engineered to feel like 145 BPM driving techno.",
        "best_for": "DJ Announcement Reels (BLINDED MIRROR, FRAKTAL), 7 Days Out countdowns & motion titles",
        "w": 600, "h": 720, "st": 106, "hst": 82, "ch": 88, "gap": 26,
        "lsb": 46, "rsb": 64, "opposing_bevel": False, "open_a": True,
        "slant": 0.24, "fracture": False, "blade": 0, "notch": 86, "center_split": False,
        "italic_angle": -14.0, "scale_factor": 0.96
    }
]


def main():
    print("Compiling KHAOS Original Type Foundry (.ttf)...")
    manifest = []
    for spec in FOUNDRY_SPECS:
        glyphs = build_font_glyphs(spec)
        ttf_bytes = compile_ttf(
            family_name=spec["family"],
            ps_name=spec["ps_name"],
            glyphs_map=glyphs,
            ascender=890,
            descender=-140,
            cap_height=spec["h"],
            italic_angle=spec["italic_angle"]
        )
        out_path = os.path.join(FONTS_DIR, spec["filename"])
        with open(out_path, "wb") as f:
            f.write(ttf_bytes)
        print(f"  ✓ {spec['family']:20s} -> public/fonts/{spec['filename']} ({len(ttf_bytes):,} bytes, {len(glyphs)} glyphs)")
        manifest.append({
            "id": spec["id"],
            "family": spec["family"],
            "filename": spec["filename"],
            "url": f"/fonts/{spec['filename']}",
            "tagline": spec["tagline"],
            "dna": spec["dna"],
            "bestFor": spec["best_for"],
            "scale": spec["scale_factor"],
            "glyphCount": len(glyphs),
            "bytes": len(ttf_bytes)
        })

    man_path = os.path.join(FONTS_DIR, "khaos_foundry_manifest.json")
    with open(man_path, "w", encoding="utf-8") as f:
        json.dump({"foundry": "KHAOS Original Type Foundry", "fonts": manifest}, f, indent=2)
    print(f"✓ Foundry manifest written -> {man_path}")


if __name__ == "__main__":
    main()
