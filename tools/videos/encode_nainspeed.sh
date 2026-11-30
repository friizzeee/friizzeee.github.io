#!/usr/bin/env bash
# NainSpeed (live de Nyxopérateur du 27/11/2026) : versions web, boucles du plan-séquence, miniatures (30/11/2026).
#
# Les vidéos complètes sont trop lourdes pour le site (GitHub Pages : 1 Go en tout) : elles vont sur un 2e site,
# le dépôt friizzeee/nether-videos (https://friizzeee.github.io/nether-videos/, voir le README du site).
# En local, elles sont rangées dans public/nether-videos/ (ignoré par git) : `npm run dev` les sert à la même adresse.
#   - 1080p60 en AV1 : ~5 Mbit/s, VMAF ~94 sur les runs les plus rapides (test du 30/11 ; en H.264, il en faudrait 10).
#   - 720p60 en H.264 : la version légère (téléphone, connexion lente) et la version de secours des navigateurs sans
#     AV1 (Safari sur les appareils Apple d'avant 2023).
# Les boucles muettes du couloir, l'aperçu de la carte et les miniatures restent sur le site principal.
#
# Lancer depuis n'importe où : bash tools/videos/encode_nainspeed.sh [étape…]   (sans argument : tout)
set -euo pipefail
D="C:/Users/Nadeg/Desktop"
SITE="$D/nether/site"
EXT="$SITE/public/nether-videos"
OUT="$SITE/public/videos"
TMP="$D/nether/_encodes"
mkdir -p "$EXT" "$TMP"
BEST="$D/nether/Nainspeed/NYX_BEST_OF_NAINSPEED.mp4"   # = 05_Export/NYX_BEST_OF_NAINSPEED_V3.mp4
# Short 1 : la version finale de 04_exports/v2 (le dossier Nainspeed contient le rendu rapide « _preview »).
SHORT1="$D/montage/short_montage/live_nyx_27nov/04_exports/v2/SHORT_1_DEUX_SOURIS_BUGGEES.mp4"
SHORT2="$D/nether/Nainspeed/SHORT_2_RUN_ASMR.mp4"
SHORT3="$D/nether/Nainspeed/SHORT_3_RECORD_ONE_BIND.mp4"
# Les shorts sont en pleine plage BT.601 (yuvj420p) : on les ramène en plage vidéo BT.709, comme le best-of.
TO709="in_range=full:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709"
TAGS=(-color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709)
log(){ echo "[$(date +%H:%M:%S)] $*"; }

# Fichier final : écrit d'abord à côté, remplacé seulement si l'encodage a réussi.
av1(){ # src scale out   (1080p60 ou 1080x1920 à 60 i/s, AV1)
  local tmp="$TMP/$(basename "$3")"
  ffmpeg -v error -y -i "$1" -vf "scale=$2:flags=lanczos" -c:v libsvtav1 -preset 5 -crf 49 -g 240 \
    -svtav1-params tune=0 -pix_fmt yuv420p "${TAGS[@]}" -c:a aac -b:a 160k -ac 2 -movflags +faststart "$tmp"
  mv -f "$tmp" "$3"; log "ok $(basename "$3") $(stat -c %s "$3") octets"
}
h264(){ # src scale out   (720p60, H.264 : version légère et de secours)
  local tmp="$TMP/$(basename "$3")"
  ffmpeg -v error -y -i "$1" -vf "scale=$2:flags=lanczos" -c:v libx264 -preset slow -crf 28 -maxrate 4500k \
    -bufsize 9000k -x264-params aq-mode=3:keyint=240:min-keyint=30 -profile:v high -pix_fmt yuv420p "${TAGS[@]}" \
    -c:a aac -b:a 160k -ac 2 -movflags +faststart "$tmp"
  mv -f "$tmp" "$3"; log "ok $(basename "$3") $(stat -c %s "$3") octets"
}
loop(){ # src ss t scale crf out   (boucle muette à 30 i/s)
  ffmpeg -v error -y -ss "$2" -t "$3" -i "$1" -vf "fps=30,scale=$4:flags=lanczos" -c:v libx264 -preset slower \
    -crf "$5" -x264-params aq-mode=3:keyint=60:min-keyint=15 -profile:v high -pix_fmt yuv420p "${TAGS[@]}" -an \
    -movflags +faststart "$6"
  log "ok $(basename "$6") $(stat -c %s "$6") octets"
}
still(){ # src t scale out   (image fixe ; pour une boucle, t = son début : c'est l'image peinte sur l'écran du décor)
  ffmpeg -v error -y -ss "$2" -i "$1" -frames:v 1 -vf "scale=$3:flags=lanczos" -q:v 3 "$4"
  log "ok $(basename "$4")"
}

step_media(){
  h264 "$BEST" 1280:720 "$EXT/nainspeed-best-of-720p60.mp4"
  for pair in "$SHORT1:souris" "$SHORT2:asmr" "$SHORT3:one-bind"; do
    h264 "${pair%:*}" "720:1280:$TO709" "$EXT/nainspeed-short-${pair##*:}-720p60.mp4"
  done
  av1 "$BEST" 1920:1080 "$EXT/nainspeed-best-of-1080p60.mp4"
  for pair in "$SHORT1:souris" "$SHORT2:asmr" "$SHORT3:one-bind"; do
    av1 "${pair%:*}" "1080:1920:$TO709" "$EXT/nainspeed-short-${pair##*:}-1080p60.mp4"
  done
}
step_loops(){
  # Couloir : l'intro, un seul plan (13,3 → 21,4 s) où le HUD passe à « WR -1.17 » et la flèche s'écrit.
  loop "$BEST" 13.35 8.1 1280:720 29 "$OUT/plan-nainspeed.mp4"
  # Aperçu de la carte (survol), même passage.
  loop "$BEST" 13.35 8.1 854:480 31 "$OUT/nainspeed-best-of-preview.mp4"
  # Shorts : la fin de la meilleure run jusqu'au panneau 08:40, la run ASMR, la question du chat.
  loop "$SHORT1" 28.0 8 "540:960:$TO709" 29 "$OUT/plan-ns-short-souris.mp4"
  loop "$SHORT2" 15.0 8 "540:960:$TO709" 29 "$OUT/plan-ns-short-asmr.mp4"
  loop "$SHORT3" 0.8 8 "540:960:$TO709" 29 "$OUT/plan-ns-short-one-bind.mp4"
}
step_posters(){
  local P="$SITE/src/assets/portfolio" T="$SITE/src/assets/take"
  still "$BEST" 15.0 1920:1080 "$P/nainspeed-best-of.jpg"
  still "$SHORT1" 34.5 "1080:1920:$TO709" "$P/nainspeed-short-souris.jpg"
  still "$SHORT2" 15.0 "1080:1920:$TO709" "$P/nainspeed-short-asmr.jpg"
  still "$SHORT3" 0.8 "1080:1920:$TO709" "$P/nainspeed-short-one-bind.jpg"
  # Première image de chaque boucle : peinte sur les écrans du décor (render_walk.py) et affichée avant la lecture.
  still "$BEST" 13.35 1920:1080 "$T/plan-nainspeed.jpg"
  still "$SHORT1" 28.0 "720:1280:$TO709" "$T/plan-ns-short-souris.jpg"
  still "$SHORT2" 15.0 "720:1280:$TO709" "$T/plan-ns-short-asmr.jpg"
  still "$SHORT3" 0.8 "720:1280:$TO709" "$T/plan-ns-short-one-bind.jpg"
}

steps=("$@"); [ ${#steps[@]} -eq 0 ] && steps=(posters loops media)
for s in "${steps[@]}"; do log "== $s"; "step_$s"; done
log "fini"
