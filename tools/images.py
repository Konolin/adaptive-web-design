"""Makes the image files for srcset: AVIF and JPEG in several widths. Needs Python with Pillow 11.3 or newer.

Usage:   python images.py <picture> <site> <name> <width,width> [left,top,right,bottom]
Example: python images.py nebamun.jpg hierarchy nebamun 600,1200
         python images.py nebamun.jpg hierarchy nebamun-crop 400,800 775,64,1869,1508
"""
import sys
from pathlib import Path
from PIL import Image

if len(sys.argv) < 5:
    sys.exit(__doc__)
source, site, name, widths, *crop = sys.argv[1:]
picture = Image.open(source).convert("RGB")
if crop:
    picture = picture.crop([int(n) for n in crop[0].split(",")])
folder = Path(__file__).parent.parent / "sites" / site / "img"
folder.mkdir(parents=True, exist_ok=True)
for width in (int(w) for w in widths.split(",")):
    small = picture.resize((width, round(picture.height * width / picture.width)), Image.LANCZOS)
    for ending, options in ((".jpg", {"quality": 76, "optimize": True, "progressive": True}), (".avif", {"quality": 55})):
        file = folder / f"{name}-{width}{ending}"
        small.save(file, **options)
        print(f"{file.name}: {small.width} x {small.height}, {file.stat().st_size // 1024} KB")
