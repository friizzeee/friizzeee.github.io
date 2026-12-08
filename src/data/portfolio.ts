/**
 * ─────────────────────────────────────────────────────────────
 *  PORTFOLIO : vos réalisations
 *
 *  Tout le portfolio se pilote d'ici : la galerie, les filtres, la page
 *  de chaque projet et la sélection de la page d'accueil sont générés
 *  à partir de ce fichier.
 *
 *  AJOUTER UN PROJET (détails et commandes ffmpeg dans le README) :
 *   1. Miniature dans  src/assets/portfolio/  puis import en haut de ce fichier
 *   2. Vidéo (et boucle d'aperçu, facultative) dans  public/videos/
 *   3. Copiez le bloc « NOUVEAU PROJET » dans `projects`, plus bas
 *
 *  L'ordre du tableau `projects` est l'ordre d'affichage.
 *  Seuls `slug` et `title` sont obligatoires : tout le reste a une valeur
 *  par défaut ou disparaît proprement de la page quand il est absent.
 * ─────────────────────────────────────────────────────────────
 */
import type { CategoryDef, ChannelInput, ProjectInput, WorkTypeDef } from '../lib/portfolio/types';

import martyPart1 from '../assets/portfolio/marty-best-of-v5-partie1.jpg';
import martyPart2 from '../assets/portfolio/marty-best-of-v5-partie2.jpg';
import martyPart3 from '../assets/portfolio/marty-best-of-v5-partie3.jpg';
import shortNvidia from '../assets/portfolio/marty-short-nvidia.jpg';
import short55k from '../assets/portfolio/marty-short-55k.jpg';
import shortBuffett from '../assets/portfolio/marty-short-buffett.jpg';
import goldenPart1 from '../assets/portfolio/golden-boy-best-of-29nov-partie1.jpg';
import goldenPart2 from '../assets/portfolio/golden-boy-best-of-29nov-partie2.jpg';
import goldenElue from '../assets/portfolio/golden-boy-short-elue.jpg';
import goldenLapierre from '../assets/portfolio/golden-boy-short-lapierre.jpg';
import goldenRuses from '../assets/portfolio/golden-boy-short-ruses.jpg';
import nsBestOf from '../assets/portfolio/nainspeed-best-of.jpg';
import nsSouris from '../assets/portfolio/nainspeed-short-souris.jpg';
import nsAsmr from '../assets/portfolio/nainspeed-short-asmr.jpg';
import nsOneBind from '../assets/portfolio/nainspeed-short-one-bind.jpg';
import { coulisses } from './coulisses';

/**
 * Les vidéos trop lourdes pour ce site (GitHub Pages : 1 Go en tout) sont servies par un 2e site GitHub Pages,
 * le dépôt friizzeee/nether-videos, à la même adresse : https://friizzeee.github.io/nether-videos/.
 * En local, elles sont dans public/nether-videos/ (voir le README et tools/videos/encode_nainspeed.sh).
 */
const MEDIA = '/nether-videos';
/** Codec des versions AV1 en 1080p60 (profil Main, niveau 4.1, 8 bits). */
const AV1 = 'av01.0.09M.08';

/**
 * ── 1. CATÉGORIES ────────────────────────────────────────────
 * Une ligne = une catégorie. L'ordre est celui des filtres.
 * Un filtre n'apparaît que si au moins un projet en ligne porte la catégorie :
 * vous pouvez donc en préparer d'avance.
 * Pour en ajouter une :   'ma-cle': { label: 'Nom affiché' },
 */
export const categories = {
  'crypto-trading': { label: 'Crypto & Trading' },
  gaming: { label: 'Gaming' },
  divertissement: { label: 'Divertissement & clashs' },
  'long-format': { label: 'YouTube long format' },
  'format-court': { label: 'Formats courts' },
  business: { label: 'Business & entrepreneuriat' },
  autres: { label: 'Autres projets' },
} as const satisfies Record<string, CategoryDef>;

export type CategoryId = keyof typeof categories;

/**
 * ── 2. TRAVAIL RÉALISÉ : le catalogue ────────────────────────
 * Les lignes que vous pouvez citer dans le champ `work` d'un projet.
 * Sur la page du projet, elles sont rangées par piste, comme dans une timeline :
 *   V3 textes · V2 habillage et effets · V1 montage de l'image · A1 son · A2 musique
 * Ne citez dans un projet que ce que vous avez réellement fait sur la vidéo.
 * Un travail qui n'est pas dans le catalogue ? Ajoutez une ligne ici, ou écrivez-le
 * directement dans le projet :   { label: 'Mon libellé', track: 'V2', detail: '…' }
 */
export const workTypes = {
  selection: { label: 'Sélection des meilleurs moments', track: 'V1' },
  nettoyage: { label: 'Suppression des passages inutiles', track: 'V1' },
  rythme: { label: 'Rythme et coupes', track: 'V1' },
  structure: { label: 'Structure et narration', track: 'V1' },
  transitions: { label: 'Transitions', track: 'V1' },
  zooms: { label: 'Zooms et mouvements de caméra', track: 'V1' },
  effets: { label: 'Effets visuels', track: 'V2' },
  habillage: { label: 'Habillage graphique', track: 'V2' },
  etalonnage: { label: 'Étalonnage', track: 'V2' },
  sousTitres: { label: 'Sous-titres', track: 'V3' },
  textes: { label: 'Textes à l’écran', track: 'V3' },
  soundDesign: { label: 'Sound design', track: 'A1' },
  musique: { label: 'Musique et mixage', track: 'A2' },
} as const satisfies Record<string, WorkTypeDef>;

export type WorkTypeId = keyof typeof workTypes;

type ProjectEntry = ProjectInput<CategoryId, WorkTypeId>;

/**
 * ── 3. LES CHAÎNES DES CRÉATEURS ─────────────────────────────
 * Le bloc « Le créateur » des pages projet. `bio` : la description de la chaîne YouTube, recopiée telle quelle
 * (relevée le 30/11/2026), sans les renvois d'une chaîne à l'autre. Les deux chaînes de Golden Boy n'ont pas de
 * description : seuls leur nom et leur lien s'affichent.
 */
const channels = {
  marty: [
    { name: 'Marty', handle: '@martycrypto', role: 'Chaîne principale', bio: 'Je vulgarise des courbes et la DeFi' },
    {
      name: 'MartyReplay',
      handle: '@Marty4K',
      role: 'Les rediffusions',
      bio: 'Bienvenue sur la chaîne de rediffusion des lives Twitch !',
    },
  ],
  goldenBoy: [
    { name: 'GoldenBoy', handle: '@GoldenBoyy001', role: 'Chaîne principale' },
    { name: 'Golden LIVE', handle: '@GoldenBoy-LIVE', role: 'Les lives' },
  ],
  nyxo: [
    { name: 'Nyxo', handle: '@-Nyxo', role: 'Chaîne principale', bio: 'Editeur Fortnite qui raconte l’histoire de la commu :)' },
    {
      name: 'Nyxopérateur',
      handle: '@nyxoperateur',
      role: 'Records, clips et lives',
      bio: 'Editeur Fortnite ! Cette chaine est dédiée à poster mes records et clips d’edit !',
    },
  ],
} satisfies Record<string, ChannelInput[]>;

/** NainSpeed : sa webcam perd sa netteté par moments pendant le live (vérifié sur la source, 30/11/2026). */
const nainspeedNote = 'Bugs de cam : à certains moments, la webcam devient floue. Le flou vient de sa caméra pendant le live, pas du montage.';

/**
 * ── 4. PROJETS ───────────────────────────────────────────────
 */
export const projects: ProjectEntry[] = [
  {
    slug: 'marty-best-of',
    title: 'Marty, *le Best Of*',
    creator: 'Marty',
    categories: ['crypto-trading', 'long-format'],
    editType: 'Best Of de lives',
    platform: 'YouTube',
    /* Durée du Best Of complet (les trois fichiers ajoutent chacun un carton « À suivre »). */
    duration: '18:15',
    /* Les quatre lives (30/10, 2, 4 et 8/11) : 7 h 07 min 46 s, relevés sur les sources. */
    compression: { raw: '7 h 07', final: '18 min 15', rawSeconds: 25666, finalSeconds: 1095 },
    description:
      'Quatre lives de crypto et de trading condensés en un Best Of de 18 minutes, découpé en trois parties.',
    context: [
      'Marty parle de cryptomonnaies, de trading et de finance en direct. J’ai repris quatre de ses lives pour en tirer un Best Of en trois parties : les moments forts, des coupes posées sur les silences de sa voix, des sous-titres qui suivent ses phrases, et des logos et schémas qui arrivent au moment où il en parle.',
      'Le découpage suit le récit, pas le chronomètre : chaque partie s’arrête là où l’histoire change. Montage réalisé entièrement par mes soins.',
    ],
    poster: martyPart1,
    featured: true,
    channels: channels.marty,
    /* Chiffres du compte rendu de la version finale (V5). */
    facts: [
      { value: '4', label: 'lives condensés' },
      { value: '18:15', label: 'en trois parties' },
      { value: '248', label: 'plans et cartons' },
      { value: '38', label: 'pop-ups animés' },
    ],
    work: [
      {
        type: 'selection',
        detail: 'Quatre lives passés en revue pour ne garder que les moments forts : 18 min 15, en trois parties.',
      },
      {
        type: 'nettoyage',
        detail: 'Les longueurs, les apartés et les mini-plans sans parole utile sont retirés.',
      },
      {
        type: 'rythme',
        detail: 'Chaque coupe est calée sur un silence de la voix, avec un peu d’air avant et après, pour que les phrases restent entières.',
      },
      { type: 'zooms', detail: 'Un cadrage par plan, entre plein écran et zoom.' },
      {
        type: 'habillage',
        detail: '38 pop-ups animés : les logos des entreprises citées et de petits schémas pour suivre les explications. Un carton ouvre chaque chapitre.',
      },
      {
        type: 'sousTitres',
        detail: '139 phrases affichées une par une, au rythme de la voix. Texte blanc, sans bandeau.',
      },
      { type: 'soundDesign', detail: '45 effets sonores, placés sur l’action.' },
      {
        type: 'musique',
        detail: 'Un morceau par chapitre, gardé bien en dessous de la voix. Mix final à −14 LUFS, la norme YouTube.',
      },
    ],
    videos: [
      {
        file: '/videos/marty-best-of-v5-partie1.mp4',
        fileLight: '/videos/marty-best-of-v5-partie1-480p.mp4',
        preview: '/videos/marty-best-of-v5-partie1-preview.mp4',
        poster: martyPart1,
        title: 'Marty, le Best Of — partie 1',
        duration: '6:27',
        description:
          'Le hack de Binance et la chasse aux liquidations, graphiques à l’appui. La partie se termine sur le bêtisier du live.',
        chapters: [
          { time: '0:00', seconds: 0, label: 'Accroche' },
          { time: '0:28', seconds: 28, label: 'Le hack de Binance' },
          { time: '2:57', seconds: 177, label: 'Chasser la liquidité' },
          { time: '5:08', seconds: 308, label: 'Live sans filet' },
        ],
        credits:
          'Musiques : « Presenterator », « Funky Chunk », « Funkorama » — Kevin MacLeod (incompetech.com), licence CC BY 4.0.',
      },
      {
        file: '/videos/marty-best-of-v5-partie2.mp4',
        fileLight: '/videos/marty-best-of-v5-partie2-480p.mp4',
        preview: '/videos/marty-best-of-v5-partie2-preview.mp4',
        poster: martyPart2,
        title: 'Marty, le Best Of — partie 2',
        duration: '5:10',
        description:
          'Ce qui se passe dans la tête d’un trader, puis le 4 novembre à 15h48 : le all-in, jusqu’au « go dodo ».',
        chapters: [
          { time: '0:00', seconds: 0, label: 'Trader, c’est dans la tête' },
          { time: '2:28', seconds: 148, label: '4 novembre, 15h48' },
        ],
        credits:
          'Musiques : « Overcast », « Nonstop », « Motivator » — Kevin MacLeod (incompetech.com), licence CC BY 4.0.',
      },
      {
        file: '/videos/marty-best-of-v5-partie3.mp4',
        fileLight: '/videos/marty-best-of-v5-partie3-480p.mp4',
        preview: '/videos/marty-best-of-v5-partie3-preview.mp4',
        poster: martyPart3,
        title: 'Marty, le Best Of — partie 3',
        duration: '6:42',
        description:
          'La fin du 4 novembre, le crash de la finance traditionnelle quatre jours plus tard, et ce que Marty en retient pour la suite.',
        chapters: [
          { time: '0:00', seconds: 0, label: '4 novembre, la suite' },
          { time: '1:50', seconds: 110, label: 'Le crash TradFi' },
          { time: '5:04', seconds: 304, label: 'Et maintenant ?' },
        ],
        credits:
          'Musiques : « Motivator », « Son of a Rocket », « Enter the Party » — Kevin MacLeod (incompetech.com), licence CC BY 4.0.',
      },
    ],
  },

  {
    slug: 'marty-shorts',
    title: 'Marty, *en 9:16*',
    creator: 'Marty',
    subtitle: 'Extraits de « BITCOIN : le bottom du bear market à 55 000 $ ? » et du live du 3 décembre 2026',
    categories: ['format-court', 'crypto-trading'],
    editType: 'Extraits verticaux',
    platform: 'TikTok, Reels, Shorts',
    format: '9:16',
    date: '2026-12',
    description:
      'Une analyse de 10 min 37 sur Bitcoin et un live de 1 h 43, le jour où Bitcoin perd 10 %. Trois extraits verticaux, de 1 min 03 à 1 min 24, qui se comprennent sans avoir vu la vidéo.',
    context: [
      'Marty publie des analyses de Bitcoin montées, et passe des heures en live. J’y ai cherché les passages qui tiennent seuls : un nom connu, un chiffre, une question, une chute. Chaque passage est gardé en entier : à l’intérieur, je ne retire que les blancs, les « euh » et les mots répétés.',
      'Nvidia et 55 000 $ partent de son analyse, puis reprennent dix jours plus tard, dans le live du 3 décembre, annoncé par un petit texte « 10 jours plus tard : ». Buffett vient de ce live seulement et garde son titre en haut de l’écran : son début ne dit pas de quoi on parle. Chaque extrait finit sur la carte de Marty, avec l’alerte de follow Twitch et le ping de Discord.',
    ],
    poster: shortNvidia,
    channels: channels.marty,
    /* Chiffres des rapports de montage (montage/MARTYV2/RAPPORT, V2 à V6) et de la fiche de chaque short (short_montage/martyv5). */
    facts: [
      { value: '3', label: 'extraits verticaux' },
      { value: '1:03 à 1:24', label: 'par extrait' },
      { value: '10:37 + 1 h 43', label: 'de sources : une analyse, un live' },
      { value: '0', label: 'phrase coupée au milieu' },
    ],
    work: [
      {
        type: 'selection',
        detail: 'Le live du 3 décembre lu en entier, chaque passage noté sur 12 (accroche, compris sans contexte, chiffre, chute) : Buffett obtient 11.',
      },
      {
        type: 'structure',
        detail: 'Des passages entiers, dans l’ordre. Chaque montage est retranscrit mot à mot et comparé au live : le rendu est bloqué si un mot manque.',
      },
      { type: 'zooms', detail: 'Un changement de cadre toutes les 3 à 8 secondes sur les phrases fortes : le visage à ×1,2, le graphique découpé dans la vidéo 4K, sans agrandissement.' },
      { type: 'habillage', detail: 'Le logo Nvidia sur « CEO de Nvidia », le titre de Buffett en bandeau blanc, et 4,6 s d’outro : la carte de Marty, « Live sur Twitch » et « Rejoins le Discord ».' },
      { type: 'textes', detail: 'De petits textes tapés lettre par lettre : « la leçon : », « 10 jours plus tard : », « sa théorie : ».' },
      { type: 'sousTitres', detail: 'Des séries de sous-titres sur l’accroche et sur la chute, relues mot à mot sur le montage.' },
      {
        type: 'musique',
        detail: 'Deux morceaux sur Nvidia, trois sur Buffett : chacun change à un tournant de l’histoire et se coupe avant les grosses répliques. Mix entre −14,5 et −14,8 LUFS.',
      },
      { type: 'soundDesign', detail: 'Sur l’outro, l’alerte de follow Twitch et le ping de Discord, calés sur l’arrivée de chaque ligne.' },
    ],
    videos: [
      {
        file: '/videos/marty-short-nvidia.mp4',
        preview: '/videos/plan-short-nvidia.mp4',
        poster: shortNvidia,
        title: 'Pourquoi Bitcoin n’a pas suivi la news Nvidia ?',
        duration: '1:11',
        description: 'Le pump de Nvidia, un Bitcoin qui ne suit pas, et la leçon : « le plus important, c’est l’analyse technique ». Dix jours plus tard, en live : Twitter ne dit plus que « BTC finito ».',
        credits: 'Musiques : « Turn It Up » (Rockot) et « Chill Hip Hop » (BombinSound), Pixabay.',
      },
      {
        file: '/videos/marty-short-55k.mp4',
        preview: '/videos/plan-short-55k.mp4',
        poster: short55k,
        title: 'Le bottom de Bitcoin à 55 000 $ ?',
        duration: '1:03',
        description: 'La question, son plan jusqu’à « jackpot », puis dix jours plus tard, en live : −10 % en une journée, et la plage du bottom local entre 55 000 et 48 000 $.',
        credits: 'Musique : « Hip Hop Instrumental » (Pixabay).',
      },
      {
        file: '/videos/marty-short-buffett.mp4',
        preview: '/videos/plan-short-buffett.mp4',
        poster: shortBuffett,
        title: 'Pourquoi Buffett n’a jamais acheté de Bitcoin ?',
        duration: '1:24',
        description: 'Un hommage à Warren Buffett, la théorie de Marty sur la manipulation, puis la chute : « se dire que rien n’est manipulé, c’est vivre dans un monde de bisounours ».',
        credits: 'Musiques : « Umbrella », « Scars » et « 3AM Heartbreak », de viavebeatz (Pixabay).',
      },
    ],
  },

  {
    slug: 'golden-boy-best-of',
    title: 'Golden Boy, *le Best Of*',
    creator: 'Golden Boy',
    subtitle: 'Live du 29 novembre 2026',
    categories: ['divertissement', 'long-format'],
    editType: 'Best Of de live',
    platform: 'YouTube',
    date: '2026-11',
    duration: '13:48',
    compression: { raw: '3 h 10', final: '13 min 48', rawSeconds: 11400, finalSeconds: 828 },
    description:
      'Un live de 3 h 10, entre discussion, réactions et un peu d’OmeTV, condensé en un Best Of de 13 min 48.',
    context: [
      'Golden Boy fait des micro-trottoirs de confrontation, et des lives. Le 29 novembre, il reste 3 h 10 en direct : il raconte sa manif de la veille et l’histoire d’une pizza, fait les comptes de Vincent Lapierre, répond au chat, puis réagit à sa propre vidéo tournée à la Pride. J’en ai tiré un Best Of de 13 min 48.',
      'L’intro vient du live : l’élue, puis le bras de fer, avant un carton noir « trois heures plus tôt : ». Ensuite, le montage suit l’ordre du live. Pas de carton de chapitre : de petits textes tapés en bas de l’écran, et les messages du chat affichés avant ses réponses. Sur le site, la vidéo est hébergée en deux parties.',
    ],
    poster: goldenPart1,
    featured: true,
    channels: channels.goldenBoy,
    /* Chiffres du compte rendu du montage (GOLDENBOY_BEST_OF_LIVE_30NOV/COMPTE_RENDU.md, version V4) et de sa fiche. */
    facts: [
      { value: '3 h 10', label: 'de live' },
      { value: '13:48', label: 'de Best Of' },
      { value: '14', label: 'zooms secs sur les répliques' },
      { value: '7', label: 'morceaux, sur les chutes seulement' },
    ],
    work: [
      {
        type: 'selection',
        detail: 'Les meilleurs moments d’un live de 3 h 10 : la manif, la pizza, les comptes de Vincent Lapierre, le chat, sa vidéo de la Pride, un peu d’OmeTV.',
      },
      {
        type: 'structure',
        detail: 'Une intro tirée du live (l’élue, le bras de fer), un carton noir « trois heures plus tôt : », puis l’ordre du live. Le bras de fer revient en entier vers la fin.',
      },
      {
        type: 'rythme',
        detail: 'Des coupes en phrases entières. Sous sa vidéo de la Pride, la musique et la foule ne laissent jamais de silence : sa voix est isolée (Demucs) seulement pour trouver où couper, on entend toujours le son d’origine.',
      },
      {
        type: 'zooms',
        detail: '14 zooms secs sur la réplique : sur son visage quand la webcam est en plein écran, ou sur la vidéo qu’il regarde.',
      },
      {
        type: 'textes',
        detail: 'De petits textes tapés lettre à lettre, en bas à gauche, pour suivre sans avoir vu le live : « il fait les comptes de vincent lapierre : », « il retourne le jeu contre une élue : », « un peu d’ometv pour finir : ».',
      },
      {
        type: 'habillage',
        detail: 'Les messages du chat en cartes, juste avant ses réponses, le logo PayPal, et quatre plans de coupe posés sur le mot qui les justifie : la roulette à pizza, les billets, la « math lady », le plus petit violon du monde.',
      },
      { type: 'effets', detail: 'Le bras de fer passe en noir et blanc quand le violon triste entre.' },
      {
        type: 'musique',
        detail: 'Sept morceaux sans chant, sur les chutes et les clashs seulement : la musique entre juste après la réplique et s’arrête avant la suivante. Un lofi calme pour finir. Mix à −14,3 LUFS.',
      },
    ],
    /* Chapitres de DESCRIPTION_YOUTUBE.txt ; ceux de la partie 2 sont décalés de 6:53,233, le point de coupe. */
    videos: [
      {
        file: '/videos/golden-boy-best-of-29nov-partie1.mp4',
        fileLight: '/videos/golden-boy-best-of-29nov-partie1-480p.mp4',
        preview: '/videos/golden-boy-best-of-29nov-partie1-preview.mp4',
        poster: goldenPart1,
        title: 'Golden Boy, le Best Of — partie 1',
        duration: '6:53',
        description:
          'L’intro, la manif de la veille, la pizza que le pizzaiolo refuse de couper, les comptes de Vincent Lapierre, puis le chat : « que 99 % de la France m’aime pas, je m’en fous ».',
        chapters: [
          { time: '0:00', seconds: 0, label: 'Intro' },
          { time: '0:43', seconds: 43, label: 'La manif d’hier' },
          { time: '1:39', seconds: 99, label: 'La pizza' },
          { time: '4:09', seconds: 249, label: 'Les comptes de Vincent Lapierre' },
          { time: '5:42', seconds: 342, label: '« 99 % de la France ne m’aime pas »' },
        ],
        credits:
          'Musiques : « Target » (Flash Studios Music), « Mystery Documentary Background Music – John Doe » (LVKEHOUSE).',
      },
      {
        file: '/videos/golden-boy-best-of-29nov-partie2.mp4',
        fileLight: '/videos/golden-boy-best-of-29nov-partie2-480p.mp4',
        preview: '/videos/golden-boy-best-of-29nov-partie2-preview.mp4',
        poster: goldenPart2,
        title: 'Golden Boy, le Best Of — partie 2',
        duration: '6:55',
        description:
          'Sa vidéo tournée à la Pride : « la seule personne intéressante ici, c’est moi », l’élue et ses privilèges, le bras de fer en entier, puis un peu d’OmeTV.',
        chapters: [
          { time: '0:00', seconds: 0, label: 'Sa vidéo à la Pride' },
          { time: '1:52', seconds: 112, label: 'L’élue et les privilèges' },
          { time: '3:23', seconds: 203, label: 'Le bras de fer' },
          { time: '5:56', seconds: 356, label: 'OmeTV' },
        ],
        credits:
          'Musiques : « ASCENSION » (1ONEKEY BEATS), « Agent Smith » (Dead Vibes), « Sherlock Holmes » (Pifstinct), « Endless melancholy » (NaderBeats), « Lofi Jazz Hip Hop » (VibeHorn, Pixabay).',
      },
    ],
  },

  {
    slug: 'golden-boy-shorts',
    title: 'Golden Boy, *en 9:16*',
    creator: 'Golden Boy',
    subtitle: 'Extraits du live du 29 novembre 2026',
    categories: ['format-court', 'divertissement'],
    editType: 'Extraits verticaux',
    platform: 'TikTok, Reels, Shorts',
    format: '9:16',
    date: '2026-11',
    description:
      'Trois extraits verticaux du même live : l’élue à qui il retourne ses arguments, les comptes de Vincent Lapierre, ses ruses face aux militants.',
    context: [
      'Dans un live de 3 h 10, j’ai noté chaque passage sur une grille (accroche, compris sans contexte, émotion, chute, risque) et gardé ceux qui tiennent seuls : un clash, un sujet qui intrigue, une leçon. Les passages trop risqués pour YouTube et TikTok sont écartés.',
      'Quand il réagit à sa vidéo, elle passe en haut et sa webcam en bas. Pour le rythme, des mèmes d’une ou deux secondes, sans rapport direct mais avec un petit lien, posés sur le mot exact.',
    ],
    poster: goldenElue,
    channels: channels.goldenBoy,
    /* Chiffres du dossier de montage (short_montage/live_goldenboy_30nov/ : LISEZMOI.md, CHOIX_DES_EXTRAITS.md). */
    facts: [
      { value: '3', label: 'extraits verticaux' },
      { value: '1:17 à 2:01', label: 'par extrait' },
      { value: '1', label: 'morceau par extrait' },
    ],
    work: [
      {
        type: 'selection',
        detail: 'Chaque passage du live noté sur 12 (accroche, compris sans contexte, émotion, nom ou chiffre, chute, risque) : les meilleurs sont montés.',
      },
      {
        type: 'structure',
        detail: 'L’extrait des ruses assemble six passages du live autour d’une idée : l’accroche, ses techniques, la chute « le monde est un cirque ».',
      },
      {
        type: 'rythme',
        detail: 'Des phrases entières, coupées sur les frontières de mots : sous sa vidéo de la Pride, la foule ne laisse jamais de vrai silence.',
      },
      {
        label: 'Mise en page verticale',
        track: 'V2',
        detail: 'La vidéo qu’il regarde en haut, sans agrandissement ; sa webcam en bas, passée par l’IA puis réduite. Face caméra : un carré du live, au pixel près.',
      },
      {
        type: 'habillage',
        detail: 'Un titre en bandeau blanc, des mèmes posés sur le mot exact (le « galaxy brain », Gru, le plus petit violon du monde), les chiffres du calcul en étiquettes jaunes, les messages du chat en cartes.',
      },
      { type: 'sousTitres', detail: 'En jaune, un mot à la fois, par séries : sur l’accroche et sur la chute.' },
      {
        type: 'musique',
        detail: 'Un morceau sans chant par extrait (vérifié avec Demucs), 17 à 21 dB sous sa voix, coupé juste avant les grosses répliques.',
      },
    ],
    videos: [
      {
        file: '/videos/golden-boy-short-elue.mp4',
        preview: '/videos/plan-gb-short-elue.mp4',
        poster: goldenElue,
        title: 'Je retourne ses arguments contre une élue',
        duration: '1:17',
        description: '« Évitez de me toucher madame, là vous touchez un racisé. » Jusqu’à « remettez vos privilèges en question ».',
        credits: 'Musique : « THE DEMON IN PINK » (Urban Flows).',
      },
      {
        file: '/videos/golden-boy-short-lapierre.mp4',
        preview: '/videos/plan-gb-short-lapierre.mp4',
        poster: goldenLapierre,
        title: 'D’où vient l’argent de Vincent Lapierre ?',
        duration: '1:34',
        description: 'Le calcul en direct, 2 000 € par vidéo et 8 vidéos par mois. Puis le chat, et sa réponse : « je peux pas dire, on sait pas ».',
        credits: 'Musique : « FIGURE » (theskybeats).',
      },
      {
        file: '/videos/golden-boy-short-ruses.mp4',
        preview: '/videos/plan-gb-short-ruses.mp4',
        poster: goldenRuses,
        title: 'Mes ruses pour faire buguer les militants',
        duration: '2:01',
        description: '« Ma couleur de peau me sauve quand même. » Ses techniques, montrées dans sa vidéo, jusqu’à « le monde est un cirque ».',
        credits: 'Musique : « DUES » (theskybeats).',
      },
    ],
  },

  {
    slug: 'nyxoperateur-best-of',
    title: 'Nyxopérateur, *le Best Of*',
    creator: 'Nyxopérateur',
    subtitle: 'Live du 27 novembre 2026, sur la map Fortnite NainSpeed',
    categories: ['gaming', 'long-format'],
    editType: 'Best Of de live',
    platform: 'YouTube',
    date: '2026-11',
    duration: '10:07',
    compression: { raw: '1 h 11', final: '10 min 07', rawSeconds: 4260, finalSeconds: 607 },
    description:
      'Un live Fortnite d’1 h 11, molette cassée, à chasser le record du monde d’une map. Il en reste 10 min 07, en 1080p à 60 images par seconde.',
    context: [
      'Nyxopérateur est éditeur Fortnite : il enchaîne les « edits » le plus vite possible sur des maps chronométrées. Le 27 novembre, la molette de sa souris le lâche en plein live. Il passe sur la NainSpeed, une map sans reset, et tente le record du monde, 08:42 (sur le panneau de fin, plus le temps est haut, mieux c’est).',
      'Le Best Of garde l’écran du live tel quel, au pixel près, avec sa webcam dans le coin, comme ses propres vidéos. L’accroche part de la fin : la run où il a 1,17 s d’avance sur le record du monde, puis « une heure plus tôt ». Ses deux meilleures runs passent en entier, sans coupe, pour qu’on sente la vraie vitesse.',
    ],
    poster: nsBestOf,
    featured: true,
    channels: channels.nyxo,
    note: nainspeedNote,
    /* Chiffres du compte rendu du montage (NYX_BEST_OF_LIVE_27NOV/COMPTE_RENDU.md, version V3). */
    facts: [
      { value: '1 h 11', label: 'de live' },
      { value: '10:07', label: 'de Best Of' },
      { value: '2', label: 'runs en entier, sans coupe' },
      { value: '60', label: 'images par seconde' },
    ],
    work: [
      {
        type: 'selection',
        detail: 'Un live d’1 h 11 ramené à 10 min 07 : sur 18 runs, les réactions qui comptent et les deux meilleures en entier.',
      },
      {
        type: 'structure',
        detail: 'L’accroche montre la fin : 1,17 s d’avance sur le record du monde, « Frère mais ça a tout niqué », puis « une heure plus tôt ».',
      },
      { type: 'nettoyage', detail: 'Les explications réservées à sa communauté et les runs qui se ressemblent sont retirées.' },
      {
        type: 'rythme',
        detail: 'Chaque coupe tombe dans un silence de sa voix, mesuré sur la voix isolée : son clavier s’entend en permanence dans le micro.',
      },
      {
        label: 'Image au pixel près, à 60 i/s',
        track: 'V1',
        detail: 'L’écran du live tel quel, sans zoom ni agrandissement, à 60 images par seconde comme le live : rien ne floute le jeu.',
      },
      {
        type: 'textes',
        detail: 'De petits textes tapés lettre à lettre, dans une police proche du HUD de Fortnite, pour suivre sans connaître la map : « le WR, c’est 08:42 (plus le temps est haut, mieux c’est) ».',
      },
      { type: 'sousTitres', detail: 'Six répliques sous-titrées, en blanc.' },
      {
        type: 'musique',
        detail: 'De la phonk sur quatre moments seulement (l’accroche, la meilleure run, la run one bind, la run en avance sur le record), un lofi calme pour finir. Mix à −14 LUFS, la norme YouTube.',
      },
    ],
    videos: [
      {
        file: `${MEDIA}/nainspeed-best-of-1080p60.mp4`,
        codec: AV1,
        fps: 60,
        fileLight: `${MEDIA}/nainspeed-best-of-720p60.mp4`,
        preview: '/videos/nainspeed-best-of-preview.mp4',
        poster: nsBestOf,
        title: 'Nyxopérateur, le Best Of',
        duration: '10:07',
        description: 'De la souris qui boude au 08:40, meilleur temps du live, jusqu’à la run triste de la fin.',
        /* Chapitres de DESCRIPTION_YOUTUBE.txt (V3). */
        chapters: [
          { time: '0:00', seconds: 0, label: '1 seconde d’avance sur le WR' },
          { time: '0:23', seconds: 23, label: 'La souris boude' },
          { time: '1:39', seconds: 99, label: 'Go World Record' },
          { time: '3:29', seconds: 209, label: 'La run ASMR' },
          { time: '4:19', seconds: 259, label: '08:40, meilleur temps du live' },
          { time: '6:28', seconds: 388, label: 'Le record one bind' },
          { time: '7:49', seconds: 469, label: 'La run en avance sur le WR' },
          { time: '9:21', seconds: 561, label: 'La run triste' },
        ],
        credits:
          'Musiques : « Slide da Treme Melódica v2 » (DJ FNK), « Montagem Alquimia », « Montagem Uranium » (ZAYLO), « Murder Plot » (Kordhell), « Lofi Jazz Hip Hop » (VibeHorn, Pixabay).',
      },
    ],
  },

  {
    slug: 'nyxoperateur-shorts',
    title: 'Nyxopérateur, *en 9:16*',
    creator: 'Nyxopérateur',
    subtitle: 'Extraits du live du 27 novembre 2026, sur la map Fortnite NainSpeed',
    categories: ['format-court', 'gaming'],
    editType: 'Extraits verticaux',
    platform: 'TikTok, Reels, Shorts',
    format: '9:16',
    date: '2026-11',
    description:
      'Trois extraits verticaux du même live, à 60 images par seconde : les deux souris buggées, la run ASMR, le record one bind.',
    context: [
      'Ici, la performance passe en premier : le jeu au pixel près dans un carré au centre, sa webcam au-dessus, un fond flou du jeu derrière, proche du format de ses propres shorts. Le jeu passe à vitesse réelle, jamais accéléré : c’est un speedrun.',
      'Chaque extrait tient seul, sans intro : une galère, un gag, un défi lancé par le chat. Les coupes tombent sur les kicks de la phonk, qui se tait net avant la chute.',
    ],
    poster: nsSouris,
    channels: channels.nyxo,
    note: nainspeedNote,
    /* Chiffres du dossier de montage (short_montage/live_nyx_27nov/LISEZMOI.md, version V2). */
    facts: [
      { value: '3', label: 'extraits verticaux' },
      { value: '0:39 à 0:53', label: 'par extrait' },
      { value: '60', label: 'images par seconde' },
    ],
    work: [
      { type: 'selection', detail: 'Les passages qui tiennent seuls, sans avoir vu le live : une galère, un gag, un défi du chat.' },
      { type: 'rythme', detail: 'Les coupes tombent sur les kicks de la phonk (grille mesurée sur la basse : 139,7 et 150 BPM).' },
      {
        label: 'Mise en page verticale',
        track: 'V2',
        detail: 'Le jeu au pixel près en carré 1080 × 1080, la webcam agrandie au-dessus, un fond flou du jeu derrière.',
      },
      { type: 'habillage', detail: '« RUN ASMR » pendant la run ; la question du chat recopiée mot pour mot dans une carte.' },
      { type: 'sousTitres', detail: 'Blancs, trois mots au plus, sur l’accroche et la chute seulement.' },
      {
        type: 'musique',
        detail: 'Une phonk par extrait, forte pendant le jeu, 18 à 20 dB sous sa voix quand il parle, coupée net avant la chute. Le jeu et le clavier restent audibles dessous.',
      },
    ],
    videos: [
      {
        file: `${MEDIA}/nainspeed-short-souris-1080p60.mp4`,
        codec: AV1,
        fps: 60,
        fileLight: `${MEDIA}/nainspeed-short-souris-720p60.mp4`,
        preview: '/videos/plan-ns-short-souris.mp4',
        poster: nsSouris,
        title: 'Deux souris buggées, et le meilleur temps du live',
        duration: '0:40',
        description: '« J’ai deux souris, deux souris buggées, c’est génial. » Il joue quand même, et sort un 08:40.',
        credits: 'Musique : « Slide da Treme Melódica v2 » (DJ FNK).',
      },
      {
        file: `${MEDIA}/nainspeed-short-asmr-1080p60.mp4`,
        codec: AV1,
        fps: 60,
        fileLight: `${MEDIA}/nainspeed-short-asmr-720p60.mp4`,
        preview: '/videos/plan-ns-short-asmr.mp4',
        poster: nsAsmr,
        title: 'La run ASMR la plus courte de l’histoire',
        duration: '0:39',
        description: 'Le micro collé au clavier pour une « run ASMR »… qui tombe au bout de 13 secondes.',
        credits: 'Musique : « Montagem Xonada » (MXZI).',
      },
      {
        file: `${MEDIA}/nainspeed-short-one-bind-1080p60.mp4`,
        codec: AV1,
        fps: 60,
        fileLight: `${MEDIA}/nainspeed-short-one-bind-720p60.mp4`,
        preview: '/videos/plan-ns-short-one-bind.mp4',
        poster: nsOneBind,
        title: 'Le chat demande mon record one bind',
        duration: '0:53',
        description: 'Il le tente en direct (08:20), puis enchaîne les sols au spam : « j’en ai fait combien ? »',
        credits: 'Musique : « Funk Estranho » (Alxike).',
      },
    ],
  },

  /* ── NOUVEAU PROJET : copiez ce bloc, décommentez-le et remplissez-le ──
  {
    slug: 'ma-video',                       // adresse de la page : /portfolio/ma-video
    title: 'Titre de la vidéo',
    creator: 'Nom du créateur ou du client',
    categories: ['gaming'],                 // une ou plusieurs clés de `categories` (la première = principale)
    editType: 'Montage YouTube',            // type de montage
    description: 'Une ou deux phrases sur le contexte de la vidéo.',
    poster: maMiniature,                    // import maMiniature from '../assets/portfolio/ma-miniature.jpg';
    duration: '12:30',
    date: '2026-12',                        // date de publication (facultatif)
    videos: [
      { file: '/videos/ma-video.mp4', preview: '/videos/ma-video-preview.mp4' },
      // ou une vidéo YouTube publique :  { url: 'https://www.youtube.com/watch?v=XXXXXXXXXXX' }
    ],
    work: [                                 // uniquement ce que vous avez fait sur cette vidéo
      { type: 'selection', detail: 'Ce que vous avez fait, en une phrase.' },
      { type: 'sousTitres' },
    ],
    // featured: true,                      // pour l'afficher aussi sur la page d'accueil
  },
  ── */
];

/**
 * ── 5. BEHIND THE EDIT ───────────────────────────────────────
 * La page des coulisses (/portfolio/behind-the-edit) : montage dans Premiere Pro.
 * Tout vient de src/data/coulisses.ts (vidéos, chapitres, crédit musique) : modifiez-le là-bas.
 * Si `videos` est vidé, la page disparaît et `teaser` s'affiche à la place, sans faux contenu.
 */
export const behindTheEdit: ProjectEntry & { teaser: string } = {
  slug: 'behind-the-edit',
  title: 'Behind *the Edit*',
  subtitle: 'Golden Boy et Marty, montés dans Premiere Pro',
  editType: 'Coulisses du montage',
  teaser: 'Une vidéo est en préparation : les coulisses d’un montage, de l’analyse des rushs à la livraison.',
  description:
    '34 secondes dans Premiere Pro : un passage du live de Golden Boy coupé et recadré, puis un short de Marty avec son titre. Deux passes rejouées en accéléré, un curseur par panneau.',
  poster: coulisses.poster,
  duration: '0:34',
  videos: [
    {
      file: coulisses.file,
      fileLight: coulisses.fileLight,
      poster: coulisses.poster,
      title: coulisses.title,
      playLabel: 'Regarder avec le son',
      duration: '0:34',
      chapters: coulisses.chapters.map((c) => ({ time: `0:${String(Math.floor(c.start)).padStart(2, '0')}`, seconds: c.start, label: c.label })),
      credits: coulisses.credits,
    },
  ],
  tools: ['Premiere Pro', 'Blender'],
  process: coulisses.chapters.filter((c) => c.num).map((c) => ({ title: c.label, text: c.text })),
};
