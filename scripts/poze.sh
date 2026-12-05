#!/usr/bin/env bash
# Pozele site-ului, refăcute din poza de grup trimisă pe WhatsApp (_material/whatsapp/01-echipa-1407.jpg, 1179 × 1236).
# Rulare: npm run poze (ImageMagick 7). Astro face apoi AVIF / WebP la build.
set -euo pipefail
cd "$(dirname "$0")/.."
SRC=_material/whatsapp/01-echipa-1407.jpg
OUT=src/assets

# Poza întreagă (hero): tăiem doar plafonul de sus (rămâne candelabrul) și o fâșie din podea.
magick "$SRC" -crop 1179x1150+0+40 +repage -quality 92 "$OUT/echipa.jpg"

# Portretele membrilor nu mai vin de aici: sunt cele de studio de pe site-ul lor (scripts/poze-site.sh).
# Coperta clipului YouTube (16:9) până vine un clip ales de formație.
magick "$SRC" -crop 1179x663+0+400 +repage -quality 90 "$OUT/video-coperta.jpg"

echo "gata: $OUT/echipa.jpg + $OUT/video-coperta.jpg"
