#!/usr/bin/env python3
"""
KHAOS — THE REVELATION (V4 — VISIBLE LIQUID METAL ANIMATION)
Three completely silent (-an) 18.0s · 9:16 (1080x1920) · 24.000 FPS H.264 master videos:
  01 — THE REVELATION  (KHAOS_01_THE_REVELATION.mp4)
       Continuous, hypnotic, sculptural stream of liquid mercury circulating inside the ring.
  02 — THE CURRENT     (KHAOS_02_THE_CURRENT.mp4)
       More energetic liquid-metal river: stronger waves, rolling helical ridges, visible speed surges.
  03 — THE AWAKENING   (KHAOS_03_THE_AWAKENING.mp4)
       Begins slowly as a slender visible mercury filament and progressively swells into a full flowing river.

Exact Visual Progression (432 frames @ 24 FPS = 18.000s):
  00:00–00:04  OPENING   — Smooth cinematic macro flyover across the fixed original chrome sculpture.
  00:04–00:08  REVEAL    — Monotonic uninterrupted pullback revealing the full circular sculpture; camera holds.
  00:08–00:14  THE FLUID — Clearly visible, voluminous 3D stream of molten liquid mercury flowing continuously
                           through the INNER CIRCULAR SPACE (waves, ripples, rolling helical twists, braided
                           tendril, natural spatial/temporal speed variations, cool platinum chrome reflections).
  00:14–00:16  MESSAGE   — Full sculpture + subtle continuing liquid flow behind exact "SOMETHING IS SHIFTING."
  00:16–00:18  IDENTITY  — Exact metallic "KHAOS" wordmark reveals over continuing liquid flow; poised final hold.

Strict Guarantees:
  - 100% IMMUTABLE SCULPTURE: Single locked 2x master (khaos_repl_03.jpg), zero pixel displacement on solid chrome.
  - TRUE GEODESIC CAVITY OCCLUSION: Liquid flows strictly inside the physical inner circular space (main circular
    void + right rear window behind the vertical column), cleanly occluded behind all solid chrome structures
    with zero bleed-through onto dark internal chrome reflections.
  - COMPLETE SILENCE: Encoded with `-an` (zero audio streams).
"""
import math
import os
import subprocess
import sys
import time

import cv2
import imageio_ffmpeg
import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import render_khaos_post01_videos as base  # noqa: E402

W, H, FPS = base.W, base.H, base.FPS
DURATION = 18.0
N_FRAMES = int(round(DURATION * FPS))  # 432 frames
OUT_DIR = base.OUT_DIR
SCRATCH_DIR = base.SCRATCH_DIR
TWO_PI = 2.0 * math.pi
NLUT = 4096

ART_H = int(round(1200 * (base.PW / 896.0)))  # 2893
Y_TOP = (base.PH - ART_H) // 2                # 473


def ssa(e0, e1, x):
    """Vectorized C2 quintic smootherstep."""
    t = np.clip((x - e0) / max(e1 - e0, 1e-6), 0.0, 1.0)
    return t * t * t * (t * (t * 6.0 - 15.0) + 10.0)


ss = base.smootherstep


def smax_poly(a, b, k):
    """C1-continuous polynomial smooth-maximum for realistic surface-tension liquid merging."""
    h = np.clip(0.5 + 0.5 * (b - a) / np.maximum(k, 1e-4), 0.0, 1.0)
    return a * (1.0 - h) + b * h + k * h * (1.0 - h)


def circ_smooth(x, sigma):
    """Periodic Gaussian filter on [0, 2*pi) LUT (enforces physical surface-tension curvature)."""
    r = int(3.5 * sigma)
    if r < 1:
        return x
    ker = np.exp(-0.5 * (np.arange(-r, r + 1, dtype=np.float32) / sigma) ** 2)
    ker /= ker.sum()
    xp = np.concatenate([x[-r:], x, x[:r]])
    return np.convolve(xp, ker, mode="valid").astype(np.float32)


# ---------------------------------------------------------------------------
# 1. C2-Continuous Angular Flow Velocity Profiles -> Analytically Integrated Phase Tables
# ---------------------------------------------------------------------------
def omega_profile(vid, t):
    if vid == "01_revelation":
        # Smooth, hypnotic, continuous circulation (~1.65 rad/s steady, gentle calm during text)
        base_w = 2.00 * ssa(8.0, 8.50, t) - 0.35 * ssa(10.2, 12.6, t) - 0.35 * ssa(14.0, 16.5, t)
        undul = 0.15 * np.sin(TWO_PI * 0.22 * (t - 8.4)) * ssa(8.6, 10.0, t)
        return (t >= 8.0) * np.maximum(0.0, base_w + undul)

    if vid == "02_current":
        # Energetic river with unmistakable smooth rhythmic surges & speed changes
        base_w = 2.70 * ssa(8.0, 8.38, t) - 0.45 * ssa(9.6, 11.2, t) - 0.58 * ssa(14.0, 16.3, t)
        surge = 0.62 * np.sin(TWO_PI * 0.34 * (t - 8.5)) * ssa(8.5, 9.5, t) * (1.0 - 0.55 * ssa(14.2, 16.8, t))
        return (t >= 8.0) * np.maximum(0.0, base_w + surge)

    # 03_awakening: immediately visible slender stream at 8.0-9.6s, progressively accelerating & swelling to 14s
    base_w = 1.24 * ssa(8.0, 8.55, t) + 1.08 * ssa(9.5, 13.6, t) - 0.62 * ssa(14.2, 16.8, t)
    return (t >= 8.0) * np.maximum(0.0, base_w)


DT_TAB = 1.0 / 2400.0
T_TAB = np.arange(0.0, DURATION + 0.6, DT_TAB)
PHI_TAB = {v: np.cumsum(omega_profile(v, T_TAB)) * DT_TAB for v in ("01_revelation", "02_current", "03_awakening")}


def phi_at(vid, t):
    return float(np.interp(max(0.0, t), T_TAB, PHI_TAB[vid]))


VARIANTS = {
    "01_revelation": dict(
        file="KHAOS_01_THE_REVELATION.mp4",
        kf=base.KF_01_REVELATION,
        loff=-0.8, exp0=0.80, exp1=0.18, start=8.0,
    ),
    "02_current": dict(
        file="KHAOS_02_THE_CURRENT.mp4",
        kf=base.KF_02_CURRENT,
        loff=0.5, exp0=0.80, exp1=0.18, start=8.0,
    ),
    "03_awakening": dict(
        file="KHAOS_03_THE_AWAKENING.mp4",
        kf=base.KF_03_INNER,
        loff=-1.7, exp0=0.72, exp1=0.24, start=8.0,
    ),
}


def liquid_params(vid, t):
    phi = phi_at(vid, t)
    dim = 1.0 - 0.14 * ss(14.0, 15.6, t)

    if vid == "01_revelation":
        L = 1.42 * phi
        return dict(
            phi=phi, L=L, Lseg=min(L, TWO_PI),
            hw0=25.5, gap0=11.0,
            A1=0.36, A2=0.22, A3=0.20,
            Ar=0.20, kr=13.0, Ah=0.40,
            alpha=0.22, th0=2.3, mea=9.0,
            sub_hw=10.5, sub_off=15.5, st_sigma=22.0,
            blob=0.48 * (1.0 - 0.65 * ss(9.9, 11.7, t)),
            tip_h=0.34, tip_t=0.55,
            symp=0.85 * ss(8.0, 9.5, t) * dim,
            psi=(0.4, 1.8, 2.7, 0.9, 1.4),
            dim=dim,
        )

    if vid == "02_current":
        L = 1.40 * phi
        return dict(
            phi=phi, L=L, Lseg=min(L, TWO_PI),
            hw0=29.5, gap0=10.5,
            A1=0.50, A2=0.32, A3=0.28,
            Ar=0.28, kr=11.0, Ah=0.54,
            alpha=0.35, th0=2.2, mea=12.5,
            sub_hw=13.5, sub_off=18.0, st_sigma=28.0,
            blob=0.60 * (1.0 - 0.60 * ss(9.5, 11.3, t)),
            tip_h=0.32, tip_t=0.48,
            symp=1.15 * ss(8.0, 9.1, t) * dim,
            psi=(1.2, 0.3, 2.1, 2.5, 0.6),
            dim=dim,
        )

    # 03_awakening: crisp visible silver stream at 8.0-9.6s (hw0=12.5 -> ~25px wide) swelling steadily to ~60px+ by 13.8s
    grow = ss(8.8, 13.7, t)
    amp = 0.42 + 0.64 * ss(9.0, 13.6, t)
    L = 1.38 * phi
    Lseg = min(L, 1.15 * ss(8.0, 8.9, t) + (TWO_PI - 1.15) * ss(8.9, 12.2, t))
    return dict(
        phi=phi, L=L, Lseg=Lseg,
        hw0=12.5 + 17.5 * grow, gap0=9.5 + 2.0 * grow,
        A1=0.44 * amp, A2=0.26 * amp, A3=0.24 * amp,
        Ar=0.24 * amp, kr=12.0, Ah=0.46 * amp,
        alpha=0.26, th0=2.3, mea=(5.5 + 6.0 * grow),
        sub_hw=(4.5 + 8.5 * grow) * ss(9.4, 11.8, t), sub_off=11.0 + 6.5 * grow, st_sigma=24.0,
        blob=0.42 * (1.0 - 0.55 * ss(11.2, 13.2, t)),
        tip_h=0.36, tip_t=0.60,
        symp=(0.35 + 0.75 * grow) * ss(8.0, 9.3, t) * dim,
        psi=(2.1, 0.8, 1.5, 0.2, 2.4),
        dim=dim,
    )


# ---------------------------------------------------------------------------
# 2. True Geodesic Inner-Cavity Matte & Fitted Circular River Coordinate System
# ---------------------------------------------------------------------------
def build_liquid_geometry(A):
    hero = A["hero_plate_u8"]
    gray_u8 = cv2.cvtColor(hero, cv2.COLOR_BGR2GRAY)
    gray = gray_u8.astype(np.float32) / 255.0

    # --- Exact Geodesic Inner Circular Cavity Matte ---
    dark_er = cv2.erode((gray_u8 <= 15).astype(np.uint8),
                        cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (7, 7)), iterations=1)
    num, labels, stats, centroids = cv2.connectedComponentsWithStats(dark_er)

    seed = np.zeros_like(dark_er)
    for cid in range(1, num):
        area = stats[cid, cv2.CC_STAT_AREA]
        cx_c, cy_c = centroids[cid]
        if area > 150000 and 350 < cx_c < 620 and 800 < cy_c < 1180:
            seed[labels == cid] = 1
        elif 3500 < area < 25000 and 840 < cx_c < 960 and 850 < cy_c < 1080:
            seed[labels == cid] = 1

    allowed = (gray_u8 < 46).astype(np.uint8)
    k5 = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5))
    cav_u8 = seed.copy()
    for _ in range(22):
        nxt = cv2.dilate(cav_u8, k5, iterations=1) & allowed
        if np.array_equal(nxt, cav_u8):
            break
        cav_u8 = nxt

    cav_u8 = cv2.morphologyEx(cav_u8, cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5)))
    cavity_matte = cv2.GaussianBlur(cav_u8.astype(np.float32), (0, 0), 2.0)
    cavity_matte *= np.clip((0.52 - gray) / 0.24, 0.0, 1.0)

    # --- Inner Circular Orbit Coordinate System ---
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    ox = xx * (896.0 / float(W))
    oy = (yy * 2.0 - Y_TOP) * (1200.0 / float(ART_H))

    cx_e, cy_e = 459.0, 588.0
    a_e, b_e = 282.0, 444.0
    ang_e = math.radians(37.4)
    ca, sa = math.cos(ang_e), math.sin(ang_e)

    dx = ox - cx_e
    dy = oy - cy_e
    lx = dx * ca + dy * sa
    ly = -dx * sa + dy * ca

    r_full = np.sqrt((lx / a_e) ** 2 + (ly / b_e) ** 2).astype(np.float32)
    th_full = np.arctan2(ly / b_e, lx / a_e).astype(np.float32)

    # Ray-march outward inside `cav_u8` to find the exact inner wall of the circular ring
    lut_th = (-math.pi + TWO_PI * (np.arange(NLUT) / NLUT)).astype(np.float32)
    rs = np.arange(0.55, 1.08, 0.002, dtype=np.float32)
    TH, RR = np.meshgrid(lut_th, rs, indexing="ij")
    elx = a_e * RR * np.cos(TH)
    ely = b_e * RR * np.sin(TH)
    eox = cx_e + elx * ca - ely * sa
    eoy = cy_e + elx * sa + ely * ca
    esx = (eox * (W / 896.0)).astype(np.float32)
    esy = ((eoy * (ART_H / 1200.0) + Y_TOP) * 0.5).astype(np.float32)

    cav_samples = cv2.remap(cav_u8.astype(np.float32), esx, esy, interpolation=cv2.INTER_NEAREST,
                            borderMode=cv2.BORDER_CONSTANT, borderValue=0)
    in_cav = cav_samples > 0.5
    any_cav = in_cav.any(axis=1)
    rev_idx = in_cav[:, ::-1].argmax(axis=1)
    last_idx = (len(rs) - 1) - rev_idx
    r_wall_raw = np.where(any_cav, rs[last_idx], np.nan)

    valid = (~np.isnan(r_wall_raw)) & (r_wall_raw >= 0.84)
    v_idx = np.where(valid)[0]
    v_vals = r_wall_raw[valid]
    ext_idx = np.concatenate([v_idx - NLUT, v_idx, v_idx + NLUT])
    ext_vals = np.concatenate([v_vals, v_vals, v_vals])
    r_edge = np.interp(np.arange(NLUT), ext_idx, ext_vals).astype(np.float32)
    r_edge = circ_smooth(r_edge, 42.0).astype(np.float32)

    # Tight ROI around the circular ring interior
    ys, xs = np.where((r_full > 0.42) & (r_full < 1.08) & (cavity_matte > 0.002))
    y0, y1 = max(0, int(ys.min()) - 12), min(H, int(ys.max()) + 13)
    x0, x1 = max(0, int(xs.min()) - 12), min(W, int(xs.max()) + 13)

    r_roi = r_full[y0:y1, x0:x1]
    th_roi = th_full[y0:y1, x0:x1]
    gy, gx = np.gradient(r_roi)
    g = np.sqrt(gx * gx + gy * gy) + 1e-6

    idx = (((th_roi + math.pi) / TWO_PI) * NLUT).astype(np.int32) % NLUT
    dw = ((r_edge[idx] - r_roi) / g).astype(np.float32)

    cav_roi = cavity_matte[y0:y1, x0:x1].astype(np.float32)
    YY, XX = np.mgrid[y0:y1, x0:x1].astype(np.float32)

    # Cool-toned high-contrast chrome reflection environment map of the hero sculpture
    env_sharp = cv2.GaussianBlur(hero, (0, 0), 1.8)
    env_soft = cv2.GaussianBlur(hero, (0, 0), 8.5)
    env_map = cv2.addWeighted(env_sharp, 0.72, env_soft, 0.45, 0)

    # Glyph ambient-occlusion halo around foreground typography so "KHAOS" (especially the left "K")
    # pops with crystal-clear studio separation even on small phone screens, without cutting a hole in the river!
    def glyph_cushion(patch, dil_px=13, sigma=14.0):
        full = np.zeros((H, W), np.float32)
        a = patch["alpha"]
        ph, pw = a.shape
        px0 = int(round(patch["cx"] - pw * 0.5))
        py0 = int(round(patch["cy"] - ph * 0.5))
        dx0, dy0 = max(0, px0), max(0, py0)
        dx1, dy1 = min(W, px0 + pw), min(H, py0 + ph)
        if dx1 > dx0 and dy1 > dy0:
            full[dy0:dy1, dx0:dx1] = a[dy0 - py0:dy1 - py0, dx0 - px0:dx1 - px0]
        dil = cv2.dilate(full, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (dil_px, dil_px)), iterations=1)
        return np.clip(cv2.GaussianBlur(dil, (0, 0), sigma) * 1.25, 0.0, 1.0)[y0:y1, x0:x1]

    hm = A["hmap"]
    symp_ring = hm["ring_chan"] * hm["metal_mask"]
    symp_col = hm["col_chan"] * hm["metal_mask"]

    # Exact left boundary of the upper-right column junction (-1.38 rad), so the advancing molten head
    # emerges immediately into open circular view right at t = 8.0s!
    th_emerge = -1.38

    return dict(
        roi=(y0, y1, x0, x1),
        lut_th=lut_th,
        idx=idx,
        dw=dw,
        cav=cav_roi,
        X=XX,
        Y=YY,
        r_edge=r_edge,
        th_emerge=th_emerge,
        env_map=env_map,
        cush_shift=glyph_cushion(A["typo_shift"], dil_px=11, sigma=10.0),
        cush_khaos=glyph_cushion(A["typo_khaos"], dil_px=17, sigma=16.0),
        symp_ring=symp_ring,
        symp_col=symp_col,
        th_full=th_full,
    )


# ---------------------------------------------------------------------------
# 3. Volumetric 3D Liquid-Mercury Stream & High-Gloss Mirror-Chrome Shader
#    Matched directly to the cool platinum / icy-blue / pure-white / obsidian studio palette of khaos_repl_03.jpg
# ---------------------------------------------------------------------------
OBS_CORE = np.array([4.0, 5.0, 7.0], np.float32)            # deep mirror-black obsidian studio reflection
PLATINUM_MID = np.array([238.0, 214.0, 186.0], np.float32)  # cool platinum-silver mid reflection (BGR: B > G > R!)
SPEC_WHITE = np.array([255.0, 254.0, 252.0], np.float32)    # blazing pure-white studio strip specular core
ICE_CAUSTIC = np.array([228.0, 182.0, 118.0], np.float32)   # cool icy-blue secondary studio light (BGR)
FRES_MENISCUS = np.array([244.0, 234.0, 222.0], np.float32) # crisp platinum-silver grazing meniscus rim


def remap_1d_safe(img_u8, mx_1d, my_1d):
    """Packs arbitrary-length 1D coordinates into (rows, 2048) 2D blocks so OpenCV cv2.remap
    NEVER hits SHRT_MAX (32767) regardless of active pixel count."""
    n = mx_1d.shape[0]
    if n == 0:
        return np.zeros((0, 3), np.float32)
    cols = 2048
    rows = (n + cols - 1) // cols
    total = rows * cols
    if total > n:
        mx_2d = np.empty(total, np.float32)
        my_2d = np.empty(total, np.float32)
        mx_2d[:n] = mx_1d
        my_2d[:n] = my_1d
        mx_2d[n:] = 0.0
        my_2d[n:] = 0.0
        mx_2d = mx_2d.reshape(rows, cols)
        my_2d = my_2d.reshape(rows, cols)
    else:
        mx_2d = mx_1d.reshape(rows, cols)
        my_2d = my_1d.reshape(rows, cols)
    out = cv2.remap(img_u8, mx_2d, my_2d, interpolation=cv2.INTER_LINEAR,
                    borderMode=cv2.BORDER_CONSTANT, borderValue=(0, 0, 0))
    return out.reshape(-1, 3)[:n].astype(np.float32)


def eval_liquid(G, P, text_cush):
    """Evaluates one sub-frame of the high-surface-tension 3D liquid-mercury river + braided filament."""
    th = G["lut_th"]
    phi = P["phi"]
    p1, p2, p3, p4, p5 = P["psi"]

    # Counter-clockwise arc coordinate s_arc in [0, 2*pi) measured from `th_emerge`
    s_arc = np.mod(G["th_emerge"] - th, TWO_PI)
    sw = s_arc + P["alpha"] * np.sin(s_arc - P["th0"])

    # Dispersive multi-speed traveling volume surges & smooth rounded bulges
    b1 = np.maximum(0.0, np.sin(3.0 * sw - 1.00 * phi + p1)) ** 1.8
    b2 = np.maximum(0.0, np.sin(5.0 * sw - 1.18 * phi + p2)) ** 2.0
    b3 = np.maximum(0.0, np.sin(2.0 * sw - 0.78 * phi + p3)) ** 1.5
    # Gently streamline width near 9 o'clock (s_arc ~ 1.75) so left arc stays sleek beside KHAOS, fuller in upper/lower curves
    bernoulli_w = 1.0 + 0.14 * np.cos(s_arc - 3.05) - 0.08 * np.exp(-(((s_arc - 1.72) / 0.55) ** 2))
    hw_raw = P["hw0"] * bernoulli_w * (1.0 + P["A1"] * b1 + P["A2"] * b2 + P["A3"] * b3)

    # Stream head & tail progression around the loop -> smoothly fuses into an unbroken 360-deg current
    L = P["L"]
    Lseg = P["Lseg"]
    d_from_head = np.mod(L - s_arc, TWO_PI)
    f_head = np.sqrt(np.clip(d_from_head / P["tip_h"], 0.0, 1.0))
    f_tail = np.sqrt(np.clip((Lseg - d_from_head) / P["tip_t"], 0.0, 1.0))
    pres = np.where(d_from_head <= Lseg, f_head * f_tail, 0.0)
    closed = ss(TWO_PI - 0.75, TWO_PI - 0.04, Lseg)
    pres = pres * (1.0 - closed) + closed

    # Rounded bulbous molten-mercury leading head meniscus while advancing around the first lap
    d_tip = np.angle(np.exp(1j * (s_arc - (L - P["tip_h"] * 0.95))))
    head_bulb = P["blob"] * np.exp(-((d_tip / P["tip_h"]) ** 2))
    hw = circ_smooth((hw_raw * pres * (1.0 + head_bulb)).astype(np.float32), P["st_sigma"] * 0.65)

    # High-surface-tension rounded centerline meander (curvature-limited so inner edge NEVER forms sharp thorns!)
    meander_raw = P["mea"] * (0.5 + 0.5 * np.sin(2.0 * sw - 0.85 * phi + p4)
                              + 0.28 * np.sin(3.0 * sw - 1.12 * phi + p2))
    # Tuck slightly closer to left wall around 9 o'clock (s_arc ~ 1.72) to keep center negative space pristine
    left_tuck = 1.0 - 0.42 * np.exp(-(((s_arc - 1.72) / 0.62) ** 2))
    c_main = circ_smooth((P["gap0"] + hw + meander_raw * left_tuck).astype(np.float32), P["st_sigma"])

    # Dispersive surface waves, capillary ripple trains, and corkscrewing helical rolling ridge
    H_main = (hw * 0.96).astype(np.float32)
    rip_amp = (hw * P["Ar"] * np.sin(P["kr"] * sw - 1.45 * phi + 0.60 * np.sin(3.0 * sw - 0.6 * phi))).astype(np.float32)
    rip_cap = (hw * (P["Ar"] * 0.52) * np.sin((P["kr"] + 6.0) * sw - 1.76 * phi + p3)).astype(np.float32)
    hel_shift = (0.48 * np.sin(4.0 * sw - 1.28 * phi + p5) + 0.24 * np.cos(7.0 * sw - 1.54 * phi + p1)).astype(np.float32)
    hel_amp = (hw * P["Ah"] * np.sin(6.0 * sw - 1.34 * phi + p5)).astype(np.float32)

    # Braided co-flowing secondary mercury streamlet with smooth surface-tension curvature
    sub_weave = P["sub_off"] * np.sin(3.0 * sw - 1.15 * phi + 1.05) * left_tuck
    c_sub = circ_smooth((c_main + sub_weave).astype(np.float32), P["st_sigma"])
    hw_sub = circ_smooth((P["sub_hw"] * pres * (0.76 + 0.36 * np.sin(4.0 * sw - 1.28 * phi + p4))).astype(np.float32),
                         P["st_sigma"] * 0.65)
    H_sub = (hw_sub * 0.92).astype(np.float32)

    # --- Map 1D angular profiles onto 2D ROI pixels ---
    idx = G["idx"]
    dw = G["dw"]
    cav = G["cav"]

    hw_p = hw[idx]
    s_m = dw - c_main[idx]
    u_m = s_m / np.maximum(hw_p, 1e-3)

    u_c = np.clip(u_m, -1.2, 1.2)
    one_m = np.clip(1.0 - u_m * u_m, 0.0, 1.0)
    q_m = np.sqrt(one_m)

    # Helical rolling crest + Poiseuille chevron-sheared liquid ripples across the 3D mercury tube
    u_skew = u_c - hel_shift[idx] * one_m
    ridge_dome = np.exp(-((u_skew / 0.46) ** 2)) * (0.34 * H_main[idx]) * one_m
    chevron_rip = (rip_amp[idx] * np.cos(1.45 * u_c * u_c) + rip_cap[idx] * np.sin(2.3 * u_c)) * one_m
    h_main = np.where((hw_p > 0.4) & (np.abs(u_m) < 1.0),
                      H_main[idx] * q_m + ridge_dome + chevron_rip + hel_amp[idx] * u_c * q_m,
                      0.0).astype(np.float32)

    # Secondary braided mercury tendril + smooth surface-tension liquid union
    hw_sp = hw_sub[idx]
    s_s = dw - c_sub[idx]
    u_s = s_s / np.maximum(hw_sp, 1e-3)
    one_s = np.clip(1.0 - u_s * u_s, 0.0, 1.0)
    h_sub = np.where((hw_sp > 0.4) & (np.abs(u_s) < 1.0),
                     H_sub[idx] * np.sqrt(one_s) * (1.0 + 0.20 * np.sin(9.0 * sw[idx] - 1.55 * phi)),
                     0.0).astype(np.float32)

    both_near = (np.abs(s_m) < hw_p + 11.0) & (np.abs(s_s) < hw_sp + 11.0) & (hw_sp > 0.5)
    h_raw = np.maximum(h_main, h_sub)
    if np.any(both_near):
        h_raw[both_near] = smax_poly(h_main[both_near], h_sub[both_near], 6.5)

    # Crisp 1.4px anti-aliased liquid meniscus silhouette strictly inside the true physical cavity
    edge_d = np.maximum(hw_p - np.abs(s_m), np.where(hw_sp > 0.4, hw_sp - np.abs(s_s), -10.0))
    meniscus_a = np.clip((edge_d + 0.7) / 1.4, 0.0, 1.0) * (hw_p > 0.4)
    alpha = (meniscus_a * cav).astype(np.float32)

    prem = np.zeros(alpha.shape + (3,), np.float32)
    m = alpha > 0.003
    if not np.any(m):
        return prem, alpha

    # Smooth height field slightly (sigma=1.1px) for liquid-glass surface normals
    h_smooth = cv2.GaussianBlur(h_raw, (0, 0), 1.1)
    hx = cv2.Sobel(h_smooth, cv2.CV_32F, 1, 0, ksize=3) * 0.155
    hy = cv2.Sobel(h_smooth, cv2.CV_32F, 0, 1, ksize=3) * 0.155

    nx = -hx[m]
    ny = -hy[m]
    inv = 1.0 / np.sqrt(nx * nx + ny * ny + 1.0)
    nx *= inv
    ny *= inv
    nz = inv

    # Reflected view vector R = reflect(-V, N) for V = (0, 0, 1)
    Rx = 2.0 * nz * nx
    Ry = 2.0 * nz * ny
    Rz = 2.0 * nz * nz - 1.0

    # --- High-Contrast Mirror-Chrome Studio Rig (tight speculars + deep black core, ZERO satin-pewter look!) ---
    # 1. Overhead-left studio softbox (tightened for true liquid-mirror contrast + blazing white core)
    d_key = ((Rx + 0.44) / 0.23) ** 2 + ((Ry + 0.50) / 0.26) ** 2
    plat_soft = np.exp(-d_key)
    blazing_key = np.exp(-d_key * 3.2)

    # 2. Triple studio strip-lights wrapping sharply across undulating liquid-mercury wave ridges
    strip1 = np.exp(-(((Ry + 0.18 + 0.54 * Rx) / 0.056) ** 2)) * np.clip(1.15 - 0.60 * np.abs(Rx), 0.0, 1.0)
    strip2 = np.exp(-(((Rx - 0.30 - 0.40 * Ry) / 0.052) ** 2)) * np.clip(1.10 - 0.65 * np.abs(Ry), 0.0, 1.0)
    strip3 = np.exp(-(((Ry - 0.44 + 0.36 * Rx) / 0.062) ** 2)) * np.clip(1.05 - 0.60 * np.abs(Rx), 0.0, 1.0) * 0.72

    # 3. Cool platinum lower-right bounce light
    under_plat = np.exp(-(((Rx - 0.36) / 0.28) ** 2 + ((Ry - 0.56) / 0.26) ** 2)) * 0.55

    # 4. Cool icy-blue secondary studio reflection (matches icy-blue highlights on khaos_repl_03.jpg!)
    ice = (
        np.exp(-(((Rx - 0.60) / 0.24) ** 2 + ((Ry + 0.04) / 0.42) ** 2))
        + 0.55 * np.exp(-(((Rx + 0.18) / 0.26) ** 2 + ((Ry - 0.62) / 0.24) ** 2))
    )

    # 5. Razor-crisp Fresnel grazing meniscus rim + deep dark-room reflection in flat troughs (Rz -> 1)
    fres = np.clip(1.0 - nz, 0.0, 1.0) ** 2.35
    # Deep mirror absorption where normal faces straight into the dark studio room
    dark_mirror = 1.0 - 0.74 * (np.clip(Rz, 0.0, 1.0) ** 1.9)

    # 6. Real ray-offset environment reflection sampled from the surrounding solid chrome sculpture
    mx_1d = (G["X"][m] + nx * 124.0).astype(np.float32)
    my_1d = (G["Y"][m] + ny * 124.0).astype(np.float32)
    env_refl = remap_1d_safe(G["env_map"], mx_1d, my_1d)
    # Cool-tint the reflected environment slightly to match liquid mercury dispersion
    env_refl *= np.array([1.10, 1.02, 0.92], np.float32)[None, :]

    spec_strips = blazing_key * 0.98 + strip1 * 1.08 + strip2 * 0.86 + strip3
    col = (
        OBS_CORE[None, :]
        + ((plat_soft * 0.76 + under_plat) * dark_mirror)[:, None] * PLATINUM_MID[None, :]
        + spec_strips[:, None] * SPEC_WHITE[None, :]
        + (ice * 0.82)[:, None] * ICE_CAUSTIC[None, :]
        + (fres * 0.96)[:, None] * FRES_MENISCUS[None, :]
        + env_refl * (0.48 + 0.52 * fres)[:, None]
    )
    col *= P["dim"]

    # Smooth dark studio contrast cushion right behind foreground typography strokes (keeps KHAOS 100% legible!)
    cush = text_cush[m][:, None]
    col *= (1.0 - 0.76 * cush)

    col = np.clip(col, 0.0, 255.0)
    prem[m] = col * alpha[m][:, None]

    # Subtle optical specular micro-bloom strictly on blazing >225 liquid-chrome highlights (matches sculpture glow!)
    hi_mask = np.max(prem, axis=2) > 222.0
    if np.any(hi_mask):
        hi_only = np.maximum(0.0, prem - 210.0)
        bloom = cv2.GaussianBlur(hi_only, (0, 0), 3.2)
        prem = np.clip(prem + bloom * (0.55 * cav[..., None]), 0.0, 255.0)
        alpha = np.clip(alpha + np.max(bloom, axis=2) * (0.0022 * cav), 0.0, 1.0)

    return prem, alpha


def liquid_layer(vid, G, t, text_cush):
    """180-degree cinema shutter motion blur (3 temporal sub-samples across [t - 1/96, t + 1/96])."""
    prem_acc = None
    a_acc = None
    weights = (0.25, 0.50, 0.25)
    offsets = (-1.0 / 96.0, 0.0, 1.0 / 96.0)
    w_sum = 0.0
    for w, dt in zip(weights, offsets):
        P = liquid_params(vid, t + dt)
        if P["Lseg"] < 1e-3:
            continue
        prem, a = eval_liquid(G, P, text_cush)
        prem_acc = prem * w if prem_acc is None else prem_acc + prem * w
        a_acc = a * w if a_acc is None else a_acc + a * w
        w_sum += w
    if prem_acc is None or w_sum <= 0.0:
        return None, None
    inv_w = 1.0 / w_sum
    return prem_acc * inv_w, a_acc * inv_w


def apply_sympathetic_chrome_reflections(canvas_u8, G, P):
    """Casts subtle moving platinum & icy-blue reflections from the circulating interior mercury current
    onto the adjacent inner bevel of the solid fixed chrome ring & vertical column (ZERO pixel displacement!)."""
    symp = P.get("symp", 0.0)
    if symp <= 0.01 or P["Lseg"] <= 0.05:
        return

    phi = P["phi"]
    s_arc = np.mod(G["th_emerge"] - G["th_full"], TWO_PI)
    d_from_head = np.mod(P["L"] - s_arc, TWO_PI)
    closed = ss(TWO_PI - 0.75, TWO_PI - 0.04, P["Lseg"])
    pres = np.where(d_from_head <= P["Lseg"], 1.0, 0.0) * (1.0 - closed) + closed

    wave = (0.42 + 0.58 * np.maximum(0.0, np.sin(3.0 * s_arc - 1.05 * phi + P["psi"][0])) ** 2.0) * pres
    bounce = wave * (G["symp_ring"] * 0.25 + G["symp_col"] * 0.16) * symp

    add_bgr = bounce[..., None] * np.array([72.0, 60.0, 46.0], np.float32)[None, None, :]
    canvas_u8[:] = np.clip(canvas_u8.astype(np.float32) + add_bgr, 0.0, 255.0).astype(np.uint8)


# ---------------------------------------------------------------------------
# 4. Complete Frame Compositor (0-4s Macro -> 4-8s Pullback -> 8-14s Liquid -> 14-16s Text -> 16-18s KHAOS)
# ---------------------------------------------------------------------------
SPEC_BGR = np.array([96.0, 88.0, 80.0], np.float32)
ICE_BGR = np.array([68.0, 44.0, 14.0], np.float32)


def render_frame(vid, A, G, i):
    t = i / float(FPS)
    V = VARIANTS[vid]
    exposure = V["exp0"] + V["exp1"] * ss(0.0, 7.4, t)
    light_ang = V["loff"] + t * 0.16
    f0 = {"amp": 0.0, "p1": 0.0, "p2": 0.0, "head_theta": 0.0, "exposure": exposure}

    focus_u, focus_v, zoom, pitch, yaw, roll, focal = base.eval_pchip_monotonic(t, V["kf"])

    if t >= 7.85:
        m = A["hmap"]
        shade, spec, ice, _, _ = base.evaluate_fluid_and_light_fields(m, f0, light_ang)
        img = A["hero_plate_u8"].astype(np.float32)
        gate = np.clip(np.max(img, axis=2, keepdims=True) / 26.0, 0.0, 1.0)
        lit = img * shade[..., None] + (spec[..., None] * gate) * SPEC_BGR + (ice[..., None] * gate) * ICE_BGR
        canvas = np.clip(lit, 0, 255).astype(np.uint8)
        dof = 0.0
    else:
        m = A["qmap"]
        sq, spq, iq, _, _ = base.evaluate_fluid_and_light_fields(m, f0, light_ang)
        R = base.build_rot_matrix(pitch, yaw, roll)
        Hm = base.camera_homography(base.PW, base.PH, (W / float(base.PW)) * zoom, R, focal,
                                    W * 0.5, H * 0.5, focus_u=focus_u, focus_v=focus_v)
        img = cv2.warpPerspective(A["plate_u8"], Hm.astype(np.float32), (W, H), flags=cv2.INTER_CUBIC,
                                  borderMode=cv2.BORDER_CONSTANT, borderValue=(0, 0, 0)).astype(np.float32)
        Sq = np.array([[4.0, 0, 0], [0, 4.0, 0], [0, 0, 1.0]])
        lp = cv2.warpPerspective(np.dstack([sq, spq, iq]).astype(np.float32), (Hm @ Sq).astype(np.float32), (W, H),
                                 flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_CONSTANT,
                                 borderValue=(exposure, 0.0, 0.0))
        gate = np.clip(np.max(img, axis=2, keepdims=True) / 26.0, 0.0, 1.0)
        lit = img * lp[:, :, 0:1] + (lp[:, :, 1:2] * gate) * SPEC_BGR + (lp[:, :, 2:3] * gate) * ICE_BGR
        canvas = np.clip(lit, 0, 255).astype(np.uint8)
        dof = base.clamp01((zoom - 1.15) / 1.80) * 0.72

    shift_op = ss(14.0, 15.05, t)
    line_op = ss(14.25, 15.25, t) * 0.85
    khaos_op = ss(16.0, 16.90, t)

    if t >= V["start"] - 0.03:
        P_now = liquid_params(vid, t)
        apply_sympathetic_chrome_reflections(canvas, G, P_now)
        text_cush = np.clip(G["cush_shift"] * shift_op + G["cush_khaos"] * khaos_op, 0.0, 1.0)
        prem, a = liquid_layer(vid, G, t, text_cush)
        if prem is not None:
            y0, y1, x0, x1 = G["roi"]
            reg = canvas[y0:y1, x0:x1].astype(np.float32)
            reg = reg * (1.0 - a[..., None]) + prem
            canvas[y0:y1, x0:x1] = np.clip(reg, 0, 255).astype(np.uint8)

    glint = 0.28 * math.exp(-((t - 16.25) / 0.95) ** 2)
    canvas = base.finish_post_fx(canvas, A, dof, glint_amp=glint)

    if shift_op > 0.003:
        base.composite_typo_patch(canvas, A["typo_shift"], opacity=shift_op, dy_offset=6.0 * (1.0 - shift_op))
    if line_op > 0.003:
        base.composite_typo_patch(canvas, A["typo_line"], opacity=line_op)
    if khaos_op > 0.003:
        sweep = base.clamp01((t - 16.0) / 1.15) if t >= 16.0 else None
        base.composite_typo_patch(canvas, A["typo_khaos"], opacity=khaos_op, sweep_prog=sweep, sweep_intensity=1.18)

    if t < 0.55:
        canvas = np.clip(canvas.astype(np.float32) * ss(0.0, 0.55, t), 0, 255).astype(np.uint8)
    return canvas


SHEET_TIMES = [2.0, 6.2, 9.6, 12.6, 17.4]


def render_video(vid, A, G):
    V = VARIANTS[vid]
    os.makedirs(OUT_DIR, exist_ok=True)
    out = os.path.join(OUT_DIR, V["file"])
    cmd = [
        imageio_ffmpeg.get_ffmpeg_exe(), "-y",
        "-f", "rawvideo", "-vcodec", "rawvideo",
        "-s", f"{W}x{H}", "-pix_fmt", "bgr24", "-r", str(FPS),
        "-i", "-",
        "-an",  # STRICTLY SILENT — ZERO AUDIO STREAMS
        "-c:v", "libx264", "-preset", "medium", "-crf", "15",
        "-g", str(FPS), "-pix_fmt", "yuv420p", "-r", str(FPS),
        "-movflags", "+faststart",
        out,
    ]
    proc = subprocess.Popen(cmd, stdin=subprocess.PIPE, stdout=subprocess.DEVNULL, stderr=subprocess.PIPE)
    sheet = {int(round(s * FPS)): s for s in SHEET_TIMES}
    tiles = []
    t0 = time.time()
    print(f"Rendering [SILENT LIQUID V4] {V['file']} ({N_FRAMES} frames @ {W}x{H} {FPS}fps)...", flush=True)
    for i in range(N_FRAMES):
        fr = render_frame(vid, A, G, i)
        proc.stdin.write(fr.tobytes())
        if i in sheet:
            tile = cv2.resize(fr, (360, 640), interpolation=cv2.INTER_AREA)
            cv2.putText(tile, f"{vid.upper()}  {sheet[i]:04.1f}s", (14, 34),
                        cv2.FONT_HERSHEY_SIMPLEX, 0.54, (235, 240, 248), 1, cv2.LINE_AA)
            tiles.append(tile)
        if (i + 1) % 72 == 0 or i == N_FRAMES - 1:
            dt = time.time() - t0
            print(f"  [{vid}] {i + 1}/{N_FRAMES} ({dt:.1f}s · {(i + 1) / max(dt, 0.1):.1f} fps)", flush=True)
    proc.stdin.close()
    err = proc.stderr.read().decode(errors="ignore")
    if proc.wait() != 0:
        raise RuntimeError(err[-600:])
    cv2.imwrite(os.path.join(OUT_DIR, f"sheet_{vid}.jpg"), np.hstack(tiles), [cv2.IMWRITE_JPEG_QUALITY, 93])
    cv2.imwrite(os.path.join(OUT_DIR, f"thumb_{vid}.jpg"), tiles[-1], [cv2.IMWRITE_JPEG_QUALITY, 93])
    print(f"✓ DONE {V['file']} ({os.path.getsize(out) / 1048576:.2f} MB in {time.time() - t0:.1f}s)", flush=True)


def main():
    mode = sys.argv[1] if len(sys.argv) > 1 else "all"
    A = base.build_fluid_assets()
    G = build_liquid_geometry(A)

    if mode == "preview":
        qc = [1.5, 5.5, 8.7, 9.6, 10.8, 12.6, 14.8, 17.4]
        rows, zooms = [], []
        t0 = time.time()
        for vid in VARIANTS:
            tiles = []
            for ts in qc:
                fr = render_frame(vid, A, G, int(round(ts * FPS)))
                tl = cv2.resize(fr, (240, 427), interpolation=cv2.INTER_AREA)
                cv2.putText(tl, f"{vid[:6]} {ts:.1f}s", (8, 24),
                            cv2.FONT_HERSHEY_SIMPLEX, 0.48, (255, 255, 255), 1, cv2.LINE_AA)
                tiles.append(tl)
            rows.append(np.hstack(tiles))
            fz = render_frame(vid, A, G, int(round(11.4 * FPS)))
            zooms.append(cv2.resize(fz[320:1600, 60:1020], (480, 640), interpolation=cv2.INTER_AREA))
            diffs = [
                np.abs(
                    render_frame(vid, A, G, k + 1).astype(np.float32)
                    - render_frame(vid, A, G, k).astype(np.float32)
                ).mean()
                for k in (188, 232, 300)
            ]
            print(f"  {vid}: consecutive-frame mean diff @7.83s/9.67s/12.50s = " + ", ".join(f"{x:.2f}" for x in diffs))
        cv2.imwrite(os.path.join(SCRATCH_DIR, "qa_liquid_24frames.jpg"), np.vstack(rows), [cv2.IMWRITE_JPEG_QUALITY, 92])
        cv2.imwrite(os.path.join(SCRATCH_DIR, "qa_liquid_zoom_11s.jpg"), np.hstack(zooms), [cv2.IMWRITE_JPEG_QUALITY, 94])
        print(f"✓ preview rendered in {time.time() - t0:.1f}s")
        return

    targets = list(VARIANTS) if mode == "all" else [mode]
    for vid in targets:
        render_video(vid, A, G)


if __name__ == "__main__":
    main()
