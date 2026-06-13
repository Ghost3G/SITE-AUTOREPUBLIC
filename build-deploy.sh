#!/bin/bash
# Build package de déploiement AutoRepublic — léger et optimisé
# Usage: ./build-deploy.sh

set -euo pipefail
ROOT="$(cd "$(dirname "$0")" && pwd)"
BUILD="$ROOT/_deploy_build"
ZIP="$ROOT/deploy-autorepublic.zip"

echo "▶ Préparation du build…"
rm -rf "$BUILD" "$ZIP"
mkdir -p "$BUILD"

echo "▶ Copie des fichiers (sans sources lourdes)…"
rsync -a \
  --exclude='.git' \
  --exclude='_deploy_build' \
  --exclude='deploy*.zip' \
  --exclude='Archive.zip' \
  --exclude='.DS_Store' \
  --exclude='*.code-workspace' \
  --exclude='test.html' \
  --exclude='accueil.html' \
  --exclude='optimize-vehicules.sh' \
  --exclude='build-deploy.sh' \
  --exclude='TODO.md' \
  --exclude='images/vehicules/*.JPG' \
  --exclude='images/vehicules/*.jpg' \
  --exclude='images/vehicules/*.jpeg' \
  --exclude='images/vehicules/*.JPEG' \
  --exclude='images/vehicules/*.heic' \
  --exclude='images/vehicules/*.HEIC' \
  --exclude='images/vehicules/*.png' \
  --exclude='images/vehicules/*.PNG' \
  --exclude='Etiquette/Etiquette pour*' \
  --exclude='Etiquette/etiquette-*.png' \
  "$ROOT/" "$BUILD/"

echo "▶ Minification CSS…"
python3 - <<'PY'
import re
from pathlib import Path

root = Path(__file__).resolve().parent if '__file__' in dir() else Path('.')
# script via stdin — use cwd
root = Path.cwd()
build = root / '_deploy_build'

def minify_css(text: str) -> str:
    text = re.sub(r'/\*.*?\*/', '', text, flags=re.S)
    text = re.sub(r'\s+', ' ', text)
    text = re.sub(r'\s*([{}:;,>+~])\s*', r'\1', text)
    return text.strip()

css = (root / 'styles.css').read_text(encoding='utf-8')
(build / 'styles.min.css').write_text(minify_css(css), encoding='utf-8')

immersive = root / 'home-immersive.css'
if immersive.exists():
    (build / 'home-immersive.css').write_text(
        minify_css(immersive.read_text(encoding='utf-8')),
        encoding='utf-8'
    )
PY

echo "▶ Optimisation des images slider…"
python3 - <<'PY'
import subprocess
from pathlib import Path

build = Path('_deploy_build')
slider = build / 'slider-images'
if not slider.exists():
    raise SystemExit(0)

def optimize(path: Path):
    ext = path.suffix.lower()
    tmp = path.with_suffix('.opt.jpg')
    try:
        if ext in {'.png', '.PNG'}:
            subprocess.run([
                'sips', '-s', 'format', 'jpeg', '-s', 'formatOptions', '75',
                '-Z', '1600', str(path), '--out', str(tmp)
            ], check=True, capture_output=True)
            new = path.with_suffix('.jpg')
            tmp.replace(new)
            if new != path:
                path.unlink(missing_ok=True)
        elif ext in {'.jpg', '.jpeg'}:
            subprocess.run([
                'sips', '-s', 'format', 'jpeg', '-s', 'formatOptions', '75',
                '-Z', '1600', str(path), '--out', str(tmp)
            ], check=True, capture_output=True)
            tmp.replace(path)
        elif ext == '.webp':
            subprocess.run(['sips', '-Z', '1600', str(path), '--out', str(path)], check=True, capture_output=True)
        elif ext == '.avif':
            pass
    except Exception:
        if tmp.exists():
            tmp.unlink(missing_ok=True)

for img in sorted(slider.iterdir()):
    if img.is_file() and img.suffix.lower() in {'.jpg', '.jpeg', '.png', '.webp', '.avif'}:
        optimize(img)

veh_web = build / 'images' / 'vehicules' / 'web'
if veh_web.exists():
    for img in veh_web.glob('*.jpg'):
        subprocess.run([
            'sips', '-s', 'format', 'jpeg', '-s', 'formatOptions', '72',
            '-Z', '900', str(img), '--out', str(img.with_suffix('.opt.jpg'))
        ], check=True, capture_output=True)
        img.with_suffix('.opt.jpg').replace(img)
PY

echo "▶ Mise à jour des références PNG → JPG dans le build…"
python3 - <<'PY'
from pathlib import Path

build = Path('_deploy_build')
replacements = {
    'cadillac-escalade-2025-wallpaper1743168308479.png': 'cadillac-escalade-2025-wallpaper1743168308479.jpg',
    '172fc2519721439d88f84c475feb5e58.PNG': '172fc2519721439d88f84c475feb5e58.jpg',
    'IZPU0961.png': 'IZPU0961.jpg',
    'T2.png': 'T2.jpg',
}

for path in build.rglob('*'):
    if path.suffix.lower() not in {'.html', '.js', '.css', '.xml'}:
        continue
    text = path.read_text(encoding='utf-8')
    original = text
    for old, new in replacements.items():
        text = text.replace(old, new)
    if text != original:
        path.write_text(text, encoding='utf-8')
PY

echo "▶ Compression des assets secondaires…"
for dir in photo-dg image-garage image-contact reservation-image logo-officiel images/marques; do
  target="$BUILD/$dir"
  [[ -d "$target" ]] || continue
  find "$target" -type f \( -iname '*.jpg' -o -iname '*.jpeg' -o -iname '*.png' \) | while read -r img; do
    sips -s format jpeg -s formatOptions 78 -Z 1400 "$img" --out "${img}.opt" >/dev/null 2>&1 \
      && mv "${img}.opt" "$img" || rm -f "${img}.opt"
  done
done

echo "▶ .htaccess production…"
cat > "$BUILD/.htaccess" <<'HTA'
DirectoryIndex index.html

<IfModule mod_expires.c>
    ExpiresActive On
    ExpiresByType text/css "access plus 7 days"
    ExpiresByType application/javascript "access plus 7 days"
    ExpiresByType image/jpeg "access plus 30 days"
    ExpiresByType image/webp "access plus 30 days"
    ExpiresByType image/png "access plus 30 days"
    ExpiresByType image/svg+xml "access plus 30 days"
</IfModule>

<IfModule mod_deflate.c>
    AddOutputFilterByType DEFLATE text/html text/css application/javascript application/json image/svg+xml
</IfModule>
HTA

echo "▶ Création de l'archive…"
(
  cd "$BUILD"
  zip -rq -9 "../deploy-autorepublic.zip" . -x "*.DS_Store"
)

rm -rf "$BUILD"
SIZE=$(du -h "$ZIP" | cut -f1)
echo "✅ deploy-autorepublic.zip prêt ($SIZE)"
