/**
 * ─────────────────────────────────────────────────────────────
 *  LE PLAN-SÉQUENCE DE L'ACCUEIL (la balade dans le studio)
 *  « Plan 01 » est l'entrée du couloir. Puis un arrêt par alcôve : l'écran à gauche,
 *  la fiche à droite (en bas sur téléphone), et la vraie vidéo, muette, qui tourne
 *  sur l'écran du décor. Le dernier arrêt est le bureau de montage, au bout du couloir.
 *
 *  Les vidéos complètes, durées et crédits viennent du portfolio
 *  (champ `project` = slug dans src/data/portfolio.ts).
 *  Le décor et le trajet de la caméra sont rendus dans Blender
 *  (tools/plan-sequence/render_walk.py) : chaque écran du décor y a un identifiant
 *  (`screens[].id`). Ajouter un arrêt demande donc un nouveau rendu ; un nouveau projet
 *  apparaît de toute façon dans « Réalisations ».
 * ─────────────────────────────────────────────────────────────
 */
import type { ImageMetadata } from 'astro';
import martyLoop from '../assets/take/plan-marty.jpg';
import nvidiaLoop from '../assets/take/plan-short-nvidia.jpg';
import bottomLoop from '../assets/take/plan-short-55k.jpg';
import buffettLoop from '../assets/take/plan-short-buffett.jpg';
import goldenLoop from '../assets/take/plan-golden-boy.jpg';
import elueLoop from '../assets/take/plan-gb-short-elue.jpg';
import lapierreLoop from '../assets/take/plan-gb-short-lapierre.jpg';
import rusesLoop from '../assets/take/plan-gb-short-ruses.jpg';
import nainspeedLoop from '../assets/take/plan-nainspeed.jpg';
import sourisLoop from '../assets/take/plan-ns-short-souris.jpg';
import asmrLoop from '../assets/take/plan-ns-short-asmr.jpg';
import oneBindLoop from '../assets/take/plan-ns-short-one-bind.jpg';
import coulissesLoop from '../assets/take/plan-coulisses.jpg';

/** Un écran du décor : sa boucle muette et la première image de la boucle (celle qui est peinte sur l'écran). */
export interface Screen {
  /** Identifiant de l'écran dans le rendu Blender (corners.json). */
  id: string;
  src: string;
  poster: ImageMetadata;
  /** Format de la boucle. */
  ratio: '16:9' | '9:16';
}

export interface Stop {
  id:
    | 'marty-best-of'
    | 'marty-shorts'
    | 'golden-boy-best-of'
    | 'golden-boy-shorts'
    | 'nyxoperateur-best-of'
    | 'nyxoperateur-shorts'
    | 'coulisses';
  /** Nom de l'arrêt dans le rendu (corners.json → stops). */
  mark: string;
  /** Slug du projet dont viennent les boutons de lecture et le lien « fiche du projet ». */
  project: string;
  kicker: string;
  title: string;
  /** En exposant après le titre, comme « 48 m² » dans la référence : ici, la durée. */
  sup: string;
  lede: string;
  body: string;
  screens: Screen[];
}

export const hint = 'Faites défiler, on entre';

export const stops: Stop[] = [
  {
    id: 'marty-best-of',
    mark: 'marty',
    project: 'marty-best-of',
    kicker: 'Plan 02 · Crypto & Trading',
    title: 'Marty, le Best Of',
    sup: '18:15',
    lede: 'Quatre lives de crypto et de trading. 18 minutes 15, en trois parties.',
    body: 'Chaque coupe tombe sur un silence de sa voix, pour que les phrases restent entières. 139 phrases sous-titrées une par une, 38 pop-ups qui arrivent au moment où il en parle.',
    screens: [{ id: 'marty', src: '/videos/plan-marty.mp4', poster: martyLoop, ratio: '16:9' }],
  },
  {
    id: 'marty-shorts',
    mark: 'marty-shorts',
    project: 'marty-shorts',
    kicker: 'Plan 03 · Formats courts',
    title: 'Marty, en 9:16',
    sup: '3 extraits',
    lede: 'Une analyse de 10 min 37 et le live du 3 décembre. Trois extraits verticaux qui se comprennent sans eux.',
    body: 'Des passages entiers, jamais coupés au milieu d’une phrase. Nvidia et 55 000 $ reprennent dix jours plus tard, en live. À la fin, la carte de Marty, avec l’alerte Twitch et le ping Discord.',
    screens: [
      { id: 'marty-shorts-0', src: '/videos/plan-short-nvidia.mp4', poster: nvidiaLoop, ratio: '9:16' },
      { id: 'marty-shorts-1', src: '/videos/plan-short-55k.mp4', poster: bottomLoop, ratio: '9:16' },
      { id: 'marty-shorts-2', src: '/videos/plan-short-buffett.mp4', poster: buffettLoop, ratio: '9:16' },
    ],
  },
  {
    id: 'golden-boy-best-of',
    mark: 'gb',
    project: 'golden-boy-best-of',
    kicker: 'Plan 04 · Clashs en live',
    title: 'Golden Boy, le Best Of',
    sup: '13:48',
    lede: 'Un live de 3 h 10 : la manif, la pizza, les comptes de Vincent Lapierre, sa vidéo à la Pride. Il en reste 13 min 48.',
    body: 'Une intro tirée du live, puis un carton noir « trois heures plus tôt ». 14 zooms secs sur les répliques, les messages du chat à l’écran, et la musique seulement sur les chutes.',
    screens: [{ id: 'gb', src: '/videos/plan-golden-boy.mp4', poster: goldenLoop, ratio: '16:9' }],
  },
  {
    id: 'golden-boy-shorts',
    mark: 'gb-shorts',
    project: 'golden-boy-shorts',
    kicker: 'Plan 05 · Formats courts',
    title: 'Golden Boy, en 9:16',
    sup: '3 extraits',
    lede: 'Trois extraits du même live : l’élue, les comptes de Vincent Lapierre, ses ruses face aux militants.',
    body: 'Sa vidéo en haut, sa webcam en bas, des mèmes posés sur le mot exact. Les sous-titres en jaune, un seul morceau par extrait, coupé net avant chaque grosse réplique.',
    screens: [
      { id: 'gb-shorts-0', src: '/videos/plan-gb-short-elue.mp4', poster: elueLoop, ratio: '9:16' },
      { id: 'gb-shorts-1', src: '/videos/plan-gb-short-lapierre.mp4', poster: lapierreLoop, ratio: '9:16' },
      { id: 'gb-shorts-2', src: '/videos/plan-gb-short-ruses.mp4', poster: rusesLoop, ratio: '9:16' },
    ],
  },
  {
    id: 'nyxoperateur-best-of',
    mark: 'ns',
    project: 'nyxoperateur-best-of',
    kicker: 'Plan 06 · Gaming',
    title: 'Nyxopérateur, le Best Of',
    sup: '10:07',
    lede: 'Un live Fortnite d’1 h 11, la molette cassée, à chasser le record du monde. Il en reste 10 min 07, en 1080p60.',
    body: 'L’écran du live au pixel près, à 60 images par seconde. L’accroche part de la fin, 1,17 s d’avance sur le record ; les deux meilleures runs passent en entier, sans coupe.',
    screens: [{ id: 'ns', src: '/videos/plan-nainspeed.mp4', poster: nainspeedLoop, ratio: '16:9' }],
  },
  {
    id: 'nyxoperateur-shorts',
    mark: 'ns-shorts',
    project: 'nyxoperateur-shorts',
    kicker: 'Plan 07 · Formats courts',
    title: 'Nyxopérateur, en 9:16',
    sup: '3 extraits',
    lede: 'Trois extraits du même live : les deux souris buggées, la run ASMR, le record one bind.',
    body: 'Le jeu au pixel près dans un carré, la webcam au-dessus, les coupes sur les kicks de la phonk. À 60 images par seconde, comme le live.',
    screens: [
      { id: 'ns-shorts-0', src: '/videos/plan-ns-short-souris.mp4', poster: sourisLoop, ratio: '9:16' },
      { id: 'ns-shorts-1', src: '/videos/plan-ns-short-asmr.mp4', poster: asmrLoop, ratio: '9:16' },
      { id: 'ns-shorts-2', src: '/videos/plan-ns-short-one-bind.mp4', poster: oneBindLoop, ratio: '9:16' },
    ],
  },
  {
    id: 'coulisses',
    mark: 'desk',
    project: 'behind-the-edit',
    kicker: 'Plan 08 · Coulisses',
    title: 'Dans FilmCraft',
    sup: '0:25',
    lede: 'Au bout du couloir, le bureau. 25 secondes à la timeline : un but de Rocket League et le best-of de Marty.',
    body: 'Coupes, étalonnage, ralenti, titres et sous-titres, puis le résultat : la démonstration de mon processus de montage.',
    screens: [{ id: 'desk', src: '/videos/plan-coulisses.mp4', poster: coulissesLoop, ratio: '16:9' }],
  },
];
