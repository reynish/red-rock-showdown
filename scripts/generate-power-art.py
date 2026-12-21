#!/usr/bin/env python3
"""Generate the 42 #30 power card icons (14 abilities x 3 tiers) as WebP art.

Dev-machine asset generator (PIL only, not a project dependency). Each icon is
128x128: colour-tinted plank background, cream ability glyph, tier pips.
"""
import math
import os
from PIL import Image, ImageDraw

OUT = os.path.join(os.path.dirname(__file__), "..", "public", "art", "powers")
SIZE = 128

COLOR_BG = {
    "dynamite": (127, 29, 29),
    "tonic": (30, 58, 138),
    "cactus": (20, 83, 45),
    "star": (88, 28, 135),
}
GLYPH = (253, 230, 138)
GLYPH_DARK = (26, 17, 11)
BORDER = (26, 17, 11)
PIP = (251, 191, 36)

ABILITIES = {
    "dynamite": "dynamite",
    "skull_explosion": "skull_explosion",
    "chain_reaction": "chain_reaction",
    "snap_shot": "crosshair",
    "deadeye": "eye",
    "high_noon": "sun",
    "heal": "plus",
    "regeneration": "regen",
    "shield": "shield",
    "guard": "chevron",
    "bleed": "drops",
    "strength": "uparrow",
    "double_attack": "twinarrow",
    "weak": "downarrow",
}


def base(color):
    img = Image.new("RGB", (SIZE, SIZE), COLOR_BG[color])
    d = ImageDraw.Draw(img)
    # subtle vertical wood shading
    for y in range(SIZE):
        shade = int(18 * (y / SIZE))
        d.line([(0, y), (SIZE, y)], fill=tuple(max(0, c - shade) for c in COLOR_BG[color]))
    d.rounded_rectangle([3, 3, SIZE - 4, SIZE - 4], radius=16, outline=BORDER, width=6)
    return img, d


def pips(d, tier):
    cx = SIZE // 2
    y = SIZE - 18
    start = cx - (tier - 1) * 11
    for i in range(tier):
        d.ellipse([start + i * 22 - 6, y - 6, start + i * 22 + 6, y + 6], fill=PIP, outline=GLYPH_DARK, width=2)


def crosshair(d, cx, cy, r):
    d.ellipse([cx - r, cy - r, cx + r, cy + r], outline=GLYPH, width=8)
    d.ellipse([cx - 7, cy - 7, cx + 7, cy + 7], fill=GLYPH)
    for dx, dy in [(0, -1), (0, 1), (-1, 0), (1, 0)]:
        d.line([(cx + dx * (r - 4), cy + dy * (r - 4)), (cx + dx * (r + 12), cy + dy * (r + 12))], fill=GLYPH, width=8)


def draw_glyph(d, kind):
    cx, cy = SIZE // 2, SIZE // 2 - 8
    if kind == "crosshair":
        crosshair(d, cx, cy, 34)
    elif kind == "eye":
        crosshair(d, cx, cy, 40)
        d.ellipse([cx - 14, cy - 14, cx + 14, cy + 14], fill=GLYPH_DARK)
        d.ellipse([cx - 6, cy - 6, cx + 6, cy + 6], fill=GLYPH)
    elif kind == "sun":
        d.ellipse([cx - 22, cy - 22, cx + 22, cy + 22], fill=GLYPH)
        for a in range(0, 360, 45):
            x1 = cx + int(28 * math.cos(math.radians(a)))
            y1 = cy + int(28 * math.sin(math.radians(a)))
            x2 = cx + int(42 * math.cos(math.radians(a)))
            y2 = cy + int(42 * math.sin(math.radians(a)))
            d.line([(x1, y1), (x2, y2)], fill=GLYPH, width=7)
        d.ellipse([cx - 6, cy - 6, cx + 6, cy + 6], fill=GLYPH_DARK)
    elif kind == "plus":
        d.rounded_rectangle([cx - 14, cy - 40, cx + 14, cy + 40], radius=8, fill=GLYPH)
        d.rounded_rectangle([cx - 40, cy - 14, cx + 40, cy + 14], radius=8, fill=GLYPH)
    elif kind == "regen":
        d.rounded_rectangle([cx - 12, cy - 32, cx + 12, cy + 32], radius=7, fill=GLYPH)
        d.rounded_rectangle([cx - 32, cy - 12, cx + 32, cy + 12], radius=7, fill=GLYPH)
        d.arc([cx - 46, cy - 46, cx + 46, cy + 46], start=300, end=210, fill=GLYPH, width=7)
        d.polygon([(cx + 40, cy - 26), (cx + 52, cy - 34), (cx + 50, cy - 18)], fill=GLYPH)
    elif kind == "shield":
        d.polygon([(cx, cy - 42), (cx + 36, cy - 28), (cx + 36, cy + 8),
                   (cx, cy + 44), (cx - 36, cy + 8), (cx - 36, cy - 28)], fill=GLYPH)
        d.polygon([(cx, cy - 30), (cx + 24, cy - 20), (cx + 24, cy + 4),
                   (cx, cy + 30), (cx - 24, cy + 4), (cx - 24, cy - 20)], fill=GLYPH_DARK)
        d.polygon([(cx, cy - 20), (cx + 14, cy - 13), (cx + 14, cy + 2),
                   (cx, cy + 18), (cx - 14, cy + 2), (cx - 14, cy - 13)], fill=GLYPH)
    elif kind == "chevron":
        d.polygon([(cx - 38, cy - 30), (cx, cy - 8), (cx + 38, cy - 30),
                   (cx + 38, cy - 6), (cx, cy + 16), (cx - 38, cy - 6)], fill=GLYPH)
        d.polygon([(cx - 38, cy + 2), (cx, cy + 24), (cx + 38, cy + 2),
                   (cx + 38, cy + 26), (cx, cy + 48), (cx - 38, cy + 26)], fill=GLYPH)
    elif kind == "drops":
        for i, dx in enumerate([-26, 0, 26]):
            top = cy - 34 + (i % 2) * 8
            d.polygon([(cx + dx, top), (cx + dx - 15, top + 26), (cx + dx + 15, top + 26)], fill=GLYPH)
            d.ellipse([cx + dx - 15, top + 18, cx + dx + 15, top + 48], fill=GLYPH)
    elif kind == "uparrow":
        d.polygon([(cx, cy - 44), (cx + 30, cy - 6), (cx + 12, cy - 6),
                   (cx + 12, cy + 44), (cx - 12, cy + 44), (cx - 12, cy - 6), (cx - 30, cy - 6)], fill=GLYPH)
    elif kind == "downarrow":
        d.polygon([(cx, cy + 44), (cx + 30, cy + 6), (cx + 12, cy + 6),
                   (cx + 12, cy - 44), (cx - 12, cy - 44), (cx - 12, cy + 6), (cx - 30, cy + 6)], fill=GLYPH)
    elif kind == "twinarrow":
        d.polygon([(cx - 8, cy - 40), (cx + 18, cy - 10), (cx + 4, cy - 10),
                   (cx + 4, cy + 40), (cx - 20, cy + 40), (cx - 20, cy - 10), (cx - 34, cy - 10)], fill=GLYPH)
        d.polygon([(cx + 22, cy - 40), (cx + 48, cy - 10), (cx + 34, cy - 10),
                   (cx + 34, cy + 40), (cx + 10, cy + 40), (cx + 10, cy - 10), (cx - 4, cy - 10)],
                  fill=(253, 186, 116))
    elif kind == "dynamite":
        d.rounded_rectangle([cx - 34, cy - 16, cx + 6, cy + 8], radius=8, fill=GLYPH)
        d.rounded_rectangle([cx - 14, cy - 34, cx + 26, cy - 10], radius=8, fill=(253, 186, 116))
        d.line([(cx + 6, cy - 12), (cx + 26, cy - 34)], fill=GLYPH_DARK, width=5)
        for a in range(0, 360, 60):
            x1 = cx + 30 + int(8 * math.cos(math.radians(a)))
            y1 = cy - 38 + int(8 * math.sin(math.radians(a)))
            x2 = cx + 30 + int(18 * math.cos(math.radians(a)))
            y2 = cy - 38 + int(18 * math.sin(math.radians(a)))
            d.line([(x1, y1), (x2, y2)], fill=PIP, width=5)
        d.rounded_rectangle([cx - 40, cy + 14, cx + 40, cy + 40], radius=8, fill=GLYPH)
    elif kind == "skull_explosion":
        d.ellipse([cx - 26, cy - 34, cx + 26, cy + 14], fill=GLYPH)
        d.rectangle([cx - 14, cy + 6, cx + 14, cy + 22], fill=GLYPH)
        d.ellipse([cx - 16, cy - 16, cx - 4, cy - 2], fill=GLYPH_DARK)
        d.ellipse([cx + 4, cy - 16, cx + 16, cy - 2], fill=GLYPH_DARK)
        d.polygon([(cx, cy + 2), (cx - 5, cy + 10), (cx + 5, cy + 10)], fill=GLYPH_DARK)
        for a in range(0, 360, 45):
            x1 = cx + int(34 * math.cos(math.radians(a)))
            y1 = (cy - 10) + int(40 * math.sin(math.radians(a)))
            x2 = cx + int(48 * math.cos(math.radians(a)))
            y2 = (cy - 10) + int(54 * math.sin(math.radians(a)))
            d.line([(x1, y1), (x2, y2)], fill=PIP, width=6)
    elif kind == "chain_reaction":
        for dx in [-28, 0, 28]:
            d.ellipse([cx + dx - 18, cy - 18, cx + dx + 18, cy + 18], outline=GLYPH, width=9)
        d.ellipse([cx - 6, cy - 6, cx + 6, cy + 6], fill=PIP)


def main():
    os.makedirs(OUT, exist_ok=True)
    for base_name, color in COLOR_BG.items():
        pass
    cards = []
    for ability, color in [
        ("dynamite", "dynamite"), ("skull_explosion", "dynamite"), ("chain_reaction", "dynamite"),
        ("snap_shot", "tonic"), ("deadeye", "tonic"), ("high_noon", "tonic"),
        ("heal", "cactus"), ("regeneration", "cactus"), ("shield", "cactus"), ("guard", "cactus"),
        ("bleed", "star"), ("strength", "star"), ("double_attack", "star"), ("weak", "star"),
    ]:
        for tier in (1, 2, 3):
            cards.append((f"{ability}_t{tier}", color, ability, tier))
    for filename, color, ability, tier in cards:
        img, d = base(color)
        draw_glyph(d, ABILITIES[ability])
        pips(d, tier)
        img.save(os.path.join(OUT, f"{filename}.webp"), "WEBP", quality=90)
    print(f"generated {len(cards)} icons in {os.path.abspath(OUT)}")


if __name__ == "__main__":
    main()
