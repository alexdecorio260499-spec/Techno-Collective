#!/usr/bin/env python3
"""
KHAOS — TRANSMISSION 01 // POST 01 ("A NEW FREQUENCY")
9:16 Vertical Motion Reel Generator driven by RUPTURE_M165_v1.jpg.

Produces a 9.5-second (1080x1920, 30 fps, H.264 avc1) cinematic liquid-chrome
motion piece directly matching the Post 01 storyboard:
  - Shot 01 (00:00 – 00:03): Obsidian void emergence + clockwise hairline silver rim sweep
  - Shot 02 (00:03 – 00:06): Viscous liquid-chrome folding + surgical micro-fractures + "A NEW FREQUENCY."
  - Shot 03 (00:06 – 00:09.5): Metallic transient snap at 00:06, settling into icy stillness + safe-zone lockup -> hard cut
"""

import argparse
import math
import os
import shutil
import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
MASTER_PATH = os.path.join(ROOT, 'artworks', 'masters', 'RUPTURE_M165_v1.jpg')
OUT_REL = os.path.join('campaign', 'editions', 'edition_khaos_transmission_01', 'posts', 'T01_POST_01_M165.mp4')
OUT_MAIN = os.path.join(ROOT, OUT_REL)
OUT_PUBLIC = os.path.join(ROOT, 'public', OUT_REL)
FONT_DIR = os.path.join(ROOT, 'public', 'fonts')

W, H = 1080, 1920
FPS = 30
DURATION_SEC = 9.5
TOTAL_FRAMES = int(round(FPS * DURATION_SEC))  # 285 frames

PORTAL_CX = 540.0
PORTAL_CY = 815.0


def clamp01(x):
    return np.clip(x, 0.0, 1.0)


def smoothstep(edge0, edge1, x):
    t = np.clip((x - edge0) / max(1e-6, edge1 - edge0), 0.0, 1.0)
    return t * t * (3.0 - 2.0 * t)


def ease_out_cubic(t):
    t = max(0.0, min(1.0, t))
    return 1.0 - (1.0 - t) ** 3


def ease_in_out(t):
    t = max(0.0, min(1.0, t))
    return t * t * (3.0 - 2.0 * t)


def draw_tracked_text(draw, cx, y, text, font, fill, tracking=12):
    """Draw horizontally centered uppercase text with wide editorial tracking."""
    if not text:
        return
    widths = [max(1, draw.textbbox((0, 0), ch, font=font)[2]) for ch in text]
    total_w = sum(widths) + tracking * (len(text) - 1)
    x = cx - total_w / 2.0
    for ch, cw in zip(text, widths):
        draw.text((x, y), ch, font=font, fill=fill)
        x += cw + tracking


def build_text_layer(lines, fonts, sizes_and_tracks, y_positions, rgba_colors, line_opacity=None):
    """Render an RGBA PIL typography layer with crisp anti-aliased tracking."""
    layer = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    draw = ImageDraw.Draw(layer)
    for idx, text in enumerate(lines):
        if not text:
            continue
        alpha = 1.0 if line_opacity is None else float(line_opacity[idx])
        if alpha <= 0.005:
            continue
        r, g, b, base_a = rgba_colors[idx]
        col = (r, g, b, int(round(base_a * alpha)))
        track = sizes_and_tracks[idx]
        draw_tracked_text(draw, W // 2, y_positions[idx], text, fonts[idx], col, tracking=track)
    return layer


def apply_horizontal_fracture(arr_f32, bands, glare=0.0):
    """Apply clean surgical architectural horizontal slice offsets (KHAOS fracture signature)."""
    out = arr_f32.copy()
    for y0, y1, shift_px, tint_mix in bands:
        y0_c = max(0, min(H - 1, int(y0)))
        y1_c = max(y0_c + 1, min(H, int(y1)))
        band = out[y0_c:y1_c]
        if shift_px != 0:
            shifted = np.roll(band, int(shift_px), axis=1)
            if shift_px > 0:
                shifted[:, :int(shift_px)] = 0.0
            else:
                shifted[:, int(shift_px):] = 0.0
            band = shifted
        if tint_mix > 0:
            # Cold silver / subtle icy-blue shear edge highlight on existing chrome luminance
            lum_b = band.mean(axis=2, keepdims=True)
            shear = np.concatenate([lum_b * 1.15, lum_b * 1.04, lum_b * 0.85], axis=2)  # BGR order
            band = np.clip(band * (1.0 - tint_mix) + shear * tint_mix + glare * lum_b, 0.0, 1.0)
        out[y0_c:y1_c] = band
    return out


def prepare_base_fields():
    """Embed M165 onto 1080x1920 obsidian void and extract optical normals & polar coordinates."""
    src_bgr = cv2.imread(MASTER_PATH, cv2.IMREAD_COLOR)
    if src_bgr is None:
        raise FileNotFoundError(f'Missing master artwork: {MASTER_PATH}')

    # Convert to pure neutral monochrome luminance while suppressing JPG near-black floor noise
    src_gray = cv2.cvtColor(src_bgr, cv2.COLOR_BGR2GRAY).astype(np.float32) / 255.0
    src_gray = clamp01((src_gray - 0.014) / 0.986)

    # Upscale M165 (896x1200) smoothly across full width so chrome arcs anchor edge-to-edge
    target_w, target_h = 1160, 1554
    scaled = cv2.resize(src_gray, (target_w, target_h), interpolation=cv2.INTER_LANCZOS4)

    # Smooth vignette / edge feather on all 4 borders so motion remap never exposes crop seams
    fy = np.ones((target_h, 1), dtype=np.float32)
    fx = np.ones((1, target_w), dtype=np.float32)
    fade_top = 70
    fade_bot = 140
    fade_side = 55
    fy[:fade_top, 0] = smoothstep(0.0, fade_top, np.arange(fade_top, dtype=np.float32))
    fy[-fade_bot:, 0] = 1.0 - smoothstep(0.0, fade_bot, np.arange(fade_bot, dtype=np.float32))
    fx[0, :fade_side] = smoothstep(0.0, fade_side, np.arange(fade_side, dtype=np.float32))
    fx[0, -fade_side:] = 1.0 - smoothstep(0.0, fade_side, np.arange(fade_side, dtype=np.float32))
    scaled = scaled * (fy * fx)

    canvas = np.zeros((H, W), dtype=np.float32)
    # Center crop horizontally (40..1120) and place at y_off=145 so portal sits cleanly inside 9:16 safe zone
    y_off = 145
    canvas[y_off:y_off + target_h, :] = scaled[:, 40:1120]

    # Spatial normals for physical studio rim lighting across chrome ridges
    blurred = cv2.GaussianBlur(canvas, (9, 9), 2.4)
    gx = cv2.Sobel(blurred, cv2.CV_32F, 1, 0, ksize=5)
    gy = cv2.Sobel(blurred, cv2.CV_32F, 0, 1, ksize=5)
    gmag = np.sqrt(gx * gx + gy * gy)
    gmag_norm = gmag / (np.percentile(gmag, 99.6) + 1e-6)
    gmag_norm = clamp01(gmag_norm)
    nx = gx / (gmag + 1e-4)
    ny = gy / (gmag + 1e-4)

    # Smooth continuous metallic mass mask for fluid displacement (zero distortion on black void)
    metal_mask = cv2.GaussianBlur(smoothstep(0.015, 0.28, canvas), (121, 121), 38.0)

    # Coordinate grids relative to M165 circular portal center
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    dx_c = xx - PORTAL_CX
    dy_c = yy - PORTAL_CY
    radius = np.sqrt(dx_c * dx_c + dy_c * dy_c)
    theta = np.arctan2(dy_c, dx_c)
    rad_safe = np.maximum(radius, 1.0)
    ux = dx_c / rad_safe
    uy = dy_c / rad_safe
    # Tangential unit vector (counter-clockwise around portal)
    tx = -uy
    ty = ux

    return {
        'lum': canvas,
        'nx': nx,
        'ny': ny,
        'edge': gmag_norm,
        'metal_mask': metal_mask,
        'xx': xx,
        'yy': yy,
        'radius': radius,
        'theta': theta,
        'ux': ux,
        'uy': uy,
        'tx': tx,
        'ty': ty,
    }


def render_frame(frame_idx, fields, fonts):
    t = frame_idx / FPS  # seconds [0 .. 9.5)

    lum = fields['lum']
    nx = fields['nx']
    ny = fields['ny']
    edge = fields['edge']
    metal_mask = fields['metal_mask']
    xx = fields['xx']
    yy = fields['yy']
    radius = fields['radius']
    theta = fields['theta']

    # --- 1. Macro camera dolly & micro rotation (settles into stillness in Shot 03) ---
    # Smoothly scales from 1.06 -> 1.00 by t=7.2s
    settle_cam = ease_in_out(min(1.0, t / 7.2))
    cam_scale = 1.060 - 0.060 * settle_cam
    cam_rot_deg = -2.2 + 2.2 * settle_cam  # subtle -2.2 deg -> 0.0 deg twist
    cam_rad = math.radians(cam_rot_deg)

    # --- 2. Viscous liquid-chrome flow field (cv2.remap) ---
    # Flow intensity ramps up cleanly through Shot 01/02, then damps exponentially after 6.00s transient
    flow_rise = float(smoothstep(0.6, 2.8, t))
    if t <= 6.0:
        flow_damp = 1.0
    else:
        flow_damp = math.exp(-(t - 6.0) * 1.85)
    flow_amp = flow_rise * flow_damp

    # Smooth harmonic orbital & drapery waves along M165's circular arcs
    phase_a = t * 1.15
    phase_b = t * 0.78
    orbital_wave = (
        np.sin(3.0 * theta - phase_a + radius * 0.0045)
        + 0.55 * np.sin(5.0 * theta + phase_b - radius * 0.003)
    )
    radial_breath = np.sin(t * 1.45 - radius * 0.011) * np.exp(-((radius - 390.0) ** 2) / (2.0 * 240.0 ** 2))
    drape_wave = np.sin(xx * 0.0085 - yy * 0.0062 + t * 1.35) * smoothstep(950.0, 1450.0, yy)

    disp_tangential = flow_amp * (6.5 * orbital_wave + 4.5 * drape_wave) * metal_mask
    disp_radial = flow_amp * (5.2 * radial_breath) * metal_mask

    flow_dx = disp_tangential * fields['tx'] + disp_radial * fields['ux']
    flow_dy = disp_tangential * fields['ty'] + disp_radial * fields['uy']

    # Apply camera scale/rotation around portal center + liquid displacement
    dx0 = xx - PORTAL_CX
    dy0 = yy - PORTAL_CY
    cos_a = math.cos(-cam_rad)
    sin_a = math.sin(-cam_rad)
    inv_s = 1.0 / cam_scale
    map_x = PORTAL_CX + inv_s * (dx0 * cos_a - dy0 * sin_a) - flow_dx
    map_y = PORTAL_CY + inv_s * (dx0 * sin_a + dy0 * cos_a) - flow_dy

    warped_lum = cv2.remap(lum, map_x, map_y, interpolation=cv2.INTER_CUBIC, borderMode=cv2.BORDER_CONSTANT, borderValue=0)
    warped_edge = cv2.remap(edge, map_x, map_y, interpolation=cv2.INTER_LINEAR, borderMode=cv2.BORDER_CONSTANT, borderValue=0)
    warped_nx = cv2.remap(nx, map_x, map_y, interpolation=cv2.INTER_LINEAR, borderMode=cv2.BORDER_CONSTANT, borderValue=0)
    warped_ny = cv2.remap(ny, map_x, map_y, interpolation=cv2.INTER_LINEAR, borderMode=cv2.BORDER_CONSTANT, borderValue=0)

    # --- 3. Directional Studio Rim Lighting Sweep ---
    # Light angle orbits slowly clockwise from top-left (-2.1 rad) across the sculpture
    light_angle = -2.1 + t * 0.68
    lx = math.cos(light_angle)
    ly = math.sin(light_angle)
    n_dot_l = np.maximum(0.0, warped_nx * lx + warped_ny * ly)
    rim_sweep = np.power(n_dot_l, 1.9) * np.sqrt(np.maximum(warped_edge, 0.0))

    # Secondary broad azimuthal rim wave for Shot 01 clockwise ring emergence
    angle_diff = np.arctan2(np.sin(theta - light_angle), np.cos(theta - light_angle))
    azimuth_spot = 0.55 + 0.45 * np.cos(angle_diff)

    # --- 4. Shot 01 Emergence & Shot 03 Transient Snapshot ---
    if t < 0.25:
        emerge = 0.0
    elif t < 3.1:
        # First 0.25s..3.1s: hairline edges catch silver rim first, then full mass floods in
        u = (t - 0.25) / 2.85
        u_ease = ease_in_out(u)
        edge_first = clamp01((warped_edge * 0.92 + warped_lum * 0.58) * azimuth_spot)
        thresh = 0.78 - 0.78 * u_ease
        rim_reveal = smoothstep(thresh - 0.14, thresh + 0.08, edge_first)
        body_reveal = smoothstep(0.32, 0.96, u_ease)
        emerge = np.maximum(rim_reveal * (0.35 + 0.65 * warped_edge), body_reveal)
    else:
        emerge = 1.0

    # Metallic transient flash strictly around t=6.00s (matches audio transient spec!)
    transient_pulse = 0.0
    if 5.96 <= t <= 6.32:
        dt = abs(t - 6.02)
        transient_pulse = 0.34 * math.exp(-dt * 14.0)

    # Build monochromatic chrome RGB (OpenCV BGR order)
    # Cool specular chrome highlights + subtle #7AE7FF icy-blue edge refraction on ridges
    base_val = warped_lum * emerge * (0.94 + 0.08 * math.sin(t * 0.9))
    spec_boost = rim_sweep * (0.28 + transient_pulse) * emerge
    total_l = clamp01(np.power(clamp01(base_val + spec_boost), 0.96))

    # Cold icy-blue refraction strictly inside tight metallic rim slopes (BGR: 255, 231, 122)
    icy_mask = clamp01(rim_sweep * smoothstep(0.06, 0.55, warped_lum)) * (0.14 + 0.22 * transient_pulse) * emerge
    bgr = np.zeros((H, W, 3), dtype=np.float32)
    bgr[:, :, 0] = clamp01(total_l * 1.02 + icy_mask * 1.00)  # B
    bgr[:, :, 1] = clamp01(total_l * 1.00 + icy_mask * 0.88)  # G
    bgr[:, :, 2] = clamp01(total_l * 0.98 + icy_mask * 0.42)  # R

    # Soft specular bloom over peak chrome whites for studio photography luster
    bright_only = np.maximum(bgr - 0.72, 0.0) / 0.28
    bloom = cv2.GaussianBlur(bright_only, (45, 45), 14.0)
    bgr = clamp01(bgr + bloom * 0.16)

    # --- 5. Surgical KHAOS Surface-Tension Micro-Fractures ---
    fracture_bands = []
    # Transition cue into Shot 02 (2.94s..3.06s)
    if 2.94 <= t <= 3.07:
        fracture_bands = [(560, 569, 14, 0.35), (818, 826, -18, 0.40), (1180, 1192, 11, 0.25)]
    # Mid-fold surface tension shear (4.42s..4.52s)
    elif 4.42 <= t <= 4.52:
        fracture_bands = [(620, 628, -15, 0.30), (1105, 1117, 16, 0.35), (1340, 1347, -10, 0.25)]
    # Shot 03 transient snap at 00:06 (5.98s..6.12s)
    elif 5.98 <= t <= 6.12:
        s = 1 if (frame_idx % 2 == 0) else -1
        fracture_bands = [(510, 520, 19 * s, 0.45), (805, 816, -22 * s, 0.50), (1250, 1264, 15 * s, 0.38)]

    if fracture_bands:
        bgr = apply_horizontal_fracture(bgr, fracture_bands, glare=transient_pulse * 0.4)

    # Subtle obsidian vignette top/bottom so IG top/bottom UI stays calm
    vignette_y = np.ones((H, 1, 1), dtype=np.float32)
    vignette_y[:150, 0, 0] = smoothstep(0.0, 150.0, np.arange(150, dtype=np.float32))
    vignette_y[-190:, 0, 0] = 1.0 - smoothstep(0.0, 190.0, np.arange(190, dtype=np.float32))
    bgr *= vignette_y

    # Hard cut to pure black on last 4 frames (t >= 9.36s) per Shot 03 storyboard ("before hard cut")
    if t >= 9.36:
        return np.zeros((H, W, 3), dtype=np.uint8)

    # --- 6. On-Screen Copy (Inside M165 Obsidian Center Portal Safe Zone) ---
    # Shot 01 (0..3.0s): no copy
    # Shot 02 (3.15..6.0s): "A NEW FREQUENCY." enters & sits cleanly inside portal center (~y=800)
    # Shot 03 (6.0..9.36s): full 3-line lockup centered inside portal void:
    #   A NEW FREQUENCY.
    #   [subtle hairline rule]
    #   MAURITIUS · 2027
    #   STAND BY.
    op1 = 0.0
    op2 = 0.0
    op3 = 0.0
    line_y1 = 795
    if 3.15 <= t < 5.98:
        op1 = ease_out_cubic((t - 3.15) / 0.45)
        line_y1 = 795
    elif t >= 5.98:
        # Smooth upward settle to accommodate the 3-line lockup inside portal center
        shift_u = ease_out_cubic(min(1.0, (t - 5.98) / 0.42))
        line_y1 = int(round(795 - 52 * shift_u))
        op1 = 1.0
        op2 = ease_out_cubic(min(1.0, (t - 6.12) / 0.45))
        op3 = ease_out_cubic(min(1.0, (t - 6.45) / 0.45))

    if op1 > 0.005:
        text_layer = build_text_layer(
            lines=['A NEW FREQUENCY.', 'MAURITIUS · 2027', 'STAND BY.'],
            fonts=[fonts['headline'], fonts['sub'], fonts['standby']],
            sizes_and_tracks=[9, 12, 16],
            y_positions=[line_y1, 828, 882],
            rgba_colors=[
                (244, 247, 252, 248),  # crisp chrome white
                (198, 206, 218, 236),  # cold silver metadata
                (122, 231, 255, 248),  # signature KHAOS icy-blue accent on STAND BY.
            ],
            line_opacity=[op1, op2, op3],
        )

        # Draw crisp hairline divider between headline and MAURITIUS · 2027 during Shot 03
        if op2 > 0.02:
            draw_t = ImageDraw.Draw(text_layer)
            hw = int(round(88 * op2))
            alpha_line = int(round(135 * op2))
            draw_t.line([(W // 2 - hw, 800), (W // 2 + hw, 800)], fill=(122, 231, 255, alpha_line), width=2)

        t_rgba = np.array(text_layer, dtype=np.float32) / 255.0
        # Slight horizontal fracture offset on text during 6.00s snap
        if 5.98 <= t <= 6.10:
            t_rgba = np.roll(t_rgba, 8 if (frame_idx % 2 == 0) else -6, axis=1)

        t_alpha = t_rgba[:, :, 3:4]
        t_bgr = t_rgba[:, :, 2::-1]  # RGBA -> BGR
        bgr = bgr * (1.0 - t_alpha) + t_bgr * t_alpha

    # Tiny subtle film grain (1.2 LSB) prevents 8-bit dark gradient banding in H.264 compression
    rng = np.random.default_rng(101 + frame_idx)
    grain = rng.normal(0.0, 0.0045, (H, W, 1)).astype(np.float32)
    bgr = clamp01(bgr + grain * smoothstep(0.015, 0.12, lum[:, :, None]))

    return np.clip(bgr * 255.0, 0.0, 255.0).astype(np.uint8)


def main():
    parser = argparse.ArgumentParser(description='Animate KHAOS Transmission 01 Post 01 from RUPTURE_M165_v1.jpg')
    parser.add_argument('--preview-dir', default='', help='Optional directory to also dump keyframe PNGs for inspection')
    args = parser.parse_args()

    os.makedirs(os.path.dirname(OUT_MAIN), exist_ok=True)
    os.makedirs(os.path.dirname(OUT_PUBLIC), exist_ok=True)

    fields = prepare_base_fields()
    fonts = {
        'headline': ImageFont.truetype(os.path.join(FONT_DIR, 'Montserrat-500.ttf'), 28),
        'sub': ImageFont.truetype(os.path.join(FONT_DIR, 'Montserrat-300.ttf'), 19),
        'standby': ImageFont.truetype(os.path.join(FONT_DIR, 'Montserrat-600.ttf'), 21),
    }

    fourcc = cv2.VideoWriter_fourcc(*'avc1')
    writer = cv2.VideoWriter(OUT_MAIN, fourcc, FPS, (W, H))
    if not writer.isOpened():
        raise RuntimeError(f'Failed to open avc1 VideoWriter for {OUT_MAIN}')

    # Keyframe timestamps (sec) to inspect Shots 01, 02, 03 visually
    preview_times = {1.6, 3.0, 4.46, 6.02, 8.2}
    preview_frames = {int(round(sec * FPS)): sec for sec in preview_times}
    if args.preview_dir:
        os.makedirs(args.preview_dir, exist_ok=True)

    for idx in range(TOTAL_FRAMES):
        frame = render_frame(idx, fields, fonts)
        writer.write(frame)
        if args.preview_dir and idx in preview_frames:
            sec_tag = f'{preview_frames[idx]:.2f}s'.replace('.', '_')
            cv2.imwrite(os.path.join(args.preview_dir, f't01_post01_kf_{sec_tag}.png'), frame)

    writer.release()
    shutil.copy2(OUT_MAIN, OUT_PUBLIC)

    # Also save crisp mid-reel poster frame alongside MP4
    poster_frame = render_frame(int(round(8.0 * FPS)), fields, fonts)
    poster_main = OUT_MAIN.replace('.mp4', '_poster.jpg')
    poster_pub = OUT_PUBLIC.replace('.mp4', '_poster.jpg')
    cv2.imwrite(poster_main, poster_frame, [cv2.IMWRITE_JPEG_QUALITY, 94])
    shutil.copy2(poster_main, poster_pub)

    print(f'Rendered Post 01 Reel ({TOTAL_FRAMES} frames @ {FPS}fps, {W}x{H}) -> {OUT_MAIN}')


if __name__ == '__main__':
    main()
