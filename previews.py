"""Regenerate the web card thumbnails after changing card art (requires Pillow)."""
from PIL import Image
from pathlib import Path
from io import BytesIO
import base64
import json

root = Path(__file__).parent
cards = {}
for num in [*range(5, 14), *range(25, 39), *range(48, 62)]:
    with Image.open(root / f'assets/{num}.jpg') as image:
        image.thumbnail((192, 288), Image.Resampling.LANCZOS)
        buf = BytesIO()
        image.save(buf, 'WEBP', quality=68)
        cards[num] = 'data:image/webp;base64,' + base64.b64encode(buf.getvalue()).decode()
(root / 'previews.js').write_text('const previews=' + json.dumps(cards) + '\n')
