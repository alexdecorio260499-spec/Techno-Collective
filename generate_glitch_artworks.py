import numpy as np
from PIL import Image, ImageDraw, ImageFilter
import os
import random

os.makedirs("/Users/alex/.gemini/antigravity/scratch/rupture-studio/artworks/new_main_artworks_20", exist_ok=True)
os.makedirs("/Users/alex/.gemini/antigravity/brain/caf6c4ea-9b06-4d9f-9428-74b197be24de", exist_ok=True)

width, height = 1800, 2400

def save_image(img, base_name):
    path1 = f"/Users/alex/.gemini/antigravity/scratch/rupture-studio/artworks/new_main_artworks_20/{base_name}.jpg"
    path2 = f"/Users/alex/.gemini/antigravity/brain/caf6c4ea-9b06-4d9f-9428-74b197be24de/{base_name}.jpg"
    img.save(path1, "JPEG", quality=95)
    img.save(path2, "JPEG", quality=95)
    print(f"Saved: {path1}")

# ==========================================
# [2] Cyberpunk digital glitch art background
# Heavy horizontal data moshing, monochrome black/white static noise,
# fragmented pixel distortion, scanline corruption
# ==========================================
def generate_artwork_02():
    np.random.seed(42)
    canvas = np.zeros((height, width), dtype=np.float32) + 5.0 # deep black
    
    # Base dark gradient & noise
    y_coords = np.linspace(0, 1, height)[:, None]
    base_grad = np.sin(y_coords * np.pi * 3) * 15 + 10
    canvas += base_grad
    
    # Heavy horizontal data moshing bands
    num_bands = 45
    for _ in range(num_bands):
        y1 = np.random.randint(0, height - 80)
        band_h = np.random.randint(10, 90)
        y2 = min(height, y1 + band_h)
        
        # Mosh pattern
        shift = np.random.randint(-300, 300)
        intensity = np.random.uniform(40, 240)
        
        # Random noise slice
        noise_slice = np.random.choice([0, 1], size=(y2 - y1, width), p=[0.75, 0.25]) * intensity
        # Repeat some columns for data moshing streak effect
        streak_len = np.random.randint(20, 120)
        for c in range(0, width, streak_len):
            val = np.random.uniform(10, intensity)
            noise_slice[:, c:c+streak_len] = val * (0.8 + 0.4 * np.random.rand())
            
        canvas[y1:y2, :] = np.roll(canvas[y1:y2, :] + noise_slice, shift, axis=1)

    # Scanline corruption
    scanline_pattern = np.array([1.0, 0.4, 0.1, 0.8], dtype=np.float32)
    scanlines = np.tile(scanline_pattern, height // 4 + 1)[:height, None]
    canvas = canvas * scanlines
    
    # Micro static noise
    micro_noise = np.random.normal(0, 8, (height, width))
    canvas += micro_noise
    
    canvas = np.clip(canvas, 0, 255).astype(np.uint8)
    img = Image.fromarray(canvas, mode='L').convert('RGB')
    save_image(img, "khaos_main_artwork_02_cyberpunk_glitch")

# ==========================================
# [8] High-contrast pixel sorting art
# Heavy digital data corruption, stacked horizontal-vertical static noise bars,
# monochrome glitch texture
# ==========================================
def generate_artwork_08():
    np.random.seed(108)
    canvas = np.zeros((height, width), dtype=np.float32) + 8.0
    
    # Stacked geometric noise bars
    num_bars = 60
    for _ in range(num_bars):
        is_vert = np.random.rand() > 0.6
        if is_vert:
            x1 = np.random.randint(0, width - 60)
            bw = np.random.randint(15, 80)
            x2 = min(width, x1 + bw)
            y1 = np.random.randint(0, height // 2)
            y2 = y1 + np.random.randint(200, 1200)
            y2 = min(height, y2)
            # sorted gradient inside bar
            sorted_bar = np.sort(np.random.uniform(20, 255, size=(y2 - y1, x2 - x1)), axis=0)
            canvas[y1:y2, x1:x2] = sorted_bar
        else:
            y1 = np.random.randint(0, height - 40)
            bh = np.random.randint(10, 60)
            y2 = min(height, y1 + bh)
            x1 = np.random.randint(0, width // 3)
            x2 = x1 + np.random.randint(300, 1400)
            x2 = min(width, x2)
            sorted_bar = np.sort(np.random.uniform(20, 255, size=(y2 - y1, x2 - x1)), axis=1)
            canvas[y1:y2, x1:x2] = sorted_bar
            
    # Pixel sorting algorithm across horizontal blocks
    for y in range(0, height, 40):
        if np.random.rand() > 0.4:
            row_slice = canvas[y:y+30, :]
            # Sort pixels exceeding threshold
            mask = row_slice > 70
            sorted_vals = np.sort(row_slice[mask])
            row_slice[mask] = sorted_vals
            canvas[y:y+30, :] = row_slice

    canvas = np.clip(canvas, 0, 255).astype(np.uint8)
    img = Image.fromarray(canvas, mode='L').convert('RGB')
    save_image(img, "khaos_main_artwork_08_pixel_sorting")

# ==========================================
# [13] Dense blocky vertical glitch art
# Fragmented digital artifacts, severe white noise data blocks,
# experimental industrial techno aesthetic, stark B&W contrast
# ==========================================
def generate_artwork_13():
    np.random.seed(313)
    canvas = np.zeros((height, width), dtype=np.float32) + 4.0
    
    # Dense vertical data columns
    num_cols = 120
    for _ in range(num_cols):
        x = np.random.randint(0, width - 30)
        cw = np.random.randint(4, 28)
        y_start = np.random.randint(0, height - 100)
        c_len = np.random.randint(100, 1800)
        y_end = min(height, y_start + c_len)
        
        # Blocky fragmented data chunks
        chunk_h = np.random.randint(8, 40)
        for cy in range(y_start, y_end, chunk_h):
            cy2 = min(y_end, cy + chunk_h)
            if np.random.rand() > 0.45:
                val = np.random.choice([0, 30, 90, 180, 255], p=[0.2, 0.2, 0.2, 0.2, 0.2])
                canvas[cy:cy2, x:x+cw] = val
                
    # Stark white data blocks
    for _ in range(25):
        bx = np.random.randint(50, width - 250)
        by = np.random.randint(100, height - 400)
        bw = np.random.randint(40, 220)
        bh = np.random.randint(30, 160)
        # Binary noise in block
        block_noise = np.random.choice([0, 255], size=(bh, bw), p=[0.4, 0.6])
        canvas[by:by+bh, bx:bx+bw] = block_noise

    canvas = np.clip(canvas, 0, 255).astype(np.uint8)
    img = Image.fromarray(canvas, mode='L').convert('RGB')
    save_image(img, "khaos_main_artwork_13_blocky_vertical_glitch")

# ==========================================
# [18] Mid-frequency digital glitch texture
# Horizontal slicing, pixel displacement, structured B&W static lines,
# underground techno visual style
# ==========================================
def generate_artwork_18():
    np.random.seed(518)
    canvas = np.zeros((height, width), dtype=np.float32) + 6.0
    
    # Structured static raster lines
    for y in range(0, height, 6):
        line_intensity = np.sin(y / 40.0) * 20 + 25
        if np.random.rand() > 0.7:
            line_intensity += np.random.uniform(40, 160)
        canvas[y:y+3, :] = line_intensity
        
    # Horizontal slicing and displacement
    num_slices = 70
    for _ in range(num_slices):
        sy = np.random.randint(0, height - 25)
        sh = np.random.randint(4, 22)
        disp = np.random.randint(-250, 250)
        
        # Add high-freq static to the slice
        slice_noise = np.random.uniform(0, 220, size=(sh, width))
        if np.random.rand() > 0.5:
            canvas[sy:sy+sh, :] = np.roll(canvas[sy:sy+sh, :] + slice_noise, disp, axis=1)
        else:
            canvas[sy:sy+sh, :] = np.roll(slice_noise, disp, axis=1)

    # Crisp displacement edge lines
    for _ in range(35):
        y = np.random.randint(0, height - 2)
        canvas[y:y+2, :] = 240.0 * (np.random.rand(width) > 0.4)

    canvas = np.clip(canvas, 0, 255).astype(np.uint8)
    img = Image.fromarray(canvas, mode='L').convert('RGB')
    save_image(img, "khaos_main_artwork_18_midfreq_glitch_texture")

if __name__ == "__main__":
    generate_artwork_02()
    generate_artwork_08()
    generate_artwork_13()
    generate_artwork_18()
    print("All 4 algorithmic glitch artworks successfully generated!")
