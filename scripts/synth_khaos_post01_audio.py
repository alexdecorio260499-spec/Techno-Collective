#!/usr/bin/env python3
"""
KHAOS — POST 01: THE REVELATION (V3 — FLUID MOTION CONCEPT)
Three Distinct 18.0s 48kHz Stereo Industrial-Techno Soundtracks

Exact synchronized beat structure across all 3 variations:
  00:00–00:04  The Approach (macro close-up dark subterranean rumble)
  00:04–00:08  The Reveal (expansive studio opening -> poised stillness breath at 7.4–8.0s)
  00:08–00:13  The Awakening (circulating liquid-mercury stereo Doppler + resonant current)
  00:13–00:16  The Message — SOMETHING IS SHIFTING. (13.0s cold chrome modal harmonic)
  00:16–00:18  The Identity — KHAOS (16.0s monumental controlled 38Hz sub-impact + tail)
"""
import math
import os
import wave
import numpy as np

SR = 48000


def write_wav_stereo(path, stereo_f32):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    peak = np.max(np.abs(stereo_f32)) + 1e-9
    sig = stereo_f32 / max(peak, 1.0)
    sig = np.tanh(sig * 1.18) / math.tanh(1.18) * 0.90
    pcm = np.clip(sig * 32767.0, -32768, 32767).astype(np.int16)
    with wave.open(path, "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        wf.writeframes(pcm.tobytes())


def one_pole_lp(x, cutoff_hz):
    n = len(x)
    freqs = np.fft.rfftfreq(n, 1.0 / SR)
    X = np.fft.rfft(x)
    H = 1.0 / np.sqrt(1.0 + (freqs / max(cutoff_hz, 1.0)) ** 4)
    return np.fft.irfft(X * H, n=n).astype(np.float32)


def bandpass_fft(x, f_lo, f_hi):
    n = len(x)
    freqs = np.fft.rfftfreq(n, 1.0 / SR)
    X = np.fft.rfft(x)
    H_hi = 1.0 / np.sqrt(1.0 + (f_lo / np.maximum(freqs, 1.0)) ** 4)
    H_lo = 1.0 / np.sqrt(1.0 + (freqs / max(f_hi, 1.0)) ** 4)
    H_hi[0] = 0.0
    return np.fft.irfft(X * H_hi * H_lo, n=n).astype(np.float32)


def chamber_reverb(stereo, wet=0.38, decay=0.62):
    out = stereo.copy()
    taps_l = [(37, 0.36), (79, 0.30), (131, 0.25), (211, 0.20), (317, 0.16), (461, 0.12), (653, 0.09), (919, 0.06)]
    taps_r = [(43, 0.36), (89, 0.30), (149, 0.25), (229, 0.20), (347, 0.16), (499, 0.12), (701, 0.09), (977, 0.06)]
    rev_l = np.zeros(len(stereo), dtype=np.float32)
    rev_r = np.zeros(len(stereo), dtype=np.float32)
    src_l, src_r = stereo[:, 0], stereo[:, 1]
    for ms, g in taps_l:
        d = int(ms * SR / 1000)
        if d < len(src_l):
            rev_l[d:] += (src_l[:-d] * 0.72 + src_r[:-d] * 0.28) * (g * decay)
    for ms, g in taps_r:
        d = int(ms * SR / 1000)
        if d < len(src_r):
            rev_r[d:] += (src_r[:-d] * 0.72 + src_l[:-d] * 0.28) * (g * decay)
    rev_l = one_pole_lp(rev_l, 2400.0)
    rev_r = one_pole_lp(rev_r, 2400.0)
    out[:, 0] += rev_l * wet
    out[:, 1] += rev_r * wet
    return out


def env_smooth(t, t0, t1, attack=0.5, release=0.5):
    e = np.ones_like(t, dtype=np.float32)
    if attack > 0:
        a = np.clip((t - t0) / attack, 0.0, 1.0)
        e *= a * a * (3.0 - 2.0 * a)
    else:
        e *= (t >= t0).astype(np.float32)
    if release > 0:
        r = np.clip((t1 - t) / release, 0.0, 1.0)
        e *= r * r * (3.0 - 2.0 * r)
    else:
        e *= (t <= t1).astype(np.float32)
    return e


def add_metallic_shimmer(stereo, t, t_hit, dur=2.8, amp=0.26, pan=0.0):
    dt = t - t_hit
    mask = (dt >= 0.0) & (dt < dur)
    if not np.any(mask):
        return
    u = dt[mask]
    freqs = [311.1, 466.2, 659.3, 1185.0, 1892.0, 2740.0]
    decays = [0.92, 1.20, 1.65, 2.40, 3.40, 4.60]
    gains = [0.36, 0.32, 0.26, 0.18, 0.12, 0.08]
    sig_l = np.zeros_like(u)
    sig_r = np.zeros_like(u)
    atk = np.clip(u / 0.055, 0.0, 1.0)
    for idx, (f, dec, g) in enumerate(zip(freqs, decays, gains)):
        env = atk * np.exp(-u * dec)
        sig_l += np.sin(2.0 * np.pi * f * u) * env * g
        sig_r += np.sin(2.0 * np.pi * (f * (1.0 + 0.004 * (1 if idx % 2 else -1))) * u + 0.5) * env * g
    stereo[mask, 0] += sig_l * amp * (1.0 - max(0.0, pan) * 0.5)
    stereo[mask, 1] += sig_r * amp * (1.0 - max(0.0, -pan) * 0.5)


def add_khaos_impact(stereo, t, t_hit, tail_dur=2.4, amp=0.92):
    dt = t - t_hit
    mask = (dt >= 0.0) & (dt < tail_dur)
    if not np.any(mask):
        return
    u = dt[mask]
    freq_sub = 37.0 + 74.0 * np.exp(-u * 14.5)
    phase_sub = 2.0 * np.pi * np.cumsum(freq_sub) / SR
    env_sub = np.clip(u / 0.008, 0.0, 1.0) * np.exp(-u * 1.05)
    sub = np.tanh(np.sin(phase_sub) * 1.68) * env_sub * 0.88

    rng = np.random.default_rng(int(t_hit * 1000) + 37)
    noise = rng.normal(0.0, 1.0, len(u)).astype(np.float32)
    metal_hit = bandpass_fft(noise, 180.0, 2600.0) * np.exp(-u * 11.5) * 0.52

    ring_l = (
        np.sin(2 * np.pi * 110.0 * u) * np.exp(-u * 1.2) * 0.22
        + np.sin(2 * np.pi * 164.8 * u) * np.exp(-u * 1.5) * 0.16
        + np.sin(2 * np.pi * 523.0 * u) * np.exp(-u * 2.2) * 0.10
    )
    ring_r = (
        np.sin(2 * np.pi * 110.4 * u + 0.3) * np.exp(-u * 1.2) * 0.22
        + np.sin(2 * np.pi * 165.4 * u + 0.7) * np.exp(-u * 1.5) * 0.16
        + np.sin(2 * np.pi * 525.0 * u + 1.1) * np.exp(-u * 2.2) * 0.10
    )
    stereo[mask, 0] += (sub + metal_hit + ring_l) * amp
    stereo[mask, 1] += (sub + metal_hit * 0.92 + ring_r) * amp


def synth_fluid_track(out_path, variant="revelation", duration=18.0):
    n = int(round(duration * SR))
    t = np.arange(n, dtype=np.float32) / SR
    seed = {"revelation": 111, "current": 222, "inner_awakening": 333}[variant]
    rng = np.random.default_rng(seed)
    stereo = np.zeros((n, 2), dtype=np.float32)

    # Poised near-silence breath right at 7.45–7.95s (complete structure revealed before mercury wakes!)
    reveal_breath = 1.0 - 0.62 * np.exp(-((t - 7.65) / 0.36) ** 2)
    # Tight drop breath right before 16.0s KHAOS reveal
    khaos_breath = 1.0 - 0.78 * np.exp(-((t - 15.68) / 0.26) ** 2)

    # 1. Subterranean foundation drone (0–18s)
    f0 = {"revelation": 41.2, "current": 43.6, "inner_awakening": 38.9}[variant]
    drone_lvl = 0.26 + 0.74 * np.clip((t - 7.8) / 4.8, 0.0, 1.0)
    if variant == "inner_awakening":
        drone_lvl = 0.16 + 0.84 * (np.clip((t - 7.8) / 5.2, 0.0, 1.0) ** 1.45)
    drone_env = env_smooth(t, 0.0, 17.8, attack=1.4, release=1.4) * drone_lvl * reveal_breath * khaos_breath
    ph_sub = 2.0 * np.pi * np.cumsum(f0 + 1.4 * np.sin(2 * np.pi * 0.13 * t)) / SR
    sub = np.tanh((np.sin(ph_sub) * 0.78 + np.sin(ph_sub * 2.0) * 0.20) * 1.30) * drone_env * 0.42
    stereo[:, 0] += sub
    stereo[:, 1] += sub

    # 2. Macro approach & reveal dark air texture (0.0 -> 8.0s)
    air_l = bandpass_fft(rng.normal(0, 1, n).astype(np.float32), 70.0, 480.0)
    air_r = bandpass_fft(rng.normal(0, 1, n).astype(np.float32), 70.0, 480.0)
    air_env = env_smooth(t, 0.2, 8.2, attack=1.6, release=1.1) * reveal_breath
    stereo[:, 0] += air_l * air_env * 0.16
    stereo[:, 1] += air_r * air_env * 0.16

    # 3. CIRCULATING LIQUID-MERCURY STEREO CURRENT (8.0s -> 15.8s)
    #    Uses smooth stereo orbital panning synced to the circular ring revolution rate!
    if variant == "revelation":
        # Organic hypnotic circular current (1.45 rev across 8-18s -> ~0.15 Hz orbital pan)
        fluid_env = env_smooth(t, 7.9, 16.5, attack=1.8, release=1.2) * khaos_breath
        orb_hz = 0.16 + 0.06 * np.clip((t - 8.0) / 5.0, 0.0, 1.0)
        f_base = 123.5 + 18.0 * np.clip((t - 8.0) / 5.0, 0.0, 1.0)
        amp_fl = 0.26
    elif variant == "current":
        # Energetic accelerating/swirling mercury stream (faster orbital pan + richer metallic harmonic swell!)
        fluid_env = env_smooth(t, 7.8, 16.8, attack=1.2, release=1.1) * khaos_breath
        # Accelerates 8->12.8s then settles smoothly into hypnotic circulation 13->18s
        speed_curve = 0.22 + 0.24 * np.exp(-((t - 11.4) / 2.2) ** 2)
        orb_hz = speed_curve
        f_base = 138.6 + 34.0 * np.exp(-((t - 11.6) / 2.4) ** 2)
        amp_fl = 0.32
    else:  # inner_awakening
        # Slow-burn mysterious internal awakening building continuously to a radiant 13.0s climax!
        ramp = np.clip((t - 7.8) / 5.4, 0.0, 1.0) ** 1.75
        fluid_env = env_smooth(t, 7.8, 16.8, attack=2.4, release=1.1) * (0.18 + 0.82 * ramp) * khaos_breath
        orb_hz = 0.10 + 0.14 * ramp
        f_base = 110.0 + 48.0 * ramp
        amp_fl = 0.28

    orb_ph = 2.0 * np.pi * np.cumsum(orb_hz) / SR
    pan_l = 0.55 + 0.42 * np.cos(orb_ph)
    pan_r = 0.55 - 0.42 * np.cos(orb_ph)
    doppler_mod = 1.0 + 0.035 * np.sin(orb_ph)

    ph_f = 2.0 * np.pi * np.cumsum(f_base * doppler_mod) / SR
    # Liquid metallic bowed harmonic spectrum + filtered rushing mercury fluid texture
    merc_tone = (
        np.sin(ph_f) * 0.48
        + np.sin(ph_f * 1.498) * 0.30
        + np.sin(ph_f * 2.24) * 0.14
        + np.sin(ph_f * 3.17) * 0.08
    )
    rush_l = bandpass_fft(rng.normal(0, 1, n).astype(np.float32), 220.0, 2100.0)
    rush_r = bandpass_fft(rng.normal(0, 1, n).astype(np.float32), 220.0, 2100.0)
    swirl_mod = 0.65 + 0.35 * np.sin(orb_ph * 2.0)

    stereo[:, 0] += (np.tanh(merc_tone * 1.35) * amp_fl + rush_l * 0.11 * swirl_mod) * fluid_env * pan_l
    stereo[:, 1] += (np.tanh(merc_tone * 1.35) * amp_fl + rush_r * 0.11 * swirl_mod) * fluid_env * pan_r

    # 4. Subtle activation pulse right at 8.05s when fluid awakens (gentle for inner_awakening, punchier for current)
    wake_amp = {"revelation": 0.26, "current": 0.40, "inner_awakening": 0.16}[variant]
    add_khaos_impact(stereo, t, t_hit=8.05, tail_dur=1.8, amp=wake_amp)

    # 5. Message cue: SOMETHING IS SHIFTING. at 13.0s
    add_metallic_shimmer(stereo, t, t_hit=13.02, dur=2.9, amp=0.28, pan=(-0.1 if variant == "revelation" else (0.12 if variant == "current" else 0.0)))

    # 6. Identity cue: KHAOS monumental low-frequency impact at 16.0s
    add_khaos_impact(stereo, t, t_hit=16.00, tail_dur=2.1, amp=0.95)
    add_metallic_shimmer(stereo, t, t_hit=16.04, dur=1.9, amp=0.20, pan=0.0)

    stereo = chamber_reverb(stereo, wet=0.38, decay=0.62)
    stereo *= env_smooth(t, 0.0, duration, attack=0.14, release=0.38)[:, None]
    write_wav_stereo(out_path, stereo)


if __name__ == "__main__":
    out_dir = "/Users/alex/.gemini/antigravity/brain/caf6c4ea-9b06-4d9f-9428-74b197be24de/scratch/post01_audio"
    os.makedirs(out_dir, exist_ok=True)
    synth_fluid_track(os.path.join(out_dir, "01_revelation.wav"), "revelation", 18.0)
    synth_fluid_track(os.path.join(out_dir, "02_current.wav"), "current", 18.0)
    synth_fluid_track(os.path.join(out_dir, "03_inner_awakening.wav"), "inner_awakening", 18.0)
    for f in sorted(os.listdir(out_dir)):
        p = os.path.join(out_dir, f)
        print(f"✓ {f}: {os.path.getsize(p)/1024:.1f} KB")
