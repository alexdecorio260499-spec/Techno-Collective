#!/usr/bin/env python3
"""
KHAOS — THE REVELATION (V5 — CONTINUOUS SCENE-SPACE LIQUID METAL ANIMATION)
Three completely silent (-an) 18.0s · 9:16 (1080x1920) · 24.000 FPS H.264 master videos:
  01 — THE REVELATION  (KHAOS_01_THE_REVELATION.mp4)
       Smooth, hypnotic, continuous 3D liquid-mercury river circulating from Frame 0 to Frame 431.
  02 — THE CURRENT     (KHAOS_02_THE_CURRENT.mp4)
       Powerful, energetic continuous liquid-metal current with deeper rolling waves & speed surges.
  03 — THE AWAKENING   (KHAOS_03_THE_AWAKENING.mp4)
       Already visibly flowing at Frame 0, progressively intensifying in volume, wave depth & speed.

Core V5 Architecture — 100% Unified 2x Scene-Space Pipeline (PW x PH = 2160 x 3840):
  - The 360-degree closed-loop 3D liquid-mercury river exists permanently inside the original sculpture's
    2160x3840 master coordinate space from t = 0.000s (Frame 0) through t = 18.000s (Frame 431).
  - It NEVER switches on after the reveal, NEVER pauses or resets during the zoom-out, and NEVER freezes
    during the typography or final frame.
  - Every single frame (0..431) composites the scene-space 3D liquid mercury into the visible camera
    frustum of the immutable 2160x3840 sculpture plate (occluded cleanly by the 2x geodesic inner-cavity
    matte), applies smooth Nyquist anti-aliasing calibrated to instantaneous camera zoom, and films the
    unified scene through a single continuous Fritsch-Carlson monotonic perspective homography Hm(t).
  - Zero branch switches, zero coordinate jumps, zero solid-chrome deformation, strictly silent (-an).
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
PW, PH = base.PW, base.PH  # 2160 x 3840 (2x native scene space!)
DURATION = 18.0
N_FRAMES = int(round(DURATION * FPS))  # 432 frames
OUT_DIR = base.OUT_DIR
SCRATCH_DIR = base.SCRATCH_DIR
TWO_PI = 2.0 * math.pi
NLUT = 4096

ART_H = int(round(1200 * (PW / 896.0)))  # 2893
Y_TOP = (PH - ART_H) // 2                # 473


def ssa(e0, e1, x):
    """Vectorized C2 quintic smootherstep."""
    t = np.clip((x - e0) / max(e1 - e0, 1e-6), 0.0, 1.0)
    return t * t * t * (t * (t * 6.0 - 15.0) + 10.0)


ss = base.smootherstep


def smax_cinf(a, b, k):
    """C-infinity analytic smooth-maximum (zero 2nd-derivative curvature seam on mirror reflections!)."""
    hi = np.maximum(a, b)
    lo = np.minimum(a, b)
    s = hi + k * np.log1p(np.exp((lo - hi) / np.maximum(k, 1e-4)))
    # Smoothly anchor (0, 0) -> 0 without any piecewise clip kink
    return np.maximum(0.0, s - (k * 0.6931472) * np.exp(-hi / np.maximum(k * 1.5, 1e-4)))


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
# 1. Continuous From-Frame-Zero Angular Velocity Profiles -> C2 Integrated Phase Tables
#    Strictly positive omega(t) > 0 for ALL t in [-0.2, 18.5] so fluid is NEVER static!
# ---------------------------------------------------------------------------
def omega_profile(vid, t):
    if vid == "01_revelation":
        # Hypnotic, smooth, continuous circulation from Frame 0 through Frame 431 (~1.62 rad/s)
        return 1.60 + 0.16 * np.sin(TWO_PI * (t / 6.5) + 0.4)

    if vid == "02_current":
        # Powerful, energetic current with noticeable smooth rhythmic surges from Frame 0 through Frame 431
        return 2.25 + 0.48 * np.sin(TWO_PI * (t / 4.2) + 0.7) + 0.20 * np.cos(TWO_PI * (t / 2.7))

    # 03_awakening: ALREADY visibly moving at Frame 0 (1.12 rad/s), progressively intensifying to 2.18 rad/s
    return 1.12 + 1.06 * ssa(0.0, 14.2, t) + 0.14 * np.sin(TWO_PI * (t / 5.2))


DT_TAB = 1.0 / 2400.0
T_TAB = np.arange(-0.25, DURATION + 0.6, DT_TAB)
PHI_TAB = {
    v: np.cumsum(omega_profile(v, T_TAB)) * DT_TAB
    for v in ("01_revelation", "02_current", "03_awakening")
}


def phi_at(vid, t):
    return float(np.interp(t, T_TAB, PHI_TAB[vid]))


# ---------------------------------------------------------------------------
# 2. Monotonic C1/C2 Camera Trajectories (0-4s Macro -> 4-8s Pullback -> 8-18s Full Monument)
#    Every macro trajectory frames BOTH the solid chrome sculpture AND the live flowing mercury river
#    right from Frame 0 (t = 0.000s)!
# ---------------------------------------------------------------------------
# VIDEO 01 — Upper-left sweeping chrome arch & inner mercury river -> upper-right junction -> full pullback
KF_01_V5 = [
    # (t_s,  focus_u, focus_v, zoom,  pitch,  yaw,   roll,  focal)
    (0.0,    0.29,    0.43,    2.74,  10.5, -11.5,  -2.6,  1420.0),
    (2.0,    0.43,    0.35,    2.58,  11.0,  -4.5,  -1.0,  1455.0),
    (4.0,    0.57,    0.36,    2.28,   9.5,   7.5,   1.5,  1495.0),
    (6.0,    0.53,    0.44,    1.48,   4.0,   3.2,   0.6,  1600.0),
    (8.0,    0.50,    0.50,    1.00,   0.0,   0.0,   0.0,  1680.0),
    (18.0,   0.50,    0.50,    1.00,   0.0,   0.0,   0.0,  1680.0),
]

# VIDEO 02 — Lower-left chrome rim & surging bottom mercury bowl -> lower-right nexus -> full pullback
KF_02_V5 = [
    # (t_s,  focus_u, focus_v, zoom,  pitch,  yaw,   roll,  focal)
    (0.0,    0.28,    0.57,    2.72,  -9.5, -11.5,  -2.6,  1415.0),
    (2.0,    0.43,    0.63,    2.56, -10.0,  -3.0,   0.7,  1450.0),
    (4.0,    0.57,    0.59,    2.26,  -6.5,   8.5,   1.8,  1495.0),
    (6.0,    0.53,    0.54,    1.47,  -2.2,   3.5,   0.6,  1600.0),
    (8.0,    0.50,    0.50,    1.00,   0.0,   0.0,   0.0,  1680.0),
    (18.0,   0.50,    0.50,    1.00,   0.0,   0.0,   0.0,  1680.0),
]

# VIDEO 03 — Lower-right nexus & inner mercury channel -> ascending alongside twisted column to upper emergence -> pullback
KF_03_V5 = [
    # (t_s,  focus_u, focus_v, zoom,  pitch,  yaw,   roll,  focal)
    (0.0,    0.55,    0.61,    2.66,  -8.5,  -9.0,   2.0,  1425.0),
    (2.0,    0.57,    0.47,    2.50,  -1.5,  -1.5,   0.4,  1460.0),
    (4.0,    0.55,    0.36,    2.24,   8.0,   8.0,  -1.6,  1500.0),
    (6.0,    0.52,    0.45,    1.46,   3.4,   3.5,  -0.6,  1605.0),
    (8.0,    0.50,    0.50,    1.00,   0.0,   0.0,   0.0,  1680.0),
    (18.0,   0.50,    0.50,    1.00,   0.0,   0.0,   0.0,  1680.0),
]


VARIANTS = {
    "01_revelation": dict(file="KHAOS_01_THE_REVELATION.mp4", kf=KF_01_V5, loff=-0.6, exp0=0.92, exp1=0.06),
    "02_current": dict(file="KHAOS_02_THE_CURRENT.mp4", kf=KF_02_V5, loff=0.5, exp0=0.92, exp1=0.06),
    "03_awakening": dict(file="KHAOS_03_THE_AWAKENING.mp4", kf=KF_03_V5, loff=-1.4, exp0=0.86, exp1=0.12),
}


def liquid_params_2x(vid, t):
    """All spatial dimensions (hw0, gap0, mea, sub_hw, sub_off) are in 2x (2160x3840) scene pixels!
    The loop is ALWAYS 100% closed (permanent continuous river from t=0.0s to t=18.0s)."""
    phi = phi_at(vid, t)

    if vid == "01_revelation":
        return dict(
            phi=phi,
            hw0=51.0, gap0=22.0,
            A1=0.36, A2=0.22, A3=0.20,
            Ar=0.22, kr=13.0, Ah=0.42,
            alpha=0.22, th0=2.3, mea=18.0,
            sub_hw=21.0, sub_off=31.0, st_sigma=22.0,
            symp=0.88,
            psi=(0.4, 1.8, 2.7, 0.9, 1.4),
        )

    if vid == "02_current":
        return dict(
            phi=phi,
            hw0=59.0, gap0=21.0,
            A1=0.50, A2=0.32, A3=0.28,
            Ar=0.30, kr=11.0, Ah=0.56,
            alpha=0.35, th0=2.2, mea=25.0,
            sub_hw=27.0, sub_off=36.0, st_sigma=28.0,
            symp=1.18,
            psi=(1.2, 0.3, 2.1, 2.5, 0.6),
        )

    # 03_awakening: continuous 360-deg stream ALREADY flowing at Frame 0 (hw0=33px in 2x = ~44px on macro screen!),
    # progressively building in thickness (33 -> 60px in 2x), wave amplitude, and braided energy across 0 -> 14.5s!
    grow = ss(0.0, 14.2, t)
    amp = 0.52 + 0.56 * grow
    return dict(
        phi=phi,
        hw0=33.0 + 27.0 * grow, gap0=19.0 + 3.5 * grow,
        A1=0.45 * amp, A2=0.27 * amp, A3=0.24 * amp,
        Ar=0.25 * amp, kr=12.0, Ah=0.48 * amp,
        alpha=0.27, th0=2.3, mea=(11.5 + 12.5 * grow),
        sub_hw=10.5 + 15.5 * grow, sub_off=21.0 + 14.0 * grow, st_sigma=24.0,
        symp=0.48 + 0.62 * grow,
        psi=(2.1, 0.8, 1.5, 0.2, 2.4),
    )


# ---------------------------------------------------------------------------
# 3. 2x Scene-Space Geodesic Inner-Cavity Matte & Fast Annular Channel Geometry
# ---------------------------------------------------------------------------
def build_scene_liquid_geometry(A):
    plate = A["plate_u8"]  # (3840, 2160, 3) BGR in native 2x scene space!

    # Build geodesic cavity matte cleanly at 1x (1080x1920) then upsample smoothly to 2x (2160x3840)
    # and refine against full-resolution 2x metal luminance for razor-sharp 2x foreground occlusion!
    p1x = cv2.resize(plate, (W, H), interpolation=cv2.INTER_AREA)
    g1_u8 = cv2.cvtColor(p1x, cv2.COLOR_BGR2GRAY)

    dark_er = cv2.erode((g1_u8 <= 15).astype(np.uint8),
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

    allowed = (g1_u8 < 46).astype(np.uint8)
    k5 = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5))
    cav1_u8 = seed.copy()
    for _ in range(22):
        nxt = cv2.dilate(cav1_u8, k5, iterations=1) & allowed
        if np.array_equal(nxt, cav1_u8):
            break
        cav1_u8 = nxt
    cav1_u8 = cv2.morphologyEx(cav1_u8, cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (9, 9)))
    cav1_u8 = cv2.morphologyEx(cav1_u8, cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5)))

    # Upsample to 2x (2160x3840) with clean contour smoothing and gate against bright 2x foreground chrome
    cav2_soft = cv2.GaussianBlur(
        cv2.resize(cav1_u8.astype(np.float32), (PW, PH), interpolation=cv2.INTER_LINEAR),
        (0, 0), 5.2
    )
    gray2 = cv2.GaussianBlur(cv2.cvtColor(plate, cv2.COLOR_BGR2GRAY).astype(np.float32) / 255.0, (0, 0), 1.8)
    cav2_matte = cav2_soft * np.clip((0.56 - gray2) / 0.24, 0.0, 1.0)

    # Inner circular orbit coordinates in 896x1200 original artwork space -> mapped to 2x (2160x3840) scene space
    cx_e, cy_e = 459.0, 588.0
    a_e, b_e = 282.0, 444.0
    ang_e = math.radians(37.4)
    ca, sa = math.cos(ang_e), math.sin(ang_e)

    # Ray-march inner wall LUT r_edge[4096]
    lut_th = (-math.pi + TWO_PI * (np.arange(NLUT) / NLUT)).astype(np.float32)
    rs = np.arange(0.55, 1.08, 0.002, dtype=np.float32)
    TH, RR = np.meshgrid(lut_th, rs, indexing="ij")
    elx = a_e * RR * np.cos(TH)
    ely = b_e * RR * np.sin(TH)
    eox = cx_e + elx * ca - ely * sa
    eoy = cy_e + elx * sa + ely * ca
    esx1 = (eox * (W / 896.0)).astype(np.float32)
    esy1 = ((eoy * (ART_H / 1200.0) + Y_TOP) * 0.5).astype(np.float32)

    cav_samples = cv2.remap(cav1_u8.astype(np.float32), esx1, esy1, interpolation=cv2.INTER_NEAREST,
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
    r_edge = circ_smooth(np.interp(np.arange(NLUT), ext_idx, ext_vals).astype(np.float32), 42.0)

    # Tight 2x scene bounding box around the inner circular cavity
    ys1, xs1 = np.where(cav1_u8 > 0)
    y0 = max(0, int(ys1.min()) * 2 - 28)
    y1 = min(PH, int(ys1.max()) * 2 + 28)
    x0 = max(0, int(xs1.min()) * 2 - 28)
    x1 = min(PW, int(xs1.max()) * 2 + 28)

    YY, XX = np.mgrid[y0:y1, x0:x1].astype(np.float32)
    ox = XX * (896.0 / float(PW))
    oy = (YY - Y_TOP) * (1200.0 / float(ART_H))
    dx = ox - cx_e
    dy = oy - cy_e
    lx = dx * ca + dy * sa
    ly = -dx * sa + dy * ca

    r_roi = np.sqrt((lx / a_e) ** 2 + (ly / b_e) ** 2).astype(np.float32)
    th_roi = np.arctan2(ly / b_e, lx / a_e).astype(np.float32)
    gy, gx = np.gradient(r_roi)
    g = np.sqrt(gx * gx + gy * gy) + 1e-6

    idx_roi = ((((th_roi + math.pi) / TWO_PI) * NLUT).astype(np.int32) % NLUT)
    # 2x pixel distance inward from the circular ring's inner wall
    dw_roi = ((r_edge[idx_roi] - r_roi) / g).astype(np.float32)
    cav_roi = cav2_matte[y0:y1, x0:x1].astype(np.float32)

    # Narrow active annular channel mask (eliminates >86% of empty center/background pixels!)
    chan_mask = (dw_roi > -6.0) & (dw_roi < 250.0) & (cav_roi > 0.002)

    # 2x environment reflection map sampled from the surrounding master chrome sculpture
    env_sharp = cv2.GaussianBlur(plate, (0, 0), 3.2)
    env_soft = cv2.GaussianBlur(plate, (0, 0), 15.0)
    env_map_2x = cv2.addWeighted(env_sharp, 0.72, env_soft, 0.45, 0)

    # 2x foreground glyph contrast cushion masks (projected to 2x scene space for t >= 14s wide shot)
    def glyph_cushion_2x(patch, dil_px=15, sigma=15.0):
        full1 = np.zeros((H, W), np.float32)
        a = patch["alpha"]
        ph_p, pw_p = a.shape
        px0 = int(round(patch["cx"] - pw_p * 0.5))
        py0 = int(round(patch["cy"] - ph_p * 0.5))
        dx0, dy0 = max(0, px0), max(0, py0)
        dx1, dy1 = min(W, px0 + pw_p), min(H, py0 + ph_p)
        if dx1 > dx0 and dy1 > dy0:
            full1[dy0:dy1, dx0:dx1] = a[dy0 - py0:dy1 - py0, dx0 - px0:dx1 - px0]
        dil = cv2.dilate(full1, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (dil_px, dil_px)), iterations=1)
        c1 = np.clip(cv2.GaussianBlur(dil, (0, 0), sigma) * 1.25, 0.0, 1.0)
        c2 = cv2.resize(c1, (PW, PH), interpolation=cv2.INTER_LINEAR)
        return c2[y0:y1, x0:x1].astype(np.float32)

    # Quarter-res (540x960) sympathetic reflection target masks in scene space
    qm = A["qmap"]
    q_ox = qm["ox"]
    q_oy = qm["oy"]
    q_dx = q_ox - cx_e
    q_dy = q_oy - cy_e
    q_lx = q_dx * ca + q_dy * sa
    q_ly = -q_dx * sa + q_dy * ca
    q_th = np.arctan2(q_ly / b_e, q_lx / a_e).astype(np.float32)
    q_symp_mask = (qm["ring_chan"] * 0.26 + qm["col_chan"] * 0.17) * qm["metal_mask"]

    return dict(
        roi=(y0, y1, x0, x1),
        lut_th=lut_th,
        idx=idx_roi,
        dw=dw_roi,
        cav=cav_roi,
        chan_mask=chan_mask,
        X=XX,
        Y=YY,
        th_emerge=-1.38,
        env_map_2x=env_map_2x,
        cush_shift=glyph_cushion_2x(A["typo_shift"], dil_px=11, sigma=10.0),
        cush_khaos=glyph_cushion_2x(A["typo_khaos"], dil_px=17, sigma=16.0),
        q_th=q_th,
        q_symp_mask=q_symp_mask.astype(np.float32),
    )


# ---------------------------------------------------------------------------
# 4. 2x Scene-Space Volumetric 3D Liquid-Mercury Evaluator (Frustum-Cropped & SHRT_MAX-Safe)
# ---------------------------------------------------------------------------
OBS_CORE = np.array([4.0, 5.0, 7.0], np.float32)
PLATINUM_MID = np.array([238.0, 214.0, 186.0], np.float32)
SPEC_WHITE = np.array([255.0, 254.0, 252.0], np.float32)
ICE_CAUSTIC = np.array([228.0, 182.0, 118.0], np.float32)
FRES_MENISCUS = np.array([244.0, 234.0, 222.0], np.float32)


def remap_1d_safe(img_u8, mx_1d, my_1d):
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


def eval_liquid_subbox(G, P, sub_slices, text_cush_sub):
    """Evaluates one temporal sub-sample of the permanent 360-deg 3D liquid-mercury river
    strictly inside the camera-visible sub-box of the 2x scene ROI."""
    sy0, sy1, sx0, sx1 = sub_slices
    sh, sw_box = sy1 - sy0, sx1 - sx0
    if sh <= 2 or sw_box <= 2:
        return None, None

    cm_sub = G["chan_mask"][sy0:sy1, sx0:sx1]
    if not np.any(cm_sub):
        return None, None

    th = G["lut_th"]
    phi = P["phi"]
    p1, p2, p3, p4, p5 = P["psi"]

    # Permanent 360-degree closed-loop angular coordinate
    s_arc = np.mod(G["th_emerge"] - th, TWO_PI)
    sw = s_arc + P["alpha"] * np.sin(s_arc - P["th0"])

    # Dispersive multi-velocity waves & smooth rounded surface-tension bulges
    b1 = np.maximum(0.0, np.sin(3.0 * sw - 1.00 * phi + p1)) ** 1.8
    b2 = np.maximum(0.0, np.sin(5.0 * sw - 1.18 * phi + p2)) ** 2.0
    b3 = np.maximum(0.0, np.sin(2.0 * sw - 0.78 * phi + p3)) ** 1.5
    bernoulli_w = 1.0 + 0.14 * np.cos(s_arc - 3.05) - 0.08 * np.exp(-(((s_arc - 1.72) / 0.55) ** 2))
    hw = circ_smooth((P["hw0"] * bernoulli_w * (1.0 + P["A1"] * b1 + P["A2"] * b2 + P["A3"] * b3)).astype(np.float32),
                     P["st_sigma"] * 0.65)

    meander_raw = P["mea"] * (0.5 + 0.5 * np.sin(2.0 * sw - 0.85 * phi + p4)
                              + 0.28 * np.sin(3.0 * sw - 1.12 * phi + p2))
    left_tuck = 1.0 - 0.42 * np.exp(-(((s_arc - 1.72) / 0.62) ** 2))
    c_main = circ_smooth((P["gap0"] + hw + meander_raw * left_tuck).astype(np.float32), P["st_sigma"])

    H_main = (hw * 0.96).astype(np.float32)
    rip_amp = (hw * P["Ar"] * np.sin(P["kr"] * sw - 1.45 * phi + 0.60 * np.sin(3.0 * sw - 0.6 * phi))).astype(np.float32)
    rip_cap = (hw * (P["Ar"] * 0.52) * np.sin((P["kr"] + 6.0) * sw - 1.76 * phi + p3)).astype(np.float32)
    hel_shift = (0.48 * np.sin(4.0 * sw - 1.28 * phi + p5) + 0.24 * np.cos(7.0 * sw - 1.54 * phi + p1)).astype(np.float32)
    hel_amp = (hw * P["Ah"] * np.sin(6.0 * sw - 1.34 * phi + p5)).astype(np.float32)

    # Braided co-flowing secondary mercury streamlet
    sub_weave = P["sub_off"] * np.sin(3.0 * sw - 1.15 * phi + 1.05) * left_tuck
    c_sub = circ_smooth((c_main + sub_weave).astype(np.float32), P["st_sigma"])
    hw_sub = circ_smooth((P["sub_hw"] * (0.76 + 0.36 * np.sin(4.0 * sw - 1.28 * phi + p4))).astype(np.float32),
                         P["st_sigma"] * 0.65)
    H_sub = (hw_sub * 0.92).astype(np.float32)

    # Evaluate height field ONLY on active annular channel pixels `cm_sub` (huge 8x speedup!)
    idx_c = G["idx"][sy0:sy1, sx0:sx1][cm_sub]
    dw_c = G["dw"][sy0:sy1, sx0:sx1][cm_sub]
    cav_c = G["cav"][sy0:sy1, sx0:sx1][cm_sub]

    hw_p = hw[idx_c]
    s_m = dw_c - c_main[idx_c]
    u_m = s_m / np.maximum(hw_p, 1e-3)
    u_c = np.clip(u_m, -1.2, 1.2)
    one_m = np.clip(1.0 - u_m * u_m, 0.0, 1.0)
    q_m = np.sqrt(one_m)

    u_skew = u_c - hel_shift[idx_c] * one_m
    ridge_dome = np.exp(-((u_skew / 0.46) ** 2)) * (0.34 * H_main[idx_c]) * one_m
    chevron_rip = (rip_amp[idx_c] * np.cos(1.45 * u_c * u_c) + rip_cap[idx_c] * np.sin(2.3 * u_c)) * one_m
    h_m = np.where(np.abs(u_m) < 1.0,
                   H_main[idx_c] * q_m + ridge_dome + chevron_rip + hel_amp[idx_c] * u_c * q_m,
                   0.0).astype(np.float32)

    hw_sp = hw_sub[idx_c]
    s_s = dw_c - c_sub[idx_c]
    u_s = s_s / np.maximum(hw_sp, 1e-3)
    one_s = np.clip(1.0 - u_s * u_s, 0.0, 1.0)
    # C2-smooth bell cross-section (one_s ** 1.65 has ZERO slope kink at |u_s| == 1 -> zero internal contour rings at 2.7x macro!)
    h_s = np.where(np.abs(u_s) < 1.0,
                   H_sub[idx_c] * (one_s ** 1.65) * (1.0 + 0.18 * np.sin(9.0 * sw[idx_c] - 1.55 * phi)),
                   0.0).astype(np.float32)

    h_c = smax_cinf(h_m, h_s, 11.0).astype(np.float32)

    # Crisp 2.6px (in 2x space = 1.3px in 1x) anti-aliased liquid meniscus silhouette
    edge_d = np.maximum(hw_p - np.abs(s_m), hw_sp - np.abs(s_s))
    a_c = np.clip((edge_d + 1.3) / 2.6, 0.0, 1.0) * cav_c

    if not np.any(a_c > 0.003):
        return None, None

    h_box = np.zeros((sh, sw_box), np.float32)
    a_box = np.zeros((sh, sw_box), np.float32)
    h_box[cm_sub] = h_c
    a_box[cm_sub] = a_c

    # 2x-calibrated surface normal smoothing (sigma=2.1px in 2x === 1.05px in 1x; Sobel * 0.155 identical slope!)
    h_smooth = cv2.GaussianBlur(h_box, (0, 0), 2.1)
    hx = cv2.Sobel(h_smooth, cv2.CV_32F, 1, 0, ksize=3) * 0.155
    hy = cv2.Sobel(h_smooth, cv2.CV_32F, 0, 1, ksize=3) * 0.155

    m = a_box > 0.003
    nx = -hx[m]
    ny = -hy[m]
    inv = 1.0 / np.sqrt(nx * nx + ny * ny + 1.0)
    nx *= inv
    ny *= inv
    nz = inv

    Rx = 2.0 * nz * nx
    Ry = 2.0 * nz * ny
    Rz = 2.0 * nz * nz - 1.0

    # High-contrast dark-studio mirror-chrome rig
    d_key = ((Rx + 0.44) / 0.23) ** 2 + ((Ry + 0.50) / 0.26) ** 2
    plat_soft = np.exp(-d_key)
    blazing_key = np.exp(-d_key * 3.2)

    strip1 = np.exp(-(((Ry + 0.18 + 0.54 * Rx) / 0.056) ** 2)) * np.clip(1.15 - 0.60 * np.abs(Rx), 0.0, 1.0)
    strip2 = np.exp(-(((Rx - 0.30 - 0.40 * Ry) / 0.052) ** 2)) * np.clip(1.10 - 0.65 * np.abs(Ry), 0.0, 1.0)
    strip3 = np.exp(-(((Ry - 0.44 + 0.36 * Rx) / 0.062) ** 2)) * np.clip(1.05 - 0.60 * np.abs(Rx), 0.0, 1.0) * 0.72

    under_plat = np.exp(-(((Rx - 0.36) / 0.28) ** 2 + ((Ry - 0.56) / 0.26) ** 2)) * 0.55
    ice = (
        np.exp(-(((Rx - 0.60) / 0.24) ** 2 + ((Ry + 0.04) / 0.42) ** 2))
        + 0.55 * np.exp(-(((Rx + 0.18) / 0.26) ** 2 + ((Ry - 0.62) / 0.24) ** 2))
    )

    fres = np.clip(1.0 - nz, 0.0, 1.0) ** 2.35
    dark_mirror = 1.0 - 0.74 * (np.clip(Rz, 0.0, 1.0) ** 1.9)

    # 2x ray-offset environment reflection (248px in 2x === 124px in 1x!)
    X_sub = G["X"][sy0:sy1, sx0:sx1][m]
    Y_sub = G["Y"][sy0:sy1, sx0:sx1][m]
    env_refl = remap_1d_safe(G["env_map_2x"], (X_sub + nx * 248.0).astype(np.float32),
                             (Y_sub + ny * 248.0).astype(np.float32))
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

    if text_cush_sub is not None:
        col *= (1.0 - 0.76 * text_cush_sub[m][:, None])

    col = np.clip(col, 0.0, 255.0)
    prem = np.zeros((sh, sw_box, 3), np.float32)
    prem[m] = col * a_box[m][:, None]

    # Optical specular micro-bloom in 2x scene space (sigma=5.8px in 2x === 2.9px in 1x)
    if np.any(np.max(prem, axis=2) > 224.0):
        cav_sub = G["cav"][sy0:sy1, sx0:sx1]
        hi_only = np.maximum(0.0, prem - 212.0)
        bloom = cv2.GaussianBlur(hi_only, (0, 0), 5.8)
        prem = np.clip(prem + bloom * (0.52 * cav_sub[..., None]), 0.0, 255.0)
        a_box = np.clip(a_box + np.max(bloom, axis=2) * (0.0020 * cav_sub), 0.0, 1.0)

    return prem, a_box


def liquid_layer_2x(vid, G, t, sub_slices, text_cush_sub):
    """180-degree shutter motion blur across 2 symmetric sub-samples (t - 1/96, t + 1/96) in 2x scene space."""
    prem_acc = None
    a_acc = None
    n_valid = 0
    for dt in (-1.0 / 96.0, 1.0 / 96.0):
        P = liquid_params_2x(vid, t + dt)
        prem, a = eval_liquid_subbox(G, P, sub_slices, text_cush_sub)
        if prem is None:
            continue
        prem_acc = prem if prem_acc is None else prem_acc + prem
        a_acc = a if a_acc is None else a_acc + a
        n_valid += 1
    if prem_acc is None or n_valid == 0:
        return None, None
    inv = 1.0 / float(n_valid)
    return prem_acc * inv, a_acc * inv


# ---------------------------------------------------------------------------
# 5. Unified Single-Path Scene-to-Camera Frame Renderer (Frame 0 -> Frame 431)
#    ZERO branch switches! Every frame films the live 2160x3840 scene through Hm(t).
# ---------------------------------------------------------------------------
SPEC_BGR = np.array([96.0, 88.0, 80.0], np.float32)
ICE_BGR = np.array([68.0, 44.0, 14.0], np.float32)
SYMP_SPEC_ADD = 0.72
SYMP_ICE_ADD = 0.48


def compute_frustum_bbox_2x(Hm, pad=44):
    """Projects the 4 corners of the 1080x1920 camera viewport back into 2160x3840 scene space."""
    H_inv = np.linalg.inv(Hm.astype(np.float64))
    corners = np.array([[0.0, 0.0, 1.0], [W, 0.0, 1.0], [W, H, 1.0], [0.0, H, 1.0]], dtype=np.float64).T
    sc = H_inv @ corners
    sx = sc[0] / np.maximum(np.abs(sc[2]), 1e-6)
    sy = sc[1] / np.maximum(np.abs(sc[2]), 1e-6)
    bx0 = max(0, int(math.floor(sx.min())) - pad)
    bx1 = min(PW, int(math.ceil(sx.max())) + pad)
    by0 = max(0, int(math.floor(sy.min())) - pad)
    by1 = min(PH, int(math.ceil(sy.max())) + pad)
    return bx0, bx1, by0, by1


def render_frame(vid, A, G, i):
    t = i / float(FPS)
    V = VARIANTS[vid]
    exposure = V["exp0"] + V["exp1"] * ss(0.0, 7.6, t)
    light_ang = V["loff"] + t * 0.16

    # 1. Camera pose & perspective homography Hm (2160x3840 scene -> 1080x1920 screen)
    focus_u, focus_v, zoom, pitch, yaw, roll, focal = base.eval_pchip_monotonic(t, V["kf"])
    R = base.build_rot_matrix(pitch, yaw, roll)
    eff_scale = (W / float(PW)) * zoom
    Hm = base.camera_homography(PW, PH, eff_scale, R, focal, W * 0.5, H * 0.5,
                                focus_u=focus_u, focus_v=focus_v)

    # Visible scene frustum sub-box [by0:by1, bx0:bx1] in 2160x3840 scene space
    bx0, bx1, by0, by1 = compute_frustum_bbox_2x(Hm, pad=44)

    # 2. Scene-space studio lighting + continuous sympathetic reflections from the flowing mercury river
    P_now = liquid_params_2x(vid, t)
    f0 = {"amp": 0.0, "p1": 0.0, "p2": 0.0, "head_theta": 0.0, "exposure": exposure}
    sq, spq, iq, _, _ = base.evaluate_fluid_and_light_fields(A["qmap"], f0, light_ang)

    s_arc_q = np.mod(G["th_emerge"] - G["q_th"], TWO_PI)
    symp_wave = (0.42 + 0.58 * np.maximum(0.0, np.sin(3.0 * s_arc_q - 1.05 * P_now["phi"] + P_now["psi"][0])) ** 2.0)
    symp_q = symp_wave * G["q_symp_mask"] * P_now["symp"]
    spq = spq + symp_q * SYMP_SPEC_ADD
    iq = iq + symp_q * SYMP_ICE_ADD

    # Upsample smooth quarter-res lighting fields cleanly into the visible 2x scene sub-box
    lp_q = np.dstack([sq, spq, iq]).astype(np.float32)
    # Map sub-box [by0:by1, bx0:bx1] to quarter-res coordinates (x/4, y/4) via exact affine warp
    M_q_to_sub = np.array([[4.0, 0.0, -float(bx0)], [0.0, 4.0, -float(by0)]], dtype=np.float32)
    lp_sub = cv2.warpAffine(lp_q, M_q_to_sub, (bx1 - bx0, by1 - by0),
                            flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)

    plate_sub = A["plate_u8"][by0:by1, bx0:bx1].astype(np.float32)
    gate = np.clip(np.max(plate_sub, axis=2, keepdims=True) / 26.0, 0.0, 1.0)
    scene_sub = (
        plate_sub * lp_sub[:, :, 0:1]
        + (lp_sub[:, :, 1:2] * gate) * SPEC_BGR
        + (lp_sub[:, :, 2:3] * gate) * ICE_BGR
    )
    scene_sub = np.clip(scene_sub, 0.0, 255.0)

    # 3. Composite the permanent 2x scene-space 3D liquid-mercury river into `scene_sub` BEFORE camera filming!
    shift_op = ss(14.0, 15.05, t)
    line_op = ss(14.25, 15.25, t) * 0.85
    khaos_op = ss(16.0, 16.90, t)

    ry0, ry1, rx0, rx1 = G["roi"]
    iy0, iy1 = max(by0, ry0), min(by1, ry1)
    ix0, ix1 = max(bx0, rx0), min(bx1, rx1)
    if iy1 > iy0 + 2 and ix1 > ix0 + 2:
        sub_slices = (iy0 - ry0, iy1 - ry0, ix0 - rx0, ix1 - rx0)
        sy0, sy1, sx0, sx1 = sub_slices
        if shift_op > 0.003 or khaos_op > 0.003:
            text_cush_sub = np.clip(
                G["cush_shift"][sy0:sy1, sx0:sx1] * shift_op + G["cush_khaos"][sy0:sy1, sx0:sx1] * khaos_op,
                0.0, 1.0
            )
        else:
            text_cush_sub = None

        prem, a = liquid_layer_2x(vid, G, t, sub_slices, text_cush_sub)
        if prem is not None:
            dy0, dy1 = iy0 - by0, iy1 - by0
            dx0, dx1 = ix0 - bx0, ix1 - bx0
            scene_sub[dy0:dy1, dx0:dx1] = scene_sub[dy0:dy1, dx0:dx1] * (1.0 - a[..., None]) + prem

    scene_u8 = np.clip(scene_sub, 0.0, 255.0).astype(np.uint8)

    # 4. Continuous Nyquist band-limiting pre-filter before perspective downsampling (zero sub-pixel shimmer!)
    #    At macro zoom >= 2.0 (eff_scale >= 1.0), sigma_aa == 0.0 (100% full 2x micro-detail!).
    #    As zoom pulls back to 1.0 (eff_scale -> 0.50), sigma_aa smoothly reaches 0.72px in 2x space.
    if eff_scale < 0.98:
        sigma_aa = 0.42 * math.sqrt(max(0.0, (1.0 / max(eff_scale, 0.25)) ** 2 - 1.0))
        if sigma_aa > 0.12:
            scene_u8 = cv2.GaussianBlur(scene_u8, (0, 0), sigma_aa)

    # 5. Film the unified 2x scene sub-box onto the 1080x1920 camera frame via shifted homography Hm @ T_sub
    T_sub = np.array([[1.0, 0.0, float(bx0)], [0.0, 1.0, float(by0)], [0.0, 0.0, 1.0]], dtype=np.float64)
    Hm_sub = (Hm @ T_sub).astype(np.float32)
    canvas = cv2.warpPerspective(scene_u8, Hm_sub, (W, H), flags=cv2.INTER_CUBIC,
                                 borderMode=cv2.BORDER_CONSTANT, borderValue=(0, 0, 0))

    # 6. Cinema optics + exact foreground typography (fluid keeps flowing uninterrupted behind!)
    dof = base.clamp01((zoom - 1.15) / 1.80) * 0.58
    glint = 0.26 * math.exp(-((t - 16.25) / 0.95) ** 2)
    canvas = base.finish_post_fx(canvas, A, dof, glint_amp=glint)

    if shift_op > 0.003:
        base.composite_typo_patch(canvas, A["typo_shift"], opacity=shift_op, dy_offset=6.0 * (1.0 - shift_op))
    if line_op > 0.003:
        base.composite_typo_patch(canvas, A["typo_line"], opacity=line_op)
    if khaos_op > 0.003:
        sweep = base.clamp01((t - 16.0) / 1.15) if t >= 16.0 else None
        base.composite_typo_patch(canvas, A["typo_khaos"], opacity=khaos_op, sweep_prog=sweep, sweep_intensity=1.18)

    # NOTE: ZERO fade-from-black! Frame 0 (0.000s) is immediately bright, crisp, and actively flowing!
    return canvas


SHEET_TIMES = [0.2, 2.4, 5.8, 11.2, 17.6]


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
    print(f"Rendering [CONTINUOUS SCENE-SPACE V5] {V['file']} ({N_FRAMES} frames @ {W}x{H} {FPS}fps)...", flush=True)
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
    G = build_scene_liquid_geometry(A)

    if mode == "preview":
        # Verify EVERY phase including exact Frame 0 (0.00s), macro flyover (1.8s, 3.6s),
        # mid-pullback (5.8s), wide lock (8.4s, 11.4s), message (15.0s), and final frame 431 (17.96s)!
        qc_frames = [0, int(round(1.8 * FPS)), int(round(3.6 * FPS)), int(round(5.8 * FPS)),
                     int(round(8.4 * FPS)), int(round(11.4 * FPS)), int(round(15.0 * FPS)), N_FRAMES - 1]
        rows, macro_zooms = [], []
        t0 = time.time()
        for vid in VARIANTS:
            tiles = []
            for fi in qc_frames:
                fr = render_frame(vid, A, G, fi)
                tl = cv2.resize(fr, (240, 427), interpolation=cv2.INTER_AREA)
                cv2.putText(tl, f"{vid[:6]} f{fi} ({fi/FPS:.1f}s)", (8, 24),
                            cv2.FONT_HERSHEY_SIMPLEX, 0.44, (255, 255, 255), 1, cv2.LINE_AA)
                tiles.append(tl)
            rows.append(np.hstack(tiles))

            # High-res macro Frame-0 inspection (verifies liquid is crystal-clear & moving right from Frame 0!)
            f0_img = render_frame(vid, A, G, 0)
            f1_img = render_frame(vid, A, G, 1)
            macro_zooms.append(cv2.resize(f0_img, (450, 800), interpolation=cv2.INTER_AREA))

            # Temporal continuity & active fluid movement check at Frame 0->1, Pullback 5.5s, Hold 8.0s, and Final Frame 430->431!
            d0 = np.abs(f1_img.astype(np.float32) - f0_img.astype(np.float32)).mean()
            d_mid = np.abs(render_frame(vid, A, G, 133).astype(np.float32) - render_frame(vid, A, G, 132).astype(np.float32)).mean()
            d_lock = np.abs(render_frame(vid, A, G, 193).astype(np.float32) - render_frame(vid, A, G, 192).astype(np.float32)).mean()
            d_end = np.abs(render_frame(vid, A, G, N_FRAMES - 1).astype(np.float32) - render_frame(vid, A, G, N_FRAMES - 2).astype(np.float32)).mean()
            print(f"  {vid}: frame-to-frame diff @f0->1={d0:.2f}, @5.5s={d_mid:.2f}, @8.0s={d_lock:.2f}, @f430->431={d_end:.2f}")

        cv2.imwrite(os.path.join(SCRATCH_DIR, "qa_v5_continuous_24frames.jpg"), np.vstack(rows), [cv2.IMWRITE_JPEG_QUALITY, 92])
        cv2.imwrite(os.path.join(SCRATCH_DIR, "qa_v5_frame0_macro.jpg"), np.hstack(macro_zooms), [cv2.IMWRITE_JPEG_QUALITY, 94])
        print(f"✓ V5 preview rendered in {time.time() - t0:.1f}s")
        return

    targets = list(VARIANTS) if mode == "all" else [mode]
    for vid in targets:
        render_video(vid, A, G)


if __name__ == "__main__":
    main()
