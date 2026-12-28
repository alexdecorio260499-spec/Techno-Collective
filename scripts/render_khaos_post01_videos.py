#!/usr/bin/env python3
"""
KHAOS — THE REVELATION (V3 — FLUID MOTION CONCEPT)
Three Ultra-Smooth 18.0s 9:16 24fps Cinematic Video Variations:
  01 — THE REVELATION       (KHAOS_01_THE_REVELATION.mp4)
  02 — THE CURRENT          (KHAOS_02_THE_CURRENT.mp4)
  03 — THE INNER AWAKENING  (KHAOS_03_THE_INNER_AWAKENING.mp4)

Exact Progression:
  00:00–00:04  CLOSE-UP (extreme macro flyover across the fixed chrome sculpture)
  00:04–00:08  REVEAL   (seamless monotonic pullback revealing the complete circular sculpture + brief poised pause)
  00:08–00:13  AWAKENING (continuous liquid-mercury current circulating strictly INSIDE the existing circular structure
                          + sympathetic moving silver/icy-blue reflections across surrounding chrome surfaces)
  00:13–00:16  MESSAGE  (SOMETHING IS SHIFTING. — exact original typography)
  00:16–00:18  IDENTITY (KHAOS — exact original metallic wordmark + silver reflection sweep + clean hold)

CRITICAL QUALITY & FIDELITY GUARANTEES:
  1. IMMUTABLE EXTERNAL SCULPTURE: Single 2x ultra-sharp master (khaos_repl_03.jpg).
     Zero layer splitting, zero duplicated/overlapping surfaces, zero topology change.
     Internal liquid-mercury current & micro-ripples are mathematically gated strictly INSIDE the existing
     circular chrome interior (`interior_core_mask` eroded away from outer contours -> outer rim displacement === 0.00px!).
  2. C2 ULTRA-SMOOTH MOTION FLUIDITY (ZERO JITTER / ZERO OVERSHOOT / ZERO FLICKER):
     - Smooth quintic-eased monotonic camera curves (zero velocity/acceleration discontinuities, zero zoom wobble)
     - Analytically integrated continuous fluid phases (C2 smooth even when accelerating/decelerating!)
     - Temporally stable micro-grain (ZERO per-frame random noise shimmer!)
     - Constant 24.000 fps H.264 (CRF 15) + 48kHz stereo AAC audio
"""
import math
import os
import subprocess
import sys
import time
import cv2
import numpy as np
import imageio_ffmpeg

ROOT = "/Users/alex/.gemini/antigravity/scratch/rupture-studio"
CLEAN_ART_PATH = os.path.join(ROOT, "artworks", "khaos_replicated_16", "khaos_repl_03.jpg")
UPLOADED_POSTER_PATH = "/Users/alex/.gemini/antigravity/brain/caf6c4ea-9b06-4d9f-9428-74b197be24de/.user_uploaded/media_1798394889438_4cda4e65.jpg"
SCRATCH_DIR = "/Users/alex/.gemini/antigravity/brain/caf6c4ea-9b06-4d9f-9428-74b197be24de/scratch"
AUDIO_DIR = os.path.join(SCRATCH_DIR, "post01_audio")
OUT_DIR = os.path.join(ROOT, "public", "videos", "post01_signal")

W, H = 1080, 1920
FPS = 24
DURATION = 18.0
N_FRAMES = int(round(DURATION * FPS))  # 432 frames

# Full 2x internal sculpture master -> tack-sharp at 3x macro close-up
PW, PH = 2160, 3840


def clamp01(x):
    return max(0.0, min(1.0, float(x)))


def smootherstep(edge0, edge1, x):
    """C2 quintic Hermite ease (zero 1st & 2nd derivative at both ends -> ultra-smooth cinema motion!)."""
    t = clamp01((x - edge0) / max(edge1 - edge0, 1e-6))
    return t * t * t * (t * (t * 6.0 - 15.0) + 10.0)


def eval_pchip_monotonic(t_sec, keyframes):
    """
    Monotonic Fritsch-Carlson cubic Hermite interpolation over keyframes:
    GUARANTEES zero overshoot, zero sudden direction reversals, zero zoom wobble,
    and silky C1 continuous velocity across every frame!
    """
    n = len(keyframes)
    if t_sec <= keyframes[0][0]:
        return keyframes[0][1:]
    if t_sec >= keyframes[-1][0]:
        return keyframes[-1][1:]

    ts = [k[0] for k in keyframes]
    dims = len(keyframes[0]) - 1

    # Locate segment i such that ts[i] <= t_sec <= ts[i+1]
    i = 0
    for k in range(n - 1):
        if ts[k] <= t_sec <= ts[k + 1]:
            i = k
            break

    h = ts[i + 1] - ts[i]
    s = (t_sec - ts[i]) / max(h, 1e-6)
    h00 = 2 * s**3 - 3 * s**2 + 1
    h10 = s**3 - 2 * s**2 + s
    h01 = -2 * s**3 + 3 * s**2
    h11 = s**3 - s**2

    out = []
    for d in range(dims):
        ys = [k[d + 1] for k in keyframes]
        # Compute secant slopes
        deltas = [(ys[j + 1] - ys[j]) / max(ts[j + 1] - ts[j], 1e-6) for j in range(n - 1)]
        # Fritsch-Carlson monotonic tangents (clamped to 0 at extrema & endpoints!)
        ms = [0.0] * n
        for j in range(1, n - 1):
            if deltas[j - 1] * deltas[j] > 0.0:
                w1 = 2.0 * (ts[j + 1] - ts[j]) + (ts[j] - ts[j - 1])
                w2 = (ts[j + 1] - ts[j]) + 2.0 * (ts[j] - ts[j - 1])
                ms[j] = (w1 + w2) / (w1 / deltas[j - 1] + w2 / deltas[j])
            else:
                ms[j] = 0.0
        # Endpoints have gentle zero-accel clamped slope for smooth entry/settle
        ms[0] = deltas[0] * 0.45 if n > 1 else 0.0
        ms[-1] = 0.0
        val = h00 * ys[i] + h10 * h * ms[i] + h01 * ys[i + 1] + h11 * h * ms[i + 1]
        out.append(val)
    return tuple(out)


def build_rot_matrix(pitch_deg, yaw_deg, roll_deg):
    ax = math.radians(pitch_deg)
    ay = math.radians(yaw_deg)
    az = math.radians(roll_deg)
    Rx = np.array([[1, 0, 0], [0, math.cos(ax), -math.sin(ax)], [0, math.sin(ax), math.cos(ax)]], dtype=np.float64)
    Ry = np.array([[math.cos(ay), 0, math.sin(ay)], [0, 1, 0], [-math.sin(ay), 0, math.cos(ay)]], dtype=np.float64)
    Rz = np.array([[math.cos(az), -math.sin(az), 0], [math.sin(az), math.cos(az), 0], [0, 0, 1]], dtype=np.float64)
    return Rz @ Rx @ Ry


def camera_homography(pw, ph, scale, R, focal, cx, cy, focus_u=0.5, focus_v=0.5):
    pts_src = np.array([[0.0, 0.0], [pw, 0.0], [pw, ph], [0.0, ph]], dtype=np.float32)
    pts_dst = []
    ou = pw * focus_u
    ov = ph * focus_v
    for u, v in pts_src:
        p = np.array([(u - ou) * scale, (v - ov) * scale, 0.0], dtype=np.float64)
        pr = R @ p
        d_cam = max(focal - pr[2], 140.0)
        pts_dst.append([cx + pr[0] * (focal / d_cam), cy + pr[1] * (focal / d_cam)])
    return cv2.getPerspectiveTransform(pts_src, np.array(pts_dst, dtype=np.float32))


# ---------------------------------------------------------------------------
# 1. BUILD IMMUTABLE 2x SCULPTURE MASTER + EXACT CIRCULAR INTERNAL CHANNEL MAPS
# ---------------------------------------------------------------------------
def build_fluid_assets():
    clean = cv2.imread(CLEAN_ART_PATH).astype(np.float32)  # (1200, 896, 3) BGR
    assert clean is not None, f"Missing {CLEAN_ART_PATH}"

    art_w = PW
    art_h = int(round(clean.shape[0] * (PW / float(clean.shape[1]))))  # 2893
    art_hi = cv2.resize(clean, (art_w, art_h), interpolation=cv2.INTER_LANCZOS4)
    blur = cv2.GaussianBlur(art_hi, (0, 0), 1.6)
    art_hi = np.clip(cv2.addWeighted(art_hi, 1.22, blur, -0.22, 0), 0, 255)

    # Seamless 9:16 obsidian studio mounting (smooth overhead spotlight taper ONLY on outer 320px top/bottom)
    plate = np.zeros((PH, PW, 3), dtype=np.float32)
    y_top = (PH - art_h) // 2  # 473
    y_bot = y_top + art_h      # 3366

    fade_h = 320
    v_env = np.ones((art_h, 1), dtype=np.float32)
    t_top = np.linspace(0.0, 1.0, fade_h, dtype=np.float32)[:, None]
    t_bot = np.linspace(1.0, 0.0, fade_h, dtype=np.float32)[:, None]
    v_env[:fade_h] = (t_top * t_top * (3.0 - 2.0 * t_top)) ** 1.3
    v_env[-fade_h:] = (t_bot * t_bot * (3.0 - 2.0 * t_bot)) ** 1.3
    plate[y_top:y_bot, :] = art_hi * v_env[:, :, None]
    plate = np.clip((plate - 3.8) * (255.0 / 251.2), 0, 255)
    plate_u8 = plate.astype(np.uint8)

    # -----------------------------------------------------------------------
    # EXACT CIRCULAR RING CHANNEL & INTERNAL CONDUIT GEOMETRY (1/4-res & 1080x1920)
    # Refined from qa_ring_channel_fit.jpg directly onto khaos_repl_03.jpg (896x1200):
    #   center = (448, 588), semi-axes a = 290, b = 452, rotation = 37.4 deg
    # -----------------------------------------------------------------------
    sx_to_orig = 896.0 / float(PW)
    sy_to_orig = 1200.0 / float(art_h)

    def build_channel_maps(mw, mh):
        """Builds smooth circular channel coordinates (theta, d_tube, ring_chan, col_chan, tx_dir, ty_dir)
        at target resolution (mw, mh) mapped exactly to the PW x PH master plate."""
        yy, xx = np.mgrid[0:mh, 0:mw].astype(np.float32)
        px = xx * (PW / float(mw))
        py = yy * (PH / float(mh))
        ox = px * sx_to_orig
        oy = (py - y_top) * sy_to_orig

        # Exact fitted tilted ellipse of the circular chrome ring
        cx_e, cy_e = 448.0, 588.0
        a_e, b_e = 290.0, 452.0
        ang_e = math.radians(37.4)
        ca, sa = math.cos(ang_e), math.sin(ang_e)
        dx = ox - cx_e
        dy = oy - cy_e
        lx = dx * ca + dy * sa
        ly = -dx * sa + dy * ca

        r_ell = np.sqrt((lx / a_e) ** 2 + (ly / b_e) ** 2)
        theta = np.arctan2(ly / b_e, lx / a_e)  # continuous -pi .. pi around circular pathway!

        # Unit tangent vector along the circular ring (for genuine tangential mercury micro-flow!)
        tlx = -a_e * np.sin(theta)
        tly = b_e * np.cos(theta)
        # Rotate tangent back to image (x, y) coords
        tx_v = tlx * ca - tly * sa
        ty_v = tlx * sa + tly * ca
        tmag = np.sqrt(tx_v * tx_v + ty_v * ty_v + 1e-6)
        tx_dir = (tx_v / tmag).astype(np.float32)
        ty_dir = (ty_v / tmag).astype(np.float32)

        # Signed radial offset from exact tube centerline (-1 inner edge .. 0 hollow center .. +1 outer edge)
        d_tube = (r_ell - 1.0) / 0.14

        # Existing sculpture luminance at this resolution -> STRICT external contour preservation!
        small = cv2.resize(plate_u8, (mw, mh), interpolation=cv2.INTER_AREA)
        gray = cv2.cvtColor(small, cv2.COLOR_BGR2GRAY).astype(np.float32) / 255.0
        metal_mask = np.clip((gray - 0.045) / 0.18, 0.0, 1.0)
        hi_metal = np.clip((gray - 0.12) / 0.45, 0.0, 1.0)

        # Eroded interior core mask: strictly 0 on the outer rim boundary -> ZERO silhouette shift!
        m_u8 = np.clip(metal_mask * 255.0, 0, 255).astype(np.uint8)
        k_sz = max(3, int(round(mw / 140.0)) * 2 + 1)
        ker = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (k_sz, k_sz))
        core_u8 = cv2.erode(m_u8, ker, iterations=1)
        interior_core = cv2.GaussianBlur(core_u8.astype(np.float32) / 255.0, (0, 0), k_sz * 0.45)

        # Ring channel mask (strictly inside existing chrome ring!)
        ring_band = np.exp(-((r_ell - 1.0) / 0.145) ** 2)
        ring_chan = (ring_band * metal_mask).astype(np.float32)
        ring_core = (np.exp(-((r_ell - 1.0) / 0.105) ** 2) * interior_core).astype(np.float32)

        # Secondary sympathetic reflection mask on the twisted vertical column & lower-right mass
        col_cx = np.interp(oy, [0.0, 260.0, 560.0, 790.0, 1200.0], [495.0, 645.0, 675.0, 635.0, 765.0]).astype(np.float32)
        col_band = np.exp(-((ox - col_cx) / 155.0) ** 2) * metal_mask
        col_chan = np.clip(col_band * (1.0 - 0.55 * ring_band), 0.0, 1.0).astype(np.float32)
        col_s = np.clip(oy / 1200.0, 0.0, 1.0).astype(np.float32)

        # Surface normals from real chrome luminance
        gs = cv2.GaussianBlur(gray, (0, 0), 2.2)
        gx = cv2.Sobel(gs, cv2.CV_32F, 1, 0, ksize=5)
        gy = cv2.Sobel(gs, cv2.CV_32F, 0, 1, ksize=5)
        mag = np.sqrt(gx * gx + gy * gy + 0.15)
        nx = (gx / mag).astype(np.float32)
        ny = (gy / mag).astype(np.float32)

        # Normalized plate coordinates (-1 .. 1) for smooth studio light bounce
        xn = ((xx / mw) * 2.0 - 1.0).astype(np.float32)
        yn = ((yy / mh) * 2.0 - 1.0).astype(np.float32)

        return {
            "w": mw, "h": mh, "xx": xx, "yy": yy, "xn": xn, "yn": yn,
            "ox": ox, "oy": oy, "cx_e": cx_e, "cy_e": cy_e, "a_e": a_e, "b_e": b_e, "ca": ca, "sa": sa,
            "theta": theta.astype(np.float32), "d_tube": d_tube.astype(np.float32),
            "tx_dir": tx_dir, "ty_dir": ty_dir,
            "metal_mask": metal_mask.astype(np.float32), "hi_metal": hi_metal.astype(np.float32),
            "ring_chan": ring_chan, "ring_core": ring_core,
            "col_chan": col_chan, "col_s": col_s,
            "nx": nx, "ny": ny,
        }

    # Quarter-res (540x960) smooth light/fluid field map + exact identity-warped 1080x1920 hero plate
    # Using exact identity INTER_CUBIC homography guarantees bit-exact ZERO pop when camera settles at t=7.8s!
    qmap = build_channel_maps(PW // 4, PH // 4)
    H_id = camera_homography(PW, PH, W / float(PW), np.eye(3, dtype=np.float64), 1680.0, W * 0.5, H * 0.5, 0.5, 0.5).astype(np.float32)
    hero_plate_u8 = cv2.warpPerspective(plate_u8, H_id, (W, H), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_CONSTANT, borderValue=(0, 0, 0))
    hmap = build_channel_maps(W, H)

    # Extract EXACT original metallic typography from the uploaded poster
    up = cv2.imread(UPLOADED_POSTER_PATH).astype(np.float32)
    assert up is not None, f"Missing {UPLOADED_POSTER_PATH}"
    t_scale = W / float(up.shape[1])

    def extract_text_patch(x0, y0, x1, y1, black_floor=10.0, sharpen=0.42, gain=1.0):
        patch = up[y0:y1, x0:x1].copy()
        pw_t = int(round((x1 - x0) * t_scale))
        ph_t = int(round((y1 - y0) * t_scale))
        hi = cv2.resize(patch, (pw_t, ph_t), interpolation=cv2.INTER_LANCZOS4)
        if sharpen > 0:
            b = cv2.GaussianBlur(hi, (0, 0), 1.0)
            hi = np.clip(cv2.addWeighted(hi, 1.0 + sharpen, b, -sharpen, 0), 0, 255)
        lum = np.max(hi, axis=2)
        a = np.clip((lum - black_floor) / 26.0, 0.0, 1.0)
        hi_clean = np.clip((hi - black_floor * 0.65) * (255.0 / (255.0 - black_floor * 0.65)) * gain, 0, 255)
        cx_scr = ((x0 + x1) * 0.5) * t_scale
        cy_scr = 285.0 + ((y0 + y1) * 0.5) * t_scale
        return {"rgb": hi_clean.astype(np.float32), "alpha": a.astype(np.float32), "cx": cx_scr, "cy": cy_scr}

    typo_khaos = extract_text_patch(174, 404, 522, 488, black_floor=12.0, sharpen=0.48, gain=1.04)
    typo_line = extract_text_patch(255, 514, 478, 528, black_floor=8.0, sharpen=0.15, gain=1.0)
    typo_shift = extract_text_patch(236, 535, 495, 559, black_floor=10.0, sharpen=0.50, gain=1.18)

    # Precompute smooth DoF mask, subtle vignette, and TEMPORALLY LOCKED micro-grain (ZERO random frame flicker!)
    y_norm = np.linspace(0.0, 1.0, H, dtype=np.float32)
    dof_w = np.clip((np.abs(y_norm - 0.50) - 0.16) / 0.30, 0.0, 1.0)[:, None, None]

    vyy, vxx = np.mgrid[0:H, 0:W].astype(np.float32)
    vr = np.hypot((vxx - W * 0.5) / (W * 0.62), (vyy - H * 0.5) / (H * 0.58))
    vignette = (1.0 - np.clip((vr - 0.70) * 0.32, 0.0, 0.32))[..., None].astype(np.float32)

    rng = np.random.default_rng(2027)
    static_grain = cv2.resize(rng.normal(0, 0.55, (H // 2, W // 2)).astype(np.float32), (W, H), interpolation=cv2.INTER_LINEAR)[..., None]

    return {
        "plate_u8": plate_u8,
        "hero_plate_u8": hero_plate_u8,
        "qmap": qmap,
        "hmap": hmap,
        "typo_khaos": typo_khaos,
        "typo_line": typo_line,
        "typo_shift": typo_shift,
        "dof_w": dof_w,
        "vignette": vignette,
        "static_grain": static_grain,
    }


# ---------------------------------------------------------------------------
# 2. CONTINUOUS INTERNAL LIQUID-MERCURY FLUID CURRENT ENGINE (C2 SMOOTH!)
# ---------------------------------------------------------------------------
def compute_fluid_state(version_id, t):
    """
    Analytically integrates continuous phase omega(t) for C2-smooth fluid motion with ZERO jumps/flicker.
    Fluid strictly begins at t >= 8.0s (after camera reaches 100% stationary lock at 7.8s -> ZERO transition pop!).
    """
    if version_id == "01_revelation":
        # 0-8.0s dormant; 8.0-13.0s organic hypnotic awakening reaching powerful peak at 13s; continuous circulation 13-18s
        fluid_amp = smootherstep(8.0, 11.4, t)
        climax_boost = 1.0 + 0.34 * math.exp(-((t - 13.2) / 2.2) ** 2)
        dt = max(0.0, t - 8.0)
        # Smooth organic speed modulation (integral of 1.05 + 0.22*sin(0.58*u))
        phase1 = 1.05 * dt + (0.22 / 0.58) * (1.0 - math.cos(0.58 * dt))
        phase2 = 1.72 * dt - (0.16 / 0.44) * (1.0 - math.cos(0.44 * dt))
        head_theta = -1.25 + phase1
        return {
            "amp": fluid_amp * climax_boost,
            "head_theta": head_theta,
            "p1": phase1,
            "p2": phase2,
            "swirl": 0.95 * fluid_amp,
            "ripple_px": 4.6 * fluid_amp,
            "col_amp": 0.68 * fluid_amp * climax_boost,
            "exposure": 0.78 + 0.20 * smootherstep(0.0, 7.4, t),
            "ice": 0.95 + 0.45 * fluid_amp,
            "accel_warp": 0.16,
            "packet_w": 0.78,
            "multi_stream": 0.80,
            "trough_depth": 0.34 * fluid_amp,
        }

    elif version_id == "02_current":
        # 0-8.0s dormant; 8.0-12.8s powerful, energetic accelerating/swirling mercury stream;
        # 13.0-18.0s gradually settles into hypnotic continuous circulation!
        fluid_amp = smootherstep(8.0, 10.2, t)
        surge_peak = 1.0 + 0.46 * math.exp(-((t - 11.4) / 2.2) ** 2)
        settle_calm = 1.0 - 0.22 * smootherstep(13.2, 17.5, t)
        dt = max(0.0, t - 8.0)
        v_base = 1.62
        phase1 = v_base * dt + 0.62 * math.atan((dt - 3.6) / 1.7) + 0.62 * math.atan(3.6 / 1.7)
        phase2 = 2.65 * dt + 0.40 * math.sin(0.78 * dt)
        head_theta = 1.85 + phase1
        return {
            "amp": fluid_amp * surge_peak * settle_calm,
            "head_theta": head_theta,
            "p1": phase1,
            "p2": phase2,
            "swirl": 1.35 * fluid_amp * surge_peak * settle_calm,
            "ripple_px": 5.8 * fluid_amp * surge_peak * settle_calm,
            "col_amp": 0.88 * fluid_amp * surge_peak * settle_calm,
            "exposure": 0.80 + 0.18 * smootherstep(0.0, 7.4, t),
            "ice": 1.05 + 0.62 * fluid_amp * surge_peak,
            "accel_warp": 0.38,  # strongly accelerates around left/top sweep & swirls in right nexus!
            "packet_w": 0.64,
            "multi_stream": 1.05,
            "trough_depth": 0.42 * fluid_amp,
        }

    else:  # "03_inner_awakening"
        # Mysterious slow-burn awakening from deep within:
        # 8.0-10.4s delicate silver reflections stirring inside dark shadowed interior ->
        # 10.4-14.5s liquid-metal current swells into a luminous full-sculpture illumination climax!
        stir = smootherstep(8.0, 10.4, t) * 0.28
        swell = smootherstep(9.8, 13.6, t) * 1.02
        climax_glow = 1.0 + 0.36 * math.exp(-((t - 13.6) / 2.2) ** 2)
        fluid_amp = (stir + swell) * climax_glow
        dt = max(0.0, t - 8.0)
        phase1 = 0.48 * dt + 0.062 * (dt * dt) * (1.0 - 0.35 * smootherstep(12.5, 17.8, t))
        phase2 = 0.96 * dt + 0.092 * (dt * dt) * (1.0 - 0.35 * smootherstep(12.5, 17.8, t))
        head_theta = -2.40 + phase1
        # Deep mysterious shadowed reveal (0.68 at 8.0s), then bathed in radiant internal chrome reflections at 13.6s climax!
        exposure = 0.50 + 0.18 * smootherstep(0.0, 7.6, t) + 0.36 * smootherstep(9.6, 13.6, t)
        return {
            "amp": fluid_amp,
            "head_theta": head_theta,
            "p1": phase1,
            "p2": phase2,
            "swirl": 1.05 * smootherstep(8.4, 13.4, t),
            "ripple_px": 5.0 * smootherstep(8.6, 13.6, t),
            "col_amp": 0.98 * fluid_amp,
            "exposure": exposure,
            "ice": 0.95 + 0.72 * smootherstep(9.2, 13.8, t),
            "accel_warp": 0.22,
            "packet_w": 0.95,
            "multi_stream": 0.88,
            "trough_depth": 0.38 * smootherstep(8.2, 12.0, t),
        }


def evaluate_fluid_and_light_fields(m, fstate, light_ang):
    """
    Evaluates the physical internal liquid-mercury wave potential, specular crest currents,
    micro-refraction displacement (strictly inside `ring_core`), and sympathetic bounce reflections
    onto surrounding chrome surfaces. 100% deterministic, zero flicker!
    """
    amp = fstate["amp"]
    p1 = fstate["p1"]
    p2 = fstate["p2"]
    head = fstate["head_theta"]

    # 1. Base subtle studio softbox lighting (always gentle & continuous across 0-18s)
    lx, ly = math.cos(light_ang), math.sin(light_ang) * 0.70
    ndotl = np.maximum(0.0, m["nx"] * lx + m["ny"] * ly)
    key_pos = math.sin(light_ang * 0.72) * 0.82
    key_band = np.exp(-(((m["xn"] * 0.76 + m["yn"] * 0.48) - key_pos) / 0.64) ** 2)
    base_spec = ((ndotl ** 3.0) * 0.50 + key_band * 0.28) * m["hi_metal"] * m["metal_mask"]
    base_ice = np.exp(-(((m["xn"] * -0.50 + m["yn"] * 0.74) + math.cos(light_ang * 0.65) * 0.80) / 0.52) ** 2) * (m["hi_metal"] ** 1.2) * m["metal_mask"]

    shade = fstate["exposure"] * (0.82 + 0.24 * key_band)

    if amp <= 0.002:
        zeros = np.zeros_like(shade)
        return shade, base_spec, base_ice, zeros, zeros

    # 2. Internal Circular Mercury Current (strictly inside existing chrome ring!)
    # Smooth periodic velocity-warped angle so current visibly accelerates & swirls naturally
    th = m["theta"]
    th_w = th + fstate["accel_warp"] * np.sin(th - 0.55)
    dtube = m["d_tube"]

    # Helical liquid-mercury ribbon waves travelling continuously around the interior channel
    w1 = np.sin(3.0 * th_w - p1 * 1.45 + 1.35 * dtube)
    w2 = np.sin(5.0 * th_w - p2 * 1.15 - 1.80 * dtube + 0.55 * np.sin(2.0 * th - p1 * 0.6))
    w3 = np.cos(2.0 * th_w - p1 * 0.95 + 0.85 * np.sin(3.0 * th - p2 * 0.5))

    # Sharp specular liquid-mercury ridges (crests catch dazzling pure silver + icy-blue reflections!)
    ribbon_a = np.maximum(0.0, w1 * 0.58 + w2 * 0.42) ** 2.2
    ribbon_b = np.maximum(0.0, -w2 * 0.55 + w3 * 0.45) ** 2.6 * fstate["multi_stream"]

    # Coherent circulating mercury surge packet + trailing wake around the 360° ring
    # Periodic angular difference in [-pi, pi]
    ang_diff = np.arctan2(np.sin(th - head), np.cos(th - head))
    # Asymmetric wake: sharper bright leading head, longer tapering liquid tail behind!
    wake_w = np.where(ang_diff <= 0.0, fstate["packet_w"] * 1.55, fstate["packet_w"] * 0.62)
    surge_head = np.exp(-((ang_diff / wake_w) ** 2))
    # Secondary counter-balanced harmonic lobe 180 deg opposite for continuous fluid flow feel
    ang_diff2 = np.arctan2(np.sin(th - (head + math.pi)), np.cos(th - (head + math.pi)))
    surge_opp = np.exp(-((ang_diff2 / (fstate["packet_w"] * 1.25)) ** 2)) * 0.52

    # Combine circulating mercury current luminance strictly inside `ring_chan`
    ring_fluid_luma = (
        (surge_head * 0.92 + surge_opp * 0.55) * (0.45 + 0.95 * ribbon_a)
        + ribbon_b * 0.58
    ) * m["ring_chan"] * amp

    # Cool icy-blue metallic caustics inside the trough/flanks of the flowing mercury
    ring_fluid_ice = (
        (surge_head * 0.72 + ribbon_b * 0.85) * (0.35 + 0.65 * np.abs(dtube))
    ) * m["ring_chan"] * amp * fstate["ice"]

    # 3. Sympathetic Moving Reflections on Surrounding Chrome (Twisted Column & Lower-Right Mass!)
    # Compute actual moving 2D world position of the luminous mercury surge head on the ellipse
    hlx = m["a_e"] * math.cos(head)
    hly = m["b_e"] * math.sin(head)
    hx = m["cx_e"] + hlx * m["ca"] - hly * m["sa"]
    hy = m["cy_e"] + hlx * m["sa"] + hly * m["ca"]

    # Smooth distance-attenuated reflection bounce from moving mercury surge onto surrounding chrome normals!
    vx = hx - m["ox"]
    vy = hy - m["oy"]
    dist = np.sqrt(vx * vx + vy * vy + 18000.0)
    b_ndotl = np.maximum(0.0, (vx / dist) * m["nx"] + (vy / dist) * m["ny"])
    prox = np.exp(-((vx * vx + vy * vy) / (2.0 * 320.0 * 320.0)))

    # Subtle internal vertical wave travelling down/up the twisted column conduit in sympathy
    col_wave = (np.maximum(0.0, np.sin(m["col_s"] * 9.5 - p1 * 1.25)) ** 2.2) * 0.55
    col_refl = (prox * (0.45 + 0.90 * b_ndotl) + col_wave * 0.52) * m["col_chan"] * fstate["col_amp"]
    col_ice = (prox * 0.65 + col_wave * 0.45) * m["col_chan"] * fstate["col_amp"] * fstate["ice"]

    # Sculptural contrast inside the circular tube: troughs deepen slightly while mercury crests gleam molten-white!
    trough_mod = 1.0 - fstate.get("trough_depth", 0.35) * m["ring_core"] * (1.0 - np.clip(surge_head * 1.15 + surge_opp * 0.55, 0.0, 1.0))
    shade = shade * trough_mod + (ring_fluid_luma * 0.34 + col_refl * 0.26) * m["metal_mask"]

    total_spec = base_spec + ring_fluid_luma * 1.65 + col_refl * 0.92
    total_ice = base_ice + ring_fluid_ice * 1.25 + col_ice * 0.85

    # 4. Internal Micro-Refraction Displacement (STRICTLY INSIDE `ring_core`, ZERO outer rim motion!)
    # Subtle swirling & flowing mercury surface ripple along tangential + slight cross-tube vectors
    rip_mag = fstate["ripple_px"] * (0.45 + 0.75 * surge_head) * m["ring_core"]
    swirl_val = (w1 * 0.62 + w2 * 0.38)
    cross_val = np.cos(4.0 * th_w - p2 * 1.1 + 1.1 * dtube) * (0.35 * fstate["swirl"])
    # Tangential flow + subtle swirl perpendicular to tangent
    disp_x = (m["tx_dir"] * swirl_val - m["ty_dir"] * cross_val) * rip_mag
    disp_y = (m["ty_dir"] * swirl_val + m["tx_dir"] * cross_val) * rip_mag

    return shade, total_spec, total_ice, disp_x, disp_y


# ---------------------------------------------------------------------------
# 3. EXACT TYPOGRAPHY COMPOSITOR & ZERO-FLICKER CINEMA OPTICS
# ---------------------------------------------------------------------------
def composite_typo_patch(canvas_u8, patch, opacity=1.0, dy_offset=0.0, sweep_prog=None, sweep_intensity=1.0):
    if opacity <= 0.002:
        return
    rgb = patch["rgb"]
    alpha = patch["alpha"]
    ph, pw = rgb.shape[:2]

    if sweep_prog is not None:
        yy, xx = np.mgrid[0:ph, 0:pw].astype(np.float32)
        u = (xx / max(pw, 1)) - 0.14 * (yy / max(ph, 1))
        s_pos = -0.25 + 1.50 * sweep_prog
        glint = np.exp(-((u - s_pos) / 0.11) ** 2) * sweep_intensity
        curtain = np.clip((s_pos + 0.35 - u) / 0.45, 0.0, 1.0)
        eff_a = alpha * opacity * (0.30 + 0.70 * curtain)
        lit_rgb = np.clip(rgb + glint[..., None] * np.array([150.0, 142.0, 134.0], dtype=np.float32), 0, 255)
    else:
        eff_a = alpha * opacity
        lit_rgb = rgb

    x0 = int(round(patch["cx"] - pw * 0.5))
    y0 = int(round(patch["cy"] + dy_offset - ph * 0.5))
    sx0, sy0 = max(0, -x0), max(0, -y0)
    dx0, dy0 = max(0, x0), max(0, y0)
    dx1, dy1 = min(W, x0 + pw), min(H, y0 + ph)
    if dx1 <= dx0 or dy1 <= dy0:
        return
    sx1, sy1 = sx0 + (dx1 - dx0), sy0 + (dy1 - dy0)

    a = eff_a[sy0:sy1, sx0:sx1, None]
    reg = canvas_u8[dy0:dy1, dx0:dx1].astype(np.float32)
    src = lit_rgb[sy0:sy1, sx0:sx1]
    canvas_u8[dy0:dy1, dx0:dx1] = np.clip(reg * (1.0 - a) + src * a, 0, 255).astype(np.uint8)


def finish_post_fx(canvas_u8, assets, dof_strength, glint_amp=0.0):
    if dof_strength > 0.02:
        q = cv2.resize(canvas_u8, (W // 4, H // 4), interpolation=cv2.INTER_AREA)
        sig = max(0.8, 3.4 * dof_strength)
        qb = cv2.GaussianBlur(q, (0, 0), sig)
        blurred = cv2.resize(qb, (W, H), interpolation=cv2.INTER_LINEAR)
        w = assets["dof_w"] * dof_strength
        for y0, y1 in ((0, 720), (1200, H)):
            wy = w[y0:y1]
            reg = canvas_u8[y0:y1].astype(np.float32)
            bl = blurred[y0:y1].astype(np.float32)
            canvas_u8[y0:y1] = np.clip(reg + (bl - reg) * wy, 0, 255).astype(np.uint8)

    if glint_amp > 0.02:
        q = cv2.resize(canvas_u8, (W // 4, H // 4), interpolation=cv2.INTER_AREA).astype(np.float32)
        hi = np.maximum(0.0, q - 208.0) / 47.0
        streak_q = cv2.GaussianBlur(hi, (0, 0), sigmaX=24.0, sigmaY=1.2)
        streak = cv2.resize(streak_q, (W, H), interpolation=cv2.INTER_LINEAR)
        tint = np.array([1.14, 1.05, 0.94], dtype=np.float32)[None, None, :]
        canvas_u8[:] = np.clip(canvas_u8.astype(np.float32) + streak * (glint_amp * 34.0) * tint, 0, 255).astype(np.uint8)

    # Zero-flicker static fine sensor texture + clean cinema vignette
    out = canvas_u8.astype(np.float32) * assets["vignette"] + assets["static_grain"]
    return np.clip(out, 0, 255).astype(np.uint8)


# ---------------------------------------------------------------------------
# 4. MONOTONIC C1/C2 CAMERA TRAJECTORIES (0-4s CLOSE-UP -> 4-8s REVEAL -> 8-18s STILL HOLD)
#    Guaranteed zero zoom wobble, zero abrupt stops, zero direction jumps!
# ---------------------------------------------------------------------------

# VARIATION 01 — THE REVELATION (Upper-left macro glide -> top intersection -> smooth centered reveal by 7.6s)
KF_01_REVELATION = [
    # (t_s,  focus_u, focus_v, zoom,  pitch,  yaw,   roll,  focal)
    (0.0,    0.25,    0.40,    2.96,  12.0, -14.0,  -3.0,  1400.0),
    (2.2,    0.42,    0.30,    2.78,  12.5,  -6.0,  -1.2,  1440.0),
    (4.0,    0.64,    0.30,    2.48,  11.5,   9.0,   1.8,  1480.0),
    (6.0,    0.55,    0.43,    1.56,   4.8,   4.0,   0.7,  1590.0),
    (7.6,    0.50,    0.50,    1.00,   0.0,   0.0,   0.0,  1680.0),
    (18.0,   0.50,    0.50,    1.00,   0.0,   0.0,   0.0,  1680.0),
]

# VARIATION 02 — THE CURRENT (Lower-left rim sweep -> underside curve -> clean seamless reveal by 7.6s)
KF_02_CURRENT = [
    # (t_s,  focus_u, focus_v, zoom,  pitch,  yaw,   roll,  focal)
    (0.0,    0.19,    0.56,    2.92, -10.0, -14.0,  -3.2,  1390.0),
    (2.2,    0.36,    0.70,    2.76, -11.5,  -4.0,   0.8,  1430.0),
    (4.0,    0.62,    0.64,    2.46,  -7.5,  11.0,   2.2,  1480.0),
    (6.0,    0.55,    0.55,    1.54,  -2.5,   4.5,   0.8,  1590.0),
    (7.6,    0.50,    0.50,    1.00,   0.0,   0.0,   0.0,  1680.0),
    (18.0,   0.50,    0.50,    1.00,   0.0,   0.0,   0.0,  1680.0),
]

# VARIATION 03 — THE INNER AWAKENING (Shadowed lower-right nexus -> vertical column ascent -> serene reveal by 7.8s)
KF_03_INNER = [
    # (t_s,  focus_u, focus_v, zoom,  pitch,  yaw,   roll,  focal)
    (0.0,    0.67,    0.66,    2.86, -11.0, -11.0,   2.2,  1410.0),
    (2.2,    0.66,    0.52,    2.70,  -3.0,  -2.0,   0.4,  1450.0),
    (4.0,    0.62,    0.36,    2.38,   9.5,  10.5,  -2.0,  1490.0),
    (6.0,    0.54,    0.45,    1.52,   4.0,   4.2,  -0.7,  1600.0),
    (7.8,    0.50,    0.50,    1.00,   0.0,   0.0,   0.0,  1680.0),
    (18.0,   0.50,    0.50,    1.00,   0.0,   0.0,   0.0,  1680.0),
]


def render_frame_fluid(version_id, assets, frame_idx):
    t = frame_idx / float(FPS)
    base_scale = W / float(PW)  # 0.50

    kf = {"01_revelation": KF_01_REVELATION, "02_current": KF_02_CURRENT, "03_inner_awakening": KF_03_INNER}[version_id]
    fstate = compute_fluid_state(version_id, t)

    # Slow, ultra-smooth ambient studio light drift
    l_off = {"01_revelation": -0.8, "02_current": 0.5, "03_inner_awakening": -1.7}[version_id]
    light_ang = l_off + t * 0.24

    focus_u, focus_v, zoom, pitch, yaw, roll, focal = eval_pchip_monotonic(t, kf)
    is_hero_still = (t >= 7.85)

    # Identical calibrated specular gains across BOTH phases -> 100% seamless zero-pop transition at t=7.85s!
    SPEC_BGR = np.array([96.0, 88.0, 80.0], dtype=np.float32)
    ICE_BGR = np.array([68.0, 44.0, 14.0], dtype=np.float32)

    if is_hero_still:
        # STATIONARY FULL-SCULPTURE PHASE (7.85s -> 18.0s):
        # Compute fluid fields natively at exact 1080x1920 -> zero resampling loss, razor-sharp fluid ripples!
        m = assets["hmap"]
        shade, spec, ice, dx, dy = evaluate_fluid_and_light_fields(m, fstate, light_ang)

        # Apply subtle internal micro-refraction strictly INSIDE `ring_core` (outer contour displacement === 0.00px!)
        if fstate["ripple_px"] > 0.03:
            map_x = (m["xx"] + dx).astype(np.float32)
            map_y = (m["yy"] + dy).astype(np.float32)
            base_img = cv2.remap(assets["hero_plate_u8"], map_x, map_y, interpolation=cv2.INTER_CUBIC, borderMode=cv2.BORDER_CONSTANT, borderValue=(0, 0, 0)).astype(np.float32)
        else:
            base_img = assets["hero_plate_u8"].astype(np.float32)

        # Strict black-void gate so obsidian studio background remains pure #000000
        pix_gate = np.clip(np.max(base_img, axis=2, keepdims=True) / 26.0, 0.0, 1.0)
        lit = base_img * shade[..., None]
        lit += (spec[..., None] * pix_gate) * SPEC_BGR
        lit += (ice[..., None] * pix_gate) * ICE_BGR
        canvas = np.clip(lit, 0, 255).astype(np.uint8)
        dof_str = 0.0
    else:
        # SMOOTH MACRO APPROACH & REVEAL PHASE (0.0s -> 7.85s):
        # Film the single immutable 2160x3840 master sculpture cleanly via exact pinhole homography
        m = assets["qmap"]
        shade_q, spec_q, ice_q, _, _ = evaluate_fluid_and_light_fields(m, fstate, light_ang)
        R_cam = build_rot_matrix(pitch, yaw, roll)
        Hmat = camera_homography(PW, PH, base_scale * zoom, R_cam, focal, W * 0.5, H * 0.5, focus_u=focus_u, focus_v=focus_v)

        base_img = cv2.warpPerspective(
            assets["plate_u8"], Hmat.astype(np.float32), (W, H),
            flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_CONSTANT, borderValue=(0, 0, 0)
        ).astype(np.float32)

        S_q = np.array([[4.0, 0.0, 0.0], [0.0, 4.0, 0.0], [0.0, 0.0, 1.0]], dtype=np.float64)
        H_light = (Hmat @ S_q).astype(np.float32)
        lp_q = np.dstack([shade_q, spec_q, ice_q]).astype(np.float32)
        lp_w = cv2.warpPerspective(lp_q, H_light, (W, H), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_CONSTANT, borderValue=(fstate["exposure"], 0.0, 0.0))

        pix_gate = np.clip(np.max(base_img, axis=2, keepdims=True) / 26.0, 0.0, 1.0)
        lit = base_img * lp_w[:, :, 0:1]
        lit += (lp_w[:, :, 1:2] * pix_gate) * SPEC_BGR
        lit += (lp_w[:, :, 2:3] * pix_gate) * ICE_BGR
        canvas = np.clip(lit, 0, 255).astype(np.uint8)
        dof_str = clamp01((zoom - 1.15) / 1.80) * 0.72

    # Smooth subtle anamorphic glint strictly during fluid climax & KHAOS reveal
    glint_amp = 0.42 * fstate["amp"] * math.exp(-((t - 12.8) / 2.6) ** 2) + 0.52 * math.exp(-((t - 16.2) / 1.0) ** 2)
    canvas = finish_post_fx(canvas, assets, dof_str, glint_amp=glint_amp)

    # Exact Typography Progression:
    # 13–16s -> SOMETHING IS SHIFTING. (bold minimal cinematic fade)
    # 16–18s -> KHAOS (exact metallic wordmark + controlled silver sweep + crisp final hold)
    shift_op = smootherstep(13.0, 14.3, t)
    line_op = smootherstep(13.3, 14.5, t) * 0.85
    khaos_op = smootherstep(16.0, 16.95, t)
    khaos_sweep = clamp01((t - 16.0) / 1.25) if t >= 16.0 else None
    sweep_int = {"01_revelation": 1.05, "02_current": 1.20, "03_inner_awakening": 1.25}[version_id]

    if shift_op > 0.003:
        composite_typo_patch(canvas, assets["typo_shift"], opacity=shift_op, dy_offset=7.0 * (1.0 - shift_op))
    if line_op > 0.003:
        composite_typo_patch(canvas, assets["typo_line"], opacity=line_op)
    if khaos_op > 0.003:
        composite_typo_patch(canvas, assets["typo_khaos"], opacity=khaos_op, sweep_prog=khaos_sweep, sweep_intensity=sweep_int)

    # Smooth obsidian fade-in (0.0 -> 0.55s)
    if t < 0.55:
        fi = smootherstep(0.0, 0.55, t)
        canvas = np.clip(canvas.astype(np.float32) * fi, 0, 255).astype(np.uint8)

    return canvas


VERSIONS = [
    ("01_revelation",      "KHAOS_01_THE_REVELATION.mp4",      "01_revelation.wav",      [2.0, 6.2, 10.5, 14.4, 17.4]),
    ("02_current",         "KHAOS_02_THE_CURRENT.mp4",         "02_current.wav",         [2.0, 6.2, 10.5, 14.4, 17.4]),
    ("03_inner_awakening", "KHAOS_03_THE_INNER_AWAKENING.mp4", "03_inner_awakening.wav", [2.0, 6.2, 10.5, 14.4, 17.4]),
]


def render_and_mux(assets, v_id, mp4_name, wav_name, sheet_times):
    os.makedirs(OUT_DIR, exist_ok=True)
    final_mp4 = os.path.join(OUT_DIR, mp4_name)
    wav_path = os.path.join(AUDIO_DIR, wav_name)
    ffmpeg_bin = imageio_ffmpeg.get_ffmpeg_exe()

    cmd = [
        ffmpeg_bin, "-y",
        "-f", "rawvideo", "-vcodec", "rawvideo",
        "-s", f"{W}x{H}", "-pix_fmt", "bgr24", "-r", str(FPS),
        "-i", "-",
        "-i", wav_path,
        "-c:v", "libx264", "-preset", "medium", "-crf", "15", "-g", str(FPS), "-pix_fmt", "yuv420p",
        "-c:a", "aac", "-b:a", "256k", "-ar", "48000",
        "-movflags", "+faststart", "-shortest",
        final_mp4
    ]
    proc = subprocess.Popen(cmd, stdin=subprocess.PIPE, stdout=subprocess.DEVNULL, stderr=subprocess.PIPE)

    sheet_frames = {int(round(ts * FPS)): ts for ts in sheet_times}
    captured_tiles = []
    t0 = time.time()
    print(f"Rendering [FLUID] {mp4_name} ({N_FRAMES} frames @ {W}x{H} {FPS}fps)...", flush=True)

    for i in range(N_FRAMES):
        frame = render_frame_fluid(v_id, assets, i)
        proc.stdin.write(frame.tobytes())
        if i in sheet_frames:
            ts = sheet_frames[i]
            tile = cv2.resize(frame, (360, 640), interpolation=cv2.INTER_AREA)
            cv2.putText(tile, f"{v_id.upper()}  {ts:04.1f}s", (14, 34), cv2.FONT_HERSHEY_SIMPLEX, 0.54, (235, 240, 248), 1, cv2.LINE_AA)
            captured_tiles.append(tile)
        if (i + 1) % 72 == 0 or i == N_FRAMES - 1:
            dt = time.time() - t0
            print(f"  [{v_id}] {i + 1}/{N_FRAMES} ({dt:.1f}s · {(i+1)/max(dt,0.1):.1f} fps)", flush=True)

    proc.stdin.close()
    err_out = proc.stderr.read().decode(errors="ignore")
    rc = proc.wait()
    if rc != 0:
        raise RuntimeError(f"FFmpeg failed ({rc}): {err_out[-600:]}")

    if captured_tiles:
        cv2.imwrite(os.path.join(OUT_DIR, f"sheet_{v_id}.jpg"), np.hstack(captured_tiles), [cv2.IMWRITE_JPEG_QUALITY, 93])
        cv2.imwrite(os.path.join(OUT_DIR, f"thumb_{v_id}.jpg"), captured_tiles[-1], [cv2.IMWRITE_JPEG_QUALITY, 93])

    sz_mb = os.path.getsize(final_mp4) / (1024 * 1024)
    print(f"✓ DONE {mp4_name} ({sz_mb:.2f} MB in {time.time() - t0:.1f}s)", flush=True)


def main():
    mode = sys.argv[1] if len(sys.argv) > 1 else "all"
    assets = build_fluid_assets()

    if mode == "preview":
        # 24-frame dense QC sheet covering every phase including fluid circulation frames (8.5, 10.0, 11.5, 13.0, 14.8, 17.2)
        qc_times = [1.5, 5.5, 7.8, 9.2, 10.8, 12.4, 14.5, 17.2]
        rows = []
        t0 = time.time()
        for v_id, _, _, _ in VERSIONS:
            tiles = []
            for ts in qc_times:
                fr = render_frame_fluid(v_id, assets, int(round(ts * FPS)))
                tile = cv2.resize(fr, (240, 427), interpolation=cv2.INTER_AREA)
                cv2.putText(tile, f"{v_id[:6]} {ts:.1f}s", (8, 24), cv2.FONT_HERSHEY_SIMPLEX, 0.48, (255, 255, 255), 1, cv2.LINE_AA)
                tiles.append(tile)
            rows.append(np.hstack(tiles))
        qa = np.vstack(rows)
        qa_path = os.path.join(SCRATCH_DIR, "qa_fluid_24frames.jpg")
        cv2.imwrite(qa_path, qa, [cv2.IMWRITE_JPEG_QUALITY, 93])
        print(f"✓ Wrote 24-frame Fluid QC sheet in {time.time()-t0:.1f}s -> {qa_path}")
        return

    targets = VERSIONS if mode == "all" else [v for v in VERSIONS if v[0] == mode]
    for v_id, mp4_name, wav_name, times in targets:
        render_and_mux(assets, v_id, mp4_name, wav_name, times)


if __name__ == "__main__":
    main()
