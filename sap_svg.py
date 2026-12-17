"""Build sap_logo.svg: a vector version of the SAP logo animation in sap_animation.py.

The shape is sampled every 20ms with the same easing as the raster version and played back
with SMIL, so the browser interpolates between frames. Letters and ® are traced with potrace.
"""
import math
import re
import subprocess
import tempfile
from pathlib import Path

from PIL import Image

import sap_animation as raster

OUT = Path(__file__).with_name("sap_logo.svg")
FPS, TOTAL = raster.FPS, raster.TOTAL_FRAMES
DUR = TOTAL / FPS
NAVY = "#014284"

# Logo units: the cropped source logo is 614 x 305; the raster script draws it 760 wide on its canvas.
LW, LH = 614, 305
F = LW / 760
R = 145 * F
BASE = 290 * F
CUT = 1.0 - 0.506
CX, CY = LW / 2, LH / 2
PAD = round(LW * raster.PAD)
TRACE_SCALE = 4  # enough for sharp letters at ~84px display; 8× potrace is very slow
CACHE = Path(__file__).with_name(".sap_trace_cache.txt")
KAPPA = 0.5523

ease, expo, back, clamp = raster.ease_in_out_cubic, raster.ease_out_expo, raster.ease_out_back, raster.clamp


def trace(mask, turd):
    with tempfile.TemporaryDirectory() as d:
        pbm, svg = Path(d, "m.pbm"), Path(d, "m.svg")
        mask.point(lambda v: 0 if v > 127 else 255).convert("1").save(pbm)
        subprocess.run(
            ["/opt/homebrew/bin/potrace", str(pbm), "-b", "svg", "-o", str(svg), "-t", str(turd), "-a", "1.2", "-O", "1.0"],
            check=True,
            capture_output=True,
        )
        return " ".join(re.findall(r'<path d="([^"]+)"', svg.read_text(), re.S)).replace("\n", " ")


def load_traced_paths():
    src = raster.LOGO_PATH
    stamp = f"{TRACE_SCALE}:{src.stat().st_mtime_ns}"
    if CACHE.exists() and CACHE.read_text(encoding="utf-8").split("\n", 1)[0] == stamp:
        letters_d, reg_d = CACHE.read_text(encoding="utf-8").split("\n", 2)[1:3]
        return letters_d, reg_d
    cropped = Image.open(src).convert("RGB").crop((204, 135, 818, 440))
    big = cropped.resize((LW * TRACE_SCALE, LH * TRACE_SCALE), Image.Resampling.LANCZOS)
    letters_mask, reg_mask = raster.extract_masks(big)
    print("Tracing letters…", flush=True)
    letters_d = trace(letters_mask, 18)
    print("Tracing ®…", flush=True)
    reg_d = trace(reg_mask, 4)
    CACHE.write_text(f"{stamp}\n{letters_d}\n{reg_d}", encoding="utf-8")
    return letters_d, reg_d


def shape_path(w, h, cut, rr, angle):
    """Rounded quadrilateral centered on (CX, CY): rr rounds every corner, cut slants the right side."""
    x0, y0, x1, y1 = CX - w / 2, CY - h / 2, CX + w / 2, CY + h / 2
    rr = min(rr, w / 2, h / 2)
    k = rr * (1 - KAPPA)
    pts = [
        ("M", (x0 + rr, y0)), ("L", (x1 - rr, y0)),
        ("C", (x1 - k, y0), (x1, y0 + k), (x1, y0 + rr)), ("L", (x1 - cut, y1 - rr)),
        ("C", (x1 - cut, y1 - k), (x1 - cut - k, y1), (x1 - cut - rr, y1)), ("L", (x0 + rr, y1)),
        ("C", (x0 + k, y1), (x0, y1 - k), (x0, y1 - rr)), ("L", (x0, y0 + rr)),
        ("C", (x0, y0 + k), (x0 + k, y0), (x0 + rr, y0)),
    ]
    a = math.radians(-angle)
    ca, sa = math.cos(a), math.sin(a)
    rot = lambda p: (CX + (p[0] - CX) * ca - (p[1] - CY) * sa, CY + (p[0] - CX) * sa + (p[1] - CY) * ca)
    return " ".join(c + " ".join(f"{x:.2f},{y:.2f}" for x, y in map(rot, ps)) for c, *ps in pts) + "Z"


def frame(t):
    """Return (shape path, letters opacity, letters dy) at time t, mirroring sap_animation.main()."""
    if t < 0.42:
        r = R * back(t / 0.42)
        return shape_path(2 * r, 2 * r, 0, r, 0), 0, 0
    if t < 1.35:
        mp = ease((t - 0.42) / 0.53)
        w, h = BASE + (LW - BASE) * mp, BASE + (LH - BASE) * mp
        rounded = mp < 0.22
        angle = -12.0 * (1.0 - mp) * math.sin(mp * math.pi)
        d = shape_path(w, h, 0 if rounded else CUT * w * mp, R * (1 - mp / 0.22) if rounded else 0, angle)
        lp = expo((t - 0.92) / 0.43) if t >= 0.92 else 0
        return d, lp, (1 - lp) * 28 * F
    full = shape_path(LW, LH, CUT * LW, 0, 0)
    if t < 2.35:
        return full, 1, 0
    if t < 2.62:
        p = ease((t - 2.35) / 0.27)
        return full, 1 - p, p * 22 * F
    if t < 3.05:
        inv = 1.0 - ease((t - 2.62) / 0.43)
        w, h = BASE + (LW - BASE) * inv, BASE + (LH - BASE) * inv
        rounded = inv <= 0.35
        return shape_path(w, h, 0 if rounded else CUT * w * inv ** 1.5, R * (1 - inv / 0.35) if rounded else 0, 0), 0, 0
    r = R * (1.0 - ease((t - 3.05) / 0.25))
    return shape_path(2 * r, 2 * r, 0, r, 0), 0, 0


def main():
    letters_d, reg_d = load_traced_paths()

    frames = [frame(i / FPS) for i in range(TOTAL)] + [frame(0)]
    ds = ";".join(f[0] for f in frames)
    ops = ";".join(f"{f[1]:.3f}" for f in frames)
    dys = ";".join(f"0 {f[2]:.2f}" for f in frames)
    anim = f'dur="{DUR}s" repeatCount="indefinite"'
    traced = f"scale({1 / TRACE_SCALE}) translate(0,{LH * TRACE_SCALE}) scale(0.1,-0.1)"
    trap = f"M0,0 L{LW},0 L{LW - CUT * LW:.2f},{LH} L0,{LH}Z"

    svg = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="{-PAD} {-PAD} {LW + 2 * PAD} {LH + 2 * PAD}" width="{LW + 2 * PAD}" height="{LH + 2 * PAD}">
  <defs><clipPath id="sap-trap"><path d="{trap}"/></clipPath></defs>
  <path fill="{NAVY}" d="{frames[0][0]}"><animate attributeName="d" {anim} values="{ds}"/></path>
  <g clip-path="url(#sap-trap)">
    <g opacity="0">
      <animate attributeName="opacity" {anim} values="{ops}"/>
      <animateTransform attributeName="transform" type="translate" {anim} values="{dys}"/>
      <path fill="#fff" transform="{traced}" d="{letters_d}"/>
    </g>
  </g>
  <g opacity="0">
    <animate attributeName="opacity" {anim} values="{ops}"/>
    <path fill="{NAVY}" transform="{traced}" d="{reg_d}"/>
  </g>
</svg>
'''
    OUT.write_text(svg)
    print(f"Saved {OUT} ({OUT.stat().st_size / 1024:.1f} KB)")


if __name__ == "__main__":
    main()
