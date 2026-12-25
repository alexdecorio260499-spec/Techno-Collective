#!/usr/bin/env python3
"""
KHAOS — CUSTOM TYPEFACE DEVELOPMENT ENGINE (CONCEPTS A, B, C)
Builds 3 distinct proprietary architectural/editorial grotesk & display typeface families,
each compiled into real, validated, installable TrueType (.ttf) files in TWO weights
(Display Bold + Display Regular) using genuine quadratic Bézier superellipse curves:

  CONCEPT A — KHAOS MONOLITH (Heavy Condensed Architectural Grotesk)
    - KHAOS-Monolith-Bold.ttf     ("KHAOS Monolith Dev", weight 700)
    - KHAOS-Monolith-Regular.ttf  ("KHAOS Monolith Dev", weight 400)

  CONCEPT B — KHAOS DISPLACEMENT (Reconstructed Experimental Editorial Grotesk)
    - KHAOS-Displacement-Bold.ttf    ("KHAOS Displacement", weight 700)
    - KHAOS-Displacement-Regular.ttf ("KHAOS Displacement", weight 400)

  CONCEPT C — KHAOS FREQUENCY (Wide Geometric Contemporary Display)
    - KHAOS-Frequency-Bold.ttf    ("KHAOS Frequency", weight 700)
    - KHAOS-Frequency-Regular.ttf ("KHAOS Frequency", weight 400)

Also outputs editable vector SVG glyph outlines + metrics manifest into:
  public/typeface-dev/
"""

import json
import math
import os
import struct

ROOT = "/Users/alex/.gemini/antigravity/scratch/rupture-studio"
FONTS_DIR = os.path.join(ROOT, "public", "fonts")
DEV_DIR = os.path.join(ROOT, "public", "typeface-dev")
os.makedirs(FONTS_DIR, exist_ok=True)
os.makedirs(DEV_DIR, exist_ok=True)


# =============================================================================
# 1. TRUE-CURVE QUADRATIC BEZIER CONTOUR UTILITIES (ON-CURVE + OFF-CURVE)
# =============================================================================

def sample_contour_area(pts):
    """Computes signed area in Y-up coords (>0 CCW, <0 CW) sampling quadratic Béziers."""
    n = len(pts)
    if n < 3:
        return 0.0
    dense = []
    for i in range(n):
        p0 = pts[i]
        p1 = pts[(i + 1) % n]
        if p0[2] and p1[2]:
            dense.append((p0[0], p0[1]))
        elif p0[2] and not p1[2]:
            p2 = pts[(i + 2) % n]
            for k in range(4):
                t = k / 4.0
                mt = 1.0 - t
                x = mt * mt * p0[0] + 2 * mt * t * p1[0] + t * t * p2[0]
                y = mt * mt * p0[1] + 2 * mt * t * p1[1] + t * t * p2[1]
                dense.append((x, y))
        elif not p0[2] and not p1[2]:
            # Implied midpoint
            prev = pts[(i - 1) % n]
            mx0 = (prev[0] + p0[0]) * 0.5 if not prev[2] else prev[0]
            my0 = (prev[1] + p0[1]) * 0.5 if not prev[2] else prev[1]
            mx1 = (p0[0] + p1[0]) * 0.5
            my1 = (p0[1] + p1[1]) * 0.5
            for k in range(3):
                t = k / 3.0
                mt = 1.0 - t
                dense.append((mt * mt * mx0 + 2 * mt * t * p0[0] + t * t * mx1,
                              mt * mt * my0 + 2 * mt * t * p0[1] + t * t * my1))
    if len(dense) < 3:
        dense = [(p[0], p[1]) for p in pts]
    a = 0.0
    m = len(dense)
    for i in range(m):
        x1, y1 = dense[i]
        x2, y2 = dense[(i + 1) % m]
        a += x1 * y2 - x2 * y1
    return a * 0.5


def clean_curve(pts):
    """Round coordinates to ints and drop consecutive identical points."""
    out = []
    for item in pts:
        if len(item) == 2:
            x, y, on = item[0], item[1], True
        else:
            x, y, on = item[0], item[1], bool(item[2])
        p = (int(round(x)), int(round(y)), on)
        if not out or (out[-1][0] != p[0] or out[-1][1] != p[1]):
            out.append(p)
        elif p[2] and not out[-1][2]:
            out[-1] = p
    if len(out) > 1 and out[0][0] == out[-1][0] and out[0][1] == out[-1][1]:
        out.pop()
    return out


def cw_c(pts):
    p = clean_curve(pts)
    if len(p) < 3:
        return []
    if sample_contour_area(p) > 0:
        p.reverse()
    return p


def ccw_c(pts):
    p = clean_curve(pts)
    if len(p) < 3:
        return []
    if sample_contour_area(p) < 0:
        p.reverse()
    return p


def quad_corner(x_start, y_start, x_corner, y_corner, x_end, y_end, tension=0.62):
    """
    Smooth architectural superellipse corner from (x_start,y_start) -> (x_end,y_end)
    bending cleanly toward (x_corner,y_corner) using two quadratic Bézier segments.
    tension ~ 0.55 = circular, 0.68 = taut Swiss grotesk, 0.78 = architectural squircle.
    Returns list of points EXCLUDING start (caller emits start).
    """
    c1x = x_start + tension * (x_corner - x_start)
    c1y = y_start + tension * (y_corner - y_start)
    c2x = x_end + tension * (x_corner - x_end)
    c2y = y_end + tension * (y_corner - y_end)
    mx = (c1x + c2x) * 0.5
    my = (c1y + c2y) * 0.5
    return [
        (c1x, c1y, False),
        (mx, my, True),
        (c2x, c2y, False),
        (x_end, y_end, True),
    ]


def rounded_box(x0, y0, x1, y1, rx, ry, tension=0.64, hole=False, tl_r=None, tr_r=None, br_r=None, bl_r=None):
    """Smooth architectural squircle/grotesk box with optional per-corner radii."""
    w = x1 - x0
    h = y1 - y0
    rx = min(rx, w * 0.49)
    ry = min(ry, h * 0.49)
    r_tl = (rx, ry) if tl_r is None else tl_r
    r_tr = (rx, ry) if tr_r is None else tr_r
    r_br = (rx, ry) if br_r is None else br_r
    r_bl = (rx, ry) if bl_r is None else bl_r

    pts = []
    # Trace CW starting bottom-left after bl corner -> left edge -> top -> right -> bottom
    pts.append((x0, y0 + r_bl[1], True))
    pts.append((x0, y1 - r_tl[1], True))
    if r_tl[0] > 1 and r_tl[1] > 1:
        pts.extend(quad_corner(x0, y1 - r_tl[1], x0, y1, x0 + r_tl[0], y1, tension))
    else:
        pts.append((x0, y1, True))

    pts.append((x1 - r_tr[0], y1, True))
    if r_tr[0] > 1 and r_tr[1] > 1:
        pts.extend(quad_corner(x1 - r_tr[0], y1, x1, y1, x1, y1 - r_tr[1], tension))
    else:
        pts.append((x1, y1, True))

    pts.append((x1, y0 + r_br[1], True))
    if r_br[0] > 1 and r_br[1] > 1:
        pts.extend(quad_corner(x1, y0 + r_br[1], x1, y0, x1 - r_br[0], y0, tension))
    else:
        pts.append((x1, y0, True))

    pts.append((x0 + r_bl[0], y0, True))
    if r_bl[0] > 1 and r_bl[1] > 1:
        pts.extend(quad_corner(x0 + r_bl[0], y0, x0, y0, x0, y0 + r_bl[1], tension))
    else:
        pts.append((x0, y0, True))

    return ccw_c(pts) if hole else cw_c(pts)


def rect_c(x0, y0, x1, y1):
    if x1 <= x0 or y1 <= y0:
        return []
    return cw_c([(x0, y0, True), (x0, y1, True), (x1, y1, True), (x1, y0, True)])


def add_c(acc, contour):
    if contour and len(contour) >= 3 and abs(sample_contour_area(contour)) > 40:
        acc.append(contour)


def contours_to_svg_path(contours, cap_h=740, pad_top=140):
    """Converts TrueType Y-up contours into an editable SVG path string (Y-down)."""
    parts = []
    for c in contours:
        n = len(c)
        if n < 3:
            continue
        # Ensure starts on an on-curve point
        start_idx = next((i for i, p in enumerate(c) if p[2]), 0)
        ordered = c[start_idx:] + c[:start_idx]

        def ty(y):
            return pad_top + cap_h - y

        x0, y0, _ = ordered[0]
        d = [f"M {x0} {ty(y0)}"]
        i = 1
        while i < n:
            p = ordered[i]
            if p[2]:
                d.append(f"L {p[0]} {ty(p[1])}")
                i += 1
            else:
                nxt = ordered[i + 1] if i + 1 < n else ordered[0]
                if nxt[2]:
                    d.append(f"Q {p[0]} {ty(p[1])} {nxt[0]} {ty(nxt[1])}")
                    i += 2
                else:
                    mx = (p[0] + nxt[0]) * 0.5
                    my = (p[1] + nxt[1]) * 0.5
                    d.append(f"Q {p[0]} {ty(p[1])} {mx:.1f} {ty(my):.1f}")
                    i += 1
        d.append("Z")
        parts.append(" ".join(d))
    return " ".join(parts)


# =============================================================================
# 2. ARCHITECTURAL GROTESK & EDITORIAL GLYPH ENGINE (CONCEPTS A, B, C)
#    Each concept has genuine typographic DNA — NOT glitch filters:
#      - Concept A (MONOLITH):     Tall condensed architectural grotesk, tight flat-sided
#                                  bowls, sharp terminals, subtle stem/cut geometry.
#      - Concept B (DISPLACEMENT): Experimental reconstructed editorial grotesk —
#                                  asymmetric crossbar elevations, cantilevered K/R/A
#                                  junctions, shifted counter gravity, sculptural ink-traps.
#      - Concept C (FREQUENCY):    Wide geometric contemporary display — extended squircle
#                                  stadium bowls, crisp flat-to-curve angular transitions,
#                                  strong horizontal equilibrium.
# =============================================================================

def build_concept_glyph(char, cfg):
    """Builds clean CW outer + CCW inner TrueType contours for char under Concept A/B/C."""
    concept = cfg["concept"]  # 'monolith' | 'displacement' | 'frequency'
    w = float(cfg["w"])
    h = float(cfg["h"])
    st = float(cfg["st"])     # vertical stroke
    hst = float(cfg["hst"])   # horizontal stroke (optically slightly lighter than st)
    ovs = float(cfg["ovs"])   # optical overshoot on curved letters
    ten = float(cfg["tension"])
    rx = float(cfg["rx"])     # outer corner curve X radius
    ry = float(cfg["ry"])     # outer corner curve Y radius

    cx = w * 0.5
    cy = h * 0.5
    c = char.upper()
    out = []

    is_mono = (concept == "monolith")
    is_disp = (concept == "displacement")
    is_freq = (concept == "frequency")

    # Concept-specific structural signature ratios
    # H crossbar height: Monolith = optical mid (0.50), Displacement = elevated editorial (0.58), Frequency = low anchored (0.46)
    h_bar_y = h * (0.50 if is_mono else (0.58 if is_disp else 0.47))
    # A crossbar height: Monolith = low architectural (0.28), Displacement = shifted low-cut (0.24), Frequency = clean mid-low (0.31)
    a_bar_y = h * (0.28 if is_mono else (0.23 if is_disp else 0.30))

    # Helper: smooth architectural ring (outer CW + inner CCW)
    def ring(x0, y0, x1, y1, orx=None, ory=None, irx=None, iry=None, shift_hole_x=0, shift_hole_y=0,
             tl=None, tr=None, br=None, bl=None):
        _orx = rx if orx is None else orx
        _ory = ry if ory is None else ory
        ix0 = x0 + st + shift_hole_x
        ix1 = x1 - st + shift_hole_x
        iy0 = y0 + hst + shift_hole_y
        iy1 = y1 - hst + shift_hole_y
        _irx = max(8, _orx - st * 0.72) if irx is None else irx
        _iry = max(8, _ory - hst * 0.72) if iry is None else iry
        add_c(out, rounded_box(x0, y0, x1, y1, _orx, _ory, ten, hole=False, tl_r=tl, tr_r=tr, br_r=br, bl_r=bl))
        if ix1 > ix0 + 16 and iy1 > iy0 + 16:
            add_c(out, rounded_box(ix0, iy0, ix1, iy1, _irx, _iry, ten, hole=True))

    # Helper: open C/G/U arc via clean CW outer + inner path (single continuous solid polygon, zero overlap!)
    def c_arc(x0, y0, x1, y1, gap_lo, gap_hi, r_x=None, r_y=None):
        _rx = min(rx if r_x is None else r_x, (x1 - x0) * 0.48)
        _ry = min(ry if r_y is None else r_y, (y1 - y0) * 0.48)
        irx = max(6, _rx - st * 0.72)
        iry = max(6, _ry - hst * 0.72)
        ix0, ix1 = x0 + st, x1 - st
        iy0, iy1 = y0 + hst, y1 - hst
        g_hi = min(y1 - _ry * 0.75, max(gap_hi, cy + 20))
        g_lo = max(y0 + _ry * 0.75, min(gap_lo, cy - 20))
        # Trace outer CW from top opening terminal -> up -> top-right corner -> top -> top-left -> left -> bottom-left -> bottom -> bottom-right -> up to bottom opening -> inner reverse CCW back to top opening
        pts = [
            (x1, g_hi, True),
            (x1, y1 - _ry, True),
        ]
        #Wait: top-right going CCW from right to top is actually: start at (x1, g_hi) going UP -> corner (x1, y1) -> (x1 - _rx, y1) -> left -> ...
        # That traces CCW around the whole C! cw_c() will automatically orient it strictly CW!
        pts.extend(quad_corner(x1, y1 - _ry, x1, y1, x1 - _rx, y1, ten))
        pts.append((x0 + _rx, y1, True))
        pts.extend(quad_corner(x0 + _rx, y1, x0, y1, x0, y1 - _ry, ten))
        pts.append((x0, y0 + _ry, True))
        pts.extend(quad_corner(x0, y0 + _ry, x0, y0, x0 + _rx, y0, ten))
        pts.append((x1 - _rx, y0, True))
        pts.extend(quad_corner(x1 - _rx, y0, x1, y0, x1, y0 + _ry, ten))
        pts.append((x1, g_lo, True))
        # Cut inward to inner bottom terminal
        pts.append((ix1, g_lo, True))
        pts.append((ix1, min(g_lo, iy0 + iry), True))
        pts.extend(quad_corner(ix1, iy0 + iry, ix1, iy0, ix1 - irx, iy0, ten))
        pts.append((ix0 + irx, iy0, True))
        pts.extend(quad_corner(ix0 + irx, iy0, ix0, iy0, ix0, iy0 + iry, ten))
        pts.append((ix0, iy1 - iry, True))
        pts.extend(quad_corner(ix0, iy1 - iry, ix0, iy1, ix0 + irx, iy1, ten))
        pts.append((ix1 - irx, iy1, True))
        pts.extend(quad_corner(ix1 - irx, iy1, ix1, iy1, ix1, iy1 - iry, ten))
        pts.append((ix1, g_hi, True))
        add_c(out, cw_c(pts))

    def d_bowl(x0, y0, x1, y1, r_x=None, r_y=None):
        """Clean D/P/R/B bowl with flat left edge and smooth superellipse right corners."""
        _rx = min(rx if r_x is None else r_x, (x1 - x0) * 0.58)
        _ry = min(ry if r_y is None else r_y, (y1 - y0) * 0.49)
        add_c(out, rounded_box(x0, y0, x1, y1, _rx, _ry, ten, hole=False, tl_r=(0, 0), bl_r=(0, 0), tr_r=(_rx, _ry), br_r=(_rx, _ry)))
        ix0 = x0 + st
        ix1 = x1 - st
        iy0 = y0 + hst
        iy1 = y1 - hst
        if ix1 > ix0 + 14 and iy1 > iy0 + 14:
            irx = max(6, _rx - st * 0.72)
            iry = max(6, _ry - hst * 0.72)
            add_c(out, rounded_box(ix0, iy0, ix1, iy1, irx, iry, ten, hole=True, tl_r=(0, 0), bl_r=(0, 0), tr_r=(irx, iry), br_r=(irx, iry)))

    # =========================================================================
    # LETTERS A–Z
    # =========================================================================

    if c == 'A':
        if is_disp:
            # DISPLACEMENT A: Reconstructed asymmetric editorial A — near-vertical architectural left pillar,
            # flat-cut offset apex, sweeping right diagonal, recessed crossbar detached on the LEFT!
            apex_l = w * 0.18
            apex_r = apex_l + st * 1.15
            add_c(out, cw_c([(0, 0, True), (apex_l, h, True), (apex_l + st * 0.96, h, True), (st * 1.04, 0, True)]))
            add_c(out, cw_c([(apex_l + st * 0.40, h, True), (apex_r + st * 0.20, h, True), (w, 0, True), (w - st * 1.08, 0, True)]))
            # Floating architectural crossbar cleanly detached on left by max(42, st*0.48), anchored into right diagonal
            bar_gap = max(42, st * 0.48)
            left_x_at_bar = st * 1.04 + (a_bar_y / h) * (apex_l - st * 0.08) + bar_gap
            right_x_at_bar = w - st * 0.55 - (a_bar_y / h) * (w - apex_r)
            add_c(out, rect_c(left_x_at_bar, a_bar_y, right_x_at_bar, a_bar_y + hst * 0.94))
        else:
            # MONOLITH / FREQUENCY A: Architectural flat-apex solid A with crisp inner triangular counter
            apex_hw = st * (0.62 if is_mono else 0.72)
            # Outer trapezoid
            add_c(out, cw_c([
                (0, 0, True), (cx - apex_hw, h, True), (cx + apex_hw, h, True), (w, 0, True),
                (w - st * 1.06, 0, True), (w - st * 1.06 - (a_bar_y / h) * (w * 0.5 - apex_hw), a_bar_y, True),
                (st * 1.06 + (a_bar_y / h) * (w * 0.5 - apex_hw), a_bar_y, True),
                (st * 1.06, 0, True)
            ]))
            # Inner triangular counter above crossbar
            bar_top = a_bar_y + hst
            t_bot = bar_top / h
            inner_l = st * 1.08 + t_bot * (cx - apex_hw - st * 0.15)
            inner_r = w - inner_l
            apex_inner_y = h - hst * (1.55 if is_mono else 1.25)
            if inner_r > inner_l + 18 and apex_inner_y > bar_top + 24:
                add_c(out, ccw_c([
                    (inner_l, bar_top, True),
                    (cx, apex_inner_y, True),
                    (inner_r, bar_top, True)
                ]))

    elif c == 'B':
        mid_y = h * (0.52 if is_disp else 0.50)
        # Upper bowl (slightly narrower for classical optical balance)
        top_w = w - st * (0.28 if is_mono else 0.35)
        d_bowl(0, mid_y - hst * 0.46, top_w, h, r_x=rx * 0.82, r_y=ry * 0.72)
        # Lower bowl
        d_bowl(0, 0, w, mid_y + hst * 0.46, r_x=rx * 0.92, r_y=ry * 0.78)
        # Displacement subtle vertical notch on stem waist
        if is_disp:
            add_c(out, rect_c(0, 0, st, h))

    elif c == 'C':
        g_span = h * (0.16 if is_mono else (0.21 if is_disp else 0.17))
        c_arc(0, -ovs, w, h + ovs, cy - g_span, cy + g_span)
        if is_disp:
            # Subtle asymmetrical terminal accent: upper terminal extended down slightly further
            add_c(out, rect_c(w - st, cy + g_span * 0.55, w, cy + g_span + 6))

    elif c == 'D':
        if is_disp:
            # Editorial reconstructed D: square top-right architectural shoulder, sweeping curved bottom-right
            add_c(out, rounded_box(0, 0, w, h, rx * 1.15, ry * 1.1, ten, hole=False,
                                   tl_r=(0, 0), bl_r=(0, 0), tr_r=(rx * 0.52, ry * 0.52), br_r=(rx * 1.25, ry * 1.18)))
            add_c(out, rounded_box(st, hst, w - st, h - hst, max(8, rx - st * 0.65), max(8, ry - hst * 0.65), ten, hole=True,
                                   tl_r=(0, 0), bl_r=(0, 0), tr_r=(max(6, rx * 0.3), max(6, ry * 0.3)), br_r=(max(8, rx * 0.85), max(8, ry * 0.8))))
        else:
            d_bowl(0, 0, w, h, r_x=rx * 1.12, r_y=ry * 1.05)

    elif c == 'E':
        add_c(out, rect_c(0, 0, st, h))
        add_c(out, rect_c(st - 2, h - hst, w, h))
        mid_e = h * (0.56 if is_disp else 0.50)
        mid_len = w * (0.76 if is_disp else 0.86)
        add_c(out, rect_c(st + (st * 0.25 if is_disp else -2), mid_e - hst * 0.48, mid_len, mid_e + hst * 0.48))
        add_c(out, rect_c(st - 2, 0, w, hst))

    elif c == 'F':
        add_c(out, rect_c(0, 0, st, h))
        add_c(out, rect_c(st - 2, h - hst, w, h))
        mid_f = h * (0.55 if is_disp else 0.49)
        add_c(out, rect_c(st + (st * 0.25 if is_disp else -2), mid_f - hst * 0.48, w * 0.84, mid_f + hst * 0.48))

    elif c == 'G':
        g_hi = cy + h * 0.17
        c_arc(0, -ovs, w, h + ovs, cy - h * 0.04, g_hi)
        # Horizontal spur + right vertical spur down to baseline
        spur_y = cy + hst * 0.38
        add_c(out, rect_c(cx - st * 0.08, spur_y - hst, w, spur_y))
        add_c(out, rect_c(w - st, 0, w, spur_y))

    elif c == 'H':
        add_c(out, rect_c(0, 0, st, h))
        add_c(out, rect_c(w - st, 0, w, h))
        if is_disp:
            # Editorial reconstructed H: high crossbar cleanly detached on right side by unmistakable architectural gap!
            h_gap = max(46, st * 0.58)
            add_c(out, rect_c(st - 2, h_bar_y - hst * 0.48, w - st - h_gap, h_bar_y + hst * 0.48))
        else:
            add_c(out, rect_c(st - 2, h_bar_y - hst * 0.48, w - st + 2, h_bar_y + hst * 0.48))

    elif c == 'I':
        add_c(out, rect_c(cx - st * 0.52, 0, cx + st * 0.52, h))

    elif c == 'J':
        # Right stem curving smoothly along bottom-right and bottom-left
        j_up = h * 0.30
        _rx = min(rx * 0.95, w * 0.48)
        _ry = min(ry * 0.95, h * 0.38)
        irx = max(6, _rx - st * 0.72)
        iry = max(6, _ry - hst * 0.72)
        pts = [
            (w - st, h, True), (w, h, True),
            (w, -ovs + _ry, True)
        ]
        pts.extend(quad_corner(w, -ovs + _ry, w, -ovs, w - _rx, -ovs, ten))
        pts.append((_rx, -ovs, True))
        pts.extend(quad_corner(_rx, -ovs, 0, -ovs, 0, -ovs + _ry, ten))
        pts.append((0, j_up, True))
        pts.append((st, j_up, True))
        pts.append((st, hst + iry, True))
        pts.extend(quad_corner(st, hst + iry, st, hst, st + irx, hst, ten))
        pts.append((w - st - irx, hst, True))
        pts.extend(quad_corner(w - st - irx, hst, w - st, hst, w - st, hst + iry, ten))
        add_c(out, cw_c(pts))

    elif c == 'K':
        # Signature KHAOS K! Exact geometric intersections so Bold & Regular both join cleanly without stray gaps.
        add_c(out, rect_c(0, 0, st, h))
        if is_mono:
            # MONOLITH K: Tight Swiss architectural junction — upper arm enters stem squarely, lower leg branches directly off upper diagonal!
            j_y = h * 0.36
            u_x0, u_y0 = st - 2, j_y + hst * 0.32
            u_x1, u_y1 = w - st * 1.15, h
            u_x2, u_y2 = w, h
            u_x3, u_y3 = st - 2, j_y - hst * 0.52
            add_c(out, cw_c([(u_x0, u_y0, True), (u_x1, u_y1, True), (u_x2, u_y2, True), (u_x3, u_y3, True)]))
            # Compute exact anchor on upper diagonal at t = 0.24 along lower edge
            t = 0.22
            lx0 = u_x3 + t * (u_x2 - u_x3)
            ly0 = u_y3 + t * (u_y2 - u_y3) + hst * 0.42
            lx1 = lx0 + st * 0.96
            ly1 = ly0 + st * 0.38
            add_c(out, cw_c([(lx0, ly0, True), (lx1, ly1, True), (w + st * 0.06, 0, True), (w - st * 1.12, 0, True)]))
        elif is_disp:
            # DISPLACEMENT K: Reconstructed editorial K — upper arm stops cleanly short of stem with a crisp
            # horizontal architectural beam cut, while lower leg cantilevers sharply from mid-diagonal!
            k_gap = max(36, st * 0.44)
            ax0, ay0 = st + k_gap, h * 0.36
            ax1, ay1 = w - st * 1.16, h
            ax2, ay2 = w, h
            ax3, ay3 = st + k_gap + st * 1.12, h * 0.36
            add_c(out, cw_c([(ax0, ay0, True), (ax1, ay1, True), (ax2, ay2, True), (ax3, ay3, True)]))
            t = 0.22
            lx0 = ax3 + t * (ax2 - ax3) - st * 0.35
            ly0 = ay3 + t * (ay2 - ay3) + hst * 0.12
            lx1 = lx0 + st * 1.06
            ly1 = ly0 + hst * 0.36
            add_c(out, cw_c([(lx0, ly0, True), (lx1, ly1, True), (w, 0, True), (w - st * 1.18, 0, True)]))
        else:
            # FREQUENCY K: Wide geometric mechanical precision — clean waist junction anchored on stem + lower leg sprouting seamlessly
            j_y = h * 0.44
            u_x0, u_y0 = st - 2, j_y + hst * 0.38
            u_x1, u_y1 = w - st * 1.25, h
            u_x2, u_y2 = w, h
            u_x3, u_y3 = st - 2, j_y - hst * 0.46
            add_c(out, cw_c([(u_x0, u_y0, True), (u_x1, u_y1, True), (u_x2, u_y2, True), (u_x3, u_y3, True)]))
            t = 0.20
            lx0 = u_x3 + t * (u_x2 - u_x3)
            ly0 = u_y3 + t * (u_y2 - u_y3) + hst * 0.45
            lx1 = lx0 + st * 1.15
            ly1 = ly0 + hst * 0.30
            add_c(out, cw_c([(lx0, ly0, True), (lx1, ly1, True), (w, 0, True), (w - st * 1.28, 0, True)]))

    elif c == 'L':
        add_c(out, rect_c(0, 0, st, h))
        add_c(out, rect_c(st - 2, 0, w, hst))

    elif c == 'M':
        add_c(out, rect_c(0, 0, st, h))
        add_c(out, rect_c(w - st, 0, w, h))
        apex_y = h * (0.14 if is_disp else 0.08)
        apex_x = cx + (st * 0.28 if is_disp else 0.0)
        add_c(out, cw_c([(0, h, True), (st * 1.12, h, True), (apex_x + st * 0.45, apex_y, True), (apex_x - st * 0.45, apex_y, True)]))
        add_c(out, cw_c([(w - st * 1.12, h, True), (w, h, True), (apex_x + st * 0.45, apex_y, True), (apex_x - st * 0.45, apex_y, True)]))

    elif c == 'N':
        add_c(out, rect_c(0, 0, st, h))
        add_c(out, rect_c(w - st, 0, w, h))
        add_c(out, cw_c([
            (0, h, True), (st * 1.12, h, True),
            (w, 0, True), (w - st * 1.12, 0, True)
        ]))

    elif c == 'O':
        if is_disp:
            # Editorial reconstructed O: subtle square top-left / sweeping bottom-right counter tension + shifted inner gravity
            ring(0, -ovs, w, h + ovs, shift_hole_x=st * 0.22, shift_hole_y=-hst * 0.12,
                 tl=(rx * 0.55, ry * 0.55), tr=(rx * 1.12, ry * 1.08), br=(rx * 0.55, ry * 0.55), bl=(rx * 1.12, ry * 1.08))
        else:
            ring(0, -ovs, w, h + ovs)

    elif c == 'P':
        mid_p = h * (0.42 if is_disp else 0.44)
        add_c(out, rect_c(0, 0, st, h))
        d_bowl(0, mid_p, w, h, r_x=rx * 0.92, r_y=ry * 0.78)

    elif c == 'Q':
        ring(0, -ovs, w, h + ovs)
        add_c(out, cw_c([
            (w * 0.56, h * 0.22, True), (w * 0.56 + st * 0.92, h * 0.22, True),
            (w + st * 0.35, -h * 0.10, True), (w - st * 0.55, -h * 0.10, True)
        ]))

    elif c == 'R':
        mid_r = h * (0.43 if is_disp else 0.45)
        add_c(out, rect_c(0, 0, st, h))
        d_bowl(0, mid_r, w - st * 0.12, h, r_x=rx * 0.9, r_y=ry * 0.76)
        if is_disp:
            # Cantilevered editorial kicking leg
            add_c(out, cw_c([
                (w * 0.54, mid_r + hst * 0.1, True), (w * 0.54 + st * 1.05, mid_r + hst * 0.1, True),
                (w + st * 0.08, 0, True), (w - st * 1.02, 0, True)
            ]))
        else:
            add_c(out, cw_c([
                (w * 0.48, mid_r + hst * 0.2, True), (w * 0.48 + st * 1.05, mid_r + hst * 0.2, True),
                (w, 0, True), (w - st * 1.08, 0, True)
            ]))

    elif c == 'S':
        # Single non-self-intersecting continuous architectural S with proper chirality flip across the spine!
        mid_y = h * (0.53 if is_disp else 0.51)
        s_rx = min(rx * 0.88, w * 0.44)
        s_ry = min(ry * 0.64, h * 0.21)
        irx = max(6, s_rx - st * 0.72)
        iry = max(6, s_ry - hst * 0.72)
        t_hi = h + ovs
        t_lo = -ovs
        y_sp_lo = mid_y - hst * 0.48
        y_sp_hi = mid_y + hst * 0.48
        gap_top = min(t_hi - s_ry - 4, max(y_sp_hi + iry + 8, mid_y + h * 0.19))
        gap_bot = max(t_lo + s_ry + 4, min(y_sp_lo - iry - 8, mid_y - h * 0.19))
        rx_top = w - st * 0.06  # subtle optical narrowing of top bowl
        # Trace continuous perimeter:
        # 1) Upper-right outer terminal -> up -> top-right -> top -> top-left -> upper-left outer -> round right into y_sp_lo!
        pts_s = [
            (rx_top, gap_top, True),
            (rx_top, t_hi - s_ry, True),
        ]
        pts_s.extend(quad_corner(rx_top, t_hi - s_ry, rx_top, t_hi, rx_top - s_rx, t_hi, ten))
        pts_s.append((s_rx, t_hi, True))
        pts_s.extend(quad_corner(s_rx, t_hi, 0, t_hi, 0, t_hi - s_ry, ten))
        pts_s.append((0, y_sp_lo + s_ry * 0.85, True))
        pts_s.extend(quad_corner(0, y_sp_lo + s_ry * 0.85, 0, y_sp_lo, s_rx, y_sp_lo, ten))
        # 2) Spine bottom edge (y_sp_lo) flows straight into INNER right wall of lower bowl (x = w - st)!
        pts_s.append((w - st - irx, y_sp_lo, True))
        pts_s.extend(quad_corner(w - st - irx, y_sp_lo, w - st, y_sp_lo, w - st, y_sp_lo - iry * 0.85, ten))
        pts_s.append((w - st, t_lo + hst + iry, True))
        pts_s.extend(quad_corner(w - st, t_lo + hst + iry, w - st, t_lo + hst, w - st - irx, t_lo + hst, ten))
        pts_s.append((st + irx, t_lo + hst, True))
        pts_s.extend(quad_corner(st + irx, t_lo + hst, st, t_lo + hst, st, t_lo + hst + iry, ten))
        pts_s.append((st, gap_bot, True))
        # 3) Bottom-left terminal step outward from x = st to x = 0 -> round outer bottom bowl!
        pts_s.append((0, gap_bot, True))
        pts_s.append((0, t_lo + s_ry, True))
        pts_s.extend(quad_corner(0, t_lo + s_ry, 0, t_lo, s_rx, t_lo, ten))
        pts_s.append((w - s_rx, t_lo, True))
        pts_s.extend(quad_corner(w - s_rx, t_lo, w, t_lo, w, t_lo + s_ry, ten))
        pts_s.append((w, y_sp_hi - s_ry * 0.85, True))
        pts_s.extend(quad_corner(w, y_sp_hi - s_ry * 0.85, w, y_sp_hi, w - s_rx, y_sp_hi, ten))
        # 4) Spine top edge (y_sp_hi) flows straight into INNER left wall of upper bowl (x = st)!
        pts_s.append((st + irx, y_sp_hi, True))
        pts_s.extend(quad_corner(st + irx, y_sp_hi, st, y_sp_hi, st, y_sp_hi + iry * 0.85, ten))
        pts_s.append((st, t_hi - hst - iry, True))
        pts_s.extend(quad_corner(st, t_hi - hst - iry, st, t_hi - hst, st + irx, t_hi - hst, ten))
        pts_s.append((rx_top - st - irx, t_hi - hst, True))
        pts_s.extend(quad_corner(rx_top - st - irx, t_hi - hst, rx_top - st, t_hi - hst, rx_top - st, t_hi - hst - iry, ten))
        pts_s.append((rx_top - st, gap_top, True))
        add_c(out, cw_c(pts_s))

    elif c == 'T':
        add_c(out, rect_c(0, h - hst, w, h))
        add_c(out, rect_c(cx - st * 0.52, 0, cx + st * 0.52, h - hst + 2))

    elif c == 'U':
        _rx = min(rx, w * 0.48)
        _ry = min(ry, h * 0.42)
        irx = max(6, _rx - st * 0.72)
        iry = max(6, _ry - hst * 0.72)
        pts = [
            (0, h, True), (st, h, True),
            (st, hst + iry, True)
        ]
        pts.extend(quad_corner(st, hst + iry, st, hst, st + irx, hst, ten))
        pts.append((w - st - irx, hst, True))
        pts.extend(quad_corner(w - st - irx, hst, w - st, hst, w - st, hst + iry, ten))
        pts.append((w - st, h, True))
        pts.append((w, h, True))
        pts.append((w, -ovs + _ry, True))
        pts.extend(quad_corner(w, -ovs + _ry, w, -ovs, w - _rx, -ovs, ten))
        pts.append((_rx, -ovs, True))
        pts.extend(quad_corner(_rx, -ovs, 0, -ovs, 0, -ovs + _ry, ten))
        add_c(out, cw_c(pts))

    elif c == 'V':
        apex_hw = st * 0.58
        add_c(out, cw_c([(0, h, True), (st * 1.08, h, True), (cx + apex_hw * 0.5, 0, True), (cx - apex_hw, 0, True)]))
        add_c(out, cw_c([(w - st * 1.08, h, True), (w, h, True), (cx + apex_hw, 0, True), (cx - apex_hw * 0.5, 0, True)]))

    elif c == 'W':
        ww = w * 1.18
        q1, q2, q3 = ww * 0.25, ww * 0.50, ww * 0.75
        add_c(out, cw_c([(0, h, True), (st * 0.96, h, True), (q1 + st * 0.42, 0, True), (q1 - st * 0.46, 0, True)]))
        add_c(out, cw_c([(q1 + st * 0.1, 0, True), (q2 - st * 0.42, h * 0.78, True), (q2 + st * 0.42, h * 0.78, True), (q1 + st * 0.86, 0, True)]))
        add_c(out, cw_c([(q2 - st * 0.3, h * 0.78, True), (q2 + st * 0.46, h * 0.78, True), (q3 + st * 0.35, 0, True), (q3 - st * 0.48, 0, True)]))
        add_c(out, cw_c([(ww - st * 0.96, h, True), (ww, h, True), (q3 + st * 0.46, 0, True), (q3 - st * 0.42, 0, True)]))

    elif c == 'X':
        add_c(out, cw_c([(0, h, True), (st * 1.16, h, True), (w, 0, True), (w - st * 1.16, 0, True)]))
        add_c(out, cw_c([(w - st * 1.16, h, True), (w, h, True), (st * 1.16, 0, True), (0, 0, True)]))

    elif c == 'Y':
        jy = h * 0.44
        add_c(out, cw_c([(0, h, True), (st * 1.12, h, True), (cx + st * 0.42, jy, True), (cx - st * 0.52, jy, True)]))
        add_c(out, cw_c([(w - st * 1.12, h, True), (w, h, True), (cx + st * 0.52, jy, True), (cx - st * 0.42, jy, True)]))
        add_c(out, rect_c(cx - st * 0.52, 0, cx + st * 0.52, jy + 8))

    elif c == 'Z':
        add_c(out, rect_c(0, h - hst, w, h))
        add_c(out, rect_c(0, 0, w, hst))
        add_c(out, cw_c([(w - st * 1.14, h - hst + 2, True), (w, h - hst + 2, True), (st * 1.14, hst - 2, True), (0, hst - 2, True)]))

    elif c == 'É':
        out.extend(build_concept_glyph('E', cfg))
        add_c(out, cw_c([(cx - st * 0.35, h + 56, True), (cx + st * 0.65, h + 150, True), (cx + st * 1.25, h + 150, True), (cx + st * 0.2, h + 56, True)]))

    # =========================================================================
    # NUMERALS 0–9
    # =========================================================================

    elif c == '0':
        ring(0, -ovs, w, h + ovs)
        # Subtle clean technical center dot for zero distinction
        ds = max(st * 0.36, 26)
        add_c(out, rounded_box(cx - ds, cy - ds, cx + ds, cy + ds, ds * 0.85, ds * 0.85, 0.58, hole=False))

    elif c == '1':
        add_c(out, rect_c(cx - st * 0.42, 0, cx + st * 0.62, h))
        add_c(out, cw_c([
            (cx - st * 1.4, h - st * 1.38, True), (cx - st * 0.42, h, True),
            (cx - st * 0.42, h - hst * 1.1, True), (cx - st * 1.4, h - st * 1.38 - hst * 0.95, True)
        ]))
        add_c(out, rect_c(cx - st * 1.35, 0, cx + st * 1.45, hst * 0.92))

    elif c == '2':
        _rx = min(rx * 0.9, w * 0.45)
        _ry = min(ry * 0.72, h * 0.26)
        # Top arch
        pts = [(0, h * 0.68, True), (0, h + ovs - _ry, True)]
        pts.extend(quad_corner(0, h + ovs - _ry, 0, h + ovs, _rx, h + ovs, ten))
        pts.append((w - _rx, h + ovs, True))
        pts.extend(quad_corner(w - _rx, h + ovs, w, h + ovs, w, h + ovs - _ry, ten))
        pts.append((w, h * 0.54, True))
        pts.append((st * 1.1, hst, True))
        pts.append((w, hst, True))
        pts.append((w, 0, True))
        pts.append((0, 0, True))
        pts.append((0, hst * 1.15, True))
        pts.append((w - st * 1.05, h * 0.54, True))
        irx = max(6, _rx - st * 0.72)
        iry = max(6, _ry - hst * 0.72)
        pts.append((w - st, h + ovs - hst - iry, True))
        pts.extend(quad_corner(w - st, h + ovs - hst - iry, w - st, h + ovs - hst, w - st - irx, h + ovs - hst, ten))
        pts.append((st + irx, h + ovs - hst, True))
        pts.extend(quad_corner(st + irx, h + ovs - hst, st, h + ovs - hst, st, h + ovs - hst - iry, ten))
        pts.append((st, h * 0.68, True))
        add_c(out, cw_c(pts))

    elif c == '3':
        mid_3 = h * 0.52
        s_rx = min(rx * 0.88, w * 0.44)
        s_ry = min(ry * 0.62, h * 0.21)
        irx = max(6, s_rx - st * 0.72)
        iry = max(6, s_ry - hst * 0.72)
        w_top = w - st * 0.14
        pts = [
            (0, h * 0.76, True), (0, h + ovs - s_ry, True),
        ]
        pts.extend(quad_corner(0, h + ovs - s_ry, 0, h + ovs, s_rx, h + ovs, ten))
        pts.append((w_top - s_rx, h + ovs, True))
        pts.extend(quad_corner(w_top - s_rx, h + ovs, w_top, h + ovs, w_top, h + ovs - s_ry, ten))
        pts.append((w_top, mid_3 + s_ry * 0.72, True))
        pts.extend(quad_corner(w_top, mid_3 + s_ry * 0.72, w_top, mid_3 + 2, w_top - s_rx * 0.55, mid_3 + 2, ten))
        pts.append((w_top - s_rx * 0.55, mid_3 - 2, True))
        pts.extend(quad_corner(w_top - s_rx * 0.55, mid_3 - 2, w, mid_3 - 2, w, mid_3 - s_ry * 0.78, ten))
        pts.append((w, -ovs + s_ry, True))
        pts.extend(quad_corner(w, -ovs + s_ry, w, -ovs, w - s_rx, -ovs, ten))
        pts.append((s_rx, -ovs, True))
        pts.extend(quad_corner(s_rx, -ovs, 0, -ovs, 0, -ovs + s_ry, ten))
        pts.append((0, h * 0.24, True))
        pts.append((st, h * 0.24, True))
        pts.append((st, -ovs + hst + iry, True))
        pts.extend(quad_corner(st, -ovs + hst + iry, st, -ovs + hst, st + irx, -ovs + hst, ten))
        pts.append((w - st - irx, -ovs + hst, True))
        pts.extend(quad_corner(w - st - irx, -ovs + hst, w - st, -ovs + hst, w - st, -ovs + hst + iry, ten))
        pts.append((w - st, mid_3 - hst * 0.48 - iry * 0.65, True))
        pts.extend(quad_corner(w - st, mid_3 - hst * 0.48 - iry * 0.65, w - st, mid_3 - hst * 0.48, w - st - irx, mid_3 - hst * 0.48, ten))
        pts.append((w * 0.30, mid_3 - hst * 0.48, True))
        pts.append((w * 0.30, mid_3 + hst * 0.48, True))
        pts.append((w_top - st - irx, mid_3 + hst * 0.48, True))
        pts.extend(quad_corner(w_top - st - irx, mid_3 + hst * 0.48, w_top - st, mid_3 + hst * 0.48, w_top - st, mid_3 + hst * 0.48 + iry * 0.65, ten))
        pts.append((w_top - st, h + ovs - hst - iry, True))
        pts.extend(quad_corner(w_top - st, h + ovs - hst - iry, w_top - st, h + ovs - hst, w_top - st - irx, h + ovs - hst, ten))
        pts.append((st + irx, h + ovs - hst, True))
        pts.extend(quad_corner(st + irx, h + ovs - hst, st, h + ovs - hst, st, h + ovs - hst - iry, ten))
        pts.append((st, h * 0.76, True))
        add_c(out, cw_c(pts))

    elif c == '4':
        vx = w * 0.72
        by = h * 0.28
        add_c(out, rect_c(vx - st * 0.5, 0, vx + st * 0.5, h))
        add_c(out, rect_c(0, by, w, by + hst))
        add_c(out, cw_c([(0, by + hst, True), (vx - st * 0.5, h, True), (vx - st * 0.5, h - st * 1.25, True), (st * 1.15, by + hst, True)]))

    elif c == '5':
        mid_5 = h * 0.56
        s_rx = min(rx * 0.92, w * 0.46)
        s_ry = min(ry * 0.72, h * 0.24)
        irx = max(6, s_rx - st * 0.7)
        iry = max(6, s_ry - hst * 0.7)
        pts = [
            (w * 0.95, h, True), (0, h, True), (0, mid_5 - hst * 0.5, True),
            (w - s_rx, mid_5 - hst * 0.5, True),
        ]
        # Wait: trace 5 smoothly from top-right -> top-left -> down -> waist -> right arch -> bottom -> bottom-left -> inner back!
        pts = [
            (w * 0.94, h, True), (0, h, True), (0, mid_5 - hst * 0.45, True),
            (w - s_rx, mid_5 - hst * 0.45, True),
        ]
        #Wait let's keep 5 super clean: top bar + left stem + smooth lower D-hook!
        add_c(out, rect_c(0, h - hst, w * 0.94, h))
        add_c(out, rect_c(0, mid_5 - hst * 0.45, st, h))
        pts5 = [
            (0, mid_5 + hst * 0.45, True), (w - s_rx, mid_5 + hst * 0.45, True)
        ]
        pts5.extend(quad_corner(w - s_rx, mid_5 + hst * 0.45, w, mid_5 + hst * 0.45, w, mid_5 + hst * 0.45 - s_ry, ten))
        pts5.append((w, -ovs + s_ry, True))
        pts5.extend(quad_corner(w, -ovs + s_ry, w, -ovs, w - s_rx, -ovs, ten))
        pts5.append((s_rx, -ovs, True))
        pts5.extend(quad_corner(s_rx, -ovs, 0, -ovs, 0, -ovs + s_ry, ten))
        pts5.append((0, h * 0.24, True))
        pts5.append((st, h * 0.24, True))
        pts5.append((st, -ovs + hst + iry, True))
        pts5.extend(quad_corner(st, -ovs + hst + iry, st, -ovs + hst, st + irx, -ovs + hst, ten))
        pts5.append((w - st - irx, -ovs + hst, True))
        pts5.extend(quad_corner(w - st - irx, -ovs + hst, w - st, -ovs + hst, w - st, -ovs + hst + iry, ten))
        pts5.append((w - st, mid_5 - hst * 0.55 - iry, True))
        pts5.extend(quad_corner(w - st, mid_5 - hst * 0.55 - iry, w - st, mid_5 - hst * 0.55, w - st - irx, mid_5 - hst * 0.55, ten))
        pts5.append((0, mid_5 - hst * 0.55, True))
        add_c(out, cw_c(pts5))

    elif c == '6':
        mid_6 = h * 0.56
        ring(0, -ovs, w, mid_6, orx=rx * 0.92, ory=ry * 0.72)
        # Clean seamless left rising arch (exact 180° counterpart to 9 — zero contour overlap!)
        _rx, _ry = min(rx, w * 0.48), min(ry, h * 0.44)
        irx, iry = max(6, _rx - st * 0.72), max(6, _ry - hst * 0.72)
        pts6 = [(st, mid_6 - hst, True), (0, mid_6 - hst, True), (0, h + ovs - _ry, True)]
        pts6.extend(quad_corner(0, h + ovs - _ry, 0, h + ovs, _rx, h + ovs, ten))
        pts6.append((w - _rx, h + ovs, True))
        pts6.extend(quad_corner(w - _rx, h + ovs, w, h + ovs, w, h + ovs - _ry, ten))
        pts6.append((w, h * 0.76, True))
        pts6.append((w - st, h * 0.76, True))
        pts6.append((w - st, h + ovs - hst - iry, True))
        pts6.extend(quad_corner(w - st, h + ovs - hst - iry, w - st, h + ovs - hst, w - st - irx, h + ovs - hst, ten))
        pts6.append((st + irx, h + ovs - hst, True))
        pts6.extend(quad_corner(st + irx, h + ovs - hst, st, h + ovs - hst, st, h + ovs - hst - iry, ten))
        add_c(out, cw_c(pts6))

    elif c == '7':
        add_c(out, rect_c(0, h - hst, w, h))
        add_c(out, cw_c([(w - st * 1.15, h - hst + 2, True), (w, h - hst + 2, True), (w * 0.44 + st * 0.58, 0, True), (w * 0.44 - st * 0.55, 0, True)]))

    elif c == '8':
        mid_8 = h * 0.52
        ring(st * 0.14, mid_8 - hst * 0.48, w - st * 0.14, h + ovs, orx=rx * 0.88, ory=ry * 0.68)
        ring(0, -ovs, w, mid_8 + hst * 0.48, orx=rx * 0.94, ory=ry * 0.72)

    elif c == '9':
        mid_9 = h * 0.44
        ring(0, mid_9, w, h + ovs, orx=rx * 0.92, ory=ry * 0.72)
        # Right sweeping descender
        _rx, _ry = min(rx, w * 0.48), min(ry, h * 0.44)
        irx, iry = max(6, _rx - st * 0.72), max(6, _ry - hst * 0.72)
        pts9 = [(w - st, mid_9 + hst, True), (w, mid_9 + hst, True), (w, -ovs + _ry, True)]
        pts9.extend(quad_corner(w, -ovs + _ry, w, -ovs, w - _rx, -ovs, ten))
        pts9.append((_rx, -ovs, True))
        pts9.extend(quad_corner(_rx, -ovs, 0, -ovs, 0, -ovs + _ry, ten))
        pts9.append((0, h * 0.24, True))
        pts9.append((st, h * 0.24, True))
        pts9.append((st, -ovs + hst + iry, True))
        pts9.extend(quad_corner(st, -ovs + hst + iry, st, -ovs + hst, st + irx, -ovs + hst, ten))
        pts9.append((w - st - irx, -ovs + hst, True))
        pts9.extend(quad_corner(w - st - irx, -ovs + hst, w - st, -ovs + hst, w - st, -ovs + hst + iry, ten))
        add_c(out, cw_c(pts9))

    # =========================================================================
    # PUNCTUATION
    # =========================================================================

    elif c == '.':
        s = max(st * 0.96, 76)
        add_c(out, rect_c(cx - s * 0.5, 0, cx + s * 0.5, s))

    elif c == ',':
        s = max(st * 0.92, 72)
        add_c(out, cw_c([(cx - s * 0.45, 0, True), (cx - s * 0.45, s, True), (cx + s * 0.5, s, True), (cx + s * 0.5, 0, True), (cx - s * 0.15, -s * 0.92, True), (cx - s * 0.62, -s * 0.92, True)]))

    elif c == ':':
        s = max(st * 0.92, 72)
        add_c(out, rect_c(cx - s * 0.5, h * 0.62, cx + s * 0.5, h * 0.62 + s))
        add_c(out, rect_c(cx - s * 0.5, h * 0.10, cx + s * 0.5, h * 0.10 + s))

    elif c == ';':
        s = max(st * 0.92, 72)
        add_c(out, rect_c(cx - s * 0.5, h * 0.62, cx + s * 0.5, h * 0.62 + s))
        add_c(out, cw_c([(cx - s * 0.45, 0, True), (cx - s * 0.45, s, True), (cx + s * 0.5, s, True), (cx + s * 0.5, 0, True), (cx - s * 0.15, -s * 0.9, True), (cx - s * 0.62, -s * 0.9, True)]))

    elif c == '!':
        add_c(out, rect_c(cx - st * 0.5, st * 1.6, cx + st * 0.5, h))
        s = max(st * 0.96, 76)
        add_c(out, rect_c(cx - s * 0.5, 0, cx + s * 0.5, s))

    elif c == '?':
        # Clean open editorial question-mark hook + centered stem + period
        s_rx = min(rx * 0.85, w * 0.45)
        s_ry = min(ry * 0.65, h * 0.22)
        irx = max(6, s_rx - st * 0.72)
        iry = max(6, s_ry - hst * 0.72)
        hook_lo = cy - hst * 0.15
        pts_q = [(0, h * 0.72, True), (0, h + ovs - s_ry, True)]
        pts_q.extend(quad_corner(0, h + ovs - s_ry, 0, h + ovs, s_rx, h + ovs, ten))
        pts_q.append((w - s_rx, h + ovs, True))
        pts_q.extend(quad_corner(w - s_rx, h + ovs, w, h + ovs, w, h + ovs - s_ry, ten))
        pts_q.append((w, hook_lo + s_ry, True))
        pts_q.extend(quad_corner(w, hook_lo + s_ry, w, hook_lo, w - s_rx, hook_lo, ten))
        pts_q.append((cx + st * 0.5, hook_lo, True))
        pts_q.append((cx + st * 0.5, st * 1.65, True))
        pts_q.append((cx - st * 0.5, st * 1.65, True))
        pts_q.append((cx - st * 0.5, hook_lo + hst, True))
        pts_q.append((w - st - irx, hook_lo + hst, True))
        pts_q.extend(quad_corner(w - st - irx, hook_lo + hst, w - st, hook_lo + hst, w - st, hook_lo + hst + iry, ten))
        pts_q.append((w - st, h + ovs - hst - iry, True))
        pts_q.extend(quad_corner(w - st, h + ovs - hst - iry, w - st, h + ovs - hst, w - st - irx, h + ovs - hst, ten))
        pts_q.append((st + irx, h + ovs - hst, True))
        pts_q.extend(quad_corner(st + irx, h + ovs - hst, st, h + ovs - hst, st, h + ovs - hst - iry, ten))
        pts_q.append((st, h * 0.72, True))
        add_c(out, cw_c(pts_q))
        s = max(st * 0.96, 76)
        add_c(out, rect_c(cx - s * 0.5, 0, cx + s * 0.5, s))

    elif c in ('-', '–', '—'):
        bw = w * (0.66 if c == '-' else 0.92)
        add_c(out, rect_c(cx - bw * 0.5, cy - hst * 0.48, cx + bw * 0.5, cy + hst * 0.48))

    elif c == '/':
        add_c(out, cw_c([(w * 0.66, h + 30, True), (w * 0.66 + st * 0.88, h + 30, True), (w * 0.14 + st * 0.88, -40, True), (w * 0.14, -40, True)]))

    elif c == '·':
        s = max(st * 0.88, 72)
        add_c(out, rounded_box(cx - s * 0.5, cy - s * 0.5, cx + s * 0.5, cy + s * 0.5, s * 0.48, s * 0.48, 0.56, hole=False))

    elif c == '&':
        ring(st * 0.18, h * 0.50, w * 0.72, h + ovs, orx=rx * 0.75, ory=ry * 0.65)
        c_arc(0, -ovs, w * 0.84, h * 0.54, h * 0.20, h * 0.36, r_x=rx * 0.8, r_y=ry * 0.68)
        add_c(out, cw_c([(w * 0.38, h * 0.52, True), (w * 0.38 + st * 0.88, h * 0.52, True), (w, 0, True), (w - st * 0.9, 0, True)]))

    elif c == '[':
        add_c(out, rect_c(cx - st * 0.78, -50, cx + st * 0.14, h + 40))
        add_c(out, rect_c(cx - st * 0.78, h + 40 - hst, cx + st * 1.35, h + 40))
        add_c(out, rect_c(cx - st * 0.78, -50, cx + st * 1.35, -50 + hst))

    elif c == ']':
        add_c(out, rect_c(cx - st * 0.14, -50, cx + st * 0.78, h + 40))
        add_c(out, rect_c(cx - st * 1.35, h + 40 - hst, cx + st * 0.78, h + 40))
        add_c(out, rect_c(cx - st * 1.35, -50, cx + st * 0.78, -50 + hst))

    elif c == '(':
        add_c(out, cw_c([(cx + st * 0.78, h + 40, True), (cx + st * 0.08, h + 40, True), (cx - st * 0.88, cy, False), (cx + st * 0.08, -50, True), (cx + st * 0.78, -50, True), (cx - st * 0.16, cy, False)]))

    elif c == ')':
        add_c(out, cw_c([(cx - st * 0.78, h + 40, True), (cx - st * 0.08, h + 40, True), (cx + st * 0.88, cy, False), (cx - st * 0.08, -50, True), (cx - st * 0.78, -50, True), (cx + st * 0.16, cy, False)]))

    elif c == '+':
        bw = w * 0.72
        add_c(out, rect_c(cx - bw * 0.5, cy - hst * 0.48, cx + bw * 0.5, cy + hst * 0.48))
        add_c(out, rect_c(cx - hst * 0.48, cy - bw * 0.5, cx + hst * 0.48, cy + bw * 0.5))

    elif c == "'":
        add_c(out, rect_c(cx - st * 0.42, h * 0.68, cx + st * 0.42, h))

    elif c == '"':
        add_c(out, rect_c(cx - st * 1.0, h * 0.68, cx - st * 0.22, h))
        add_c(out, rect_c(cx + st * 0.22, h * 0.68, cx + st * 1.0, h))

    elif c == '#':
        sw = max(st * 0.66, 46)
        hw_bar = max(hst * 0.68, 44)
        add_c(out, cw_c([(w * 0.22, 0, True), (w * 0.30, h, True), (w * 0.30 + sw, h, True), (w * 0.22 + sw, 0, True)]))
        add_c(out, cw_c([(w * 0.60, 0, True), (w * 0.68, h, True), (w * 0.68 + sw, h, True), (w * 0.60 + sw, 0, True)]))
        add_c(out, rect_c(w * 0.04, h * 0.62, w * 0.96, h * 0.62 + hw_bar))
        add_c(out, rect_c(w * 0.02, h * 0.28, w * 0.94, h * 0.28 + hw_bar))

    return out


# =============================================================================
# 3. TRUE-CURVE TRUETYPE (.TTF) BINARY COMPILER
# =============================================================================

def calc_checksum(data):
    padded = data + b"\x00" * ((4 - (len(data) % 4)) % 4)
    total = 0
    for i in range(0, len(padded), 4):
        total = (total + struct.unpack(">I", padded[i:i + 4])[0]) & 0xFFFFFFFF
    return total


def encode_simple_glyph_curved(contours):
    """Encodes TrueType simple glyph with real on-curve (0x01) and off-curve (0x00) flags."""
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
    buf += struct.pack(">H", 0)  # instructionLength

    # Flags: bit 0 = ON_CURVE (1) or OFF_CURVE (0); 16-bit signed deltas for 100% OTS safety
    buf += bytes([0x01 if p[2] else 0x00 for p in all_pts])

    prev_x = 0
    for x, _, _ in all_pts:
        buf += struct.pack(">h", x - prev_x)
        prev_x = x

    prev_y = 0
    for _, y, _ in all_pts:
        buf += struct.pack(">h", y - prev_y)
        prev_y = y

    while len(buf) % 4 != 0:
        buf.append(0)
    return bytes(buf)


def build_cmap_format4(char_to_gid):
    codes = sorted(char_to_gid.keys())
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
    sub += struct.pack(">H", 0)
    for start, _, _ in segments:
        sub += struct.pack(">H", start)
    for _, _, delta in segments:
        sub += struct.pack(">H", delta)
    for _ in segments:
        sub += struct.pack(">H", 0)

    struct.pack_into(">H", sub, 2, len(sub))
    header_len = 4 + 2 * 8
    cmap = bytearray()
    cmap += struct.pack(">HH", 0, 2)
    cmap += struct.pack(">HHI", 0, 3, header_len)
    cmap += struct.pack(">HHI", 3, 1, header_len)
    cmap += bytes(sub)
    return bytes(cmap)


def build_name_table(family, subfamily, ps_name):
    full_name = family if subfamily == "Regular" else f"{family} {subfamily}"
    entries = [
        (0, "Copyright (c) 2026 KHAOS Collective Mauritius. Proprietary Typeface Development."),
        (1, family),
        (2, subfamily),
        (3, f"KHAOS:{ps_name}:2026"),
        (4, full_name),
        (5, "Version 1.000"),
        (6, ps_name),
    ]
    records = []
    str_blob = bytearray()
    for nid, text in entries:
        b_mac = text.encode("ascii", errors="replace")
        records.append((1, 0, 0, nid, len(b_mac), len(str_blob)))
        str_blob += b_mac
    for nid, text in entries:
        b_win = text.encode("utf-16-be")
        records.append((3, 1, 0x0409, nid, len(b_win), len(str_blob)))
        str_blob += b_win
    records.sort(key=lambda r: (r[0], r[1], r[2], r[3]))
    header_size = 6 + len(records) * 12
    tbl = bytearray()
    tbl += struct.pack(">HHH", 0, len(records), header_size)
    for pid, eid, lid, nid, length, offset in records:
        tbl += struct.pack(">HHHHHH", pid, eid, lid, nid, length, offset)
    tbl += str_blob
    return bytes(tbl)


def compile_ttf_curved(family_name, subfamily, ps_name, glyphs_map, weight_class=700, cap_height=740):
    upm = 1000
    ascender = 890
    descender = -140
    notdef = [
        rect_c(60, 0, 440, 680),
        ccw_c([(110, 50, True), (110, 630, True), (390, 630, True), (390, 50, True)])
    ]
    ordered_chars = [None] + sorted(glyphs_map.keys(), key=lambda ch: ord(ch))
    gid_records = []
    char_to_gid = {}

    for gid, ch in enumerate(ordered_chars):
        if ch is None:
            contours, adv = notdef, 500
        else:
            contours, adv = glyphs_map[ch]
            char_to_gid[ord(ch)] = gid
            if 'A' <= ch <= 'Z':
                char_to_gid[ord(ch.lower())] = gid
            elif ch == 'É':
                char_to_gid[ord('é')] = gid
        gid_records.append((contours, adv))

    glyf_buf = bytearray()
    loca_offsets = []
    all_xmin, all_ymin, all_xmax, all_ymax = 0, 0, 0, 0
    max_pts = max_ctrs = max_adv = min_lsb = min_rsb = max_x_ext = 0
    hmtx_buf = bytearray()

    for contours, adv in gid_records:
        loca_offsets.append(len(glyf_buf))
        glyf_buf += encode_simple_glyph_curved(contours)
        max_pts = max(max_pts, sum(len(c) for c in contours))
        max_ctrs = max(max_ctrs, len(contours))
        max_adv = max(max_adv, adv)
        if contours:
            xs = [p[0] for c in contours for p in c]
            ys = [p[1] for c in contours for p in c]
            gx0, gx1, gy0, gy1 = min(xs), max(xs), min(ys), max(ys)
            lsb, rsb = gx0, adv - gx1
            all_xmin, all_ymin = min(all_xmin, gx0), min(all_ymin, gy0)
            all_xmax, all_ymax = max(all_xmax, gx1), max(all_ymax, gy1)
            min_lsb, min_rsb, max_x_ext = min(min_lsb, lsb), min(min_rsb, rsb), max(max_x_ext, gx1)
        else:
            lsb = 0
        hmtx_buf += struct.pack(">Hh", adv, lsb)

    loca_offsets.append(len(glyf_buf))
    loca_bytes = b"".join(struct.pack(">I", off) for off in loca_offsets)
    glyf_bytes = bytes(glyf_buf)
    hmtx_bytes = bytes(hmtx_buf)
    num_glyphs = len(gid_records)
    avg_adv = int(round(sum(a for _, a in gid_records) / max(1, num_glyphs)))

    head_bytes = bytearray(struct.pack(
        ">IIIIHHqqhhhhHHhhh",
        0x00010000, 0x00010000, 0, 0x5F0F3CF5, 0x000B, upm, 0, 0,
        all_xmin, all_ymin, all_xmax, all_ymax,
        0x0001 if weight_class >= 700 else 0x0000, 8, 2, 1, 0
    ))
    hhea_bytes = struct.pack(
        ">IhhhHhhhhhhhhhhhH",
        0x00010000, ascender, descender, 0, max_adv, min_lsb, min_rsb, max_x_ext,
        1, 0, 0, 0, 0, 0, 0, 0, num_glyphs
    )
    maxp_bytes = struct.pack(
        ">IHHHHHHHHHHHHHH",
        0x00010000, num_glyphs, max_pts, max_ctrs, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0
    )
    first_ch = min(char_to_gid.keys())
    last_ch = min(0xFFFF, max(char_to_gid.keys()))
    os2_bytes = struct.pack(
        ">HhHHHhhhhhhhhhhh10sIIII4sHHHhhhHHIIhhHHH",
        3, avg_adv, weight_class, 5, 0,
        650, 600, 0, 75, 650, 600, 0, 350, 50, 260, 0,
        b"\x02\x0b\x06\x03\x02\x02\x02\x02\x02\x04",
        0x00000003, 0, 0, 0, b"KHAS",
        0x0020 if weight_class >= 700 else 0x0040,
        first_ch, last_ch, ascender, descender, 0, ascender, abs(descender),
        0x00000001, 0, int(cap_height * 0.72), cap_height, 0, 32, 1
    )
    post_bytes = struct.pack(">IihhIIIII", 0x00030000, 0, -80, 50, 0, 0, 0, 0, 0)
    cmap_bytes = build_cmap_format4(char_to_gid)
    name_bytes = build_name_table(family_name, subfamily, ps_name)

    tables = {
        "OS/2": os2_bytes, "cmap": cmap_bytes, "glyf": glyf_bytes, "head": bytes(head_bytes),
        "hhea": hhea_bytes, "hmtx": hmtx_bytes, "loca": loca_bytes, "maxp": maxp_bytes,
        "name": name_bytes, "post": post_bytes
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
        table_records.append((tag.encode("ascii"), calc_checksum(raw), offset, len(raw)))
        body += raw
        pad = (4 - (len(raw) % 4)) % 4
        body += b"\x00" * pad
        offset += len(raw) + pad

    font_buf = bytearray()
    font_buf += struct.pack(">IHHHH", 0x00010000, num_tables, search_range, entry_selector, range_shift)
    for tag_b, chk, off, length in table_records:
        font_buf += struct.pack(">4sIII", tag_b, chk, off, length)
    font_buf += body
    chk_adj = (0xB1B0AFBA - calc_checksum(bytes(font_buf))) & 0xFFFFFFFF
    struct.pack_into(">I", font_buf, head_offset + 8, chk_adj)
    return bytes(font_buf)


# =============================================================================
# 4. BUILD ALL 6 FONTS (3 CONCEPTS × BOLD + REGULAR) + SVG VECTOR OUTLINES
# =============================================================================

NARROW_SET = set("I1!.,:;'[]()")
MED_SET = set("-–—/·+#\"")

CONCEPT_SPECS = [
    # CONCEPT A — MONOLITH (Heavy Condensed Architectural Grotesk)
    {
        "id": "monolith_bold", "concept": "monolith", "weight": "Bold", "weightClass": 700,
        "family": "KHAOS Monolith Grotesk", "ps_name": "KHAOS-MonolithGrotesk-Bold",
        "filename": "KHAOS-MonolithGrotesk-Bold.ttf",
        "w": 420, "h": 760, "st": 116, "hst": 96, "ovs": 12, "rx": 148, "ry": 195, "tension": 0.68,
        "lsb": 38, "rsb": 38
    },
    {
        "id": "monolith_regular", "concept": "monolith", "weight": "Regular", "weightClass": 400,
        "family": "KHAOS Monolith Grotesk", "ps_name": "KHAOS-MonolithGrotesk-Regular",
        "filename": "KHAOS-MonolithGrotesk-Regular.ttf",
        "w": 420, "h": 760, "st": 74, "hst": 64, "ovs": 10, "rx": 144, "ry": 190, "tension": 0.67,
        "lsb": 42, "rsb": 42
    },
    # CONCEPT B — DISPLACEMENT (Reconstructed Experimental Editorial Grotesk)
    {
        "id": "displacement_bold", "concept": "displacement", "weight": "Bold", "weightClass": 700,
        "family": "KHAOS Displacement", "ps_name": "KHAOS-Displacement-Bold",
        "filename": "KHAOS-Displacement-Bold.ttf",
        "w": 620, "h": 740, "st": 120, "hst": 98, "ovs": 14, "rx": 224, "ry": 245, "tension": 0.62,
        "lsb": 44, "rsb": 44
    },
    {
        "id": "displacement_regular", "concept": "displacement", "weight": "Regular", "weightClass": 400,
        "family": "KHAOS Displacement", "ps_name": "KHAOS-Displacement-Regular",
        "filename": "KHAOS-Displacement-Regular.ttf",
        "w": 620, "h": 740, "st": 74, "hst": 64, "ovs": 12, "rx": 220, "ry": 240, "tension": 0.62,
        "lsb": 48, "rsb": 48
    },
    # CONCEPT C — FREQUENCY (Wide Geometric Contemporary Display)
    {
        "id": "frequency_bold", "concept": "frequency", "weight": "Bold", "weightClass": 700,
        "family": "KHAOS Frequency", "ps_name": "KHAOS-Frequency-Bold",
        "filename": "KHAOS-Frequency-Bold.ttf",
        "w": 820, "h": 670, "st": 122, "hst": 102, "ovs": 12, "rx": 215, "ry": 215, "tension": 0.74,
        "lsb": 46, "rsb": 46
    },
    {
        "id": "frequency_regular", "concept": "frequency", "weight": "Regular", "weightClass": 400,
        "family": "KHAOS Frequency", "ps_name": "KHAOS-Frequency-Regular",
        "filename": "KHAOS-Frequency-Regular.ttf",
        "w": 820, "h": 670, "st": 76, "hst": 66, "ovs": 10, "rx": 210, "ry": 210, "tension": 0.74,
        "lsb": 50, "rsb": 50
    },
]


def build_glyphs_for_spec(spec):
    charset = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789É.,:;!?-–—/·&[]()+'\"#"
    glyphs = {}
    svg_glyphs = {}
    base_w = spec["w"]
    glyphs[" "] = ([], int(round(base_w * 0.44)))

    for ch in charset:
        w = base_w
        if ch in NARROW_SET:
            w = max(spec["st"] * 1.9, base_w * 0.40)
        elif ch in MED_SET:
            w = base_w * 0.62
        elif ch == 'M':
            w = base_w * 1.16
        elif ch == 'W':
            w = base_w * 1.02
        elif ch in ('E', 'F', 'L', 'P', 'R', 'S', 'B', 'J', 'T', 'Z') and spec["concept"] == "displacement":
            # Subtle editorial width modulation (gives Displacement unmistakable publication rhythm!)
            w = base_w * (0.90 if ch in ('E', 'F', 'L', 'J') else 0.96)
        elif ch in ('O', 'Q', 'C', 'G', 'D') and spec["concept"] == "displacement":
            w = base_w * 1.08

        cfg = dict(spec)
        cfg["w"] = w
        contours = build_concept_glyph(ch, cfg)
        if contours:
            min_x = min(p[0] for c in contours for p in c)
            max_x = max(p[0] for c in contours for p in c)
            shift_x = spec["lsb"] - min_x
            norm = []
            for c in contours:
                area_orig = sample_contour_area(c)
                nc = clean_curve([(x + shift_x, y, on) for (x, y, on) in c])
                if len(nc) >= 3:
                    if (area_orig < 0 and sample_contour_area(nc) > 0) or (area_orig > 0 and sample_contour_area(nc) < 0):
                        nc.reverse()
                    norm.append(nc)
            adv = int(round((max_x - min_x) + spec["lsb"] + spec["rsb"]))
            glyphs[ch] = (norm, max(adv, 150))
            if ch in ("K", "H", "A", "O", "S"):
                svg_glyphs[ch] = {
                    "d": contours_to_svg_path(norm, cap_h=spec["h"], pad_top=140),
                    "adv": max(adv, 150),
                    "lsb": spec["lsb"],
                    "rsb": spec["rsb"],
                    "xmin": spec["lsb"],
                    "xmax": int(round(spec["lsb"] + (max_x - min_x))),
                    "capHeight": spec["h"],
                    "overshoot": spec["ovs"],
                    "st": spec["st"],
                    "hst": spec["hst"]
                }
        else:
            glyphs[ch] = ([], int(round(w + spec["lsb"] + spec["rsb"])))
    return glyphs, svg_glyphs


def main():
    print("Compiling KHAOS Typeface Development Concepts (A: Monolith, B: Displacement, C: Frequency)...")
    meta = {"concepts": {}}
    for spec in CONCEPT_SPECS:
        glyphs, svg_khaos = build_glyphs_for_spec(spec)
        ttf_bytes = compile_ttf_curved(
            family_name=spec["family"],
            subfamily=spec["weight"],
            ps_name=spec["ps_name"],
            glyphs_map=glyphs,
            weight_class=spec["weightClass"],
            cap_height=spec["h"]
        )
        out_path = os.path.join(FONTS_DIR, spec["filename"])
        with open(out_path, "wb") as f:
            f.write(ttf_bytes)
        print(f"  ✓ {spec['family']:24s} {spec['weight']:7s} -> public/fonts/{spec['filename']} ({len(ttf_bytes):,} bytes, {len(glyphs)} glyphs)")

        ck = spec["concept"]
        meta["concepts"].setdefault(ck, {"weights": {}})
        meta["concepts"][ck]["weights"][spec["weight"].lower()] = {
            "id": spec["id"],
            "family": spec["family"],
            "filename": spec["filename"],
            "url": f"/fonts/{spec['filename']}",
            "weightClass": spec["weightClass"],
            "capHeight": spec["h"],
            "baseWidth": spec["w"],
            "strokeV": spec["st"],
            "strokeH": spec["hst"],
            "lsb": spec["lsb"],
            "rsb": spec["rsb"],
            "bytes": len(ttf_bytes),
            "glyphCount": len(glyphs),
            "khaosOutlines": svg_khaos
        }

        # Also export standalone editable SVG K·H·A·O·S vector outline specimen sheet for Bold weight!
        if spec["weight"] == "Bold":
            x_cur = 80
            parts = []
            for letter in "KHAOS":
                g = svg_khaos[letter]
                parts.append(f'<g transform="translate({x_cur}, 0)"><path d="{g["d"]}" fill="#0B0C0F"/></g>')
                x_cur += g["adv"] + 28
            total_w = x_cur + 60
            cap_y = 140
            base_y = 140 + spec["h"]
            svg_sheet = f'''<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {total_w} {base_y + 180}" width="{total_w}" height="{base_y + 180}">
  <rect width="100%" height="100%" fill="#EFECE6"/>
  <line x1="40" y1="{cap_y}" x2="{total_w - 40}" y2="{cap_y}" stroke="#B8533E" stroke-width="1.5" stroke-dasharray="8 6"/>
  <line x1="40" y1="{base_y}" x2="{total_w - 40}" y2="{base_y}" stroke="#1D5B8C" stroke-width="1.5"/>
  <text x="48" y="{cap_y - 16}" fill="#B8533E" font-family="monospace" font-size="22">CAP HEIGHT {spec["h"]}u</text>
  <text x="48" y="{base_y + 38}" fill="#1D5B8C" font-family="monospace" font-size="22">BASELINE 0u // CONCEPT {ck.upper()} ({spec["filename"]})</text>
  {"".join(parts)}
</svg>
'''
            svg_out = os.path.join(DEV_DIR, f"KHAOS_Vector_Outlines_{ck.capitalize()}.svg")
            with open(svg_out, "w", encoding="utf-8") as sf:
                sf.write(svg_sheet)
            meta["concepts"][ck]["vectorOutlineSvgUrl"] = f"/typeface-dev/KHAOS_Vector_Outlines_{ck.capitalize()}.svg"

    man_path = os.path.join(DEV_DIR, "typeface_dev_manifest.json")
    with open(man_path, "w", encoding="utf-8") as mf:
        json.dump(meta, mf, indent=2)
    print(f"✓ Typeface dev manifest -> {man_path}")


if __name__ == "__main__":
    main()
