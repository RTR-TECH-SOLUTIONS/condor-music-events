#!/usr/bin/env bash
# Pozele de pe cardurile cu servicii, din pozele publice de pe pagina lor de Facebook (descărcate 5 dec 2026 în
# _material/facebook/, numele fișierului = id-ul pozei). Decupaj 16:9, cât să încapă oamenii și instrumentul.
# Rulare: bash scripts/poze-facebook.sh (ImageMagick 7). Astro face apoi AVIF / WebP la build.
set -euo pipefail
cd "$(dirname "$0")/.."
SRC=_material/facebook
OUT=src/assets/servicii
mkdir -p "$OUT"

# card <id poză> <decupaj WxH+X+Y> <nume>
card() { magick "$SRC/fb-$1.jpg" -crop "$2" +repage -resize '1200x675^' -quality 88 "$OUT/$3.jpg"; }

card 122156602148473068 1362x766+0+300 formatie-live        # saxofonistul, la o nuntă
card 122156602088473068 1362x766+0+520 soliste              # solista cu microfonul, orga în spate
card 122098635122473068 960x540+0+170 taraf-populara        # în costume populare: clarinet, solistă, orgă, vioară
card 122103195386473068 960x540+0+40 dj-mc                  # scena lor cu pupitrul „Formația Condor”
card 122156601980473068 2048x1152+0+150 sunet-lumini        # sala cu schela de lumini și boxele lor
card 122110821248473068 1179x663+0+120 petreceri-private    # formația la o aniversare de 50 de ani

echo "gata: $OUT/*.jpg"
