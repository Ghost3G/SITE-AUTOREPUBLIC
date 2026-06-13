#!/bin/bash
# Optimise les photos véhicules, corrige l'orientation EXIF et régénère le catalogue
# Usage: ./optimize-vehicules.sh
# ATTENTION: préserve les noms depuis vehicules-names.json

set -e
cd "$(dirname "$0")"
SRC="images/vehicules"
OUT="images/vehicules/web"
NAMES_FILE="vehicules-names.json"
mkdir -p "$OUT"

slugify() {
  local base="${1%.*}"
  base=$(echo "$base" | tr '[:upper:]' '[:lower:]')
  if [[ "$base" == img_* ]]; then
    echo "img-${base#img_}"
  else
    echo "$base" | sed -E 's/[^a-z0-9]+/-/g; s/^-|-$//g'
  fi
}

count=0
for f in "$SRC"/*; do
  [[ -f "$f" ]] || continue
  ext="${f##*.}"
  ext=$(echo "$ext" | tr '[:upper:]' '[:lower:]')
  [[ "$ext" =~ ^(jpg|jpeg|heic|png)$ ]] || continue
  out="$OUT/$(slugify "$(basename "$f")").jpg"
  python3 - "$f" "$out" <<'PY'
import sys, subprocess
src, out = sys.argv[1], sys.argv[2]
try:
    from PIL import Image, ImageOps
    img = Image.open(src)
    img = ImageOps.exif_transpose(img)
    img.thumbnail((900, 900), Image.Resampling.LANCZOS)
    if img.mode in ('RGBA', 'P'):
        img = img.convert('RGB')
    img.save(out, 'JPEG', quality=78, optimize=True)
except ImportError:
    subprocess.run(['sips', '-s', 'format', 'jpeg', '-s', 'formatOptions', '78', '-Z', '900', src, '--out', out], check=True)
except Exception:
    subprocess.run(['sips', '-s', 'format', 'jpeg', '-s', 'formatOptions', '78', '-Z', '900', src, '--out', out], check=True)
PY
  count=$((count + 1))
done

python3 - <<'PY'
import os, re, json
SRC = "images/vehicules"
NAMES_FILE = "vehicules-names.json"

def slug(name):
    base = os.path.splitext(name)[0].lower()
    return ('img-' + base[4:]) if base.startswith('img_') else re.sub(r'[^a-z0-9]+', '-', base).strip('-')

def web_path(fname):
    return f"images/vehicules/web/{slug(fname)}.jpg"

names = {}
if os.path.isfile(NAMES_FILE):
    with open(NAMES_FILE, encoding='utf-8') as f:
        raw = json.load(f)
    for vid, val in raw.items():
        if isinstance(val, list) and len(val) >= 2:
            names[vid] = {'title': val[0], 'specs': val[1]}
        elif isinstance(val, dict):
            names[vid] = val

FEATURED_IDS = {
    'v-img-1065', 'v-img-1330', 'v-img-1417', 'v-img-1428',
    'v-img-2549', 'v-img-2605'
}
FEATURED_META = {
    'v-img-1065': {'category': 'neuf'},
    'v-img-1330': {'category': 'neuf'},
    'v-img-1417': {'category': 'location'},
    'v-img-1428': {'category': 'occasion'},
    'v-img-2549': {'category': 'occasion'},
    'v-img-2605': {'category': 'location'},
}

files = [f for f in os.listdir(SRC) if f != 'web' and not f.startswith('.') and os.path.splitext(f)[1].lower() in ('.jpg', '.jpeg', '.heic', '.png')]
img_items, uuid_items = [], []
for f in files:
    m = re.match(r'IMG_(\d+)', f, re.I)
    if m:
        img_items.append((int(m.group(1)), f))
    else:
        uuid_items.append(f)
img_items.sort()

groups = []
if img_items:
    cur = [img_items[0]]
    for item in img_items[1:]:
        if item[0] - cur[-1][0] <= 3:
            cur.append(item)
        else:
            groups.append(cur)
            cur = [item]
    groups.append(cur)

categories = ['neuf', 'occasion', 'location']
catalog, idx = [], 0

for group in groups:
    vid = f'v-{slug(group[0][1])}'
    photos = [web_path(f) for _, f in group]
    meta = names.get(vid, {})
    feat = FEATURED_META.get(vid, {})
    cover = photos[0]
    catalog.append({
        'id': vid,
        'title': meta.get('title', f'Véhicule Premium {idx + 1}'),
        'category': meta.get('category', feat.get('category', categories[idx % 3])),
        'specs': meta.get('specs', 'Inspection complète • Garantie AutoRepublic'),
        'cover': cover,
        'photos': photos,
        'featured': vid in FEATURED_IDS
    })
    idx += 1

for f in sorted(uuid_items):
    vid = f'v-{slug(f)}'
    meta = names.get(vid, {})
    catalog.append({
        'id': vid,
        'title': meta.get('title', f'Véhicule Collection {idx + 1}'),
        'category': meta.get('category', categories[idx % 3]),
        'specs': meta.get('specs', 'Disponible • Certifié AutoRepublic'),
        'cover': web_path(f),
        'photos': [web_path(f)],
        'featured': False
    })
    idx += 1

catalog.sort(key=lambda x: (not x['featured'], x['id']))
header = '// Catalogue véhicules AutoRepublic — noms vérifiés photo par photo\n'
with open('vehicules-catalog.js', 'w', encoding='utf-8') as out:
    out.write(header + 'window.VEHICLE_CATALOG = ' + json.dumps(catalog, ensure_ascii=False, indent=2) + ';\n')
print(f'Catalogue: {len(catalog)} véhicules (noms depuis {NAMES_FILE})')
PY

echo "✓ $count images optimisées dans $OUT/"
