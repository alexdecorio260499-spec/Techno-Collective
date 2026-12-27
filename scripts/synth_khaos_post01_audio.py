#!/usr/bin/env python3
"""
KHAOS — POST 01: THE SIGNAL
Cinematic Underground Industrial-Techno Sound Design Synthesizer (48kHz Stereo WAV)

Synthesizes three distinct, timestamp-choreographed dark studio soundtracks:
  01_THE_REVELATION.wav (18.0s) — Subterranean rumble -> bowed chrome resonance -> breath of silence -> metallic shimmer (12.0s) -> deep sub-impact (15.0s)
  02_THE_AWAKENING.wav  (19.0s) — Near-silent dark studio -> mechanical pulse tremor (3.0s) -> intensifying industrial turbine/chrome sweep (6.0-10.0s) -> lock-in thud (12.8s) -> shimmer (13.2s) -> massive KHAOS sub-impact (16.0s)
  03_THE_SHIFT.wav      (19.0s) — Immersive close chrome scrape -> stereo Doppler rush through ring portal (4.0-8.0s) -> wide pullback bloom (8.0-12.0s) -> tectonic lock shift (12.2s) -> dramatic KHAOS sub-impact + icy tail (15.1s)

Zero commercial EDM clichés, zero generic trailer horns. Pure Berlin underground industrial sound design.
"""
import math
import os
import wave
import numpy as np

SR = 48000


def write_wav_stereo(path, stereo_f32):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    # Soft studio limiter & clean headroom (-1.0 dBFS)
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
    """Fast vectorized FFT low-pass filter for smooth sub/drone sculpting."""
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


def chamber_reverb(stereo, wet=0.34, decay=0.58):
    """Dark concrete warehouse / metallic chamber multi-tap stereo reverb."""
    out = stereo.copy()
    # Prime-like delay taps (ms) for dense industrial cavern reflections
    taps_l = [(37, 0.36), (79, 0.30), (131, 0.25), (211, 0.20), (317, 0.16), (461, 0.12), (653, 0.09), (919, 0.06)]
    taps_r = [(43, 0.36), (89, 0.30), (149, 0.25), (229, 0.20), (347, 0.16), (499, 0.12), (701, 0.09), (977, 0.06)]
    rev_l = np.zeros(len(stereo), dtype=np.float32)
    rev_r = np.zeros(len(stereo), dtype=np.float32)
    src_l = stereo[:, 0]
    src_r = stereo[:, 1]
    for ms, g in taps_l:
        d = int(ms * SR / 1000)
        if d < len(src_l):
            rev_l[d:] += (src_l[:-d] * 0.7 + src_r[:-d] * 0.3) * (g * decay)
    for ms, g in taps_r:
        d = int(ms * SR / 1000)
        if d < len(src_r):
            rev_r[d:] += (src_r[:-d] * 0.7 + src_l[:-d] * 0.3) * (g * decay)
    # Dark concrete high-frequency absorption
    rev_l = one_pole_lp(rev_l, 2200.0)
    rev_r = one_pole_lp(rev_r, 2200.0)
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


def add_metallic_shimmer(stereo, t, t_hit, dur=2.6, amp=0.22, pan=0.0):
    """Subtle cold steel / chrome modal ping for 'SOMETHING IS SHIFTING.' typography."""
    dt = t - t_hit
    mask = (dt >= 0.0) & (dt < dur)
    if not np.any(mask):
        return
    u = dt[mask]
    # Inharmonic cold-chrome modal partials (D# minor / tritone industrial intervals)
    freqs = [311.1, 466.2, 659.3, 1185.0, 1892.0, 2740.0]
    decays = [0.95, 1.25, 1.7, 2.5, 3.6, 4.8]
    gains = [0.35, 0.32, 0.26, 0.18, 0.12, 0.08]
    sig_l = np.zeros_like(u)
    sig_r = np.zeros_like(u)
    atk = np.clip(u / 0.045, 0.0, 1.0)
    for idx, (f, dec, g) in enumerate(zip(freqs, decays, gains)):
        env = atk * np.exp(-u * dec)
        # Slight stereo detune for icy metallic width
        sig_l += np.sin(2.0 * np.pi * f * u) * env * g
        sig_r += np.sin(2.0 * np.pi * (f * (1.0 + 0.004 * (1 if idx % 2 else -1))) * u + 0.5) * env * g
    g_l = amp * (1.0 - max(0.0, pan) * 0.5)
    g_r = amp * (1.0 - max(0.0, -pan) * 0.5)
    stereo[mask, 0] += sig_l * g_l
    stereo[mask, 1] += sig_r * g_r


def add_khaos_impact(stereo, t, t_hit, tail_dur=3.4, amp=0.88):
    """Signature controlled subterranean sub-bass + cold industrial steel impact for KHAOS reveal."""
    dt = t - t_hit
    mask = (dt >= 0.0) & (dt < tail_dur)
    if not np.any(mask):
        return
    u = dt[mask]
    # 1. Pitch-dropping cinematic 808/sub-bass monument (108Hz -> 36Hz)
    freq_sub = 36.0 + 72.0 * np.exp(-u * 14.0)
    phase_sub = 2.0 * np.pi * np.cumsum(freq_sub) / SR
    env_sub = np.clip(u / 0.008, 0.0, 1.0) * np.exp(-u * 0.92)
    sub = np.tanh(np.sin(phase_sub) * 1.65) * env_sub * 0.86

    # 2. Heavy dark industrial steel plate transient (0-180ms)
    rng = np.random.default_rng(int(t_hit * 1000) + 19)
    noise = rng.normal(0.0, 1.0, len(u)).astype(np.float32)
    metal_hit = bandpass_fft(noise, 180.0, 2600.0) * np.exp(-u * 11.0) * 0.55

    # 3. Cold resonant chrome bell ring-out (dark industrial fifths + metallic overtone)
    ring_l = (
        np.sin(2 * np.pi * 110.0 * u) * np.exp(-u * 1.1) * 0.22
        + np.sin(2 * np.pi * 164.8 * u) * np.exp(-u * 1.4) * 0.16
        + np.sin(2 * np.pi * 523.0 * u) * np.exp(-u * 2.1) * 0.10
        + np.sin(2 * np.pi * 1412.0 * u) * np.exp(-u * 2.8) * 0.06
    )
    ring_r = (
        np.sin(2 * np.pi * 110.4 * u + 0.3) * np.exp(-u * 1.1) * 0.22
        + np.sin(2 * np.pi * 165.4 * u + 0.7) * np.exp(-u * 1.4) * 0.16
        + np.sin(2 * np.pi * 525.0 * u + 1.1) * np.exp(-u * 2.1) * 0.10
        + np.sin(2 * np.pi * 1421.0 * u + 0.5) * np.exp(-u * 2.8) * 0.06
    )

    stereo[mask, 0] += (sub + metal_hit + ring_l) * amp
    stereo[mask, 1] += (sub + metal_hit * 0.92 + ring_r) * amp


def synth_version_01_revelation(out_path, duration=18.0):
    """01 — THE REVELATION (18.0s): Subtle dark rumble -> bowed chrome tension -> silence breath -> 12.0s text -> 15.0s KHAOS impact."""
    n = int(round(duration * SR))
    t = np.arange(n, dtype=np.float32) / SR
    rng = np.random.default_rng(101)
    stereo = np.zeros((n, 2), dtype=np.float32)

    # 1. Subterranean evolving 41Hz sub-bass drone (drops to crisp near-silence right at 11.4-12.1s)
    silence_dip = 1.0 - 0.88 * np.exp(-((t - 11.75) / 0.42) ** 2)
    drone_env = env_smooth(t, 0.0, 17.6, attack=1.8, release=2.2) * (0.32 + 0.68 * np.clip(t / 10.5, 0.0, 1.0)) * silence_dip
    f_sub = 41.2 + 1.4 * np.sin(2 * np.pi * 0.11 * t)
    ph = 2 * np.pi * np.cumsum(f_sub) / SR
    sub = (np.sin(ph) * 0.75 + np.sin(ph * 2.0) * 0.18 + np.sin(ph * 3.0) * 0.06) * drone_env * 0.42
    stereo[:, 0] += sub
    stereo[:, 1] += sub

    # 2. Bowed liquid-chrome eerie metallic harmonics during macro journey & pullback (2.2s -> 11.5s)
    bow_env = env_smooth(t, 1.8, 11.6, attack=2.8, release=0.9) * silence_dip
    p_l = 0.5 + 0.35 * np.sin(2 * np.pi * 0.17 * t)
    p_r = 1.0 - p_l
    bow_1 = np.sin(2 * np.pi * (123.5 + 3.0 * np.sin(0.25 * t)) * t) * 0.45
    bow_2 = np.sin(2 * np.pi * (185.0 + 4.5 * np.cos(0.19 * t)) * t + 0.4) * 0.32
    bow_3 = np.sin(2 * np.pi * (389.0 + 9.0 * np.sin(0.31 * t)) * t) * 0.14
    bow_sig = np.tanh((bow_1 + bow_2 + bow_3) * 1.4) * bow_env * 0.24
    stereo[:, 0] += bow_sig * (0.65 + 0.35 * p_l)
    stereo[:, 1] += bow_sig * (0.65 + 0.35 * p_r)

    # 3. Dark industrial air / filtered camera glide texture (0.0s -> 11.8s)
    air_l = bandpass_fft(rng.normal(0, 1, n).astype(np.float32), 65.0, 420.0)
    air_r = bandpass_fft(rng.normal(0, 1, n).astype(np.float32), 65.0, 420.0)
    air_env = env_smooth(t, 0.2, 11.8, attack=2.0, release=0.8) * (0.35 + 0.65 * np.clip((t - 5.5) / 5.5, 0.0, 1.0)) * silence_dip
    stereo[:, 0] += air_l * air_env * 0.16
    stereo[:, 1] += air_r * air_env * 0.16

    # 4. Pullback tension riser (7.0s -> 11.4s)
    riser_env = env_smooth(t, 6.8, 11.45, attack=3.8, release=0.18)
    f_rise = 55.0 + 165.0 * np.clip((t - 6.8) / 4.6, 0.0, 1.0) ** 2.2
    ph_r = 2 * np.pi * np.cumsum(f_rise) / SR
    riser = np.tanh(np.sin(ph_r) * 2.2) * riser_env * 0.20
    stereo[:, 0] += riser * 0.95
    stereo[:, 1] += riser * 1.05

    # 5. Reveal breath / soft mechanical settle at 12.0s + SOMETHING IS SHIFTING. chime
    add_metallic_shimmer(stereo, t, t_hit=12.05, dur=2.9, amp=0.25, pan=-0.12)

    # 6. KHAOS monumental low-frequency impact at 15.0s
    add_khaos_impact(stereo, t, t_hit=15.02, tail_dur=3.0, amp=0.92)

    stereo = chamber_reverb(stereo, wet=0.38, decay=0.62)
    # Clean fade-in / fade-out edges
    stereo *= env_smooth(t, 0.0, duration, attack=0.12, release=0.45)[:, None]
    write_wav_stereo(out_path, stereo)


def synth_version_02_awakening(out_path, duration=19.0):
    """02 — THE AWAKENING (19.0s): Dormant silence -> 3.0s mechanical vibration pulses -> 6.0-10.0s accelerating activation -> 12.7s lock thud -> 13.1s text -> 16.0s KHAOS impact."""
    n = int(round(duration * SR))
    t = np.arange(n, dtype=np.float32) / SR
    rng = np.random.default_rng(202)
    stereo = np.zeros((n, 2), dtype=np.float32)

    # 1. Dormant deep dark room floor (0.0s -> 3.0s barely audible, then wakes up!)
    floor_env = env_smooth(t, 0.0, 18.7, attack=0.8, release=1.8) * (0.14 + 0.86 * np.clip((t - 2.6) / 6.0, 0.0, 1.0))
    # Breath dip right before KHAOS drop at 15.5-15.95s
    drop_dip = 1.0 - 0.72 * np.exp(-((t - 15.72) / 0.28) ** 2)
    ph = 2 * np.pi * np.cumsum(38.9 + 2.0 * np.sin(0.22 * t)) / SR
    stereo[:, 0] += np.sin(ph) * floor_env * drop_dip * 0.36
    stereo[:, 1] += np.sin(ph + 0.15) * floor_env * drop_dip * 0.36

    # 2. Mechanical vibration pulses (3.0s -> 11.8s): heavy dark industrial techno heartbeat/actuator (124 BPM-inspired slow double-pulse!)
    vib_env = env_smooth(t, 2.8, 12.6, attack=1.4, release=0.8)
    # Slow accelerating mechanical LFO (1.5 Hz -> 3.8 Hz)
    lfo_rate = 1.4 + 2.2 * np.clip((t - 3.0) / 7.0, 0.0, 1.0)
    lfo_ph = 2 * np.pi * np.cumsum(lfo_rate) / SR
    mech_pulse = np.maximum(0.0, np.sin(lfo_ph)) ** 3.2
    ph_m = 2 * np.pi * np.cumsum(52.0 + 18.0 * mech_pulse) / SR
    mech_sig = np.tanh(np.sin(ph_m) * 2.1) * mech_pulse * vib_env * 0.34
    stereo[:, 0] += mech_sig
    stereo[:, 1] += mech_sig

    # 3. Activation industrial turbine & chrome resonance sweep (6.0s -> 12.8s)
    act_env = env_smooth(t, 5.8, 12.85, attack=2.2, release=0.55)
    n_l = bandpass_fft(rng.normal(0, 1, n).astype(np.float32), 140.0, 1600.0)
    n_r = bandpass_fft(rng.normal(0, 1, n).astype(np.float32), 140.0, 1600.0)
    f_res = 146.8 + 42.0 * np.clip((t - 6.0) / 4.8, 0.0, 1.0)
    ph_res = 2 * np.pi * np.cumsum(f_res) / SR
    chrome_hum = (np.sin(ph_res) * 0.5 + np.sin(ph_res * 1.498) * 0.35 + np.sin(ph_res * 2.83) * 0.15) * act_env * 0.24
    pan = 0.5 + 0.4 * np.sin(2 * np.pi * 0.35 * t)
    stereo[:, 0] += chrome_hum * (0.6 + 0.4 * pan) + n_l * act_env * 0.14
    stereo[:, 1] += chrome_hum * (0.6 + 0.4 * (1.0 - pan)) + n_r * act_env * 0.14

    # 4. Hydraulic settling lock thud at 12.65s (full sculpture locks into original poster!)
    add_khaos_impact(stereo, t, t_hit=12.65, tail_dur=1.6, amp=0.38)

    # 5. SOMETHING IS SHIFTING. metallic tone at 13.15s
    add_metallic_shimmer(stereo, t, t_hit=13.15, dur=2.7, amp=0.26, pan=0.14)

    # 6. KHAOS monumental low-frequency impact at 16.02s
    add_khaos_impact(stereo, t, t_hit=16.02, tail_dur=3.0, amp=0.95)

    stereo = chamber_reverb(stereo, wet=0.35, decay=0.58)
    stereo *= env_smooth(t, 0.0, duration, attack=0.12, release=0.45)[:, None]
    write_wav_stereo(out_path, stereo)


def synth_version_03_shift(out_path, duration=19.0):
    """03 — THE SHIFT (19.0s): Close chrome immersion -> 4.0-8.0s stereo Doppler portal dive -> 8.0-12.0s expansive pullback -> 12.1s tectonic shift lock -> 15.0s KHAOS drop."""
    n = int(round(duration * SR))
    t = np.arange(n, dtype=np.float32) / SR
    rng = np.random.default_rng(303)
    stereo = np.zeros((n, 2), dtype=np.float32)

    # 1. Deep subterranean warp drone
    shift_dip = 1.0 - 0.80 * np.exp(-((t - 14.70) / 0.32) ** 2)
    drone_env = env_smooth(t, 0.0, 18.6, attack=1.2, release=2.0) * shift_dip
    # Pitch bends downward during portal transit (4-8s) for Doppler gravity feel
    portal_bend = -5.5 * np.exp(-((t - 6.2) / 1.8) ** 2)
    ph = 2 * np.pi * np.cumsum(43.6 + portal_bend) / SR
    sub = np.tanh((np.sin(ph) * 0.8 + np.sin(ph * 2.0) * 0.22) * 1.35) * drone_env * 0.40
    stereo[:, 0] += sub
    stereo[:, 1] += sub

    # 2. Portal Transit Stereo Doppler Whoosh & Metallic Pass (3.2s -> 9.2s)
    port_env = np.exp(-((t - 6.0) / 2.2) ** 2)
    wn_l = bandpass_fft(rng.normal(0, 1, n).astype(np.float32), 90.0, 2400.0)
    wn_r = bandpass_fft(rng.normal(0, 1, n).astype(np.float32), 90.0, 2400.0)
    # Pan sweeps hard left -> center -> right as camera passes THROUGH the circular chrome ring!
    pan_sweep = np.clip((t - 4.0) / 4.2, 0.0, 1.0)
    # Eerie Doppler metallic whine dropping from 420Hz -> 130Hz through the opening
    f_dop = 130.0 + 310.0 / (1.0 + np.exp((t - 5.9) * 1.35))
    ph_d = 2 * np.pi * np.cumsum(f_dop) / SR
    dop_tone = (np.sin(ph_d) * 0.55 + np.sin(ph_d * 1.414) * 0.28 + np.sin(ph_d * 2.71) * 0.14) * port_env * 0.28
    stereo[:, 0] += (dop_tone + wn_l * port_env * 0.24) * (1.0 - 0.65 * pan_sweep)
    stereo[:, 1] += (dop_tone + wn_r * port_env * 0.24) * (0.35 + 0.65 * pan_sweep)

    # 3. Pullback vast cavernous sub-bloom (8.0s -> 12.2s)
    bloom_env = env_smooth(t, 7.8, 12.4, attack=2.5, release=0.5)
    f_bl = 82.4 + 28.0 * np.clip((t - 8.0) / 4.0, 0.0, 1.0)
    ph_bl = 2 * np.pi * np.cumsum(f_bl) / SR
    bloom = (np.sin(ph_bl) * 0.6 + np.sin(ph_bl * 1.5) * 0.3) * bloom_env * 0.22
    stereo[:, 0] += bloom
    stereo[:, 1] += bloom * 0.96

    # 4. Tectonic mechanical shift impact at 12.15s (final sculpture shift) + SOMETHING IS SHIFTING. shimmer
    add_khaos_impact(stereo, t, t_hit=12.15, tail_dur=1.9, amp=0.45)
    add_metallic_shimmer(stereo, t, t_hit=12.35, dur=2.6, amp=0.26, pan=0.0)

    # 5. Monumental KHAOS reveal impact at 15.05s + high metallic slash
    add_khaos_impact(stereo, t, t_hit=15.05, tail_dur=3.8, amp=0.95)
    add_metallic_shimmer(stereo, t, t_hit=15.10, dur=2.4, amp=0.22, pan=-0.2)

    stereo = chamber_reverb(stereo, wet=0.42, decay=0.66)
    stereo *= env_smooth(t, 0.0, duration, attack=0.12, release=0.50)[:, None]
    write_wav_stereo(out_path, stereo)


if __name__ == "__main__":
    out_dir = "/Users/alex/.gemini/antigravity/brain/caf6c4ea-9b06-4d9f-9428-74b197be24de/scratch/post01_audio"
    os.makedirs(out_dir, exist_ok=True)
    synth_version_01_revelation(os.path.join(out_dir, "01_revelation.wav"), 18.0)
    synth_version_02_awakening(os.path.join(out_dir, "02_awakening.wav"), 19.0)
    synth_version_03_shift(os.path.join(out_dir, "03_shift.wav"), 19.0)
    for f in sorted(os.listdir(out_dir)):
        p = os.path.join(out_dir, f)
        print(f"✓ {f}: {os.path.getsize(p)/1024:.1f} KB")
