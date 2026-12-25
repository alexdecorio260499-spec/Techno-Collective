#!/usr/bin/env python3
"""
KHAOS — Custom Typeface Development Studio Generator
Generates:
  1. 30 bespoke pure-vector KHAOS signature wordmark SVG variations (10 per concept:
     Monolith, Displacement, Frequency) saved under public/typeface-dev/wordmarks/
  2. 15 exact-geometry K, H, A, O, S anatomical glyph blueprint SVGs directly from
     the compiled TrueType contour coordinates in build_khaos_typeface_concepts.py
  3. Complete standalone Custom Typeface Development Comparison Board at
     public/typeface-dev/index.html AND embeddable HTML/CSS/JS fragment at
     public/typeface-dev/embed_bundle.json for seamless integration into /editorial-board/

Creative Principle:
  Pure high-contrast Black (#050505) & Off-White (#EFECE6) editorial typography.
  Zero decorative chrome artwork, zero glitch effects — the letterforms carry the identity.
"""

import os
import sys
import json
import math

ROOT = "/Users/alex/.gemini/antigravity/scratch/rupture-studio"
sys.path.insert(0, os.path.join(ROOT, "scripts"))

import build_khaos_typeface_concepts as btc

OUT_DIR = os.path.join(ROOT, "public", "typeface-dev")
WM_DIR = os.path.join(OUT_DIR, "wordmarks")
STUDY_DIR = os.path.join(OUT_DIR, "studies")
os.makedirs(WM_DIR, exist_ok=True)
os.makedirs(STUDY_DIR, exist_ok=True)

# =============================================================================
# 1. PURE-VECTOR K·H·A·O·S PROCEDURAL VARIATION ENGINE (30 BESPOKE WORDMARKS)
# =============================================================================

def _contour_to_d(pts, x_off=0.0, y_flip=1000.0):
    """Converts a TrueType contour [(x, y, on_curve), ...] to exact SVG path d."""
    n = len(pts)
    if n < 3:
        return ""
    expanded = []
    for i in range(n):
        p0 = pts[i]
        p1 = pts[(i + 1) % n]
        expanded.append((p0[0] + x_off, y_flip - p0[1], p0[2]))
        if (not p0[2]) and (not p1[2]):
            expanded.append(((p0[0] + p1[0]) * 0.5 + x_off, y_flip - (p0[1] + p1[1]) * 0.5, True))
    m = len(expanded)
    start_i = next((i for i, p in enumerate(expanded) if p[2]), 0)
    ordered = expanded[start_i:] + expanded[:start_i]
    d = [f"M{ordered[0][0]:.1f},{ordered[0][1]:.1f}"]
    i = 1
    while i < m:
        if ordered[i][2]:
            d.append(f"L{ordered[i][0]:.1f},{ordered[i][1]:.1f}")
            i += 1
        else:
            ctrl = ordered[i]
            nxt = ordered[(i + 1) % m]
            d.append(f"Q{ctrl[0]:.1f},{ctrl[1]:.1f} {nxt[0]:.1f},{nxt[1]:.1f}")
            i += 2
    d.append("Z")
    return " ".join(d)


def _contours_to_path(contours, x_off=0.0, y_flip=860.0):
    return " ".join(_contour_to_d(c, x_off=x_off, y_flip=y_flip) for c in contours if c)


def _glyph_w_for(char, spec):
    w = float(spec["w"])
    if char in btc.NARROW_SET:
        w = max(spec["st"] * 1.9, w * 0.40)
    elif char in btc.MED_SET:
        w = w * 0.62
    elif char == 'M':
        w = w * 1.16
    elif char == 'W':
        w = w * 1.02
    elif char in ('E', 'F', 'L', 'P', 'R', 'S', 'B', 'J', 'T', 'Z') and spec["concept"] == "displacement":
        w = w * (0.90 if char in ('E', 'F', 'L', 'J') else 0.96)
    elif char in ('O', 'Q', 'C', 'G', 'D') and spec["concept"] == "displacement":
        w = w * 1.08
    return w


def _variant_glyph(char, cfg, opts):
    """
    Constructs intentional structural variations of K, H, A, O, S directly from
    a concept's font metrics so every modification belongs to a coherent construction system.
    """
    w = _glyph_w_for(char, cfg) * float(opts.get(f"w_{char}", 1.0))
    h = float(cfg["h"])
    st = float(cfg["st"]) * float(opts.get("st_mult", 1.0))
    hst = float(cfg["hst"]) * float(opts.get("hst_mult", 1.0))
    ovs = float(cfg["ovs"])
    ten = float(cfg["tension"])
    rx = float(cfg["rx"])
    ry = float(cfg["ry"])
    cx, cy = w * 0.5, h * 0.5
    out = []

    base_cfg = dict(cfg)
    base_cfg["w"] = w

    def rect(x0, y0, x1, y1):
        btc.add_c(out, btc.rect_c(x0, y0, x1, y1))

    def poly(pts):
        btc.add_c(out, btc.cw_c([(x, y, True) for x, y in pts]))

    def hole_poly(pts):
        btc.add_c(out, btc.ccw_c([(x, y, True) for x, y in pts]))

    def rounded_ring(x0, y0, x1, y1, orx, ory, sx=0.0, sy=0.0, tl=None, tr=None, br=None, bl=None, inner_r_scale=1.0):
        btc.add_c(out, btc.rounded_box(x0, y0, x1, y1, orx, ory, ten, hole=False, tl_r=tl, tr_r=tr, br_r=br, bl_r=bl))
        ix0, ix1 = x0 + st + sx, x1 - st + sx
        iy0, iy1 = y0 + hst + sy, y1 - hst + sy
        if ix1 > ix0 + 18 and iy1 > iy0 + 18:
            irx = max(4, (orx - st * 0.72) * inner_r_scale)
            iry = max(4, (ory - hst * 0.72) * inner_r_scale)
            btc.add_c(out, btc.rounded_box(ix0, iy0, ix1, iy1, irx, iry, ten, hole=True))

    mode = opts.get(f"mode_{char}", "base")

    if char == "K":
        if mode == "base":
            return btc.build_concept_glyph("K", base_cfg), w
        rect(0, 0, st, h)
        if mode == "split_gap":
            gap = max(44, st * 0.50)
            poly([(st + gap, h * 0.36), (w - st * 1.15, h), (w, h), (st + gap + st * 0.95, h * 0.34)])
            poly([(st + gap + st * 0.45, h * 0.50), (st + gap + st * 1.48, h * 0.54), (w, 0), (w - st * 1.15, 0)])
        elif mode == "chamfer":
            # 45-degree architectural clipped top-left & diagonal wedge
            out.clear()
            ch = min(st * 0.85, 78)
            poly([(0, 0), (0, h - ch), (ch, h), (st, h), (st, 0)])
            poly([(st - 2, h * 0.40), (w - st * 1.15, h), (w, h), (st + st * 0.95, h * 0.34)])
            poly([(st + st * 0.35, h * 0.52), (st + st * 1.38, h * 0.56), (w, 0), (w - st * 1.12, 0)])
        elif mode == "cantilever_high":
            gap = max(46, st * 0.52)
            poly([(st + gap, h * 0.48), (w - st * 1.15, h), (w, h), (st + gap + st * 0.95, h * 0.44)])
            poly([(w * 0.50, h * 0.62), (w * 0.50 + st * 1.05, h * 0.66), (w + st * 0.14, 0), (w - st * 1.05, 0)])
        elif mode == "dual_cut":
            gap = max(36, st * 0.42)
            poly([(st + gap, h * 0.40), (w - st * 1.12, h), (w, h), (st + gap + st * 0.95, h * 0.36)])
            poly([(st + gap + st * 0.90, h * 0.42), (st + gap + st * 1.88, h * 0.42), (w, 0), (w - st * 1.12, 0)])
        elif mode == "miter_waist":
            # Crisp mechanical horizontal waist bar connecting stem to angled arms
            wy = h * 0.50
            rect(st - 2, wy - hst * 0.46, w * 0.42, wy + hst * 0.46)
            poly([(w * 0.34, wy + hst * 0.2), (w - st * 1.22, h), (w, h), (w * 0.34 + st * 1.18, wy + hst * 0.2)])
            poly([(w * 0.34, wy - hst * 0.2), (w * 0.34 + st * 1.18, wy - hst * 0.2), (w, 0), (w - st * 1.22, 0)])
        elif mode == "blade_detach":
            # Upper arm meets top cleanly, lower leg completely detached at 30°
            poly([(st - 2, h * 0.38), (w - st * 1.12, h), (w, h), (st + st * 0.96, h * 0.34)])
            poly([(w * 0.48, h * 0.44), (w * 0.48 + st * 1.08, h * 0.44), (w, 0), (w - st * 1.14, 0)])
        return out, w

    elif char == "H":
        if mode == "base":
            return btc.build_concept_glyph("H", base_cfg), w
        if mode == "high_bar":
            rect(0, 0, st, h)
            rect(w - st, 0, w, h)
            by = h * 0.66
            rect(st - 2, by - hst * 0.48, w - st + 2, by + hst * 0.48)
        elif mode == "floating_bar":
            rect(0, 0, st, h)
            rect(w - st, 0, w, h)
            gap = max(44, st * 0.54)
            by = h * 0.56
            rect(st + gap, by - hst * 0.48, w - st - gap, by + hst * 0.48)
        elif mode == "low_bar":
            rect(0, 0, st, h)
            rect(w - st, 0, w, h)
            by = h * 0.30
            rect(st - 2, by - hst * 0.48, w - st + 2, by + hst * 0.48)
        elif mode == "stagger_stems":
            # Editorial offset right stem shifted upward slightly with high detached bar
            rect(0, 0, st, h)
            rect(w - st, h * 0.08, w, h)
            by = h * 0.62
            rect(st - 2, by - hst * 0.48, w - st - max(42, st * 0.52), by + hst * 0.48)
        elif mode == "high_detach":
            rect(0, 0, st, h)
            rect(w - st, 0, w, h)
            by = h * 0.72
            rect(st - 2, by - hst * 0.48, w - st - max(48, st * 0.6), by + hst * 0.48)
        elif mode == "chamfer":
            ch = min(st * 0.85, 76)
            poly([(0, 0), (0, h - ch), (ch, h), (st, h), (st, 0)])
            poly([(w - st, 0), (w - st, h), (w, h), (w, ch), (w - ch, 0)])
            by = h * 0.52
            rect(st - 2, by - hst * 0.48, w - st + 2, by + hst * 0.48)
        elif mode == "stepped_bar":
            rect(0, 0, st, h)
            rect(w - st, 0, w, h)
            rect(st - 2, h * 0.56, cx + st * 0.25, h * 0.56 + hst * 0.92)
            rect(cx - st * 0.25, h * 0.42, w - st + 2, h * 0.42 + hst * 0.92)
        return out, w

    elif char == "A":
        if mode == "base":
            return btc.build_concept_glyph("A", base_cfg), w
        if mode == "open_apex":
            # Unjoined architectural chevron pillars with floating low bar
            gap_top = max(36, st * 0.46)
            poly([(0, 0), (cx - gap_top * 0.5 - st * 0.88, h), (cx - gap_top * 0.5, h), (st * 1.06, 0)])
            poly([(cx + gap_top * 0.5, h), (cx + gap_top * 0.5 + st * 0.88, h), (w, 0), (w - st * 1.06, 0)])
            by = h * 0.26
            rect(w * 0.22, by, w * 0.78, by + hst * 0.92)
        elif mode == "open_chevron":
            # No crossbar — pure open architectural portal A
            apex_hw = st * 0.66
            poly([(0, 0), (cx - apex_hw, h), (cx + apex_hw, h), (w, 0), (w - st * 1.08, 0), (cx, h - hst * 1.35), (st * 1.08, 0)])
        elif mode == "low_lock":
            # Crossbar anchored ultra-low near baseline (16% cap)
            apex_hw = st * 0.64
            by = h * 0.16
            poly([(0, 0), (cx - apex_hw, h), (cx + apex_hw, h), (w, 0),
                  (w - st * 1.06, 0), (w - st * 1.06 - (by / h) * (cx - apex_hw), by),
                  (st * 1.06 + (by / h) * (cx - apex_hw), by), (st * 1.06, 0)])
            bt = by + hst
            il = st * 1.08 + (bt / h) * (cx - apex_hw - st * 0.15)
            ir = w - il
            if ir > il + 20:
                hole_poly([(il, bt), (cx, h - hst * 1.35), (ir, bt)])
        elif mode == "left_pillar":
            # Vertical 90-degree architectural left column + sweeping right diagonal + low detached bar
            rect(0, 0, st, h)
            poly([(st * 0.85, h), (st * 1.95, h), (w, 0), (w - st * 1.12, 0)])
            by = h * 0.24
            rect(st + max(44, st * 0.55), by, w * 0.78, by + hst * 0.92)
        elif mode == "chamfer":
            apex_hw = st * 0.66
            by = h * 0.28
            poly([(0, 0), (cx - apex_hw, h), (cx + apex_hw, h), (w, 0),
                  (w - st * 1.06, 0), (w - st * 1.06 - (by / h) * (cx - apex_hw), by),
                  (st * 1.06 + (by / h) * (cx - apex_hw), by), (st * 1.06, 0)])
            bt = by + hst
            il = st * 1.08 + (bt / h) * (cx - apex_hw - st * 0.15)
            ir = w - il
            if ir > il + 20:
                hole_poly([(il, bt), (cx, h - hst * 1.35), (ir, bt)])
        elif mode == "flat_plateau":
            # Wide architectural plateau top on Frequency A
            apex_hw = w * 0.16
            by = h * 0.29
            poly([(0, 0), (cx - apex_hw, h), (cx + apex_hw, h), (w, 0),
                  (w - st * 1.12, 0), (w - st * 1.12 - (by / h) * (cx - apex_hw), by),
                  (st * 1.12 + (by / h) * (cx - apex_hw), by), (st * 1.12, 0)])
            bt = by + hst
            il = st * 1.12 + (bt / h) * (cx - apex_hw - st * 0.12)
            ir = w - il
            if ir > il + 24:
                hole_poly([(il, bt), (cx - apex_hw * 0.45, h - hst * 1.15), (cx + apex_hw * 0.45, h - hst * 1.15), (ir, bt)])
        return out, w

    elif char == "O":
        if mode == "base":
            return btc.build_concept_glyph("O", base_cfg), w
        if mode == "squared":
            rounded_ring(0, 0, w, h, 8, 8)
        elif mode == "axis_split_v":
            # Clean vertical architectural axis interruption at 12 and 6 o'clock
            gap = max(44, st * 0.48)
            _rx, _ry = min(rx, w * 0.45), min(ry, h * 0.42)
            irx, iry = max(6, _rx - st * 0.72), max(6, _ry - hst * 0.72)
            # Left C-half
            pl = [(cx - gap * 0.5, h + ovs, True), (_rx, h + ovs, True)]
            pl.extend(btc.quad_corner(_rx, h + ovs, 0, h + ovs, 0, h + ovs - _ry, ten))
            pl.append((0, -ovs + _ry, True))
            pl.extend(btc.quad_corner(0, -ovs + _ry, 0, -ovs, _rx, -ovs, ten))
            pl.append((cx - gap * 0.5, -ovs, True))
            pl.append((cx - gap * 0.5, -ovs + hst, True))
            pl.append((st + irx, -ovs + hst, True))
            pl.extend(btc.quad_corner(st + irx, -ovs + hst, st, -ovs + hst, st, -ovs + hst + iry, ten))
            pl.append((st, h + ovs - hst - iry, True))
            pl.extend(btc.quad_corner(st, h + ovs - hst - iry, st, h + ovs - hst, st + irx, h + ovs - hst, ten))
            pl.append((cx - gap * 0.5, h + ovs - hst, True))
            btc.add_c(out, btc.cw_c(pl))
            # Mirror for right half
            pr = [(w - x, y, on) for (x, y, on) in pl]
            btc.add_c(out, btc.cw_c(pr))
        elif mode == "axis_split_h":
            # Clean horizontal equator interruption (oscilloscope zero-crossing)
            gap = max(56, hst * 0.72)
            _rx, _ry = min(rx, w * 0.45), min(ry, h * 0.42)
            irx, iry = max(6, _rx - st * 0.72), max(6, _ry - hst * 0.72)
            pt = [(0, cy + gap * 0.5, True), (0, h + ovs - _ry, True)]
            pt.extend(btc.quad_corner(0, h + ovs - _ry, 0, h + ovs, _rx, h + ovs, ten))
            pt.append((w - _rx, h + ovs, True))
            pt.extend(btc.quad_corner(w - _rx, h + ovs, w, h + ovs, w, h + ovs - _ry, ten))
            pt.append((w, cy + gap * 0.5, True))
            pt.append((w - st, cy + gap * 0.5, True))
            pt.append((w - st, h + ovs - hst - iry, True))
            pt.extend(btc.quad_corner(w - st, h + ovs - hst - iry, w - st, h + ovs - hst, w - st - irx, h + ovs - hst, ten))
            pt.append((st + irx, h + ovs - hst, True))
            pt.extend(btc.quad_corner(st + irx, h + ovs - hst, st, h + ovs - hst, st, h + ovs - hst - iry, ten))
            pt.append((st, cy + gap * 0.5, True))
            btc.add_c(out, btc.cw_c(pt))
            pb = [(x, h - y, on) for (x, y, on) in pt]
            btc.add_c(out, btc.cw_c(pb))
        elif mode == "diag_split":
            # Opposing NE/SW interrupted geometric ring (echoing K diagonal angle!)
            _rx, _ry = min(rx, w * 0.46), min(ry, h * 0.42)
            irx, iry = max(6, _rx - st * 0.72), max(6, _ry - hst * 0.72)
            # Top-left arc
            p1 = [(w * 0.68, h + ovs, True), (_rx, h + ovs, True)]
            p1.extend(btc.quad_corner(_rx, h + ovs, 0, h + ovs, 0, h + ovs - _ry, ten))
            p1.append((0, h * 0.28, True))
            p1.append((st, h * 0.28, True))
            p1.append((st, h + ovs - hst - iry, True))
            p1.extend(btc.quad_corner(st, h + ovs - hst - iry, st, h + ovs - hst, st + irx, h + ovs - hst, ten))
            p1.append((w * 0.68, h + ovs - hst, True))
            btc.add_c(out, btc.cw_c(p1))
            # Bottom-right inverted twin
            p2 = [(w - x, h - y, on) for (x, y, on) in p1]
            btc.add_c(out, btc.cw_c(p2))
        elif mode == "eccentric":
            rounded_ring(0, -ovs, w, h + ovs, rx, ry, sx=st * 0.38, sy=-hst * 0.22)
        elif mode == "square_outer_round_inner":
            btc.add_c(out, btc.rect_c(0, 0, w, h))
            ix0, ix1 = st, w - st
            iy0, iy1 = hst, h - hst
            irx, iry = (ix1 - ix0) * 0.46, (iy1 - iy0) * 0.46
            btc.add_c(out, btc.rounded_box(ix0, iy0, ix1, iy1, irx, iry, 0.58, hole=True))
        elif mode == "circular_core":
            btc.add_c(out, btc.rounded_box(0, -ovs, w, h + ovs, rx, ry, ten, hole=False))
            cr = min((w - 2 * st) * 0.38, (h - 2 * hst) * 0.44)
            btc.add_c(out, btc.rounded_box(cx - cr, cy - cr, cx + cr, cy + cr, cr * 0.96, cr * 0.96, 0.56, hole=True))
        elif mode == "chamfer":
            ch = min(st * 1.15, w * 0.26)
            ich = max(14, ch * 0.62)
            poly([(ch, h), (w - ch, h), (w, h - ch), (w, ch), (w - ch, 0), (ch, 0), (0, ch), (0, h - ch)])
            hole_poly([(st + ich, h - hst), (w - st - ich, h - hst), (w - st, h - hst - ich),
                       (w - st, hst + ich), (w - st - ich, hst), (st + ich, hst),
                       (st, hst + ich), (st, h - hst - ich)])
        return out, w

    elif char == "S":
        if mode == "base":
            return btc.build_concept_glyph("S", base_cfg), w
        if mode == "angular_spine":
            # Crisp diagonal geometric transition spine across S center
            t_hi, t_lo = h + ovs, -ovs
            s_rx, s_ry = min(rx * 0.85, w * 0.42), min(ry * 0.60, h * 0.20)
            irx, iry = max(6, s_rx - st * 0.72), max(6, s_ry - hst * 0.72)
            # Upper hook descending diagonally from left-mid to right-mid
            y_l_hi = h * 0.58
            y_r_lo = h * 0.44
            pts = [(w, h * 0.74, True), (w, t_hi - s_ry, True)]
            pts.extend(btc.quad_corner(w, t_hi - s_ry, w, t_hi, w - s_rx, t_hi, ten))
            pts.append((s_rx, t_hi, True))
            pts.extend(btc.quad_corner(s_rx, t_hi, 0, t_hi, 0, t_hi - s_ry, ten))
            pts.append((0, y_l_hi, True))
            pts.append((w - st, y_r_lo - hst * 0.22, True))
            pts.append((w - st, t_lo + hst + iry, True))
            pts.extend(btc.quad_corner(w - st, t_lo + hst + iry, w - st, t_lo + hst, w - st - irx, t_lo + hst, ten))
            pts.append((st + irx, t_lo + hst, True))
            pts.extend(btc.quad_corner(st + irx, t_lo + hst, st, t_lo + hst, st, t_lo + hst + iry, ten))
            pts.append((st, h * 0.26, True))
            pts.append((0, h * 0.26, True))
            pts.append((0, t_lo + s_ry, True))
            pts.extend(btc.quad_corner(0, t_lo + s_ry, 0, t_lo, s_rx, t_lo, ten))
            pts.append((w - s_rx, t_lo, True))
            pts.extend(btc.quad_corner(w - s_rx, t_lo, w, t_lo, w, t_lo + s_ry, ten))
            pts.append((w, y_r_lo + hst * 0.65, True))
            pts.append((st, y_l_hi + hst * 0.65, True))
            pts.append((st, t_hi - hst - iry, True))
            pts.extend(btc.quad_corner(st, t_hi - hst - iry, st, t_hi - hst, st + irx, t_hi - hst, ten))
            pts.append((w - st - irx, t_hi - hst, True))
            pts.extend(btc.quad_corner(w - st - irx, t_hi - hst, w - st, t_hi - hst, w - st, t_hi - hst - iry, ten))
            pts.append((w - st, h * 0.74, True))
            btc.add_c(out, btc.cw_c(pts))
        elif mode == "bridge_cut":
            # S split subtly at center spine with clean 34u architectural bridge gap
            mid_y = h * 0.51
            gap = max(32, st * 0.36)
            # Upper L-hook
            rect(0, h - hst, w, h)
            rect(0, mid_y - hst * 0.45, st, h)
            rect(0, mid_y - hst * 0.45, cx - gap * 0.5, mid_y + hst * 0.45)
            rect(w - st, h * 0.74, w, h)
            # Lower inverted hook
            rect(0, 0, w, hst)
            rect(w - st, 0, w, mid_y + hst * 0.45)
            rect(cx + gap * 0.5, mid_y - hst * 0.45, w, mid_y + hst * 0.45)
            rect(0, 0, st, h * 0.26)
        elif mode == "chamfer":
            ch = min(st * 1.0, w * 0.24)
            mid_y = h * 0.51
            y_lo, y_hi = mid_y - hst * 0.48, mid_y + hst * 0.48
            poly([
                (w, h * 0.76), (w, h - ch), (w - ch, h), (ch, h), (0, h - ch),
                (0, y_lo + ch * 0.6), (ch * 0.6, y_lo), (w - st, y_lo),
                (w - st, hst), (st, hst), (st, h * 0.24),
                (0, h * 0.24), (0, ch), (ch, 0), (w - ch, 0), (w, ch),
                (w, y_hi - ch * 0.6), (w - ch * 0.6, y_hi), (st, y_hi),
                (st, h - hst), (w - st, h - hst), (w - st, h * 0.76)
            ])
        elif mode == "stepped_s":
            # Crisp Swiss editorial 90-degree architectural S with elevated upper pocket
            mid_y = h * 0.58
            y_lo, y_hi = mid_y - hst * 0.48, mid_y + hst * 0.48
            poly([
                (w, h * 0.78), (w, h), (0, h), (0, y_lo), (w - st, y_lo),
                (w - st, hst), (st, hst), (st, h * 0.26), (0, h * 0.26),
                (0, 0), (w, 0), (w, y_hi), (st, y_hi), (st, h - hst),
                (w - st, h - hst), (w - st, h * 0.78)
            ])
        return out, w

    return btc.build_concept_glyph(char, base_cfg), w


def build_wordmark_svg(concept_cfg, spec):
    """Renders a pure black-and-white vector SVG wordmark of KHAOS with zero decorative clutter."""
    opts = spec.get("opts", {})
    tracking = float(opts.get("tracking", 0.0))
    stacked = opts.get("stacked", False)
    dual_weight_cfg = spec.get("dual_cfg")
    cap_h = float(concept_cfg["h"])
    sb_sum = float(concept_cfg["lsb"] + concept_cfg["rsb"])

    letters = ["K", "H", "A", "O", "S"]
    paths = []
    if stacked:
        # Unconventional Swiss editorial 2-line lockup: KH / AOS
        lines = [["K", "H"], ["A", "O", "S"]]
        line_paths = []
        max_w = 0
        y_offsets = [0.0, cap_h + 120.0]
        for li, row in enumerate(lines):
            x = 0.0
            for ch in row:
                contours, gw = _variant_glyph(ch, concept_cfg, opts)
                d = _contours_to_path(contours, x_off=x, y_flip=cap_h + 30.0 + y_offsets[li])
                line_paths.append(d)
                x += gw + sb_sum + tracking
            max_w = max(max_w, x - sb_sum - tracking)
        pad_x, pad_y = 60, 45
        vb_w = max_w + pad_x * 2
        vb_h = (cap_h * 2 + 190) + pad_y * 2
        body = f'<g transform="translate({pad_x},{pad_y})" fill="currentColor">' + "".join(
            f'<path d="{d}" fill-rule="nonzero"/>' for d in line_paths if d
        ) + "</g>"
        return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {vb_w:.0f} {vb_h:.0f}" role="img" aria-label="KHAOS — {spec["title"]}">{body}</svg>'

    x = 0.0
    for idx, ch in enumerate(letters):
        use_cfg = dual_weight_cfg if (dual_weight_cfg and idx >= 3) else concept_cfg
        contours, gw = _variant_glyph(ch, use_cfg, opts)
        d = _contours_to_path(contours, x_off=x, y_flip=cap_h + 30.0)
        paths.append(d)
        step = gw + (use_cfg["lsb"] + use_cfg["rsb"]) + tracking
        if idx < len(letters) - 1:
            x += step
        else:
            x += gw

    pad_x, pad_y = 60, 55
    vb_w = max(400, x + pad_x * 2)
    vb_h = (cap_h + 70) + pad_y * 2
    body = f'<g transform="translate({pad_x},{pad_y})" fill="currentColor">' + "".join(
        f'<path d="{d}" fill-rule="nonzero"/>' for d in paths if d
    ) + "</g>"
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {vb_w:.0f} {vb_h:.0f}" role="img" aria-label="KHAOS — {spec["title"]}">{body}</svg>'


# =============================================================================
# 2. DEFINE ALL 30 BESPOKE KHAOS WORDMARK EXPLORATIONS (10 PER CONCEPT)
# =============================================================================

CFG_MAP = {c["id"]: c for c in btc.CONCEPT_SPECS}

WORDMARK_SPECS = {
    "monolith": [
        {"code": "M-01", "title": "Master Monolith", "note": "Tall condensed Swiss architectural benchmark; tight optical lock across K·H·A·O·S.", "cfg_id": "monolith_bold", "opts": {}},
        {"code": "M-02", "title": "Split-Junction K", "note": "Vertical structural air-gap isolates the diagonal blade of K from its load-bearing stem.", "cfg_id": "monolith_bold", "opts": {"mode_K": "split_gap"}},
        {"code": "M-03", "title": "Elevated H + Open Apex A", "note": "High crossbar tension in H paired with an unjoined architectural portal apex in A.", "cfg_id": "monolith_bold", "opts": {"mode_H": "high_bar", "mode_A": "open_apex"}},
        {"code": "M-04", "title": "Concrete Slab O", "note": "Zero-radius squared architectural O locking as a monumental brutalist block.", "cfg_id": "monolith_bold", "opts": {"mode_O": "squared"}},
        {"code": "M-05", "title": "Bisected O + Angular S", "note": "Vertical 12/6 o'clock axis split in O paired with a diagonal geometric spine on S.", "cfg_id": "monolith_bold", "opts": {"mode_O": "axis_split_v", "mode_S": "angular_spine"}},
        {"code": "M-06", "title": "Zero-Tracking Colonnade", "note": "Ultra-tight negative tracking (-34u) compresses KHAOS into a single cast-concrete wall.", "cfg_id": "monolith_bold", "opts": {"tracking": -34}},
        {"code": "M-07", "title": "Stepped Crossbar Drop", "note": "Elevated H bar descending optically into a baseline-locked low A crossbar (16% cap).", "cfg_id": "monolith_bold", "opts": {"mode_H": "stepped_bar", "mode_A": "low_lock"}},
        {"code": "M-08", "title": "45° Chamfer System", "note": "Systematic 45° architectural corner bevels unified across K, H, O, and S.", "cfg_id": "monolith_bold", "opts": {"mode_K": "chamfer", "mode_H": "chamfer", "mode_O": "chamfer", "mode_S": "chamfer"}},
        {"code": "M-09", "title": "Synchronized Bridges", "note": "Matched structural bridges across K junction, floating H bar, and bisected S spine.", "cfg_id": "monolith_bold", "opts": {"mode_K": "split_gap", "mode_H": "floating_bar", "mode_S": "bridge_cut"}},
        {"code": "M-10", "title": "Monolith Regular Masthead", "note": "Architectural Display Regular with expanded editorial tracking (+110u) for magazine covers.", "cfg_id": "monolith_regular", "opts": {"tracking": 110}},
    ],
    "displacement": [
        {"code": "D-01", "title": "Master Displacement", "note": "Reconstructed editorial signature: detached K arm, high detached H bar, asymmetric A, gravity-shifted O.", "cfg_id": "displacement_bold", "opts": {}},
        {"code": "D-02", "title": "Cantilevered K + Floating H", "note": "High-cantilevered K leg coupled with a centered floating H crossbar suspended between columns.", "cfg_id": "displacement_bold", "opts": {"mode_K": "cantilever_high", "mode_H": "floating_bar"}},
        {"code": "D-03", "title": "Vertical-Pillar A + Stepped S", "note": "90° architectural left column on A with sharp stepped 90° geometric tension on S.", "cfg_id": "displacement_bold", "opts": {"mode_A": "left_pillar", "mode_S": "stepped_s"}},
        {"code": "D-04", "title": "Eccentric O + Staggered H", "note": "Right-shifted O inner gravity counter paired with vertically staggered H columns.", "cfg_id": "displacement_bold", "opts": {"mode_O": "eccentric", "mode_H": "stagger_stems"}},
        {"code": "D-05", "title": "Extreme Bar Tension", "note": "H crossbar raised to 72% cap while A crossbar locks low at 16% — asymmetric diagonal rhythm.", "cfg_id": "displacement_bold", "opts": {"mode_H": "high_detach", "mode_A": "low_lock"}},
        {"code": "D-06", "title": "Diagonal-Axis Split O", "note": "Opposing NE/SW geometric interruption on O mirroring the exact diagonal angle of K.", "cfg_id": "displacement_bold", "opts": {"mode_O": "diag_split", "mode_K": "dual_cut"}},
        {"code": "D-07", "title": "Proportional Width Rhythm", "note": "Deliberate editorial contrast: narrow H & A locked beside wide expansive O & S.", "cfg_id": "displacement_bold", "opts": {"w_H": 0.78, "w_A": 0.84, "w_O": 1.18, "w_S": 1.10}},
        {"code": "D-08", "title": "Square-Outer / Fluid-Inner O", "note": "Sharp rectangular outer perimeter holding a circular inner counter + detached K blade.", "cfg_id": "displacement_bold", "opts": {"mode_O": "square_outer_round_inner", "mode_K": "blade_detach", "mode_S": "angular_spine"}},
        {"code": "D-09", "title": "Editorial Stack (KH / AOS)", "note": "Unconventional Swiss print line break demonstrating asymmetric publication framing.", "cfg_id": "displacement_bold", "opts": {"stacked": True}},
        {"code": "D-10", "title": "Displacement Display Regular", "note": "Reconstructed editorial grammar at light weight — architectural precision without visual bulk.", "cfg_id": "displacement_regular", "opts": {"tracking": 28}},
    ],
    "frequency": [
        {"code": "F-01", "title": "Master Frequency", "note": "Extended wide geometric display; strong horizontal stance with silky superellipse curves.", "cfg_id": "frequency_bold", "opts": {}},
        {"code": "F-02", "title": "Elongated Horizon Bars", "note": "Extra-wide H & A proportions emphasizing horizontal sub-bass wavelength stability.", "cfg_id": "frequency_bold", "opts": {"w_H": 1.14, "w_A": 1.12, "mode_H": "low_bar"}},
        {"code": "F-03", "title": "Precision Waist K + Core O", "note": "Mechanical horizontal waist junction on K paired with a true circular inner aperture inside O.", "cfg_id": "frequency_bold", "opts": {"mode_K": "miter_waist", "mode_O": "circular_core"}},
        {"code": "F-04", "title": "Plateau A + Angular Spine S", "note": "Flat-topped architectural plateau A paired with a clean 30° geometric spine on S.", "cfg_id": "frequency_bold", "opts": {"mode_A": "flat_plateau", "mode_S": "angular_spine"}},
        {"code": "F-05", "title": "Zero-Crossing Equator O", "note": "Horizontal midline interruption on O referencing acoustic waveform zero-crossing.", "cfg_id": "frequency_bold", "opts": {"mode_O": "axis_split_h"}},
        {"code": "F-06", "title": "Open Chevron A + Low H", "note": "Uncrossed minimalist portal A paired with low-anchored horizontal H bar.", "cfg_id": "frequency_bold", "opts": {"mode_A": "open_chevron", "mode_H": "low_bar"}},
        {"code": "F-07", "title": "Extended Vinyl Spine (+130u)", "note": "Expansive luxury record-sleeve tracking engineered for wide horizontal headers.", "cfg_id": "frequency_bold", "opts": {"tracking": 130}},
        {"code": "F-08", "title": "Dual-Weight Lockup (Bold+Reg)", "note": "Intentional tonal weight shift from Heavy Bold KHA into crisp Regular OS.", "cfg_id": "frequency_bold", "dual_cfg_id": "frequency_regular", "opts": {"tracking": 14}},
        {"code": "F-09", "title": "Octagonal Mechanical Frame", "note": "Precision industrial chamfers on O & S combined with mitered mechanical K.", "cfg_id": "frequency_bold", "opts": {"mode_K": "miter_waist", "mode_O": "chamfer", "mode_S": "chamfer"}},
        {"code": "F-10", "title": "Frequency Display Regular", "note": "Wide hairline-balanced Display Regular engineered for minimal mastheads & vinyl etchings.", "cfg_id": "frequency_regular", "opts": {"tracking": 60}},
    ]
}

# =============================================================================
# 3. INDIVIDUAL K · H · A · O · S ANATOMICAL BLUEPRINT STUDIES (15 SVGs)
# =============================================================================

GLYPH_ANATOMY_NOTES = {
    "monolith": {
        "K": ("TIGHT SWISS JUNCTION", "Upper diagonal enters stem at 36% cap; lower leg branches directly off upper arm for zero visual bloat in narrow columns."),
        "H": ("50% OPTICAL CROSSBAR", "Centered crossbar locks two dense vertical columns (158u stem) into a stark architectural portal."),
        "A": ("LOW ARCHITECTURAL BAR (28%)", "Flat-cut symmetrical apex opens a tall upper counter above a grounded low crossbar."),
        "O": ("FLAT-SIDED SUPERELLIPSE", "Vertical straight flanks + 0.72 tension curves maximize visual density with +14u cap/baseline overshoot."),
        "S": ("CHIRALITY-SMOOTH SPINE", "Continuous single-contour superellipse S with tight vertical aperture and flat horizontal terminals.")
    },
    "displacement": {
        "K": ("CANTILEVERED DETACHMENT", "Upper diagonal cleanly separated from stem by a 66u vertical air-gap; lower leg cantilevers outward from mid-arm."),
        "H": ("ELEVATED ASYMMETRIC BAR (58%)", "Crossbar lifted above optical center and cleanly detached from the right stem — controlled reconstruction, not damage."),
        "A": ("OFFSET PILLAR + LEFT-GAP BAR", "Near-vertical left pillar shifts apex off-axis; recessed low crossbar (23% cap) detaches cleanly on the left."),
        "O": ("SHIFTED INNER GRAVITY", "Opposing tight/sweeping corner radii + right/down-shifted inner counter create subtle sculptural imbalance."),
        "S": ("ELEVATED EDITORIAL SPINE (53%)", "Slightly lifted waist compresses the upper loop against a wider grounded lower bowl for tension.")
    },
    "frequency": {
        "K": ("WIDE MECHANICAL MITER", "Expansive 920u advance gives diagonal arms shallow kinetic sweep anchored squarely at 44% cap height."),
        "H": ("ANCHORED HORIZON BAR (47%)", "Long horizontal crossbar spans an extended 940u stance, creating calm architectural stability."),
        "A": ("WIDE GEOMETRIC STANCE", "Broad triangular geometry with wide flat apex plateau and clean mid-low crossbar (30% cap)."),
        "O": ("EXTENDED HORIZONTAL SQUIRCLE", "Wide 960u horizontal aperture with high-tension (0.70) superellipse transitions and balanced 132u vertical stems."),
        "S": ("EXTENDED HORIZONTAL FLOW", "Wide horizontal spine bridges wide top and bottom bowls with crisp mechanical alignment.")
    }
}

def build_glyph_study_svg(concept_key, char):
    cfg = dict(CFG_MAP[f"{concept_key}_bold"])
    gw = _glyph_w_for(char, cfg)
    cfg["w"] = gw
    contours = btc.build_concept_glyph(char, cfg)
    lsb = cfg["lsb"]
    rsb = cfg["rsb"]
    adv = int(round(gw + lsb + rsb))
    cap = cfg["h"]
    ovs = cfg["ovs"]
    st = cfg["st"]
    hst = cfg["hst"]

    # Canvas geometry in font units
    pad_l, pad_r, pad_t, pad_b = 150, 150, 170, 160
    vb_w = adv + pad_l + pad_r
    vb_h = cap + pad_t + pad_b
    y_base = pad_t + cap
    y_cap = pad_t
    y_mid = pad_t + cap * 0.5
    x_lsb0 = pad_l
    x_glyph0 = pad_l + lsb
    x_glyph1 = pad_l + lsb + gw
    x_adv = pad_l + adv

    d = _contours_to_path(contours, x_off=x_glyph0, y_flip=y_base)
    tag, _ = GLYPH_ANATOMY_NOTES[concept_key][char]

    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {vb_w:.0f} {vb_h:.0f}" role="img" aria-label="{concept_key} glyph {char} anatomy">
  <!-- Side-bearing zones -->
  <rect x="{x_lsb0}" y="{y_cap - ovs}" width="{lsb}" height="{cap + ovs*2}" fill="currentColor" opacity="0.06"/>
  <rect x="{x_glyph1}" y="{y_cap - ovs}" width="{rsb}" height="{cap + ovs*2}" fill="currentColor" opacity="0.06"/>
  <!-- Metric Guide Lines -->
  <line x1="20" y1="{y_cap - ovs}" x2="{vb_w - 20}" y2="{y_cap - ovs}" stroke="currentColor" stroke-opacity="0.16" stroke-width="2" stroke-dasharray="6,6"/>
  <line x1="20" y1="{y_cap}" x2="{vb_w - 20}" y2="{y_cap}" stroke="currentColor" stroke-opacity="0.38" stroke-width="2.5"/>
  <line x1="20" y1="{y_mid}" x2="{vb_w - 20}" y2="{y_mid}" stroke="currentColor" stroke-opacity="0.16" stroke-width="2" stroke-dasharray="10,8"/>
  <line x1="20" y1="{y_base}" x2="{vb_w - 20}" y2="{y_base}" stroke="currentColor" stroke-opacity="0.50" stroke-width="3"/>
  <line x1="20" y1="{y_base + ovs}" x2="{vb_w - 20}" y2="{y_base + ovs}" stroke="currentColor" stroke-opacity="0.16" stroke-width="2" stroke-dasharray="6,6"/>
  <!-- Advance / Bearing verticals -->
  <line x1="{x_lsb0}" y1="36" x2="{x_lsb0}" y2="{vb_h - 36}" stroke="currentColor" stroke-opacity="0.28" stroke-width="2" stroke-dasharray="5,5"/>
  <line x1="{x_glyph0}" y1="{y_cap - 30}" x2="{x_glyph0}" y2="{y_base + 30}" stroke="currentColor" stroke-opacity="0.22" stroke-width="1.5"/>
  <line x1="{x_glyph1}" y1="{y_cap - 30}" x2="{x_glyph1}" y2="{y_base + 30}" stroke="currentColor" stroke-opacity="0.22" stroke-width="1.5"/>
  <line x1="{x_adv}" y1="36" x2="{x_adv}" y2="{vb_h - 36}" stroke="currentColor" stroke-opacity="0.28" stroke-width="2" stroke-dasharray="5,5"/>
  <!-- Compiled TrueType Glyph Outline -->
  <path d="{d}" fill="currentColor" fill-rule="nonzero"/>
  <!-- Metric Callouts -->
  <g font-family="'JetBrains Mono', monospace" font-size="28" fill="currentColor" opacity="0.58">
    <text x="26" y="{y_cap - 16}">CAP {cap}u</text>
    <text x="26" y="{y_base + 38}">BASE 0u</text>
    <text x="{vb_w - 26}" y="{y_cap - 16}" text-anchor="end">OVS ±{ovs}u</text>
    <text x="{vb_w - 26}" y="{y_base + 38}" text-anchor="end">V:{st} / H:{hst}</text>
    <text x="{(x_lsb0 + x_adv)/2:.0f}" y="{vb_h - 36}" text-anchor="middle">ADV {adv}u · LSB {lsb} · RSB {rsb}</text>
    <text x="{(x_lsb0 + x_adv)/2:.0f}" y="58" text-anchor="middle" font-weight="700" opacity="0.85">{char} // {tag}</text>
  </g>
</svg>'''


# =============================================================================
# 4. GENERATE ALL ASSETS & WRITE STANDALONE + EMBEDDABLE STUDIO
# =============================================================================

CONCEPT_META = [
    {
        "key": "monolith",
        "code": "CONCEPT A",
        "title": "MONOLITH",
        "subtitle": "Heavy Condensed Architectural Grotesk",
        "family": "KHAOS Monolith Grotesk",
        "bold_id": "monolith_bold",
        "reg_id": "monolith_regular",
        "bold_file": "KHAOS-MonolithGrotesk-Bold.ttf",
        "reg_file": "KHAOS-MonolithGrotesk-Regular.ttf",
        "svg_sheet": "/typeface-dev/KHAOS_Vector_Outlines_Monolith.svg",
        "ratio": "0.55 Condensed (Cap 760u / Adv 496u)",
        "stem": "Bold 116u / Regular 74u · V:H 1.21",
        "character": "Tall, compressed, concrete authority. Tight vertical rhythm, flat-sided superellipse bowls, razor terminals.",
        "verdict": "Maximum visual punch per horizontal inch — ideal for stacked headlines, 9:16 Reels, and architectural date monoliths.",
        "recommended": False,
    },
    {
        "key": "displacement",
        "code": "CONCEPT B",
        "title": "DISPLACEMENT",
        "subtitle": "Experimental Editorial Grotesk (Reconstructed)",
        "family": "KHAOS Displacement",
        "bold_id": "displacement_bold",
        "reg_id": "displacement_regular",
        "bold_file": "KHAOS-Displacement-Bold.ttf",
        "reg_file": "KHAOS-Displacement-Regular.ttf",
        "svg_sheet": "/typeface-dev/KHAOS_Vector_Outlines_Displacement.svg",
        "ratio": "0.84 Editorial (Cap 740u / Adv 708u)",
        "stem": "Bold 120u / Regular 74u · V:H 1.22",
        "character": "Reconstructed rather than damaged. Detached cantilevered K arm, elevated right-detached H bar, offset left-pillar A, gravity-shifted O counter.",
        "verdict": "★ RECOMMENDED FLAGSHIP — Most distinctive, proprietary, and ownable across both monumental posters and refined print publications without relying on any decorative effects.",
        "recommended": True,
    },
    {
        "key": "frequency",
        "code": "CONCEPT C",
        "title": "FREQUENCY",
        "subtitle": "Wide Geometric Contemporary Display",
        "family": "KHAOS Frequency",
        "bold_id": "frequency_bold",
        "reg_id": "frequency_regular",
        "bold_file": "KHAOS-Frequency-Bold.ttf",
        "reg_file": "KHAOS-Frequency-Regular.ttf",
        "svg_sheet": "/typeface-dev/KHAOS_Vector_Outlines_Frequency.svg",
        "ratio": "1.22 Extended (Cap 670u / Adv 912u)",
        "stem": "Bold 122u / Regular 76u · V:H 1.20",
        "character": "Wide horizontal tension, sleek mechanical superellipse curves, angular diagonal sweeps, and authoritative architectural poise.",
        "verdict": "Unmistakable European record-label sophistication — excels on horizontal banners, vinyl sleeves, mastheads, and date lockups.",
        "recommended": False,
    },
]

def generate_assets():
    wordmarks_out = {}
    studies_out = {}
    for c_key, specs in WORDMARK_SPECS.items():
        wordmarks_out[c_key] = []
        for s in specs:
            cfg = CFG_MAP[s["cfg_id"]]
            spec_copy = dict(s)
            if "dual_cfg_id" in s:
                spec_copy["dual_cfg"] = CFG_MAP[s["dual_cfg_id"]]
            svg = build_wordmark_svg(cfg, spec_copy)
            fname = f"khaos_{c_key}_{s['code'].lower().replace('-', '_')}.svg"
            fpath = os.path.join(WM_DIR, fname)
            with open(fpath, "w", encoding="utf-8") as f:
                f.write(svg)
            wordmarks_out[c_key].append({
                "code": s["code"],
                "title": s["title"],
                "note": s["note"],
                "url": f"/typeface-dev/wordmarks/{fname}",
                "svg": svg,
            })

        studies_out[c_key] = []
        for ch in ["K", "H", "A", "O", "S"]:
            svg = build_glyph_study_svg(c_key, ch)
            fname = f"study_{c_key}_{ch}.svg"
            fpath = os.path.join(STUDY_DIR, fname)
            with open(fpath, "w", encoding="utf-8") as f:
                f.write(svg)
            tag, desc = GLYPH_ANATOMY_NOTES[c_key][ch]
            studies_out[c_key].append({
                "char": ch,
                "tag": tag,
                "desc": desc,
                "url": f"/typeface-dev/studies/{fname}",
                "svg": svg,
            })

    return wordmarks_out, studies_out


# =============================================================================
# 5. BUILD MUSEUM-GRADE B&W TYPOGRAPHIC COMPARISON BOARD (HTML/CSS/JS)
# =============================================================================

TYPEFACE_DEV_CSS = r'''
    /* ================= KHAOS CUSTOM TYPEFACE DEVELOPMENT BOARD ================= */
    @font-face { font-family: 'KHAOS Monolith Grotesk'; font-weight: 700; font-style: normal; src: url('/fonts/KHAOS-MonolithGrotesk-Bold.ttf') format('truetype'); }
    @font-face { font-family: 'KHAOS Monolith Grotesk'; font-weight: 400; font-style: normal; src: url('/fonts/KHAOS-MonolithGrotesk-Regular.ttf') format('truetype'); }
    @font-face { font-family: 'KHAOS Displacement'; font-weight: 700; font-style: normal; src: url('/fonts/KHAOS-Displacement-Bold.ttf') format('truetype'); }
    @font-face { font-family: 'KHAOS Displacement'; font-weight: 400; font-style: normal; src: url('/fonts/KHAOS-Displacement-Regular.ttf') format('truetype'); }
    @font-face { font-family: 'KHAOS Frequency'; font-weight: 700; font-style: normal; src: url('/fonts/KHAOS-Frequency-Bold.ttf') format('truetype'); }
    @font-face { font-family: 'KHAOS Frequency'; font-weight: 400; font-style: normal; src: url('/fonts/KHAOS-Frequency-Regular.ttf') format('truetype'); }

    .td-root {
      --td-bg: #050505;
      --td-panel: #0B0B0B;
      --td-surface: #111111;
      --td-ink: #F3F1EC;
      --td-muted: #8E8D89;
      --td-rule: #242424;
      --td-rule-strong: #F3F1EC;
      --td-inv-bg: #EFECE6;
      --td-inv-ink: #070707;
      background: var(--td-bg);
      color: var(--td-ink);
      border: 1px solid var(--td-rule);
      padding: 36px 32px 56px;
      transition: background 0.2s ease, color 0.2s ease;
    }
    .td-root.td-paper {
      --td-bg: #EFECE6;
      --td-panel: #E7E3DA;
      --td-surface: #F6F4EF;
      --td-ink: #080808;
      --td-muted: #585651;
      --td-rule: #C7C2B6;
      --td-rule-strong: #080808;
      --td-inv-bg: #060606;
      --td-inv-ink: #F3F1EC;
    }

    .td-topbar {
      display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 20px;
      padding-bottom: 24px; border-bottom: 2px solid var(--td-rule-strong); margin-bottom: 32px;
    }
    .td-kicker {
      font-family: 'JetBrains Mono', monospace; font-size: 11px; letter-spacing: 0.22em;
      text-transform: uppercase; color: var(--td-muted); margin-bottom: 8px;
    }
    .td-hero-title {
      font-family: 'KHAOS Displacement', sans-serif; font-weight: 700;
      font-size: clamp(28px, 4.2vw, 54px); line-height: 0.96; letter-spacing: 0.02em;
      margin: 0; color: var(--td-ink);
    }
    .td-hero-sub {
      font-family: 'Inter', sans-serif; font-size: 13.5px; line-height: 1.55;
      color: var(--td-muted); max-width: 720px; margin-top: 10px;
    }
    .td-controls {
      display: flex; flex-wrap: wrap; gap: 8px; align-items: center;
    }
    .td-btn {
      font-family: 'JetBrains Mono', monospace; font-size: 11px; letter-spacing: 0.08em;
      text-transform: uppercase; padding: 8px 13px; cursor: pointer;
      background: transparent; color: var(--td-ink); border: 1px solid var(--td-rule);
      text-decoration: none; display: inline-flex; align-items: center; gap: 6px;
      transition: background 0.14s, color 0.14s, border-color 0.14s;
    }
    .td-btn:hover { border-color: var(--td-ink); }
    .td-btn.active {
      background: var(--td-ink); color: var(--td-bg); border-color: var(--td-ink); font-weight: 700;
    }

    .td-subnav {
      display: flex; flex-wrap: wrap; gap: 6px; padding-bottom: 18px;
      border-bottom: 1px solid var(--td-rule); margin-bottom: 36px;
    }

    .td-sec-head {
      display: flex; flex-wrap: wrap; justify-content: space-between; align-items: baseline; gap: 14px;
      border-top: 2px solid var(--td-rule-strong); padding-top: 16px; margin: 48px 0 22px;
    }
    .td-sec-head:first-of-type { margin-top: 0; }
    .td-sec-num {
      font-family: 'JetBrains Mono', monospace; font-size: 11px; letter-spacing: 0.2em;
      color: var(--td-muted); text-transform: uppercase;
    }
    .td-sec-title {
      font-family: 'Inter', sans-serif; font-weight: 800; font-size: 20px;
      letter-spacing: 0.04em; text-transform: uppercase; margin: 2px 0 0; color: var(--td-ink);
    }
    .td-sec-desc {
      font-family: 'Inter', sans-serif; font-size: 13px; color: var(--td-muted); max-width: 780px; margin-top: 4px;
    }

    /* 1. SIDE-BY-SIDE 3-CONCEPT SPECIMEN COMPARISON */
    .td-three-col {
      display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 18px;
    }
    @media (max-width: 1080px) { .td-three-col { grid-template-columns: 1fr; } }

    .td-concept-card {
      background: var(--td-panel); border: 1px solid var(--td-rule);
      padding: 24px 22px; display: flex; flex-direction: column; gap: 16px;
    }
    .td-concept-card.is-rec { border: 2px solid var(--td-rule-strong); }
    .td-c-top { display: flex; justify-content: space-between; align-items: flex-start; gap: 10px; }
    .td-badge {
      font-family: 'JetBrains Mono', monospace; font-size: 10px; letter-spacing: 0.14em;
      text-transform: uppercase; padding: 3px 7px; border: 1px solid var(--td-rule); color: var(--td-muted);
    }
    .td-badge.solid { background: var(--td-ink); color: var(--td-bg); border-color: var(--td-ink); font-weight: 700; }

    .td-big-specimen {
      padding: 26px 16px; border-top: 1px solid var(--td-rule); border-bottom: 1px solid var(--td-rule);
      background: var(--td-bg); text-align: left; overflow: hidden;
    }
    .td-big-specimen.inv { background: var(--td-inv-bg); color: var(--td-inv-ink); }
    .td-big-word {
      line-height: 0.96; overflow-wrap: break-word;
    }
    .td-spec-table { display: grid; gap: 6px; font-size: 12px; }
    .td-spec-row { display: flex; justify-content: space-between; gap: 10px; border-bottom: 1px dotted var(--td-rule); padding-bottom: 5px; }
    .td-spec-k { font-family: 'JetBrains Mono', monospace; font-size: 10px; color: var(--td-muted); text-transform: uppercase; }
    .td-spec-v { font-family: 'Inter', sans-serif; font-size: 12px; text-align: right; color: var(--td-ink); }
    .td-dl-group { display: flex; flex-wrap: wrap; gap: 6px; margin-top: auto; padding-top: 10px; }

    /* 2. 30 KHAOS SIGNATURE WORDMARKS */
    .td-wm-grid {
      display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px;
    }
    @media (max-width: 860px) { .td-wm-grid { grid-template-columns: 1fr; } }
    .td-wm-card {
      background: var(--td-panel); border: 1px solid var(--td-rule);
      display: flex; flex-direction: column;
    }
    .td-wm-stage {
      height: 148px; padding: 22px 24px; display: flex; align-items: center; justify-content: center;
      background: var(--td-bg); color: var(--td-ink); border-bottom: 1px solid var(--td-rule);
      cursor: pointer;
    }
    .td-wm-stage.alt-inv { background: var(--td-inv-bg); color: var(--td-inv-ink); }
    .td-wm-stage svg { max-width: 100%; max-height: 100%; width: auto; height: auto; display: block; }
    .td-wm-meta {
      padding: 12px 14px; display: flex; justify-content: space-between; align-items: center; gap: 10px;
    }
    .td-wm-title { font-family: 'JetBrains Mono', monospace; font-size: 11px; font-weight: 700; color: var(--td-ink); }
    .td-wm-note { font-family: 'Inter', sans-serif; font-size: 11.5px; color: var(--td-muted); margin-top: 3px; line-height: 1.4; }

    /* 3. INDIVIDUAL K H A O S ANATOMY STUDIES */
    .td-study-grid {
      display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 12px;
    }
    @media (max-width: 1100px) { .td-study-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
    @media (max-width: 680px) { .td-study-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
    .td-study-card {
      background: var(--td-panel); border: 1px solid var(--td-rule); display: flex; flex-direction: column;
    }
    .td-study-canvas {
      aspect-ratio: 1 / 1.05; padding: 10px; display: flex; align-items: center; justify-content: center;
      background: var(--td-bg); color: var(--td-ink); border-bottom: 1px solid var(--td-rule);
    }
    .td-study-canvas svg { width: 100%; height: 100%; display: block; }
    .td-study-info { padding: 11px 12px; font-size: 11.5px; color: var(--td-muted); line-height: 1.42; }
    .td-study-info strong { display: block; font-family: 'JetBrains Mono', monospace; font-size: 10.5px; color: var(--td-ink); margin-bottom: 4px; }

    /* 4. FULL GLYPH EXPLORATION & SPACING / WEIGHT LAB */
    .td-tester-bar {
      display: grid; grid-template-columns: 1fr auto auto; gap: 14px; align-items: end;
      background: var(--td-panel); border: 1px solid var(--td-rule); padding: 16px 18px; margin-bottom: 18px;
    }
    @media (max-width: 900px) { .td-tester-bar { grid-template-columns: 1fr; } }
    .td-input {
      width: 100%; background: var(--td-bg); color: var(--td-ink); border: 1px solid var(--td-rule);
      padding: 10px 14px; font-family: 'JetBrains Mono', monospace; font-size: 13px; letter-spacing: 0.04em;
    }
    .td-glyph-specimen-block {
      background: var(--td-panel); border: 1px solid var(--td-rule); padding: 24px; margin-bottom: 20px;
    }
    .td-glyph-matrix {
      display: grid; grid-template-columns: repeat(auto-fill, minmax(60px, 1fr)); gap: 4px; margin-top: 14px;
    }
    .td-gcell {
      aspect-ratio: 1 / 1; background: var(--td-bg); border: 1px solid var(--td-rule);
      display: flex; flex-direction: column; align-items: center; justify-content: center; position: relative;
    }
    .td-gcell-ch { font-size: 28px; line-height: 1; color: var(--td-ink); }
    .td-gcell-code { position: absolute; bottom: 3px; right: 5px; font-family: 'JetBrains Mono', monospace; font-size: 8px; color: var(--td-muted); }

    .td-track-stack { display: grid; gap: 12px; margin-top: 18px; }
    .td-track-row {
      background: var(--td-bg); border: 1px solid var(--td-rule); padding: 14px 18px;
      display: grid; grid-template-columns: 160px 1fr; gap: 14px; align-items: center;
    }
    @media (max-width: 720px) { .td-track-row { grid-template-columns: 1fr; } }

    /* 5. REAL APPLICATION STRESS TESTS + 9 PURE-TYPOGRAPHY POSTER MOCKUPS */
    .td-stress-grid { display: grid; gap: 12px; margin-bottom: 32px; }
    .td-stress-row {
      display: grid; grid-template-columns: 160px repeat(3, minmax(0, 1fr)); gap: 12px;
      border-bottom: 1px solid var(--td-rule); padding-bottom: 14px; align-items: baseline;
    }
    @media (max-width: 1080px) { .td-stress-row { grid-template-columns: 1fr; } }

    .td-poster-row-head {
      font-family: 'JetBrains Mono', monospace; font-size: 11px; letter-spacing: 0.16em;
      text-transform: uppercase; color: var(--td-muted); margin: 28px 0 12px;
      display: flex; justify-content: space-between; align-items: center;
    }
    .td-poster-card {
      aspect-ratio: 4 / 5; border: 1px solid var(--td-rule); padding: 26px 24px;
      display: flex; flex-direction: column; justify-content: space-between; overflow: hidden;
      position: relative;
    }
    .td-poster-card.dark { background: #050505; color: #F4F2ED; }
    .td-poster-card.light { background: #EFECE6; color: #080808; }
    .td-p-meta {
      display: flex; justify-content: space-between; align-items: center;
      font-family: 'JetBrains Mono', monospace; font-size: 9.5px; letter-spacing: 0.16em;
      text-transform: uppercase; opacity: 0.65;
    }
    .td-p-rule { height: 1px; background: currentColor; opacity: 0.22; width: 100%; }
    .td-p-rule-heavy { height: 2.5px; background: currentColor; width: 100%; }

    /* 6. COMPLETE TYPOGRAPHIC SYSTEM SPECIFICATION */
    .td-sys-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px; }
    @media (max-width: 920px) { .td-sys-grid { grid-template-columns: 1fr; } }
    .td-sys-box {
      background: var(--td-panel); border: 1px solid var(--td-rule); padding: 22px 24px;
    }
    .td-sys-box h4 {
      font-family: 'JetBrains Mono', monospace; font-size: 11px; letter-spacing: 0.16em;
      text-transform: uppercase; color: var(--td-muted); margin: 0 0 12px;
      padding-bottom: 8px; border-bottom: 1px solid var(--td-rule);
    }
    .td-sys-table { width: 100%; border-collapse: collapse; font-size: 12px; }
    .td-sys-table th, .td-sys-table td {
      text-align: left; padding: 8px 6px; border-bottom: 1px solid var(--td-rule); vertical-align: top;
    }
    .td-sys-table th { font-family: 'JetBrains Mono', monospace; font-size: 10px; color: var(--td-muted); text-transform: uppercase; }
    .td-crop-demo {
      display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 14px;
    }
    .td-crop-box {
      height: 150px; border: 1px solid var(--td-rule); overflow: hidden; position: relative;
      background: var(--td-bg); padding: 12px;
    }
'''

TYPEFACE_DEV_HTML_BODY = r'''
<div class="td-root" id="khaos-typeface-dev-root">
  <!-- MASTHEAD -->
  <div class="td-topbar">
    <div>
      <div class="td-kicker">KHAOS TYPE FOUNDRY // PROPRIETARY TYPEFACE DEVELOPMENT · MAURITIUS</div>
      <h2 class="td-hero-title">KHAOS CUSTOM TYPEFACE LAB</h2>
      <p class="td-hero-sub">
        Three original, compiled &amp; Chrome-validated TrueType (<code>.ttf</code>) typeface concepts — each engineered in <strong>Display Bold + Display Regular</strong> with smooth quadratic Bézier curves, editable vector <code>.SVG</code> outlines, <strong>30 bespoke KHAOS wordmark variations</strong>, and <strong>15 K·H·A·O·S anatomical studies</strong>. Pure high-contrast typography — zero glitch effects, zero decorative chrome.
      </p>
    </div>
    <div class="td-controls">
      <button type="button" class="td-btn active" id="td-mode-obsidian">■ OBSIDIAN BLACK</button>
      <button type="button" class="td-btn" id="td-mode-paper">□ OFF-WHITE PAPER</button>
      <button type="button" class="td-btn active" id="td-wt-bold">DISPLAY BOLD</button>
      <button type="button" class="td-btn" id="td-wt-reg">DISPLAY REGULAR</button>
    </div>
  </div>

  <!-- QUICK ANCHOR JUMP BAR -->
  <div class="td-subnav">
    <a class="td-btn" href="#td-sec-concepts">01 · Three Concepts (A / B / C)</a>
    <a class="td-btn" href="#td-sec-wordmarks">02 · 30 KHAOS Wordmarks</a>
    <a class="td-btn" href="#td-sec-anatomy">03 · K·H·A·O·S Glyph Anatomy</a>
    <a class="td-btn" href="#td-sec-glyphs">04 · Full Alphabet, Spacing &amp; Weights</a>
    <a class="td-btn" href="#td-sec-apps">05 · Real Applications &amp; 9 Posters</a>
    <a class="td-btn" href="#td-sec-system">06 · Complete Typographic System</a>
  </div>

  <!-- SECTION 01: SIDE-BY-SIDE THREE TYPEFACE CONCEPTS -->
  <div class="td-sec-head" id="td-sec-concepts">
    <div>
      <div class="td-sec-num">SECTION 01 // SIDE-BY-SIDE DIRECTION COMPARISON</div>
      <h3 class="td-sec-title">THREE PROPRIETARY TYPEFACE CONCEPTS (REAL COMPILED .TTF + EDITABLE .SVG)</h3>
      <p class="td-sec-desc">Inspect all three concepts directly side by side on black and off-white surfaces. Every specimen below renders live from its compiled, OTS-validated <code>.ttf</code> binary (58 glyphs: A–Z, É, 0–9, punctuation).</p>
    </div>
    <span class="td-badge solid">6 VALIDATED .TTF BINARIES</span>
  </div>
  <div class="td-three-col" id="td-concepts-grid"></div>

  <!-- SECTION 02: 30 BESPOKE KHAOS SIGNATURE WORDMARKS -->
  <div class="td-sec-head" id="td-sec-wordmarks">
    <div>
      <div class="td-sec-num">SECTION 02 // SIGNATURE KHAOS WORDMARK EXPLORATION</div>
      <h3 class="td-sec-title">30 KHAOS WORDMARK VARIATIONS (10 PER CONCEPT)</h3>
      <p class="td-sec-desc">Systematic exploration of K diagonal junctions, H crossbar elevation &amp; splits, A open apex &amp; pillar geometry, O circular/squared/interrupted rings, and S angular/stepped transitions. Every card is an editable pure-vector <code>.SVG</code> — click any card to invert polarity or download.</p>
    </div>
    <div class="td-controls">
      <button type="button" class="td-btn active" data-td-wm-filter="monolith">A · MONOLITH (10)</button>
      <button type="button" class="td-btn" data-td-wm-filter="displacement">B · DISPLACEMENT (10)</button>
      <button type="button" class="td-btn" data-td-wm-filter="frequency">C · FREQUENCY (10)</button>
      <button type="button" class="td-btn" data-td-wm-filter="all">ALL 30</button>
    </div>
  </div>
  <div class="td-wm-grid" id="td-wordmarks-grid"></div>

  <!-- SECTION 03: INDIVIDUAL K, H, A, O, S ANATOMICAL STUDIES -->
  <div class="td-sec-head" id="td-sec-anatomy">
    <div>
      <div class="td-sec-num">SECTION 03 // INDIVIDUAL SIGNATURE LETTER STUDIES</div>
      <h3 class="td-sec-title">K · H · A · O · S ANATOMICAL BLUEPRINTS (EXACT COMPILED METRICS)</h3>
      <p class="td-sec-desc">Generated directly from the TrueType Bézier coordinates showing Cap Height, Baseline (0u), Overshoot, Advance Width, Left/Right Side Bearings (LSB/RSB), and vertical-to-horizontal stroke ratios.</p>
    </div>
    <div class="td-controls">
      <button type="button" class="td-btn" data-td-study-concept="monolith">A · MONOLITH</button>
      <button type="button" class="td-btn active" data-td-study-concept="displacement">B · DISPLACEMENT ★</button>
      <button type="button" class="td-btn" data-td-study-concept="frequency">C · FREQUENCY</button>
    </div>
  </div>
  <div class="td-study-grid" id="td-studies-grid"></div>

  <!-- SECTION 04: FULL GLYPH EXPLORATION BOARD (A-Z, 0-9, PUNCTUATION, SPACING, WEIGHTS) -->
  <div class="td-sec-head" id="td-sec-glyphs">
    <div>
      <div class="td-sec-num">SECTION 04 // GLYPH EXPLORATION BOARD</div>
      <h3 class="td-sec-title">LIVE SPECIMEN, FULL CHARACTER MAP, TIGHT/LOOSE SPACING &amp; WEIGHT STACK</h3>
      <p class="td-sec-desc">Type any phrase to stress-test all three concepts simultaneously, inspect the complete A–Z, 0–9, and punctuation inventory, and compare tight vs. wide tracking and Display Bold vs. Display Regular.</p>
    </div>
    <div class="td-controls">
      <button type="button" class="td-btn" data-td-glyph-concept="monolith">A · MONOLITH</button>
      <button type="button" class="td-btn active" data-td-glyph-concept="displacement">B · DISPLACEMENT ★</button>
      <button type="button" class="td-btn" data-td-glyph-concept="frequency">C · FREQUENCY</button>
    </div>
  </div>

  <div class="td-tester-bar">
    <div>
      <div class="td-kicker" style="margin-bottom:6px;">LIVE TYPE TESTER (ALL 3 CONCEPTS SIMULTANEOUSLY)</div>
      <input type="text" class="td-input" id="td-live-input" value="KHAOS · TRANSMISSION 01 · 12.03.27 · WE DO NOT CONFORM.">
    </div>
    <div>
      <div class="td-kicker" style="margin-bottom:6px;">SIZE: <span id="td-live-size-lbl">64px</span></div>
      <input type="range" id="td-live-size" min="24" max="120" value="64" style="width:150px;">
    </div>
    <div style="display:flex; gap:6px; flex-wrap:wrap;">
      <button type="button" class="td-btn" data-td-preset="KHAOS">KHAOS</button>
      <button type="button" class="td-btn" data-td-preset="TRANSMISSION 01">TRANSMISSION 01</button>
      <button type="button" class="td-btn" data-td-preset="12.03.27">12.03.27</button>
      <button type="button" class="td-btn" data-td-preset="A NEW FREQUENCY.">A NEW FREQUENCY</button>
      <button type="button" class="td-btn" data-td-preset="WE DO NOT CONFORM.">WE DO NOT CONFORM</button>
    </div>
  </div>
  <div id="td-live-stack" style="display:grid; gap:12px; margin-bottom:24px;"></div>
  <div id="td-glyph-board-mount"></div>

  <!-- SECTION 05: REAL APPLICATION STRESS TESTS & 9 PURE-TYPOGRAPHY POSTER MOCKUPS -->
  <div class="td-sec-head" id="td-sec-apps">
    <div>
      <div class="td-sec-num">SECTION 05 // REAL APPLICATION TESTS &amp; PURE-TYPE POSTERS</div>
      <h3 class="td-sec-title">MONUMENTAL HEADLINE SCALE &amp; SMALL EDITORIAL SIZE — SIDE BY SIDE</h3>
      <p class="td-sec-desc">Testing every mandatory campaign headline (<code>KHAOS</code>, <code>TRANSMISSION 01</code>, <code>12.03.27</code>, <code>THE LINEUP.</code>, <code>A NEW FREQUENCY.</code>, <code>WE DO NOT CONFORM.</code>, and full artist billing) across 9 pure-typographic 4:5 posters with zero decorative chrome.</p>
    </div>
    <div class="td-controls">
      <button type="button" class="td-btn active" id="td-roster-brief">BRIEF ROSTER (CLAIR / KALT / ANIMA…)</button>
      <button type="button" class="td-btn" id="td-roster-t01">LOCKED T01 (6 ACTS · 10 ARTISTS)</button>
    </div>
  </div>
  <div class="td-stress-grid" id="td-stress-mount"></div>
  <div id="td-posters-mount"></div>

  <!-- SECTION 06: COMPLETE TYPOGRAPHIC SYSTEM SPECIFICATION -->
  <div class="td-sec-head" id="td-sec-system">
    <div>
      <div class="td-sec-num">SECTION 06 // COMPLETE TYPOGRAPHIC SYSTEM RECOMMENDATION</div>
      <h3 class="td-sec-title">PROPOSED PROPRIETARY SYSTEM: CONCEPT B — KHAOS DISPLACEMENT</h3>
      <p class="td-sec-desc">Why Concept B wins as KHAOS's core proprietary identity (with Concept A Monolith available as an alternate tall-poster companion) — complete font stack, spacing/kerning architecture, line-height scale, casing discipline, and cropping/overlap rules.</p>
    </div>
    <span class="td-badge solid">MAX 3 TYPEFACES TOTAL</span>
  </div>

  <div class="td-sys-grid">
    <div class="td-sys-box">
      <h4>01 // STRICT 3-TYPEFACE ARCHITECTURE</h4>
      <table class="td-sys-table">
        <thead><tr><th>Role</th><th>Typeface</th><th>Weight / Tracking</th></tr></thead>
        <tbody>
          <tr>
            <td><strong>Primary Display</strong></td>
            <td><span style="font-family:'KHAOS Displacement',sans-serif; font-weight:700; font-size:18px;">KHAOS DISPLACEMENT</span><br><span style="color:var(--td-muted); font-size:11px;">Owned <code>KHAOS-Displacement-Bold.ttf</code></span></td>
            <td><code>700 Bold</code><br><code>-0.02em to +0.04em</code></td>
          </tr>
          <tr>
            <td><strong>Secondary Display</strong></td>
            <td><span style="font-family:'KHAOS Displacement',sans-serif; font-weight:400; font-size:18px;">KHAOS DISPLACEMENT REG</span><br><span style="color:var(--td-muted); font-size:11px;">Owned <code>KHAOS-Displacement-Regular.ttf</code></span></td>
            <td><code>400 Regular</code><br><code>+0.02em to +0.08em</code></td>
          </tr>
          <tr>
            <td><strong>Supporting Editorial</strong></td>
            <td><span style="font-family:'Inter',sans-serif; font-weight:400; font-size:15px;">Inter (Light 300 / Medium 500)</span><br><span style="color:var(--td-muted); font-size:11px;">Practical guides, dancefloor code, body copy</span></td>
            <td><code>300 / 500</code><br><code>0em to +0.02em</code></td>
          </tr>
          <tr>
            <td><strong>Technical Metadata</strong></td>
            <td><span style="font-family:'JetBrains Mono',monospace; font-size:13px;">JETBRAINS MONO 400/500</span><br><span style="color:var(--td-muted); font-size:11px;">Coordinates, timestamps, catalog codes, rules</span></td>
            <td><code>400 / 500</code><br><code>+0.12em to +0.18em</code></td>
          </tr>
        </tbody>
      </table>
      <p style="font-size:12px; color:var(--td-muted); margin-top:12px; line-height:1.5;">
        <strong>Why Displacement over Monolith/Frequency?</strong> Monolith is powerful at vertical scale but visually closer to existing Swiss condensed grotesks (Druk / Helvetica Compressed). Frequency excels horizontally but strains in narrow mobile columns. <strong>KHAOS Displacement</strong> encodes KHAOS's philosophy directly into its structural anatomy (detached K cantilever, elevated detached H bar, asymmetric left-pillar A, gravity-shifted O) — unmistakable at 12px or 300px without ever needing chrome textures.
      </p>
    </div>

    <div class="td-sys-box">
      <h4>02 // KERNING, TRACKING &amp; LINE-HEIGHT SCALE</h4>
      <table class="td-sys-table">
        <thead><tr><th>Scale Tier</th><th>Size (1080px)</th><th>Line-Height</th><th>Tracking</th></tr></thead>
        <tbody>
          <tr><td><strong>Monumental Hero</strong> (KHAOS, 12.03.27)</td><td><code>140–260px</code></td><td><code>0.86–0.92</code></td><td><code>-0.02em</code></td></tr>
          <tr><td><strong>Poster Headline</strong> (THE LINEUP, ETHOS)</td><td><code>72–130px</code></td><td><code>0.94–1.00</code></td><td><code>0.00em</code></td></tr>
          <tr><td><strong>Artist Billing</strong> (Lineup Names)</td><td><code>42–68px</code></td><td><code>1.06–1.12</code></td><td><code>+0.02em</code></td></tr>
          <tr><td><strong>Editorial Subhead</strong> (Display Regular)</td><td><code>28–44px</code></td><td><code>1.12–1.18</code></td><td><code>+0.06em</code></td></tr>
          <tr><td><strong>Body / Information</strong> (Inter 400)</td><td><code>24–32px</code></td><td><code>1.38–1.48</code></td><td><code>0.00em</code></td></tr>
          <tr><td><strong>Metadata / Rail</strong> (JetBrains Mono)</td><td><code>14–20px</code></td><td><code>1.30–1.40</code></td><td><code>+0.16em</code></td></tr>
        </tbody>
      </table>
      <div style="margin-top:12px; font-size:12px; color:var(--td-muted); line-height:1.55;">
        <strong>Optical Kerning Pairs (Manual Tightening):</strong> <code>KA (-25u)</code>, <code>AO (-20u)</code>, <code>AT (-30u)</code>, <code>LT (-35u)</code>, <code>VA (-32u)</code>, <code>12 (-18u)</code>, <code>.0 (-20u)</code>.<br>
        <strong>Casing Discipline:</strong> <code>KHAOS Displacement</code> is strictly <strong>ALL-CAPS ONLY</strong> (display authority). Supporting body copy (<code>Inter</code>) uses <strong>Sentence case</strong> for legibility in guides &amp; captions. <code>JetBrains Mono</code> metadata is strictly <strong>UPPERCASE</strong>.
      </div>
    </div>

    <div class="td-sys-box" style="grid-column: 1 / -1;">
      <h4>03 // CROPPING, OVERLAPPING &amp; TECHNICAL PRODUCTION RULES</h4>
      <div class="td-three-col" style="gap:14px;">
        <div>
          <strong style="font-family:'JetBrains Mono',monospace; font-size:11px; display:block; margin-bottom:6px;">RULE A · INTENTIONAL EDGE CROPPING</strong>
          <p style="font-size:12px; color:var(--td-muted); line-height:1.5; margin:0 0 10px;">Never crop more than <strong>18%</strong> of a signature letter's outer stem (`K`, `A`, `O`, `S`). Always keep at least one full structural signature (the detached `H` gap or cantilevered `K` leg) completely unobstructed inside the safe zone.</p>
          <div class="td-crop-box">
            <div style="font-family:'KHAOS Displacement',sans-serif; font-weight:700; font-size:108px; line-height:0.84; letter-spacing:-0.02em; margin-left:-18px; white-space:nowrap;">KHAOS</div>
            <div style="font-family:'JetBrains Mono',monospace; font-size:9.5px; letter-spacing:0.16em; margin-top:10px; opacity:0.65;">SAFE 12% LEFT BLEED · ANATOMY INTACT</div>
          </div>
        </div>
        <div>
          <strong style="font-family:'JetBrains Mono',monospace; font-size:11px; display:block; margin-bottom:6px;">RULE B · LAYERED SCALE OVERLAP</strong>
          <p style="font-size:12px; color:var(--td-muted); line-height:1.5; margin:0 0 10px;">Overlap is permitted only between <strong>contrasting scale tiers (≥ 4:1 ratio)</strong> or <strong>Bold vs. Regular</strong> weights — e.g. 220px Display Regular background numerals (`12.03`) crossed by crisp 16px Mono metadata, never two equal-weight headlines colliding.</p>
          <div class="td-crop-box" style="display:flex; align-items:center;">
            <div style="font-family:'KHAOS Displacement',sans-serif; font-weight:400; font-size:112px; line-height:0.85; opacity:0.20; position:absolute; left:10px; top:16px; white-space:nowrap;">12.03</div>
            <div style="position:relative; z-index:2;">
              <div style="font-family:'KHAOS Displacement',sans-serif; font-weight:700; font-size:28px; line-height:1.05;">TRANSMISSION 01</div>
              <div style="font-family:'JetBrains Mono',monospace; font-size:10px; letter-spacing:0.16em; margin-top:6px;">WOLMAR · MAURITIUS · 22:00</div>
            </div>
          </div>
        </div>
        <div>
          <strong style="font-family:'JetBrains Mono',monospace; font-size:11px; display:block; margin-bottom:6px;">RULE C · TECHNICAL HONESTY &amp; NEXT OTF MILESTONE</strong>
          <p style="font-size:12px; color:var(--td-muted); line-height:1.5; margin:0 0 10px;">
            <strong>Verified Today:</strong> All 6 <code>.ttf</code> files above are real, compiled TrueType binaries (1000 UPM, real quadratic Bézier curves, consistent cap/baseline/side-bearings) validated live in Chrome's OpenType Sanitizer (OTS), accompanied by editable vector <code>.SVG</code> sheets.<br>
            <strong>Road to Commercial OTF v1.0:</strong> Add full lowercase <code>a–z</code>, extended diacritics, OpenType <code>GPOS</code> kerning table, and optical hinting in Glyphs / RoboFont once the winning concept (A, B, or C) is locked.
          </p>
        </div>
      </div>
    </div>
  </div>
</div>
'''

TYPEFACE_DEV_JS_TEMPLATE = r'''
  (function initKhaosTypefaceDev() {
    const TD_CONCEPTS = __TD_CONCEPTS_JSON__;
    const TD_WORDMARKS = __TD_WORDMARKS_JSON__;
    const TD_STUDIES = __TD_STUDIES_JSON__;

    const root = document.getElementById('khaos-typeface-dev-root');
    if (!root) return;

    const tdState = {
      surface: 'obsidian',   // 'obsidian' | 'paper'
      weight: 700,           // 700 | 400
      wmFilter: 'monolith',
      studyConcept: 'displacement',
      glyphConcept: 'displacement',
      roster: 'brief',       // 'brief' | 't01'
    };

    const ROSTERS = {
      brief: [
        'CLAIR', 'KALT', 'ANIMA', 'AXEL', 'NVRMND'
      ],
      t01: [
        'ANNOYING PROPHET B2B ACCENT AIGU',
        'MUTECELL B2B AL [X]',
        'LUCCA B2B DOKUS',
        'FRAKTAL',
        'BLINDED MIRROR',
        'DAKATZ B2B MATTÉO'
      ]
    };

    const escHtml = (s) => String(s || '').replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
    const activeFontId = (c) => (tdState.weight === 700 ? c.bold_id : c.reg_id);

    function renderConcepts() {
      const el = document.getElementById('td-concepts-grid');
      if (!el) return;
      const wtLabel = tdState.weight === 700 ? 'DISPLAY BOLD (700)' : 'DISPLAY REGULAR (400)';
      el.innerHTML = TD_CONCEPTS.map((c) => {
        const sizeK = c.key === 'monolith' ? 'clamp(58px, 6.2vw, 88px)' : (c.key === 'displacement' ? 'clamp(44px, 4.6vw, 66px)' : 'clamp(34px, 3.6vw, 52px)');
        const sizeSub = c.key === 'monolith' ? 'clamp(22px, 2.2vw, 31px)' : (c.key === 'displacement' ? 'clamp(17px, 1.7vw, 23px)' : 'clamp(13px, 1.35vw, 18px)');
        const sizeInv = c.key === 'monolith' ? 'clamp(24px, 2.4vw, 34px)' : (c.key === 'displacement' ? 'clamp(19px, 1.9vw, 25px)' : 'clamp(14px, 1.45vw, 19px)');
        return `
          <article class="td-concept-card ${c.recommended ? 'is-rec' : ''}">
            <div class="td-c-top">
              <div>
                <div style="display:flex; gap:6px; flex-wrap:wrap; margin-bottom:6px;">
                  <span class="td-badge solid">${c.code}</span>
                  ${c.recommended ? '<span class="td-badge">★ RECOMMENDED SYSTEM</span>' : '<span class="td-badge">COMPILED .TTF</span>'}
                </div>
                <div style="font-family:'Inter',sans-serif; font-weight:800; font-size:20px; letter-spacing:0.04em;">${c.title}</div>
                <div style="font-family:'JetBrains Mono',monospace; font-size:10.5px; color:var(--td-muted); margin-top:2px;">${c.subtitle}</div>
              </div>
            </div>

            <div class="td-big-specimen">
              <div style="font-family:'JetBrains Mono',monospace; font-size:9px; letter-spacing:0.18em; color:var(--td-muted); margin-bottom:8px;">${wtLabel}</div>
              <div class="td-big-word" style="font-family:'${c.family}',sans-serif; font-weight:${tdState.weight}; font-size:${sizeK};">KHAOS</div>
              <div class="td-big-word" style="font-family:'${c.family}',sans-serif; font-weight:${tdState.weight}; font-size:${sizeSub}; margin-top:10px; opacity:0.86;">TRANSMISSION 01 · 12.03.27</div>
            </div>

            <div class="td-big-specimen inv" style="padding:16px;">
              <div class="td-big-word" style="font-family:'${c.family}',sans-serif; font-weight:${tdState.weight}; font-size:${sizeInv};">WE DO NOT CONFORM.</div>
            </div>

            <div class="td-spec-table">
              <div class="td-spec-row"><span class="td-spec-k">Proportion</span><span class="td-spec-v">${c.ratio}</span></div>
              <div class="td-spec-row"><span class="td-spec-k">Stroke Weight</span><span class="td-spec-v">${c.stem}</span></div>
              <div class="td-spec-row"><span class="td-spec-k">DNA</span><span class="td-spec-v" style="max-width:72%;">${c.character}</span></div>
            </div>

            <div style="font-size:11.5px; line-height:1.45; color:var(--td-muted);">${c.verdict}</div>

            <div class="td-dl-group">
              <a class="td-btn" href="/fonts/${c.bold_file}" download="${c.bold_file}">Bold .TTF ↓</a>
              <a class="td-btn" href="/fonts/${c.reg_file}" download="${c.reg_file}">Reg .TTF ↓</a>
              <a class="td-btn" href="${c.svg_sheet}" download="KHAOS_${c.title}_Outlines.svg">Vector .SVG ↓</a>
              <a class="td-btn active" href="/transmission01/overview/?font=${activeFontId(c)}" target="_blank">Use in T01 ↗</a>
            </div>
          </article>
        `;
      }).join('');
    }

    function renderWordmarks() {
      const el = document.getElementById('td-wordmarks-grid');
      if (!el) return;
      const keys = tdState.wmFilter === 'all' ? ['monolith', 'displacement', 'frequency'] : [tdState.wmFilter];
      const items = [];
      keys.forEach((k) => {
        const c = TD_CONCEPTS.find(x => x.key === k);
        (TD_WORDMARKS[k] || []).forEach((w) => items.push({ ...w, conceptTitle: c.title, conceptCode: c.code }));
      });
      el.innerHTML = items.map((w, idx) => `
        <article class="td-wm-card">
          <div class="td-wm-stage ${idx % 2 === 1 ? 'alt-inv' : ''}" title="Click to toggle black / off-white background" onclick="this.classList.toggle('alt-inv')">
            ${w.svg}
          </div>
          <div class="td-wm-meta">
            <div>
              <div class="td-wm-title">${w.code} · ${w.title} <span style="font-weight:400; opacity:0.6;">// ${w.conceptTitle}</span></div>
              <div class="td-wm-note">${w.note}</div>
            </div>
            <a class="td-btn" href="${w.url}" download="${w.code.toLowerCase()}_khaos.svg" style="flex-shrink:0;">.SVG ↓</a>
          </div>
        </article>
      `).join('');
    }

    function renderStudies() {
      const el = document.getElementById('td-studies-grid');
      if (!el) return;
      const list = TD_STUDIES[tdState.studyConcept] || [];
      el.innerHTML = list.map((s) => `
        <article class="td-study-card">
          <div class="td-study-canvas">${s.svg}</div>
          <div class="td-study-info">
            <strong>${s.char} — ${s.tag}</strong>
            ${s.desc}
            <div style="margin-top:8px;">
              <a class="td-btn" style="padding:4px 8px; font-size:9.5px;" href="${s.url}" download="KHAOS_${tdState.studyConcept}_${s.char}.svg">Blueprint .SVG ↓</a>
            </div>
          </div>
        </article>
      `).join('');
    }

    function renderLiveStack() {
      const mount = document.getElementById('td-live-stack');
      if (!mount) return;
      const text = document.getElementById('td-live-input')?.value || 'KHAOS · TRANSMISSION 01 · 12.03.27';
      const size = Number(document.getElementById('td-live-size')?.value || 64);
      const lbl = document.getElementById('td-live-size-lbl');
      if (lbl) lbl.textContent = size + 'px';

      mount.innerHTML = TD_CONCEPTS.map((c) => `
        <div style="background:var(--td-panel); border:1px solid var(--td-rule); padding:16px 20px;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
            <span class="td-kicker" style="margin:0;">${c.code} // ${c.title} · ${tdState.weight === 700 ? 'DISPLAY BOLD' : 'DISPLAY REGULAR'}</span>
            <span class="td-kicker" style="margin:0;">${c.family}</span>
          </div>
          <div style="font-family:'${c.family}',sans-serif; font-weight:${tdState.weight}; font-size:${size}px; line-height:1.02; letter-spacing:0.01em; word-break:break-word;">
            ${escHtml(text)}
          </div>
        </div>
      `).join('');
    }

    function renderGlyphBoard() {
      const mount = document.getElementById('td-glyph-board-mount');
      if (!mount) return;
      const c = TD_CONCEPTS.find(x => x.key === tdState.glyphConcept) || TD_CONCEPTS[1];
      const upper = 'ABCDEFGHIJKLMNOPQRSTUVWXYZÉ'.split('');
      const nums = '0123456789'.split('');
      const punct = '.,:;!?-–—/·&[]()+\'"#'.split('');

      const makeCells = (arr) => arr.map(ch => `
        <div class="td-gcell">
          <span class="td-gcell-ch" style="font-family:'${c.family}',sans-serif; font-weight:${tdState.weight};">${escHtml(ch)}</span>
          <span class="td-gcell-code">U+${ch.charCodeAt(0).toString(16).toUpperCase().padStart(4,'0')}</span>
        </div>
      `).join('');

      mount.innerHTML = `
        <div class="td-glyph-specimen-block">
          <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:10px; margin-bottom:14px;">
            <div>
              <span class="td-badge solid">${c.code} // ${c.title}</span>
              <span class="td-kicker" style="margin-left:10px;">COMPLETE CHARACTER INVENTORY (58 GLYPHS)</span>
            </div>
            <div style="display:flex; gap:6px;">
              <a class="td-btn" href="/fonts/${c.bold_file}" download="${c.bold_file}">Download Bold .TTF ↓</a>
              <a class="td-btn" href="/fonts/${c.reg_file}" download="${c.reg_file}">Download Regular .TTF ↓</a>
            </div>
          </div>

          <div class="td-kicker">UPPERCASE ALPHABET (A–Z + É)</div>
          <div class="td-glyph-matrix">${makeCells(upper)}</div>

          <div class="td-kicker" style="margin-top:20px;">NUMERALS (0–9) &amp; PUNCTUATION</div>
          <div class="td-glyph-matrix">${makeCells([...nums, ...punct])}</div>

          <div class="td-kicker" style="margin-top:24px;">TRACKING &amp; SPACING STUDY (TIGHT · STANDARD · LOOSE)</div>
          <div class="td-track-stack">
            <div class="td-track-row">
              <span class="td-kicker" style="margin:0;">TIGHT (-0.03em)<br>HERO / CROPPED</span>
              <div style="font-family:'${c.family}',sans-serif; font-weight:${tdState.weight}; font-size:44px; letter-spacing:-0.03em; line-height:1;">KHAOS · TRANSMISSION 01 · 12.03.27</div>
            </div>
            <div class="td-track-row">
              <span class="td-kicker" style="margin:0;">STANDARD (+0.02em)<br>EDITORIAL HEADLINE</span>
              <div style="font-family:'${c.family}',sans-serif; font-weight:${tdState.weight}; font-size:44px; letter-spacing:0.02em; line-height:1;">KHAOS · TRANSMISSION 01 · 12.03.27</div>
            </div>
            <div class="td-track-row">
              <span class="td-kicker" style="margin:0;">LOOSE (+0.16em)<br>MASTHEAD / SLEEVE</span>
              <div style="font-family:'${c.family}',sans-serif; font-weight:${tdState.weight}; font-size:36px; letter-spacing:0.16em; line-height:1.1;">KHAOS · A NEW FREQUENCY</div>
            </div>
          </div>

          <div class="td-kicker" style="margin-top:24px;">WEIGHT COMPARISON (DISPLAY BOLD 700 VS. DISPLAY REGULAR 400)</div>
          <div class="td-track-stack">
            <div class="td-track-row">
              <span class="td-kicker" style="margin:0;">DISPLAY BOLD (700)<br>${c.bold_file}</span>
              <div style="font-family:'${c.family}',sans-serif; font-weight:700; font-size:46px; line-height:1;">WE DO NOT CONFORM. — 12.03.27</div>
            </div>
            <div class="td-track-row">
              <span class="td-kicker" style="margin:0;">DISPLAY REGULAR (400)<br>${c.reg_file}</span>
              <div style="font-family:'${c.family}',sans-serif; font-weight:400; font-size:46px; line-height:1;">WE DO NOT CONFORM. — 12.03.27</div>
            </div>
          </div>
        </div>
      `;
    }

    function renderApplicationsAndPosters() {
      const stressEl = document.getElementById('td-stress-mount');
      const postersEl = document.getElementById('td-posters-mount');
      if (!stressEl || !postersEl) return;

      const rosterList = ROSTERS[tdState.roster];
      const rosterInline = rosterList.join(' / ');

      const phrases = [
        { label: 'WORDMARK', text: 'KHAOS', sz: [56, 46, 36] },
        { label: 'EVENT TITLE', text: 'TRANSMISSION 01', sz: [36, 30, 22] },
        { label: 'DATE MONOLITH', text: '12.03.27', sz: [52, 44, 34] },
        { label: 'LINEUP HEADER', text: 'THE LINEUP.', sz: [44, 36, 26] },
        { label: 'FIRST SIGNAL', text: 'A NEW FREQUENCY.', sz: [34, 28, 21] },
        { label: 'MANIFESTO', text: 'WE DO NOT CONFORM.', sz: [32, 26, 20] },
        { label: 'ARTIST BILLING', text: rosterInline, sz: [24, 20, 16] },
      ];

      stressEl.innerHTML = `
        <div class="td-stress-row" style="border-bottom:2px solid var(--td-rule-strong); padding-bottom:10px;">
          <div class="td-kicker" style="margin:0;">APPLICATION TEST</div>
          ${TD_CONCEPTS.map(c => `<div class="td-kicker" style="margin:0; color:var(--td-ink); font-weight:700;">${c.code} · ${c.title}</div>`).join('')}
        </div>
      ` + phrases.map(p => `
        <div class="td-stress-row">
          <div class="td-kicker" style="margin:0;">${p.label}</div>
          ${TD_CONCEPTS.map((c, i) => `
            <div style="font-family:'${c.family}',sans-serif; font-weight:${tdState.weight}; font-size:${p.sz[i]}px; line-height:1.06; letter-spacing:0.01em; word-break:break-word;">
              ${escHtml(p.text)}
            </div>
          `).join('')}
        </div>
      `).join('');

      const isBrief = tdState.roster === 'brief';
      const lineupLinesHtml = (c) => {
        const fz = isBrief
          ? (c.key === 'monolith' ? 40 : (c.key === 'displacement' ? 34 : 26))
          : (c.key === 'monolith' ? 23 : (c.key === 'displacement' ? 19 : 14));
        return rosterList.map((name, idx) => `
          <div style="display:flex; justify-content:space-between; align-items:baseline; border-bottom:1px solid currentColor; border-bottom-color:rgba(128,128,128,0.28); padding:4px 0;">
            <span style="font-family:'${c.family}',sans-serif; font-weight:${tdState.weight}; font-size:${fz}px; line-height:1.08;">${escHtml(name)}</span>
            <span style="font-family:'JetBrains Mono',monospace; font-size:9px; opacity:0.55;">0${idx + 1}</span>
          </div>
        `).join('');
      };

      // 3 rows × 3 concepts = 9 pure-typographic posters
      postersEl.innerHTML = `
        <div class="td-poster-row-head">
          <span>POSTER SET 01 // MONUMENTAL DATE &amp; EVENT IDENTITY (DARK OBSIDIAN)</span>
          <span>4:5 PURE TYPOGRAPHY · ZERO CHROME</span>
        </div>
        <div class="td-three-col">
          ${TD_CONCEPTS.map(c => {
            const heroSz = c.key === 'monolith' ? 104 : (c.key === 'displacement' ? 76 : 56);
            const subSz = c.key === 'monolith' ? 38 : (c.key === 'displacement' ? 30 : 22);
            return `
              <div class="td-poster-card dark">
                <div>
                  <div class="td-p-meta"><span>KHAOS // MAURITIUS</span><span>${c.code} · ${c.title}</span></div>
                  <div class="td-p-rule" style="margin-top:10px;"></div>
                </div>
                <div>
                  <div style="font-family:'${c.family}',sans-serif; font-weight:${tdState.weight}; font-size:${heroSz}px; line-height:0.88; letter-spacing:-0.02em;">12.03.27</div>
                  <div style="font-family:'${c.family}',sans-serif; font-weight:400; font-size:${subSz}px; line-height:1.05; margin-top:14px; opacity:0.9;">TRANSMISSION 01</div>
                  <div style="font-family:'${c.family}',sans-serif; font-weight:${tdState.weight}; font-size:${Math.round(subSz * 0.72)}px; line-height:1.12; margin-top:6px; opacity:0.62;">A NEW FREQUENCY.</div>
                </div>
                <div>
                  <div class="td-p-rule-heavy" style="margin-bottom:10px;"></div>
                  <div class="td-p-meta"><span>${isBrief ? '5 ARTISTS · 8 HOURS' : '6 ACTS · 8 HOURS'}</span><span>WOLMAR · 22:00</span></div>
                </div>
              </div>
            `;
          }).join('')}
        </div>

        <div class="td-poster-row-head">
          <span>POSTER SET 02 // MANIFESTO &amp; EDITORIAL STATEMENT (OFF-WHITE PRINT PAPER)</span>
          <span>HIGH-CONTRAST BLACK ON BONE</span>
        </div>
        <div class="td-three-col">
          ${TD_CONCEPTS.map(c => {
            const hSz = c.key === 'monolith' ? 68 : (c.key === 'displacement' ? 50 : 38);
            const kSz = c.key === 'monolith' ? 34 : (c.key === 'displacement' ? 28 : 22);
            return `
              <div class="td-poster-card light">
                <div>
                  <div class="td-p-meta"><span>ETHOS // 02</span><span>${c.title}</span></div>
                  <div class="td-p-rule-heavy" style="margin-top:10px;"></div>
                </div>
                <div>
                  <div style="font-family:'${c.family}',sans-serif; font-weight:${tdState.weight}; font-size:${hSz}px; line-height:0.94; letter-spacing:-0.01em;">
                    WE DO NOT<br>REPEAT.<br>WE DO NOT<br>CONFORM.
                  </div>
                  <p style="font-family:'Inter',sans-serif; font-size:11.5px; line-height:1.45; margin-top:14px; max-width:90%; opacity:0.74;">
                    Independent underground techno culture in Mauritius. Built around sound, freedom of expression, and uncompromising musical integrity.
                  </p>
                </div>
                <div>
                  <div class="td-p-rule" style="margin-bottom:10px;"></div>
                  <div style="display:flex; justify-content:space-between; align-items:baseline;">
                    <span style="font-family:'${c.family}',sans-serif; font-weight:700; font-size:${kSz}px;">KHAOS</span>
                    <span style="font-family:'JetBrains Mono',monospace; font-size:9.5px; letter-spacing:0.14em; opacity:0.65;">EST. 2026 · MU</span>
                  </div>
                </div>
              </div>
            `;
          }).join('')}
        </div>

        <div class="td-poster-row-head">
          <span>POSTER SET 03 // FULL LINEUP POSTER (MONUMENTAL + SMALL EDITORIAL HIERARCHY)</span>
          <span>${isBrief ? 'BRIEF TEST BILLING (5)' : 'LOCKED T01 BILLING (6 ACTS)'}</span>
        </div>
        <div class="td-three-col">
          ${TD_CONCEPTS.map(c => {
            const hdrSz = c.key === 'monolith' ? 56 : (c.key === 'displacement' ? 44 : 33);
            return `
              <div class="td-poster-card dark">
                <div>
                  <div class="td-p-meta"><span>KHAOS // TRANSMISSION 01</span><span>12.03.27</span></div>
                  <div style="font-family:'${c.family}',sans-serif; font-weight:${tdState.weight}; font-size:${hdrSz}px; line-height:0.95; margin-top:12px;">THE LINEUP.</div>
                  <div class="td-p-rule-heavy" style="margin-top:10px;"></div>
                </div>
                <div style="margin:8px 0;">
                  ${lineupLinesHtml(c)}
                </div>
                <div>
                  <div class="td-p-meta"><span>ONE DANCEFLOOR · 8 HOURS</span><span>ADVANCE PASSES ONLY</span></div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `;
    }

    function renderAll() {
      root.classList.toggle('td-paper', tdState.surface === 'paper');
      renderConcepts();
      renderWordmarks();
      renderStudies();
      renderLiveStack();
      renderGlyphBoard();
      renderApplicationsAndPosters();
    }

    // Bind Controls
    document.getElementById('td-mode-obsidian')?.addEventListener('click', (e) => {
      tdState.surface = 'obsidian';
      e.target.classList.add('active');
      document.getElementById('td-mode-paper')?.classList.remove('active');
      renderAll();
    });
    document.getElementById('td-mode-paper')?.addEventListener('click', (e) => {
      tdState.surface = 'paper';
      e.target.classList.add('active');
      document.getElementById('td-mode-obsidian')?.classList.remove('active');
      renderAll();
    });
    document.getElementById('td-wt-bold')?.addEventListener('click', (e) => {
      tdState.weight = 700;
      e.target.classList.add('active');
      document.getElementById('td-wt-reg')?.classList.remove('active');
      renderAll();
    });
    document.getElementById('td-wt-reg')?.addEventListener('click', (e) => {
      tdState.weight = 400;
      e.target.classList.add('active');
      document.getElementById('td-wt-bold')?.classList.remove('active');
      renderAll();
    });

    document.querySelectorAll('[data-td-wm-filter]').forEach(btn => {
      btn.addEventListener('click', () => {
        tdState.wmFilter = btn.dataset.tdWmFilter;
        document.querySelectorAll('[data-td-wm-filter]').forEach(b => b.classList.toggle('active', b === btn));
        renderWordmarks();
      });
    });
    document.querySelectorAll('[data-td-study-concept]').forEach(btn => {
      btn.addEventListener('click', () => {
        tdState.studyConcept = btn.dataset.tdStudyConcept;
        document.querySelectorAll('[data-td-study-concept]').forEach(b => b.classList.toggle('active', b === btn));
        renderStudies();
      });
    });
    document.querySelectorAll('[data-td-glyph-concept]').forEach(btn => {
      btn.addEventListener('click', () => {
        tdState.glyphConcept = btn.dataset.tdGlyphConcept;
        document.querySelectorAll('[data-td-glyph-concept]').forEach(b => b.classList.toggle('active', b === btn));
        renderGlyphBoard();
      });
    });

    document.getElementById('td-live-input')?.addEventListener('input', renderLiveStack);
    document.getElementById('td-live-size')?.addEventListener('input', renderLiveStack);
    document.querySelectorAll('[data-td-preset]').forEach(btn => {
      btn.addEventListener('click', () => {
        const inp = document.getElementById('td-live-input');
        if (inp) { inp.value = btn.dataset.tdPreset; renderLiveStack(); }
      });
    });

    document.getElementById('td-roster-brief')?.addEventListener('click', (e) => {
      tdState.roster = 'brief';
      e.target.classList.add('active');
      document.getElementById('td-roster-t01')?.classList.remove('active');
      renderApplicationsAndPosters();
    });
    document.getElementById('td-roster-t01')?.addEventListener('click', (e) => {
      tdState.roster = 't01';
      e.target.classList.add('active');
      document.getElementById('td-roster-brief')?.classList.remove('active');
      renderApplicationsAndPosters();
    });

    renderAll();
  })();
'''

def main():
    print("Generating KHAOS Custom Typeface Development assets (30 wordmarks + 15 anatomical studies)...")
    wordmarks, studies = generate_assets()
    total_wm = sum(len(v) for v in wordmarks.values())
    total_st = sum(len(v) for v in studies.values())
    print(f"  ✓ Wrote {total_wm} pure-vector KHAOS wordmarks -> {WM_DIR}")
    print(f"  ✓ Wrote {total_st} exact-metric K·H·A·O·S glyph studies -> {STUDY_DIR}")

    js_code = (
        TYPEFACE_DEV_JS_TEMPLATE
        .replace("__TD_CONCEPTS_JSON__", json.dumps(CONCEPT_META))
        .replace("__TD_WORDMARKS_JSON__", json.dumps(wordmarks))
        .replace("__TD_STUDIES_JSON__", json.dumps(studies))
    )

    # Save embed bundle so build_editorial_board.py can drop it cleanly into /editorial-board/
    bundle_path = os.path.join(OUT_DIR, "embed_bundle.json")
    with open(bundle_path, "w", encoding="utf-8") as f:
        json.dump({
            "css": TYPEFACE_DEV_CSS,
            "html": TYPEFACE_DEV_HTML_BODY,
            "js": js_code,
            "concepts": CONCEPT_META,
            "wordmarkCount": total_wm,
            "studyCount": total_st,
        }, f)
    print(f"  ✓ Wrote embed bundle -> {bundle_path}")

    # Also write clean standalone full-page view at public/typeface-dev/index.html
    standalone_html = f'''<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>KHAOS // Custom Typeface Development — Monolith · Displacement · Frequency</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;700&display=swap" rel="stylesheet">
  <style>
    * {{ box-sizing: border-box; margin: 0; padding: 0; }}
    body {{ background: #050505; color: #F3F1EC; font-family: 'Inter', sans-serif; -webkit-font-smoothing: antialiased; }}
    .sa-nav {{
      display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px;
      padding: 14px 32px; background: #000; border-bottom: 1px solid #222; position: sticky; top: 0; z-index: 40;
    }}
    .sa-nav a {{
      font-family: 'JetBrains Mono', monospace; font-size: 11px; letter-spacing: 0.12em;
      text-transform: uppercase; color: #c7c5bf; text-decoration: none;
      border: 1px solid #2c2c2c; padding: 6px 12px;
    }}
    .sa-nav a:hover {{ border-color: #fff; color: #fff; }}
    .sa-wrap {{ max-width: 1520px; margin: 0 auto; padding: 24px 20px 64px; }}
{TYPEFACE_DEV_CSS}
  </style>
</head>
<body>
  <nav class="sa-nav">
    <div style="font-family:'JetBrains Mono',monospace; font-size:12px; letter-spacing:0.2em; color:#fff; font-weight:700;">
      KHAOS // CUSTOM TYPEFACE DEVELOPMENT (A · B · C)
    </div>
    <div style="display:flex; gap:8px; flex-wrap:wrap;">
      <a href="/editorial-board/">← Brand Lab &amp; Logos</a>
      <a href="/transmission01/overview/" target="_blank">Transmission 01 Customizer ↗</a>
      <a href="/#campaign">RUPTURE Studio</a>
    </div>
  </nav>
  <main class="sa-wrap">
    {TYPEFACE_DEV_HTML_BODY}
  </main>
  <script>
    {js_code}
  </script>
</body>
</html>'''
    standalone_path = os.path.join(OUT_DIR, "index.html")
    with open(standalone_path, "w", encoding="utf-8") as f:
        f.write(standalone_html)
    print(f"  ✓ Wrote standalone Typeface Dev Board -> {standalone_path}")


if __name__ == "__main__":
    main()
