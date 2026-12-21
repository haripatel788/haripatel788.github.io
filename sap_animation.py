import math
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter

LOGO_PATH = Path("/Users/haripatel/.gemini/antigravity/brain/12daf94f-252d-4fd1-b1bc-b5b7b0208846/.user_uploaded/media_1797467233093_d2544f1b.jpg")
OUT = Path(__file__).with_name("sap_logo.webp")

SS = 3  # supersampling factor
OUT_W = 400  # final width of the cropped logo animation
FPS = 50
TOTAL_FRAMES = 165  # 3.3s seamless loop

SAP_NAVY = (1, 66, 132, 255)
LOGO_W = 380 * SS  # logo width on the render canvas
PAD = 0.08  # crop padding around the logo, as a fraction of its width


def clamp(v, lo=0.0, hi=1.0):
    return max(lo, min(hi, v))


def ease_in_out_cubic(t):
    t = clamp(t)
    return 4 * t * t * t if t < 0.5 else 1 - ((-2 * t + 2) ** 3) / 2


def ease_out_expo(t):
    t = clamp(t)
    return 1.0 if t == 1.0 else 1.0 - (2.0 ** (-10.0 * t))


def ease_out_back(t):
    t = clamp(t)
    c1 = 1.35
    c3 = c1 + 1.0
    return 1.0 + c3 * ((t - 1.0) ** 3) + c1 * ((t - 1.0) ** 2)


def extract_masks(cropped_rgb):
    """Extract (white_letters_mask, reg_symbol_mask) from the tightly cropped classic SAP logo."""
    w, h = cropped_rgb.size
    px = cropped_rgb.load()

    trap = Image.new("L", (w, h), 0)
    bot_cut = (1.0 - 0.506) * w
    ImageDraw.Draw(trap).polygon([(0, 0), (w - 2, 0), (w - bot_cut, h), (0, h)], fill=255)
    # Inset so anti-aliased white along the shape's border isn't picked up as part of the letters
    inset = w // 120
    inner = trap.filter(ImageFilter.MinFilter(2 * inset + 1))
    ImageDraw.Draw(inner).rectangle([0, 0, w - 1, h - 1], outline=0, width=inset)
    t_px, i_px = trap.load(), inner.load()

    letters = Image.new("L", (w, h), 0)
    reg = Image.new("L", (w, h), 0)
    l_px, r_px = letters.load(), reg.load()

    for y in range(h):
        for x in range(w):
            r, g, b = px[x, y]
            lum = (r + g + b) / 3.0
            if t_px[x, y] > 128:
                if lum > 150 and i_px[x, y] > 128:
                    l_px[x, y] = min(255, int((lum - 150) / 70 * 255))
            elif lum < 210:
                r_px[x, y] = min(255, int((210 - lum) / 110 * 255))

    return letters, reg


def shifted(mask, size, pos, alpha):
    layer = Image.new("L", size, 0)
    layer.paste(mask.point(lambda v: int(v * alpha)), pos)
    return layer


def main():
    raw = Image.open(LOGO_PATH).convert("RGB")
    cropped = raw.crop((204, 135, 818, 440))

    lw = LOGO_W
    lh = round(cropped.height * (lw / cropped.width))
    letters_mask, reg_mask = extract_masks(cropped.resize((lw, lh), Image.Resampling.LANCZOS))

    pad = round(lw * PAD)
    SW, SH = lw + 2 * pad, lh + 2 * pad
    CX, CY = SW / 2, SH / 2
    lx0, ly0 = pad, pad
    R = 145 * SS / 2  # circle radius, scaled to match the original proportions
    BASE = 290 * SS / 2  # circle diameter the morph starts from

    trap_mask = Image.new("L", (SW, SH), 0)
    tb = (1.0 - 0.506) * lw
    ImageDraw.Draw(trap_mask).polygon(
        [(lx0, ly0), (lx0 + lw - 2, ly0), (lx0 + lw - tb, ly0 + lh), (lx0, ly0 + lh)], fill=255
    )

    navy = Image.new("RGBA", (SW, SH), SAP_NAVY)
    white = Image.new("RGBA", (SW, SH), (255, 255, 255, 255))
    navy_reg = Image.new("RGBA", (lw, lh), SAP_NAVY)
    blank = Image.new("L", (SW, SH), 0)

    def letters(canvas, alpha, dy):
        l = shifted(letters_mask, (SW, SH), (lx0, ly0 + round(dy)), alpha)
        canvas.paste(white, (0, 0), Image.composite(l, blank, trap_mask))
        canvas.paste(navy_reg, (lx0, ly0), reg_mask.point(lambda v: int(v * alpha)))

    def morph(sd, w, h, cut, radius=None):
        x0, y0, x1, y1 = CX - w / 2, CY - h / 2, CX + w / 2, CY + h / 2
        if radius is not None:
            sd.rounded_rectangle([x0, y0, x1, y1], radius=radius, fill=255)
        else:
            sd.polygon([(x0, y0), (x1 - 2, y0), (x1 - cut, y1), (x0, y1)], fill=255)

    frames = []
    for f in range(TOTAL_FRAMES):
        t = f / FPS
        canvas = Image.new("RGBA", (SW, SH), (0, 0, 0, 0))
        shape = Image.new("L", (SW, SH), 0)
        sd = ImageDraw.Draw(shape)

        if t < 0.42:
            r = R * ease_out_back(t / 0.42)
            if r > 0.5:
                sd.ellipse([CX - r, CY - r, CX + r, CY + r], fill=255)
            canvas.paste(navy, (0, 0), shape)

        elif t < 1.35:
            mp = ease_in_out_cubic((t - 0.42) / 0.53)
            w = BASE + (lw - BASE) * mp
            h = BASE + (lh - BASE) * mp
            morph(sd, w, h, (1.0 - 0.506) * w * mp, R * (1 - mp / 0.22) if mp < 0.22 else None)
            if mp < 1.0:
                angle = -12.0 * (1.0 - mp) * math.sin(mp * math.pi)
                if abs(angle) > 0.01:
                    shape = shape.rotate(angle, resample=Image.Resampling.BICUBIC, center=(CX, CY))
            canvas.paste(navy, (0, 0), shape)
            if t >= 0.92:
                lp = ease_out_expo((t - 0.92) / 0.43)
                letters(canvas, lp, (1.0 - lp) * 28 * SS / 2)

        elif t < 2.35:
            canvas.paste(navy, (0, 0), trap_mask)
            letters(canvas, 1.0, 0)

        elif t < 2.62:
            p = ease_in_out_cubic((t - 2.35) / 0.27)
            canvas.paste(navy, (0, 0), trap_mask)
            letters(canvas, 1.0 - p, p * 22 * SS / 2)

        elif t < 3.05:
            inv = 1.0 - ease_in_out_cubic((t - 2.62) / 0.43)
            w = BASE + (lw - BASE) * inv
            h = BASE + (lh - BASE) * inv
            morph(sd, w, h, (1.0 - 0.506) * w * inv ** 1.5, None if inv > 0.35 else R * (1 - inv / 0.35))
            canvas.paste(navy, (0, 0), shape)

        else:
            r = R * (1.0 - ease_in_out_cubic((t - 3.05) / 0.25))
            if r > 0.5:
                sd.ellipse([CX - r, CY - r, CX + r, CY + r], fill=255)
                canvas.paste(navy, (0, 0), shape)

        frames.append(canvas.resize((OUT_W, round(OUT_W * SH / SW)), Image.Resampling.LANCZOS))

    frames[0].save(
        OUT, save_all=True, append_images=frames[1:], duration=1000 // FPS, loop=0,
        lossless=True, method=6, minimize_size=False, allow_mixed=False,
    )
    print(f"Saved {OUT} ({OUT.stat().st_size / 1024:.1f} KB, {len(frames)} frames)")


if __name__ == "__main__":
    main()
