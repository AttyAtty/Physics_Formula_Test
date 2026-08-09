from pathlib import Path

from PIL import Image, ImageDraw


ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "public/icons/physiq-icon-512-v3.png"


def rounded_icon(size: int) -> Image.Image:
    source = Image.open(SOURCE).convert("RGBA")
    inset = round(size * 0.02)
    edge = size - inset * 2
    artwork = source.resize((edge, edge), Image.Resampling.LANCZOS)

    # Render the mask at 4x resolution so the transparent corners remain smooth.
    scale = 4
    mask = Image.new("L", (size * scale, size * scale), 0)
    draw = ImageDraw.Draw(mask)
    radius = round(size * 0.20 * scale)
    draw.rounded_rectangle(
        (inset * scale, inset * scale, (size - inset) * scale - 1, (size - inset) * scale - 1),
        radius=radius,
        fill=255,
    )
    mask = mask.resize((size, size), Image.Resampling.LANCZOS)

    output = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    output.paste(artwork, (inset, inset))
    output.putalpha(mask)
    return output


icon_192 = rounded_icon(192)
icon_512 = rounded_icon(512)
icon_192.save(ROOT / "public/icons/physiq-icon-rounded-192-v4.png", optimize=True)
icon_512.save(ROOT / "public/icons/physiq-icon-rounded-512-v4.png", optimize=True)
icon_512.save(ROOT / "app/icon.png", optimize=True)

favicon = rounded_icon(256)
favicon.save(
    ROOT / "app/favicon.ico",
    format="ICO",
    sizes=[(16, 16), (32, 32), (48, 48), (64, 64), (128, 128), (256, 256)],
)
