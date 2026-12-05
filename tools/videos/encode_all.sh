#!/usr/bin/env bash
# Versions web en 1080p de toutes les vidéos du site (26/11/2026).
# Sources : Desktop/montage (Marty, shorts de Marty), nether/Golden boy et nether/coulisses.
# 27/11/2026 : Victoire Royale (Fortnite) retiree du site ; boucles du plan-sequence en 1280x720 et 540x960.
# Contraintes : GitHub refuse les fichiers de plus de 100 Mo ; GitHub Pages refuse un site de plus de 1 Go.
# Lancer depuis n'importe où : bash tools/videos/encode_all.sh [étape…]   (sans argument : tout)
set -euo pipefail
D="C:/Users/Nadeg/Desktop"
OUT="$D/nether/site/public/videos"
TMP="$D/nether/_encodes"
mkdir -p "$TMP"
MARTY="$D/montage/MARTY_BEST_OF_3_LIVES/08_Export"
COULISSES="$D/nether/coulisses/claude-montage-filmcraft-HORIZONTAL-V2.mp4"
SHORTS="$D/nether/MARTY2"   # V6 du 05/12/2026 (= montage/MARTYV2/V6)
GB="$D/nether/Golden boy"
X="aq-mode=3:keyint=120:min-keyint=30"
log(){ echo "[$(date +%H:%M:%S)] $*"; }

# Fichier final : écrit d'abord à côté, remplacé seulement si l'encodage a réussi.
two_pass(){ # src ss t scale vbit abit out
  local src=$1 ss=$2 t=$3 sc=$4 vb=$5 ab=$6 out=$7 tmp="$TMP/$(basename "$7")"
  ffmpeg -v error -y -ss "$ss" -t "$t" -i "$src" -vf "fps=30,scale=$sc:flags=lanczos" -c:v libx264 -preset slower \
    -b:v "$vb" -pass 1 -passlogfile "$tmp.log" -x264-params "$X" -an -f null NUL
  ffmpeg -v error -y -ss "$ss" -t "$t" -i "$src" -vf "fps=30,scale=$sc:flags=lanczos" -c:v libx264 -preset slower \
    -b:v "$vb" -pass 2 -passlogfile "$tmp.log" -x264-params "$X" -profile:v high -pix_fmt yuv420p \
    -c:a aac -b:a "$ab" -ac 2 -movflags +faststart "$tmp"
  mv -f "$tmp" "$out"; rm -f "$tmp.log"*; log "ok $(basename "$out") $(stat -c %s "$out") octets"
}
crf(){ # src ss t vf crf maxrate audio(0/1) out [extra]
  local src=$1 ss=$2 t=$3 vf=$4 q=$5 mr=$6 au=$7 out=$8 tmp="$TMP/$(basename "$8")"
  local a=(-an); [ "$au" = 1 ] && a=(-c:a aac -b:a 160k -ac 2)
  local tt=(); [ "$t" != "-" ] && tt=(-t "$t")
  ffmpeg -v error -y -ss "$ss" "${tt[@]}" -i "$src" -vf "$vf" -c:v libx264 -preset slower -crf "$q" \
    -maxrate "$mr" -bufsize "$(( ${mr%M} * 2 ))M" -x264-params "$X" -profile:v high -pix_fmt yuv420p \
    "${a[@]}" -movflags +faststart "$tmp"
  mv -f "$tmp" "$out"; log "ok $(basename "$out") $(stat -c %s "$out") octets"
}

step_gb(){
  # Best-of du live du 29/11/2026 (01/12/2026 ; = 05_Export/GOLDENBOY_BEST_OF_LIVE_29NOV_V4.mp4) en deux parties,
  # coupé au début de sa vidéo de la Pride (6:53,233, entre deux plans). 2 passes, environ 92 Mo par partie.
  local B="$GB/GOLDENBOY_BEST_OF_LIVE_29NOV__.mp4" cut=413.233
  two_pass "$B" 0 "$cut" 1920:1080 1600k 160k "$OUT/golden-boy-best-of-29nov-partie1.mp4"
  two_pass "$B" "$cut" 415 1920:1080 1600k 160k "$OUT/golden-boy-best-of-29nov-partie2.mp4"
  crf "$B" 0 "$cut" "scale=854:480:flags=lanczos" 25 1M 1 "$OUT/golden-boy-best-of-29nov-partie1-480p.mp4"
  crf "$B" "$cut" - "scale=854:480:flags=lanczos" 25 1M 1 "$OUT/golden-boy-best-of-29nov-partie2-480p.mp4"
}
step_gb_shorts(){
  # Déjà en 1080 × 1920, H.264 + AAC, « faststart » : copiés tels quels (pas de perte).
  for pair in "SHORT_1_ELUE_RACISE:elue" "SHORT_2_ARGENT_LAPIERRE:lapierre" "SHORT_3_RUSES:ruses"; do
    ffmpeg -v error -y -i "$GB/${pair%%:*}.mp4" -map 0:v:0 -map 0:a:0 -c copy -map_metadata -1 -movflags +faststart "$OUT/golden-boy-short-${pair##*:}.mp4"
    log "ok golden-boy-short-${pair##*:}.mp4"
  done
}
step_marty(){
  # Trois parties en 1080p30, 2 passes, environ 95 Mo chacune (limite GitHub : 100 Mo).
  two_pass "$MARTY/MARTY_BEST_OF_V5_partie1.mp4" 0 386.567 1920:1080 1770k 160k "$OUT/marty-best-of-v5-partie1.mp4"
  two_pass "$MARTY/MARTY_BEST_OF_V5_partie2.mp4" 0 310.483 1920:1080 2250k 160k "$OUT/marty-best-of-v5-partie2.mp4"
  two_pass "$MARTY/MARTY_BEST_OF_V5_partie3.mp4" 0 402.183 1920:1080 1700k 160k "$OUT/marty-best-of-v5-partie3.mp4"
}
step_marty_shorts(){
  # Déjà en 1080 × 1920, H.264 + AAC : copiés tels quels. Miniatures des cartes et des lecteurs (src/assets/portfolio).
  local P="$D/nether/site/src/assets/portfolio"
  for t in "NVIDIA:nvidia:5.0" "55K:55k:5.0" "BUFFETT:buffett:20.0"; do
    IFS=: read -r src name at <<< "$t"
    ffmpeg -v error -y -i "$SHORTS/MARTY_${src}_V6.mp4" -map 0:v:0 -map 0:a:0 -c copy -map_metadata -1 -movflags +faststart "$OUT/marty-short-$name.mp4"
    ffmpeg -v error -y -ss "$at" -i "$SHORTS/MARTY_${src}_V6.mp4" -frames:v 1 -q:v 3 "$P/marty-short-$name.jpg"
    log "ok marty-short-$name.mp4"
  done
}
step_coulisses(){
  # Sans le chapitre Fortnite : de l'image 500 (16,667 s, << 02 ROCKET LEAGUE >>) a la fin, fondu sonore de 0,5 s.
  for v in "1920:1080 20 6 160k coulisses-filmcraft.mp4" "1280:720 22 3 128k coulisses-filmcraft-720p.mp4"; do
    set -- $v; local tmp="$TMP/$5"
    ffmpeg -v error -y -i "$COULISSES" -filter_complex \
      "[0:v]trim=start_frame=500,setpts=PTS-STARTPTS,scale=$1:flags=lanczos[v];[0:a]atrim=start=16.666667,asetpts=PTS-STARTPTS,afade=t=in:st=0:d=0.5[a]" \
      -map "[v]" -map "[a]" -c:v libx264 -preset slower -crf "$2" -maxrate "$3M" -bufsize "$(( $3 * 2 ))M" -x264-params "$X" \
      -profile:v high -pix_fmt yuv420p -c:a aac -b:a "$4" -ac 2 -movflags +faststart "$tmp"
    mv -f "$tmp" "$OUT/$5"; log "ok $5 $(stat -c %s "$OUT/$5") octets"
  done
}
step_loops(){
  # Boucles muettes du plan-sequence. Un ecran du decor fait au plus ~950 px de large (16:9) ou ~400 px (9:16) :
  # 1280x720 et 540x960 suffisent, deux fois plus legeres a telecharger et a decoder que le 1080p.
  # La premiere image de chaque boucle est celle peinte sur l'ecran du decor (src/assets/take/plan-*.jpg).
  crf "$MARTY/MARTY_BEST_OF_V5_partie1.mp4" 17.0 13.8 "fps=30,scale=1280:720:flags=lanczos" 21 3M 0 "$OUT/plan-marty.mp4"
  crf "$COULISSES" 27.4 10.0 "fps=30,scale=1280:720:flags=lanczos" 21 3M 0 "$OUT/plan-coulisses.mp4"
  step_marty_loops
}
step_marty_loops(){
  # Shorts de Marty (V6) : le logo Nvidia, la question d'accroche, Buffett bras levé sous son titre.
  local T="$D/nether/site/src/assets/take"
  for t in "NVIDIA:nvidia:4.6:9.0" "55K:55k:0.2:9.0" "BUFFETT:buffett:19.0:8.0"; do
    IFS=: read -r src name ss dur <<< "$t"
    crf "$SHORTS/MARTY_${src}_V6.mp4" "$ss" "$dur" "fps=30,scale=540:960:flags=lanczos" 21 2M 0 "$OUT/plan-short-$name.mp4"
    ffmpeg -v error -y -ss "$ss" -i "$SHORTS/MARTY_${src}_V6.mp4" -frames:v 1 -vf "scale=720:1280:flags=lanczos" -q:v 3 "$T/plan-short-$name.jpg"
  done
}

steps=("$@"); [ ${#steps[@]} -eq 0 ] && steps=(gb gb_shorts marty_shorts coulisses loops marty)
for s in "${steps[@]}"; do log "== $s"; "step_$s"; done
log "fini"
