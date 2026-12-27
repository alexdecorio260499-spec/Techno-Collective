#!/usr/bin/env python3
"""
KHAOS — POST 01: THE SIGNAL
Three Cinematic 3D Liquid-Chrome Video Experiments (1080x1920 9:16, 24fps, H.264 + 48kHz AAC)

Built on the proven SIMD uint8 3D projective sculpture & camera-choreography engine from Harmony X,
upgraded specifically for KHAOS's liquid-chrome sculpture (khaos_repl_03.jpg):
  - 100% preservation of the original sculpture geometry (ZERO pixel jelly/melting)
  - Clean 9:16 obsidian studio extension (zero stretching, zero hard crop seams)
  - 3-plane 3D structural depth separation (Rear Twisted Column + Hero Circular Ring + Foreground Lower-Right Mass)
    with chamfered liquid-chrome/platinum/icy-blue 3D extruded depth slices
  - Physical Sobel-normal moving studio softbox reflections across curved chrome ridges
  - Shallow optical tilt-shift DoF + 35mm dark studio film grain (ZERO particles/stars/smoke/lasers)
  - Exact original metallic typography extracted directly from the uploaded poster:
      FIRST: SOMETHING IS SHIFTING.
      THEN:  KHAOS (with travelling metallic silver/icy-blue light sweep)
  - Muxed with bespoke 48kHz stereo underground industrial-techno sound design via FFmpeg 7.1

Outputs into public/videos/post01_signal/:
  1. KHAOS_01_THE_REVELATION.mp4  (18.0s · 24fps · 432 frames)
  2. KHAOS_02_THE_AWAKENING.mp4   (19.0s · 24fps · 456 frames)
  3. KHAOS_03_THE_SHIFT.mp4       (19.0s · 24fps · 456 frames)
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

# Hi-res internal 9:16 source sculpture plate (1.5x output resolution -> razor sharp at 3.5x macro!)
PW, PH = 1620, 2880
BASE_W, BASE_H = 540, 960  # fast SIMD 3D extrusion bevel resolution


def clamp01(x):
    return max(0.0, min(1.0, float(x)))


def smoothstep(edge0, edge1, x):
    t = clamp01((x - edge0) / max(edge1 - edge0, 1e-6))
    return t * t * (3.0 - 2.0 * t)


def ease_out_cubic(x):
    x = clamp01(x)
    return 1.0 - (1.0 - x) ** 3


def ease_in_out_cubic(x):
    x = clamp01(x)
    return 4 * x * x * x if x < 0.5 else 1.0 - ((-2 * x + 2) ** 3) / 2.0


def build_rot_matrix(pitch_deg, yaw_deg, roll_deg):
    ax = math.radians(pitch_deg)
    ay = math.radians(yaw_deg)
    az = math.radians(roll_deg)
    Rx = np.array([[1, 0, 0], [0, math.cos(ax), -math.sin(ax)], [0, math.sin(ax), math.cos(ax)]], dtype=np.float64)
    Ry = np.array([[math.cos(ay), 0, math.sin(ay)], [0, 1, 0], [-math.sin(ay), 0, math.cos(ay)]], dtype=np.float64)
    Rz = np.array([[math.cos(az), -math.sin(az), 0], [math.sin(az), math.cos(az), 0], [0, 0, 1]], dtype=np.float64)
    return Rz @ Rx @ Ry


def eval_spline(t_sec, keyframes):
    """Smooth C1 Catmull-Rom spline over keyframes: (t_sec, focus_u, focus_v, zoom, pitch, yaw, roll, focal)."""
    if t_sec <= keyframes[0][0]:
        return keyframes[0][1:]
    if t_sec >= keyframes[-1][0]:
        return keyframes[-1][1:]
    idx = 0
    for i in range(len(keyframes) - 1):
        if keyframes[i][0] <= t_sec <= keyframes[i + 1][0]:
            idx = i
            break
    t0, t1 = keyframes[idx][0], keyframes[idx + 1][0]
    s = (t_sec - t0) / max(t1 - t0, 1e-6)
    k_m1 = keyframes[max(0, idx - 1)][1:]
    k_0 = keyframes[idx][1:]
    k_1 = keyframes[idx + 1][1:]
    k_p2 = keyframes[min(len(keyframes) - 1, idx + 2)][1:]
    out = []
    for c in range(len(k_0)):
        p0, p1, p2, p3 = k_m1[c], k_0[c], k_1[c], k_p2[c]
        val = 0.5 * (
            (2.0 * p1)
            + (-p0 + p2) * s
            + (2.0 * p0 - 5.0 * p1 + 4.0 * p2 - p3) * (s * s)
            + (-p0 + 3.0 * p1 - 3.0 * p2 + p3) * (s * s * s)
        )
        out.append(val)
    return tuple(out)


def slice_homography(pw, ph, scale, z_slice, R, focal, cx, cy, focus_u=0.5, focus_v=0.5, tx=0.0, ty=0.0, tz=0.0):
    pts_src = np.array([[0.0, 0.0], [pw, 0.0], [pw, ph], [0.0, ph]], dtype=np.float32)
    pts_dst = []
    ou = pw * focus_u
    ov = ph * focus_v
    for u, v in pts_src:
        p = np.array([(u - ou) * scale, (v - ov) * scale, z_slice], dtype=np.float64)
        pr = R @ p
        pr[0] += tx
        pr[1] += ty
        pr[2] += tz
        d_cam = max(focal - pr[2], 95.0)
        sx = cx + pr[0] * (focal / d_cam)
        sy = cy + pr[1] * (focal / d_cam)
        pts_dst.append([sx, sy])
    return cv2.getPerspectiveTransform(pts_src, np.array(pts_dst, dtype=np.float32))


# ---------------------------------------------------------------------------
# 1. BUILD HI-RES 9:16 SCULPTURE PLATE + 3-PLANE 3D DEPTH MASKS + EXACT TYPO
# ---------------------------------------------------------------------------
def build_khaos_assets():
    clean = cv2.imread(CLEAN_ART_PATH).astype(np.float32)  # (1200, 896, 3) BGR
    assert clean is not None, f"Missing {CLEAN_ART_PATH}"

    # Upscale clean artwork cleanly to full PW width (1620 x 2170) preserving razor chrome fidelity
    art_w = PW
    art_h = int(round(clean.shape[0] * (PW / float(clean.shape[1]))))  # 2170
    art_hi = cv2.resize(clean, (art_w, art_h), interpolation=cv2.INTER_LANCZOS4)
    # Subtle micro-contrast sharpening for crisp macro close-ups
    blur = cv2.GaussianBlur(art_hi, (0, 0), 1.4)
    art_hi = np.clip(cv2.addWeighted(art_hi, 1.22, blur, -0.22, 0), 0, 255)

    # Seamlessly place into 9:16 (1620 x 2880) infinite obsidian studio void with ZERO mirror crease!
    # Apply a smooth theatrical overhead-spotlight studio fade over only the outer 230px top & bottom edges
    # so the upper twisted column & lower-right mass melt naturally into pure #000000 studio darkness!
    plate = np.zeros((PH, PW, 3), dtype=np.float32)
    y_top = (PH - art_h) // 2  # 355
    y_bot = y_top + art_h      # 2525

    fade_h = 250
    v_env = np.ones((art_h, 1), dtype=np.float32)
    t_top = np.linspace(0.0, 1.0, fade_h, dtype=np.float32)[:, None]
    t_bot = np.linspace(1.0, 0.0, fade_h, dtype=np.float32)[:, None]
    # Smooth cubic theatrical spotlight rolloff to pure black at top & bottom boundaries
    v_env[:fade_h] = (t_top * t_top * (3.0 - 2.0 * t_top)) ** 1.25
    v_env[-fade_h:] = (t_bot * t_bot * (3.0 - 2.0 * t_bot)) ** 1.25
    plate[y_top:y_bot, :] = art_hi * v_env[:, :, None]

    # Deepen true black obsidian studio floor cleanly (kills JPEG shadow blocks < 6/255!)
    plate = np.clip((plate - 4.0) * (255.0 / 251.0), 0, 255)

    # Metallic sculpture alpha mask:
    # - `alpha` keeps full luminous detail of the chrome (smoothly transitioning into pure black)
    # - `core_ext` isolates ONLY solid bright metallic chrome bodies (gray > 0.24, eroded) so 3D extrusion
    #   NEVER turns dark ambient glow/shadows into cloudy grey smudges!
    gray = cv2.cvtColor(plate.astype(np.uint8), cv2.COLOR_BGR2GRAY).astype(np.float32) / 255.0
    alpha = np.clip((gray - 0.03) / 0.16, 0.0, 1.0)
    alpha = cv2.GaussianBlur(alpha, (0, 0), 1.2)
    alpha_u8 = np.clip(alpha * 255.0, 0, 255).astype(np.uint8)

    core_solid = np.clip((gray - 0.22) / 0.22, 0.0, 1.0)
    core_u8 = np.clip(core_solid * 255.0, 0, 255).astype(np.uint8)
    k_er = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5))
    core_u8 = cv2.erode(core_u8, k_er, iterations=1)
    core_u8 = cv2.GaussianBlur(core_u8, (0, 0), 1.0)

    # Precompute surface normal field (at 1/4 res for ultra-fast physical chrome studio reflections!)
    qw, qh = PW // 4, PH // 4
    gray_q = cv2.resize(gray, (qw, qh), interpolation=cv2.INTER_AREA)
    gray_q_s = cv2.GaussianBlur(gray_q, (0, 0), 2.2)
    gx_q = cv2.Sobel(gray_q_s, cv2.CV_32F, 1, 0, ksize=5)
    gy_q = cv2.Sobel(gray_q_s, cv2.CV_32F, 0, 1, ksize=5)
    mag_q = np.sqrt(gx_q * gx_q + gy_q * gy_q + 0.18)
    nx_q = gx_q / mag_q
    ny_q = gy_q / mag_q
    qyy, qxx = np.mgrid[0:qh, 0:qw].astype(np.float32)
    xn_q = (qxx / qw) * 2.0 - 1.0
    yn_q = (qyy / qh) * 2.0 - 1.0
    lum_q = np.clip((gray_q - 0.04) / 0.55, 0.0, 1.0)

    # -----------------------------------------------------------------------
    # 3-PLANE 3D STRUCTURAL SEGMENTATION (Exact Partition of Unity: w_col + w_ring + w_mass == 1.0)
    # Coordinates mapped from debug_clean_grid.jpg (896x1200) -> (PW=1620, PH=2880, y_top=355)
    # -----------------------------------------------------------------------
    sx = PW / 896.0
    sy = art_h / 1200.0
    yy, xx = np.mgrid[0:PH, 0:PW].astype(np.float32)
    # Convert plate coords back to original 896x1200 space for crisp geometric boundaries
    ox = xx / sx
    oy = (yy - y_top) / sy

    # 1. Foreground Lower-Right Emerging Sculpted Metallic Mass (P_MASS, z = +90)
    # Lies below diagonal ridge from (360, 1180) -> (635, 782) -> (896, 835)
    # Using two smooth linear half-planes forming the triangular ridge peak at (635, 782):
    d_mass_left = (oy - (782.0 + (635.0 - ox) * 1.48)) / 42.0   # >0 below-right of left ascending ridge
    d_mass_right = (oy - (782.0 + (ox - 635.0) * 0.22)) / 36.0  # >0 below right descending ridge
    m_mass = (1.0 / (1.0 + np.exp(-np.clip(d_mass_left, -15, 15)))) * (1.0 / (1.0 + np.exp(-np.clip(d_mass_right, -15, 15))))

    # 2. Rear Vertical Twisted Chrome Column (P_COL, z = -105)
    # Upper flare above the circular ring (oy < 210, ox > 250) + inner twisted shaft (ox in 530..770, oy in 200..795)
    # EXCLUDING the front ring arch crossing at oy ~ 165..265!
    d_above_ring = (210.0 - oy) / 34.0
    w_top_col = (1.0 / (1.0 + np.exp(-np.clip(d_above_ring, -15, 15)))) * (1.0 / (1.0 + np.exp(-np.clip((ox - 240.0) / 35.0, -15, 15))))
    # Shaft behind right side of ring (passes through ox=625..735, oy=265..780)
    shaft_center_x = 675.0 - (oy - 320.0) * 0.08
    w_shaft = np.exp(-((ox - shaft_center_x) / 92.0) ** 2) * (
        1.0 / (1.0 + np.exp(-np.clip((oy - 255.0) / 22.0, -15, 15)))
    ) * (
        1.0 / (1.0 + np.exp(-np.clip((790.0 - oy) / 28.0, -15, 15)))
    )
    m_col = np.clip(np.maximum(w_top_col, w_shaft) * (1.0 - m_mass), 0.0, 1.0)

    # 3. Hero Circular Metallic Ring (P_RING, z = 0) — exact complement!
    m_ring = np.clip(1.0 - m_mass - m_col, 0.0, 1.0)
    # Normalize strictly so sum == 1.0 everywhere
    msum = np.maximum(m_col + m_ring + m_mass, 1e-6)
    m_col /= msum
    m_ring /= msum
    m_mass /= msum

    # Pre-build the 3 RGBA uint8 layer textures + razor-tight solid-chrome 3D extrusion bevel masks
    def pack_layer(weight_mask):
        la = np.clip(alpha * weight_mask, 0.0, 1.0)
        la_u8 = np.clip(la * 255.0, 0, 255).astype(np.uint8)
        ec = np.clip((core_u8.astype(np.float32) * weight_mask), 0, 255).astype(np.uint8)
        ext_base = cv2.resize(ec, (BASE_W, BASE_H), interpolation=cv2.INTER_AREA)
        return {"w": weight_mask, "a_u8": la_u8, "ext_u8": ext_base}

    layers = {
        "col": pack_layer(m_col),
        "ring": pack_layer(m_ring),
        "mass": pack_layer(m_mass),
    }

    # Unified master layer (for 100% seamless full-reveal settle!)
    ext_full = cv2.resize(core_u8, (BASE_W, BASE_H), interpolation=cv2.INTER_AREA)

    # -----------------------------------------------------------------------
    # EXTRACT EXACT ORIGINAL METALLIC TYPOGRAPHY FROM UPLOADED POSTER!
    # Preserves 100% original KHAOS wordmark, hairline divider, and SOMETHING IS SHIFTING.
    # -----------------------------------------------------------------------
    up = cv2.imread(UPLOADED_POSTER_PATH).astype(np.float32)  # (1024, 819, 3)
    assert up is not None, f"Missing {UPLOADED_POSTER_PATH}"
    up_w, up_h = up.shape[1], up.shape[0]
    # Exact target scale matching 1080px width (819 -> 1080 = 1.3187x)
    t_scale = W / float(up_w)

    def extract_text_patch(x0, y0, x1, y1, black_floor=10.0, sharpen=0.38):
        patch = up[y0:y1, x0:x1].copy()
        pw_t = int(round((x1 - x0) * t_scale))
        ph_t = int(round((y1 - y0) * t_scale))
        hi = cv2.resize(patch, (pw_t, ph_t), interpolation=cv2.INTER_LANCZOS4)
        if sharpen > 0:
            b = cv2.GaussianBlur(hi, (0, 0), 1.0)
            hi = np.clip(cv2.addWeighted(hi, 1.0 + sharpen, b, -sharpen, 0), 0, 255)
        # Clean pure-black floor to eliminate any JPEG compression halo around the letters
        lum = np.max(hi, axis=2)
        a = np.clip((lum - black_floor) / 28.0, 0.0, 1.0)
        # Keep letter interiors crisp
        hi_clean = np.clip((hi - black_floor * 0.65) * (255.0 / (255.0 - black_floor * 0.65)), 0, 255)
        # Compute screen center relative to 1080x1920 centered poster
        # In uploaded 819x1024 poster, poster height at 1080px width is 1350px, centered vertically (y_off = (1920-1350)/2 = 285)
        cx_scr = ((x0 + x1) * 0.5) * t_scale
        cy_scr = 285.0 + ((y0 + y1) * 0.5) * t_scale
        return {"rgb": hi_clean.astype(np.float32), "alpha": a.astype(np.float32), "cx": cx_scr, "cy": cy_scr}

    # Exact bounding boxes measured earlier from debug_uploaded_typo.png (inside pure black center void!)
    typo_khaos = extract_text_patch(174, 404, 522, 488, black_floor=12.0, sharpen=0.45)
    typo_line = extract_text_patch(255, 514, 478, 528, black_floor=8.0, sharpen=0.15)
    typo_shift = extract_text_patch(236, 535, 495, 559, black_floor=10.0, sharpen=0.48)
    typo_shift["rgb"] = np.clip(typo_shift["rgb"] * 1.15, 0, 255)

    # Precompute quarter-res DoF profile, vignette, and 35mm dark studio grain pool
    y_norm = np.linspace(0.0, 1.0, H, dtype=np.float32)
    dof_w = np.clip((np.abs(y_norm - 0.50) - 0.14) / 0.30, 0.0, 1.0)[:, None, None]

    vyy, vxx = np.mgrid[0:H, 0:W].astype(np.float32)
    vr = np.hypot((vxx - W * 0.5) / (W * 0.60), (vyy - H * 0.5) / (H * 0.56))
    vignette = (1.0 - np.clip((vr - 0.68) * 0.36, 0.0, 0.38))[..., None].astype(np.float32)

    rng = np.random.default_rng(2027)
    grain_pool = []
    for _ in range(10):
        g = rng.normal(0, 1.65, (H // 2, W // 2)).astype(np.float32)
        g = cv2.resize(g, (W, H), interpolation=cv2.INTER_NEAREST)
        grain_pool.append(np.clip(np.round(g), -7, 7).astype(np.int16))

    # Save visual check of extracted 9:16 plate & typography once
    os.makedirs(SCRATCH_DIR, exist_ok=True)
    cv2.imwrite(os.path.join(SCRATCH_DIR, "qa_plate_9x16.jpg"), cv2.resize(plate.astype(np.uint8), (540, 960)), [cv2.IMWRITE_JPEG_QUALITY, 92])

    return {
        "plate": plate,
        "plate_u8": np.clip(plate, 0, 255).astype(np.uint8),
        "alpha": alpha,
        "alpha_u8": alpha_u8,
        "ext_full": ext_full,
        "layers": layers,
        "nx_q": nx_q,
        "ny_q": ny_q,
        "xn_q": xn_q,
        "yn_q": yn_q,
        "lum_q": lum_q,
        "typo_khaos": typo_khaos,
        "typo_line": typo_line,
        "typo_shift": typo_shift,
        "dof_w": dof_w,
        "vignette": vignette,
        "grain_pool": grain_pool,
    }


# ---------------------------------------------------------------------------
# 2. PHYSICAL LIQUID-CHROME STUDIO LIGHTING (MOVING SOFTBOXES + ICY RIM)
# ---------------------------------------------------------------------------
def compute_lit_chrome_plate(assets, light_angle, exposure=1.0, spec_gain=1.0, ice_gain=1.0):
    """Sweeps realistic white + subtle icy-blue studio softbox reflections across the curved chrome normals."""
    lx = math.cos(light_angle)
    ly = math.sin(light_angle) * 0.65
    # Directional reflection alignment with sculpture's real Sobel surface normals
    ndotl = np.maximum(0.0, assets["nx_q"] * lx + assets["ny_q"] * ly)
    spec_sharp = (ndotl ** 3.2) * assets["lum_q"]

    # Sweeping studio softbox light bar travelling smoothly across chrome surfaces
    sweep_pos = math.sin(light_angle * 0.85) * 0.95
    band = np.exp(-(((assets["xn_q"] * 0.78 + assets["yn_q"] * 0.45) - sweep_pos) / 0.42) ** 2) * assets["lum_q"]

    # Counter-sweeping subtle icy-blue (#7AE7FF -> BGR [255, 224, 128]) studio rim reflection
    ice_pos = -math.cos(light_angle * 0.70) * 0.90
    ice_band = np.exp(-(((assets["xn_q"] * -0.55 + assets["yn_q"] * 0.72) - ice_pos) / 0.48) ** 2) * (assets["lum_q"] ** 1.3)

    # Upsample smooth light maps to PW x PH (fast linear upsample -> zero banding!)
    spec_hi = cv2.resize((spec_sharp * 0.72 + band * 0.48).astype(np.float32), (PW, PH), interpolation=cv2.INTER_LINEAR)
    ice_hi = cv2.resize(ice_band.astype(np.float32), (PW, PH), interpolation=cv2.INTER_LINEAR)

    # Base exposure modulation (allows dramatic dormant dark openings with zero hard step!)
    base_mod = exposure * (0.88 + 0.16 * np.clip(spec_hi * 2.2, 0.0, 1.0))
    lit = assets["plate"] * base_mod[..., None]
    # Crisp pure silver-white highlight lift + subtle icy-blue reflection
    lit = lit + (spec_hi * assets["alpha"] * spec_gain)[..., None] * np.array([58.0, 54.0, 50.0], dtype=np.float32)
    lit = lit + (ice_hi * assets["alpha"] * ice_gain)[..., None] * np.array([48.0, 32.0, 12.0], dtype=np.float32)
    return np.clip(lit, 0, 255).astype(np.uint8)


def render_chrome_assembly_3d(canvas_u8, lit_u8, layer_a_u8, ext_u8, R_cam, R_local,
                              focal, cx, cy, scale_hi, focus_u, focus_v,
                              z_offset=0.0, thickness=22.0, n_slices=7, tx=0.0, ty=0.0):
    """SIMD uint8 3D extruded liquid-chrome assembly with chamfered platinum/icy-blue rim slices."""
    R = R_cam @ R_local
    # Check edge visibility — when nearly flat-on (|yaw|+|pitch| < 3 deg), skip rim slices for crisp 2x speed!
    nz = float((R @ np.array([0.0, 0.0, 1.0]))[2])
    nx = float((R @ np.array([1.0, 0.0, 0.0]))[2])
    edge_glint = 0.55 + 0.55 * abs(nx)

    if abs(nz) < 0.996 and thickness > 2.0:
        hw, hh = W // 2, H // 2
        S_half = np.array([[0.5, 0.0, 0.0], [0.0, 0.5, 0.0], [0.0, 0.0, 1.0]], dtype=np.float64)
        scale_base = scale_hi * (PW / float(BASE_W))
        zs = np.linspace(z_offset - thickness * 0.5, z_offset + thickness * 0.5, n_slices)

        rim_rgb = np.zeros((hh, hw, 3), dtype=np.float32)
        rim_a = np.zeros((hh, hw), dtype=np.float32)
        # Machined obsidian-titanium core -> thin liquid-platinum specular bevel (zero matte grey fog!)
        c_steel = np.array([22.0, 20.0, 18.0], dtype=np.float32)
        c_silver = np.array([98.0, 92.0, 86.0], dtype=np.float32)
        c_bevel = np.array([225.0, 212.0, 192.0], dtype=np.float32)

        for k in range(0, n_slices - 1):
            frac = k / float(max(1, n_slices - 1))
            is_bevel = (frac > 0.80)
            depth_ao = 0.25 + 0.75 * (frac ** 1.35)
            if is_bevel:
                col = c_bevel * (0.68 + 0.35 * edge_glint) * depth_ao
            else:
                mix = min(1.0, 0.18 + 0.55 * math.sin(frac * math.pi) * edge_glint)
                col = (c_steel * (1.0 - mix) + c_silver * mix) * depth_ao

            Hmat = slice_homography(BASE_W, BASE_H, scale_base, float(zs[k]), R, focal, cx, cy,
                                    focus_u=focus_u, focus_v=focus_v, tx=tx, ty=ty)
            H_half = (S_half @ Hmat).astype(np.float32)
            wa_u8 = cv2.warpPerspective(ext_u8, H_half, (hw, hh), flags=cv2.INTER_LINEAR,
                                        borderMode=cv2.BORDER_CONSTANT, borderValue=0)
            wa = (wa_u8.astype(np.float32) * (1.0 / 255.0)) * 0.78
            inv = 1.0 - wa
            rim_rgb = rim_rgb * inv[..., None] + wa[..., None] * col
            rim_a = rim_a * inv + wa

        rim_rgb_full = cv2.resize(rim_rgb, (W, H), interpolation=cv2.INTER_LINEAR)
        rim_a_full = np.clip(cv2.resize(rim_a, (W, H), interpolation=cv2.INTER_LINEAR), 0.0, 0.85)[..., None]
        reg = canvas_u8.astype(np.float32)
        canvas_u8[:] = np.clip(reg * (1.0 - rim_a_full) + rim_rgb_full * rim_a_full, 0, 255).astype(np.uint8)

    # Full-resolution SIMD uint8 front chrome face warp!
    H_front = slice_homography(PW, PH, scale_hi, z_offset + thickness * 0.5, R, focal, cx, cy,
                               focus_u=focus_u, focus_v=focus_v, tx=tx, ty=ty).astype(np.float32)
    rgba = np.dstack([lit_u8, layer_a_u8])
    warped = cv2.warpPerspective(rgba, H_front, (W, H), flags=cv2.INTER_LINEAR,
                                 borderMode=cv2.BORDER_CONSTANT, borderValue=(0, 0, 0, 0))
    fa = warped[:, :, 3:4].astype(np.float32) * (1.0 / 255.0)
    # Screen/additive-preserving chrome alpha composite so overlapping soft-feathered layers never darken!
    reg = canvas_u8.astype(np.float32)
    out = reg * (1.0 - fa) + warped[:, :, :3].astype(np.float32) * fa
    canvas_u8[:] = np.clip(out, 0, 255).astype(np.uint8)


# ---------------------------------------------------------------------------
# 3. EXACT ORIGINAL TYPOGRAPHY COMPOSITOR (SOMETHING IS SHIFTING. -> KHAOS)
# ---------------------------------------------------------------------------
def composite_typo_patch(canvas_u8, patch, opacity=1.0, dy_offset=0.0, sweep_prog=None, sweep_intensity=0.85):
    """Composites exact extracted typography with optional travelling specular chrome light sweep."""
    if opacity <= 0.002:
        return
    rgb = patch["rgb"]
    alpha = patch["alpha"]
    ph, pw = rgb.shape[:2]

    if sweep_prog is not None:
        # Crisp travelling diagonal platinum/icy-blue specular reflection gliding across the metallic wordmark!
        yy, xx = np.mgrid[0:ph, 0:pw].astype(np.float32)
        u = (xx / max(pw, 1)) - 0.14 * (yy / max(ph, 1))
        # Sweeps from -0.25 -> 1.25 across the wordmark
        s_pos = -0.25 + 1.50 * sweep_prog
        glint = np.exp(-((u - s_pos) / 0.11) ** 2) * sweep_intensity
        # Slight leading-edge reveal curtain so KHAOS emerges with the sweep (never jarring hard cut)
        curtain = np.clip((s_pos + 0.35 - u) / 0.45, 0.0, 1.0)
        eff_a = alpha * opacity * (0.28 + 0.72 * curtain)
        lit_rgb = np.clip(rgb + glint[..., None] * np.array([155.0, 145.0, 138.0], dtype=np.float32), 0, 255)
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
    # Pure additive-safe screen/alpha over dark obsidian center
    out = reg * (1.0 - a) + src * a
    canvas_u8[dy0:dy1, dx0:dx1] = np.clip(out, 0, 255).astype(np.uint8)


def finish_post_fx(canvas_u8, assets, dof_strength, frame_idx, grain_offset=0, glint_amp=0.0):
    """Shallow optical tilt-shift DoF + subtle anamorphic chrome lens flare + 35mm dark grain + vignette."""
    if dof_strength > 0.02:
        q = cv2.resize(canvas_u8, (W // 4, H // 4), interpolation=cv2.INTER_AREA)
        sig = max(0.8, 3.8 * dof_strength)
        qb = cv2.GaussianBlur(q, (0, 0), sig)
        blurred = cv2.resize(qb, (W, H), interpolation=cv2.INTER_LINEAR)
        w = assets["dof_w"] * dof_strength
        for y0, y1 in ((0, 700), (1220, H)):
            wy = w[y0:y1]
            reg = canvas_u8[y0:y1].astype(np.float32)
            bl = blurred[y0:y1].astype(np.float32)
            canvas_u8[y0:y1] = np.clip(reg + (bl - reg) * wy, 0, 255).astype(np.uint8)

    if glint_amp > 0.02:
        # Subtle icy-silver horizontal anamorphic lens streak on bright chrome highlights
        q = cv2.resize(canvas_u8, (W // 4, H // 4), interpolation=cv2.INTER_AREA).astype(np.float32)
        hi = np.maximum(0.0, q - 205.0) / 50.0
        streak_q = cv2.GaussianBlur(hi, (0, 0), sigmaX=24.0, sigmaY=1.2)
        streak = cv2.resize(streak_q, (W, H), interpolation=cv2.INTER_LINEAR)
        tint = np.array([1.15, 1.05, 0.92], dtype=np.float32)[None, None, :]
        canvas_u8[:] = np.clip(canvas_u8.astype(np.float32) + streak * (glint_amp * 42.0) * tint, 0, 255).astype(np.uint8)

    # Fine 35mm organic film grain (masked down slightly in pure black void so obsidian stays deep!) + vignette
    g = assets["grain_pool"][(frame_idx + grain_offset) % len(assets["grain_pool"])]
    out = canvas_u8.astype(np.float32) * assets["vignette"] + g[..., None] * 0.72
    return np.clip(out, 0, 255).astype(np.uint8)


# ---------------------------------------------------------------------------
# 4. THREE DISTINCT CINEMATIC CHOREOGRAPHIES (01 REVELATION · 02 AWAKENING · 03 SHIFT)
# ---------------------------------------------------------------------------

# VERSION 01 — THE REVELATION (18.0s):
# 0-3s Extreme macro upper-left curved chrome edge filling the frame -> 3-7s Journey across ring/column intersection -> 7-12s Monumental pullback -> 12-15s SOMETHING IS SHIFTING -> 15-18s KHAOS
KF_01_REVELATION = [
    # (t_s,  focus_u, focus_v, zoom,  pitch,  yaw,   roll,  focal)
    (0.0,    0.26,    0.39,    3.30,  22.0, -24.0,  -6.5,  1080.0),  # 00:00 Diagonal gleaming chrome rim across center
    (2.8,    0.44,    0.28,    3.05,  22.0, -10.0,  -2.5,  1140.0),  # 00:03 Glide smoothly along upper chrome arch
    (5.2,    0.68,    0.28,    2.75,  20.0,  16.0,   3.8,  1190.0),  # 00:05 Intersection of ring & twisted column
    (7.0,    0.66,    0.45,    2.45,  16.0,  18.0,   3.0,  1260.0),  # 00:07 Begin monumental crane pullback
    (9.8,    0.55,    0.49,    1.54,   8.0,   8.5,   1.2,  1450.0),  # 00:10 Wide geometry emerging from darkness
    (12.0,   0.50,    0.50,    1.01,   0.6,   0.4,   0.0,  1640.0),  # 00:12 Settle into exact original poster
    (15.0,   0.50,    0.50,    1.00,   0.0,   0.0,   0.0,  1660.0),  # 00:15 Still hero hold
    (18.0,   0.50,    0.50,    0.992,  0.0,   0.0,   0.0,  1660.0),  # 00:18 Final monumental settle
]

# VERSION 02 — THE AWAKENING (19.0s):
# 0-3s Dormant shadowed close-up -> 3-6s Vibration + ring rotation & column flex -> 6-10s Dynamic activation orbit pullback -> 10-13s Full reveal settle -> 13-16s Text -> 16-19s KHAOS
KF_02_AWAKENING = [
    # (t_s,  focus_u, focus_v, zoom,  pitch,  yaw,   roll,  focal)
    (0.0,    0.68,    0.65,    2.80, -14.0, -14.0,   2.8,  1160.0),  # 00:00 Dormant dark nexus close-up
    (3.0,    0.67,    0.64,    2.76, -13.5, -13.5,   2.6,  1160.0),  # 00:03 Almost motionless -> first tremor
    (5.8,    0.63,    0.56,    2.55,  -8.0, -17.0,   4.8,  1190.0),  # 00:06 Mechanism waking + banking
    (8.2,    0.52,    0.46,    1.90,  14.0,  17.0,  -4.2,  1330.0),  # 00:08 Dynamic orbital pullback around chrome
    (10.4,   0.51,    0.50,    1.34,   8.0,   9.5,  -2.0,  1500.0),  # 00:10 Wide reveal approaching
    (12.8,   0.50,    0.50,    1.01,   0.5,   0.0,   0.0,  1650.0),  # 00:13 Controlled hydraulic lock into original comp
    (16.0,   0.50,    0.50,    1.00,   0.0,   0.0,   0.0,  1660.0),  # 00:16 Hero hold
    (19.0,   0.50,    0.50,    0.992,  0.0,   0.0,   0.0,  1660.0),  # 00:19 Hold
]

# VERSION 03 — THE SHIFT (19.0s):
# 0-4s Macro chrome immersion push -> 4-8s Pass THROUGH circular opening with heavy 3-plane parallax -> 8-12s Dramatic pullback -> 12-15s Final shift + Text -> 15-19s KHAOS
KF_03_SHIFT = [
    # (t_s,  focus_u, focus_v, zoom,  pitch,  yaw,   roll,  focal)
    (0.0,    0.20,    0.54,    2.95,  14.0, -20.0, -10.5,   940.0),  # 00:00 Immersion gliding right along left chrome rail
    (3.6,    0.42,    0.34,    3.45,  12.0, -10.0,   4.5,   840.0),  # 00:04 Pushing forward into the upper circular portal!
    (6.0,    0.66,    0.44,    3.65,  -8.0,  22.0,  10.5,   800.0),  # 00:06 Passing THROUGH between ring & twisted column!
    (8.0,    0.66,    0.58,    3.15, -13.0,  20.0,  -6.0,   900.0),  # 00:08 Exiting intersecting chrome elements
    (10.2,   0.54,    0.51,    1.76,  -5.5,   8.5,  -2.0,  1340.0),  # 00:10 Dramatic crane pullback
    (12.0,   0.50,    0.50,    1.04,   1.0,   1.0,  -0.3,  1620.0),  # 00:12 Full wide view -> THE SHIFT begins
    (14.8,   0.50,    0.50,    1.00,   0.0,   0.0,   0.0,  1660.0),  # 00:15 Settled dead-center on original artwork
    (19.0,   0.50,    0.50,    0.992,  0.0,   0.0,   0.0,  1660.0),  # 00:19 Monumental final hold
]


def render_frame_version(version_id, assets, frame_idx, total_frames):
    t = frame_idx / float(FPS)
    t_norm = frame_idx / float(max(total_frames - 1, 1))
    canvas = np.zeros((H, W, 3), dtype=np.uint8)
    base_scale = W / float(PW)  # 0.66667 -> zoom=1.0 maps PWxPH cleanly to 1080x1920!

    if version_id == "01_revelation":
        focus_u, focus_v, zoom, pitch, yaw, roll, focal = eval_spline(t, KF_01_REVELATION)
        zoom = max(0.98, min(3.7, zoom))
        reveal_p = smoothstep(7.2, 11.9, t)
        macro_p = 1.0 - reveal_p

        # Exposure rises gently out of deep mysterious darkness
        exposure = 0.76 + 0.24 * smoothstep(0.0, 8.5, t)
        # Continuous controlled studio light sweep across chrome ridges
        light_ang = -0.8 + t * 0.42
        # Subtle independent physical sculpture movement during 3-12s that settles cleanly to 0 at 12.0s
        act = smoothstep(3.0, 5.2, t) * (1.0 - smoothstep(9.5, 12.0, t))
        # Whisper-subtle living breathing reflection after 12s (camera still, geometry barely shifts)
        still_breathe = smoothstep(12.0, 13.0, t) * math.sin((t - 12.0) * 1.1)

        col_R = build_rot_matrix(act * 5.5, act * -11.0, act * 2.5)
        ring_R = build_rot_matrix(act * -3.0, act * 6.5, act * -4.2 + still_breathe * 0.35)
        mass_R = build_rot_matrix(act * 4.0, act * 8.0, act * 2.0)
        z_sep = 1.0 - smoothstep(10.0, 12.0, t)
        dof_str = clamp01((zoom - 1.15) / 2.0) * 0.85
        glint_amp = 0.42 * math.exp(-((t - 5.2) / 1.8) ** 2) + 0.50 * math.exp(-((t - 15.2) / 1.2) ** 2)

        # Exact typography sequence: 12-15s SOMETHING IS SHIFTING., 15-18s KHAOS
        shift_op = smoothstep(12.0, 13.6, t)
        line_op = smoothstep(12.4, 14.0, t) * 0.85
        khaos_op = smoothstep(15.0, 16.4, t)
        khaos_sweep = clamp01((t - 15.0) / 1.75) if t >= 15.0 else None

        unified_blend = smoothstep(11.6, 12.2, t)

    elif version_id == "02_awakening":
        focus_u, focus_v, zoom, pitch, yaw, roll, focal = eval_spline(t, KF_02_AWAKENING)
        zoom = max(0.98, min(3.2, zoom))
        reveal_p = smoothstep(9.5, 12.8, t)
        macro_p = 1.0 - reveal_p

        # Dormant 0-3s in deep darkness -> awakens dramatically 3-10s -> full studio brilliance 10-19s
        exposure = 0.44 + 0.20 * smoothstep(0.0, 3.0, t) + 0.36 * smoothstep(3.0, 9.5, t)
        light_ang = -1.6 + 0.35 * min(t, 3.0) + max(0.0, t - 3.0) * 0.58

        # Heavy mechanical vibration tremor during 3.0-8.5s (damped low-frequency physical shudder!)
        vib_env = smoothstep(2.9, 3.8, t) * (1.0 - smoothstep(7.5, 10.0, t))
        vib_tx = math.sin(t * 28.0) * 4.5 * vib_env * (0.5 + 0.5 * math.sin(t * 5.2))
        vib_ty = math.cos(t * 23.0) * 3.2 * vib_env * (0.5 + 0.5 * math.sin(t * 5.2))

        # Ring rotates & column twists/flexes dynamically 3-13s, performing final hydraulic lock right before 13.0s
        act = smoothstep(3.0, 6.2, t) * (1.0 - smoothstep(10.8, 12.9, t))
        final_settle = math.exp(-((t - 12.0) / 0.9) ** 2) * math.sin((t - 12.8) * 2.8) * (t < 12.9)
        still_breathe = smoothstep(13.0, 14.0, t) * math.sin((t - 13.0) * 1.2)

        col_R = build_rot_matrix(act * 8.5, act * -14.5 + final_settle * 2.0, act * 4.2)
        ring_R = build_rot_matrix(act * -5.5, act * 12.0, act * 8.5 - final_settle * 3.5 + still_breathe * 0.4)
        mass_R = build_rot_matrix(act * 7.0, act * 10.0, act * -3.8)
        z_sep = (0.35 + 0.85 * smoothstep(3.0, 6.8, t)) * (1.0 - smoothstep(11.2, 12.9, t))
        dof_str = clamp01((zoom - 1.15) / 1.8) * 0.82
        glint_amp = 0.55 * smoothstep(5.5, 8.5, t) * (1.0 - smoothstep(9.5, 12.5, t)) + 0.65 * math.exp(-((t - 16.2) / 1.1) ** 2)

        # Exact typography sequence: 13-16s SOMETHING IS SHIFTING., 16-19s KHAOS
        shift_op = smoothstep(13.0, 14.5, t)
        line_op = smoothstep(13.4, 14.8, t) * 0.85
        khaos_op = smoothstep(16.0, 17.2, t)
        khaos_sweep = clamp01((t - 16.0) / 1.45) if t >= 16.0 else None
        unified_blend = smoothstep(12.5, 13.0, t)

    else:  # "03_shift"
        focus_u, focus_v, zoom, pitch, yaw, roll, focal = eval_spline(t, KF_03_SHIFT)
        zoom = max(0.98, min(4.8, zoom))
        reveal_p = smoothstep(8.2, 12.2, t)
        macro_p = 1.0 - reveal_p

        exposure = 0.82 + 0.18 * smoothstep(0.0, 7.0, t)
        # Rapid studio reflection pass as camera flies through ring!
        light_ang = -0.4 + t * 0.52 + 1.1 * smoothstep(3.5, 8.2, t)

        # Massive 3D depth separation during portal dive (4-8s) + distinct visible FINAL SHIFT at wide view (12.0-14.6s)!
        portal_sep = smoothstep(2.0, 5.5, t) * (1.0 - smoothstep(8.5, 11.8, t))
        # Final controlled shift at 12.0-14.6s (ring rotates -6.5 -> 0 while vertical column shifts smoothly into exact lock!)
        shift_curve = 1.0 - smoothstep(12.0, 14.6, t)
        wide_shift = smoothstep(10.8, 12.0, t) * shift_curve

        col_R = build_rot_matrix(portal_sep * 9.0 + wide_shift * 3.5, portal_sep * -16.0 - wide_shift * 8.5, portal_sep * 5.0 + wide_shift * 2.5)
        ring_R = build_rot_matrix(portal_sep * -6.0 - wide_shift * 2.5, portal_sep * 11.0 + wide_shift * 5.0, portal_sep * -8.0 - wide_shift * 6.5)
        mass_R = build_rot_matrix(portal_sep * 11.0 + wide_shift * 4.0, portal_sep * 14.0 + wide_shift * 6.0, portal_sep * 4.5 + wide_shift * 3.0)
        z_sep = portal_sep * 2.2 + wide_shift * 0.65
        vib_tx, vib_ty = 0.0, 0.0
        dof_str = clamp01((zoom - 1.18) / 2.2) * 0.92
        glint_amp = 0.60 * math.exp(-((t - 6.0) / 1.9) ** 2) + 0.72 * math.exp(-((t - 15.2) / 1.1) ** 2)

        # Exact typography sequence: 12.3-15s SOMETHING IS SHIFTING., 15-19s KHAOS
        shift_op = smoothstep(12.4, 14.0, t)
        line_op = smoothstep(12.8, 14.3, t) * 0.85
        khaos_op = smoothstep(15.0, 16.3, t)
        khaos_sweep = clamp01((t - 15.0) / 1.45) if t >= 15.0 else None
        unified_blend = smoothstep(14.3, 14.9, t)

    if version_id == "01_revelation":
        vib_tx, vib_ty = 0.0, 0.0

    # Render dynamic physical chrome reflections onto hi-res source plate
    lit_u8 = compute_lit_chrome_plate(
        assets, light_ang,
        exposure=exposure,
        spec_gain=1.05 + 0.35 * macro_p,
        ice_gain=0.95 + 0.45 * macro_p
    )

    R_cam = build_rot_matrix(pitch, yaw, roll)
    scale_hi = base_scale * zoom
    cx = W * 0.5 + vib_tx
    cy = H * 0.5 + vib_ty

    # During dynamic 3D choreography, render 3 true-depth chrome assemblies back-to-front (P_COL -> P_RING -> P_MASS)
    # As sculpture locks into original poster (unified_blend -> 1.0), seamlessly render unified master plate for 100% pixel fidelity!
    if unified_blend < 0.995:
        c_multi = np.zeros((H, W, 3), dtype=np.uint8)
        # Rear Twisted Column (z = -115 * z_sep)
        render_chrome_assembly_3d(
            c_multi, lit_u8, assets["layers"]["col"]["a_u8"], assets["layers"]["col"]["ext_u8"],
            R_cam, col_R, focal, cx, cy, scale_hi, focus_u, focus_v,
            z_offset=-115.0 * z_sep, thickness=14.0 * max(0.30, macro_p), n_slices=6
        )
        # Hero Circular Metallic Ring (z = 0)
        render_chrome_assembly_3d(
            c_multi, lit_u8, assets["layers"]["ring"]["a_u8"], assets["layers"]["ring"]["ext_u8"],
            R_cam, ring_R, focal, cx, cy, scale_hi, focus_u, focus_v,
            z_offset=0.0, thickness=16.0 * max(0.30, macro_p), n_slices=6
        )
        # Foreground Lower-Right Emerging Metallic Mass (z = +98 * z_sep)
        render_chrome_assembly_3d(
            c_multi, lit_u8, assets["layers"]["mass"]["a_u8"], assets["layers"]["mass"]["ext_u8"],
            R_cam, mass_R, focal, cx, cy, scale_hi, focus_u, focus_v,
            z_offset=+98.0 * z_sep, thickness=13.0 * max(0.30, macro_p), n_slices=6
        )
        canvas = c_multi

    if unified_blend > 0.005:
        c_uni = np.zeros((H, W, 3), dtype=np.uint8)
        render_chrome_assembly_3d(
            c_uni, lit_u8, assets["alpha_u8"], assets["ext_full"],
            R_cam, np.eye(3, dtype=np.float64), focal, cx, cy, scale_hi, focus_u, focus_v,
            z_offset=0.0, thickness=14.0 * (1.0 - unified_blend), n_slices=5
        )
        if unified_blend >= 0.995:
            canvas = c_uni
        else:
            canvas = cv2.addWeighted(canvas, 1.0 - unified_blend, c_uni, unified_blend, 0.0)

    # Finishing cinema optics (before crisp typography so text stays razor-sharp!)
    canvas = finish_post_fx(
        canvas, assets, dof_str, frame_idx,
        grain_offset=(0 if version_id == "01_revelation" else (3 if version_id == "02_awakening" else 6)),
        glint_amp=glint_amp
    )

    # Exact Original Typography Sequence (Section 7):
    # FIRST: SOMETHING IS SHIFTING. (slow deliberate fade)
    # THEN:  KHAOS (metallic chrome light sweep from darkness)
    if shift_op > 0.003:
        composite_typo_patch(canvas, assets["typo_shift"], opacity=shift_op, dy_offset=10.0 * (1.0 - shift_op))
    if line_op > 0.003:
        composite_typo_patch(canvas, assets["typo_line"], opacity=line_op)
    if khaos_op > 0.003:
        composite_typo_patch(
            canvas, assets["typo_khaos"], opacity=khaos_op,
            sweep_prog=khaos_sweep,
            sweep_intensity=(0.95 if version_id == "01_revelation" else (1.15 if version_id == "02_awakening" else 1.30))
        )

    # Subtle fade in from obsidian black at very start (0.0 -> 0.45s)
    if t < 0.45:
        fi = smoothstep(0.0, 0.45, t)
        canvas = np.clip(canvas.astype(np.float32) * fi, 0, 255).astype(np.uint8)

    return canvas


VERSIONS = [
    ("01_revelation", "KHAOS_01_THE_REVELATION.mp4", "01_revelation.wav", 18.0, [1.5, 5.2, 9.8, 13.8, 16.8]),
    ("02_awakening",  "KHAOS_02_THE_AWAKENING.mp4",  "02_awakening.wav",  19.0, [1.5, 5.2, 8.5, 14.5, 17.6]),
    ("03_shift",      "KHAOS_03_THE_SHIFT.mp4",      "03_shift.wav",      19.0, [2.0, 6.0, 10.2, 13.6, 17.2]),
]


def render_and_mux_version(assets, v_id, mp4_name, wav_name, duration_s, sheet_times):
    os.makedirs(OUT_DIR, exist_ok=True)
    total_frames = int(round(duration_s * FPS))
    raw_mp4 = os.path.join(SCRATCH_DIR, f"raw_{mp4_name}")
    final_mp4 = os.path.join(OUT_DIR, mp4_name)
    wav_path = os.path.join(AUDIO_DIR, wav_name)

    ffmpeg_bin = imageio_ffmpeg.get_ffmpeg_exe()
    # Pipe raw BGR24 frames straight into FFmpeg 7.1 libx264 + AAC 256k stereo audio -> 1-pass studio master!
    cmd = [
        ffmpeg_bin, "-y",
        "-f", "rawvideo", "-vcodec", "rawvideo",
        "-s", f"{W}x{H}", "-pix_fmt", "bgr24", "-r", str(FPS),
        "-i", "-",
        "-i", wav_path,
        "-c:v", "libx264", "-preset", "medium", "-crf", "17", "-pix_fmt", "yuv420p",
        "-c:a", "aac", "-b:a", "256k", "-ar", "48000",
        "-movflags", "+faststart", "-shortest",
        final_mp4
    ]
    proc = subprocess.Popen(cmd, stdin=subprocess.PIPE, stdout=subprocess.DEVNULL, stderr=subprocess.PIPE)

    sheet_frames = {int(round(ts * FPS)): ts for ts in sheet_times}
    captured_tiles = []
    t0 = time.time()
    print(f"Rendering {mp4_name} ({total_frames} frames @ {W}x{H} {FPS}fps + 48kHz audio)...", flush=True)

    for i in range(total_frames):
        frame = render_frame_version(v_id, assets, i, total_frames)
        proc.stdin.write(frame.tobytes())
        if i in sheet_frames:
            ts = sheet_frames[i]
            tile = cv2.resize(frame, (360, 640), interpolation=cv2.INTER_AREA)
            cv2.putText(tile, f"{v_id.upper()}  {ts:04.1f}s", (14, 34), cv2.FONT_HERSHEY_SIMPLEX, 0.58, (235, 240, 248), 1, cv2.LINE_AA)
            captured_tiles.append(tile)
        if (i + 1) % 72 == 0 or i == total_frames - 1:
            dt = time.time() - t0
            print(f"  [{v_id}] {i + 1}/{total_frames} frames ({dt:.1f}s · {(i+1)/max(dt,0.1):.1f} fps)", flush=True)

    proc.stdin.close()
    err_out = proc.stderr.read().decode(errors="ignore")
    rc = proc.wait()
    if rc != 0:
        raise RuntimeError(f"FFmpeg failed ({rc}): {err_out[-600:]}")

    # Save 5-frame horizontal storyboard contact sheet for instant visual QA & comparison page!
    if captured_tiles:
        sheet = np.hstack(captured_tiles)
        sheet_out = os.path.join(OUT_DIR, f"sheet_{v_id}.jpg")
        cv2.imwrite(sheet_out, sheet, [cv2.IMWRITE_JPEG_QUALITY, 92])
        # Also save crisp vertical poster thumbnail from final frame
        cv2.imwrite(os.path.join(OUT_DIR, f"thumb_{v_id}.jpg"), captured_tiles[-1], [cv2.IMWRITE_JPEG_QUALITY, 92])

    sz_mb = os.path.getsize(final_mp4) / (1024 * 1024)
    print(f"✓ DONE {mp4_name} ({sz_mb:.2f} MB in {time.time() - t0:.1f}s)", flush=True)


def main():
    mode = sys.argv[1] if len(sys.argv) > 1 else "all"
    assets = build_khaos_assets()

    if mode == "preview":
        # Fast 15-frame visual QA across all 3 versions before full encode (~8 seconds!)
        rows = []
        for v_id, _, _, dur, times in VERSIONS:
            total = int(round(dur * FPS))
            tiles = []
            for ts in times:
                fr = render_frame_version(v_id, assets, int(round(ts * FPS)), total)
                tile = cv2.resize(fr, (324, 576), interpolation=cv2.INTER_AREA)
                cv2.putText(tile, f"{v_id} @ {ts:.1f}s", (12, 30), cv2.FONT_HERSHEY_SIMPLEX, 0.56, (255, 255, 255), 1, cv2.LINE_AA)
                tiles.append(tile)
            rows.append(np.hstack(tiles))
        qa = np.vstack(rows)
        qa_path = os.path.join(SCRATCH_DIR, "qa_post01_3versions_preview.jpg")
        cv2.imwrite(qa_path, qa, [cv2.IMWRITE_JPEG_QUALITY, 92])
        print(f"✓ Wrote 3-version preview contact sheet -> {qa_path}")
        return

    targets = VERSIONS if mode == "all" else [v for v in VERSIONS if v[0] == mode]
    for v_id, mp4_name, wav_name, dur, times in targets:
        render_and_mux_version(assets, v_id, mp4_name, wav_name, dur, times)


if __name__ == "__main__":
    main()
