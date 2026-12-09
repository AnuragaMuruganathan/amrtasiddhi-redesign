"""Convert assets-original/* into small WebP files in public/images.
Each photo gets two widths: <name>-lg.webp (<=1440px) and <name>-md.webp (768px).
SVGs are copied as-is. Writes lib/image-manifest.json with intrinsic sizes.
Usage: python scripts/optimize-images.py"""
import os, re, json, shutil
from PIL import Image
here = os.path.dirname(os.path.abspath(__file__))
src = os.path.join(here, '..', 'assets-original')
out = os.path.join(here, '..', 'public', 'images')
os.makedirs(out, exist_ok=True)
manifest = {}
def slug(name):
    base = os.path.splitext(name)[0].lower()
    base = re.sub(r'-copy(-\d+)?$', '', base)
    return re.sub(r'[^a-z0-9]+', '-', base).strip('-')
SKIP = {'favicon.png', 'apple-touch-icon.png'}
for name in sorted(os.listdir(src)):
    path = os.path.join(src, name)
    if name in SKIP: continue
    s = slug(name)
    if name.lower().endswith('.svg'):
        shutil.copyfile(path, os.path.join(out, s + '.svg')); continue
    try: im = Image.open(path)
    except Exception: continue
    has_alpha = im.mode in ('RGBA', 'LA', 'P')
    im = im.convert('RGBA' if has_alpha else 'RGB')
    w, h = im.size
    entry = {'w': w, 'h': h}
    for tag, maxw in (('lg', 1440), ('md', 768)):
        if tag == 'md' and w <= 900:   # small originals: one file is enough
            continue
        tw = min(w, maxw); th = round(h * tw / w)
        im2 = im.resize((tw, th), Image.LANCZOS) if tw != w else im
        im2.save(os.path.join(out, f'{s}-{tag}.webp'), 'WEBP', quality=76, method=6)
        entry[tag] = tw
    manifest[s] = entry
os.makedirs(os.path.join(here, '..', 'lib'), exist_ok=True)
json.dump(manifest, open(os.path.join(here, '..', 'lib', 'image-manifest.json'), 'w'), indent=1, sort_keys=True)
total = sum(os.path.getsize(os.path.join(out, f)) for f in os.listdir(out))
print(len(manifest), 'images,', round(total / 1e6, 2), 'MB in public/images')
