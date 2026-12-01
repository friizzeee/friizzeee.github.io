#!/usr/bin/env bash
# Boucles muettes, aperçus et miniatures de Golden Boy : live du 29/11/2026 (refait le 01/12/2026).
# Les vidéos complètes sont faites par encode_all.sh (étapes gb et gb_shorts).
set -euo pipefail
SITE="C:/Users/Nadeg/Desktop/nether/site"
OUT="$SITE/public/videos"
P="$SITE/src/assets/portfolio"
T="$SITE/src/assets/take"
GB="C:/Users/Nadeg/Desktop/nether/Golden boy"
B="$GB/GOLDENBOY_BEST_OF_LIVE_29NOV__.mp4"   # = 05_Export/GOLDENBOY_BEST_OF_LIVE_29NOV_V4.mp4
S1="$GB/SHORT_1_ELUE_RACISE.mp4"
S2="$GB/SHORT_2_ARGENT_LAPIERRE.mp4"
S3="$GB/SHORT_3_RUSES.mp4"
X="aq-mode=3:keyint=60:min-keyint=15"
loop(){ # src ss t scale crf out
  ffmpeg -v error -y -ss "$2" -t "$3" -i "$1" -vf "scale=$4:flags=lanczos" -c:v libx264 -preset slower -crf "$5" \
    -x264-params "$X" -profile:v high -pix_fmt yuv420p -an -movflags +faststart "$6"
  echo "ok $(basename "$6") $(stat -c %s "$6")"
}
still(){ # src t scale out   (pour une boucle, t = son début : c'est l'image peinte sur l'écran du décor)
  ffmpeg -v error -y -ss "$2" -i "$1" -frames:v 1 -vf "scale=$3:flags=lanczos" -q:v 3 "$4"
  echo "ok $(basename "$4")"
}
# Plan-séquence : Golden Boy plein cadre, la chute de la pizza (zoom sur son visage à 4:05,3 ; plan suivant à 4:06).
loop "$B" 237.5 10 1280:720 21 "$OUT/plan-golden-boy.mp4"
# Aperçus des cartes : l'intro avec l'élue (partie 1), l'élue dans sa vidéo de la Pride (partie 2, à 9:29).
loop "$B" 0 10 854:480 25 "$OUT/golden-boy-best-of-29nov-partie1-preview.mp4"
loop "$B" 569 10 854:480 25 "$OUT/golden-boy-best-of-29nov-partie2-preview.mp4"
# Shorts : l'accroche avec l'élue, le calcul (étiquettes jaunes, math lady), Gru (38,767 s).
loop "$S1" 0.3 8 540:960 21 "$OUT/plan-gb-short-elue.mp4"
loop "$S2" 52.5 8 540:960 21 "$OUT/plan-gb-short-lapierre.mp4"
loop "$S3" 38.8 8 540:960 21 "$OUT/plan-gb-short-ruses.mp4"
# Miniatures des cartes et des lecteurs.
still "$B" 2.5 1920:1080 "$P/golden-boy-best-of-29nov-partie1.jpg"
still "$B" 756 1920:1080 "$P/golden-boy-best-of-29nov-partie2.jpg"
still "$S1" 2 1080:1920 "$P/golden-boy-short-elue.jpg"
still "$S2" 59 1080:1920 "$P/golden-boy-short-lapierre.jpg"
still "$S3" 1.2 1080:1920 "$P/golden-boy-short-ruses.jpg"
# Première image de chaque boucle : peinte sur les écrans du décor (render_walk.py) et affichée avant la lecture.
still "$B" 237.5 1920:1080 "$T/plan-golden-boy.jpg"
still "$S1" 0.3 720:1280 "$T/plan-gb-short-elue.jpg"
still "$S2" 52.5 720:1280 "$T/plan-gb-short-lapierre.jpg"
still "$S3" 38.8 720:1280 "$T/plan-gb-short-ruses.jpg"
echo fini
