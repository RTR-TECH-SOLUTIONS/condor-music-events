#!/usr/bin/env bash
# Portretele membrilor și sigla, din materialul de pe site-ul lor (condormusicevents.ro, descărcat 5 dec 2026
# în _material/site-condor/). Portrete de studio pe alb; le tăiem la același încadraj (200 × 330, de la creștet
# până la jumătatea coapsei), cu capul centrat. Rulare: bash scripts/poze-site.sh (ImageMagick 7).
set -euo pipefail
cd "$(dirname "$0")/.."
SRC=_material/site-condor
OUT=src/assets
mkdir -p "$OUT/membri"

# portret <fișier> <x cap> <y creștet> <înălțimea decupajului> <nr>
# Canvasul se lărgește cu alb, ca decupajul să nu iasă din poză la margini.
portret() {
  local f="$SRC/$1" hx=$2 ht=$3 H=$4 n=$5
  local W=$((H * 200 / 330)) w h
  w=$(magick "$f" -format %w info:); h=$(magick "$f" -format %h info:)
  magick "$f" -background white -gravity NorthWest -extent "$((w + 800))x$((h + 400))-400-200" \
    -crop "${W}x${H}+$((hx - W / 2 + 400))+$((ht - H * 6 / 100 + 200))" +repage \
    -level 0%,97% -resize 400x660 -quality 90 "$OUT/membri/$n.jpg"
}

# Ordinea de pe site-ul lor: cele trei voci, apoi orga, vioara, saxofonul și DJ-ul.
portret voce.jpeg 606 203 1150 1      # solistă
portret voce-2.jpeg 550 161 1150 2    # solist
portret voce-3.jpeg 548 144 1150 3    # solistă
portret Clape.jpeg 700 106 1250 4     # orgă (mai larg, să se vadă și clapele)
portret vioara.jpeg 536 120 1150 5    # vioară
portret saxofon.jpeg 543 128 1150 6   # saxofon
portret ChatGPT-Image-Sep-20-2026-08_53_11-PM.png 478 95 1480 7   # Florin, DJ (poza e până la șold, deci mai larg)

# Sigla lor (fundal transparent), tăiată la margini.
magick "$SRC/logo_condor-removebg-preview.png" -trim +repage "$OUT/logo-condor.png"

echo "gata: $OUT/membri/1..7.jpg + $OUT/logo-condor.png"
