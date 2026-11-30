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
import goldenPart1 from '../assets/portfolio/golden-boy-best-of-partie1.jpg';
import goldenPart2 from '../assets/portfolio/golden-boy-best-of-partie2.jpg';
import goldenReconnait from '../assets/portfolio/golden-boy-short-reconnait.jpg';
import goldenChat from '../assets/portfolio/golden-boy-short-chat.jpg';
import goldenVoiture from '../assets/portfolio/golden-boy-short-voiture.jpg';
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
    subtitle: 'Extraits de « BITCOIN : le bottom du bear market à 55 000 $ ? »',
    categories: ['format-court', 'crypto-trading'],
    editType: 'Extraits verticaux',
    platform: 'TikTok, Reels, Shorts',
    format: '9:16',
    date: '2026-11',
    description:
      'Une analyse de 10 min 37 sur Bitcoin. Deux extraits verticaux de 38 et 30 secondes, qui se comprennent sans avoir vu la vidéo.',
    context: [
      'Marty publie des analyses de Bitcoin montées : le graphique en plein écran, sa webcam dans un coin. J’ai cherché dans sa vidéo de 10 min 37 les passages qui tiennent seuls : un nom connu, un chiffre, une chute.',
      'Le premier extrait garde un seul passage, de bout en bout. Le second remet trois passages de la vidéo dans l’ordre d’une histoire : la question, la menace, le plan, l’espoir. Il s’arrête sur « jackpot », juste avant une phrase qui aurait sonné comme un conseil financier.',
    ],
    poster: shortNvidia,
    channels: channels.marty,
    /* Chiffres du dossier de montage (video_bottom_55k/LISEZMOI.md et CHOIX_DES_EXTRAITS.md). */
    facts: [
      { value: '10:37', label: 'd’analyse en source' },
      { value: '2', label: 'extraits verticaux' },
      { value: '38 s · 30 s', label: 'durée des extraits' },
      { value: '1', label: 'pop-up par extrait' },
    ],
    work: [
      {
        type: 'selection',
        detail: 'Chaque passage noté sur une grille (accroche, compris sans contexte, émotion, chiffre, chute) : les deux meilleurs sont montés, trois autres restent en réserve.',
      },
      { type: 'structure', detail: 'Extrait 2 : trois passages remis dans l’ordre d’une histoire, toujours en phrases entières.' },
      { type: 'zooms', detail: 'La webcam suit les zooms que Marty fait dans sa vidéo ; un zoom lent sur son visage pour la phrase finale.' },
      { type: 'habillage', detail: 'Un seul pop-up par extrait : le logo Nvidia puis « +30 % », et « 54 000 $ ou 46 000 $ ? ».' },
      { type: 'sousTitres', detail: 'Deux séries de sous-titres par extrait : sur l’accroche et sur la chute.' },
      {
        type: 'musique',
        detail: 'Un beat par extrait, coupé juste avant les phrases clés. Mix mesuré à −14,6 et −14,9 LUFS, la voix environ 17 dB au-dessus de la musique.',
      },
    ],
    videos: [
      {
        file: '/videos/marty-short-nvidia.mp4',
        preview: '/videos/plan-short-nvidia.mp4',
        poster: shortNvidia,
        title: 'Nvidia fait +30 %… et Bitcoin ne bouge pas',
        duration: '0:38',
        description: 'Un paradoxe qu’on comprend sans rien savoir de la vidéo, et une chute : « le plus important, c’est l’analyse technique ».',
        credits: 'Musique : « Old School Hip Hop Beat - De Boom Bap Callejero » (Pixabay).',
      },
      {
        file: '/videos/marty-short-55k.mp4',
        preview: '/videos/plan-short-55k.mp4',
        poster: short55k,
        title: '55 000 $ : le bottom ou un plus gros crash ?',
        duration: '0:30',
        description: 'La question, la menace, le plan, l’espoir : trois passages remis en ordre, jusqu’à « jackpot ».',
        credits: 'Musique : « Hip Hop Instrumental » (Pixabay).',
      },
    ],
  },

  {
    slug: 'golden-boy-best-of',
    title: 'Golden Boy, *le Best Of*',
    creator: 'Golden Boy',
    subtitle: 'Live du 24 novembre 2026 · OmeTV',
    categories: ['divertissement', 'long-format'],
    editType: 'Best Of de live',
    platform: 'YouTube',
    date: '2026-11',
    duration: '14:43',
    description:
      'Une session OmeTV d’1 h 33, en plein live, condensée en un Best Of de 14 min 43 qui garde le style de sa chaîne.',
    context: [
      'Golden Boy fait des micro-trottoirs de confrontation, et des lives. Le 24 novembre, il passe 1 h 33 sur OmeTV à discuter avec des inconnus tirés au hasard. J’en ai tiré un Best Of de 14 min 43 en reprenant la grammaire de ses propres vidéos de lives : l’écran du live tel quel, des coupes sèches, quelques gros plans, ni chapitre ni carton.',
      'Le montage suit l’ordre du live, sauf l’accroche. Aucun mineur à l’image : quand un inconnu douteux passe dans la fenêtre, le plan est recadré sur Golden Boy seul. Sur le site, la vidéo est hébergée en deux parties.',
    ],
    poster: goldenPart1,
    featured: true,
    channels: channels.goldenBoy,
    /* Chiffres du compte rendu du montage (GOLDENBOY_BEST_OF_LIVE_24NOV/COMPTE_RENDU.md, version V3). */
    facts: [
      { value: '1 h 33', label: 'de session OmeTV' },
      { value: '14:43', label: 'de Best Of' },
      { value: '76', label: 'coupes, toutes dans un silence' },
      { value: '22', label: 'zooms sur les répliques' },
    ],
    work: [
      { type: 'selection', detail: 'Les meilleurs échanges d’une session d’1 h 33, dans l’ordre du live, avec l’accroche en tête.' },
      { type: 'nettoyage', detail: 'Les blancs et les passages trop risqués pour YouTube sont retirés ; aucun mineur à l’image.' },
      { type: 'rythme', detail: '76 coupes sèches, chacune posée dans un silence mesuré : les phrases restent entières.' },
      { type: 'zooms', detail: '22 zooms rapides vers le visage au moment d’une réplique, puis retour sec au plan large.' },
      {
        type: 'sousTitres',
        detail: '15 répliques sous-titrées, en blanc et en majuscules, au plus quatre mots à la fois, au fil de la parole.',
      },
      {
        type: 'musique',
        detail: 'Sur les clashs seulement : le morceau entre sur son drop juste après la réplique, joue fort sur la réaction, puis s’arrête avant la chute suivante. Mix à −14,4 LUFS.',
      },
    ],
    videos: [
      {
        file: '/videos/golden-boy-best-of-partie1.mp4',
        fileLight: '/videos/golden-boy-best-of-partie1-480p.mp4',
        preview: '/videos/golden-boy-best-of-partie1-preview.mp4',
        poster: goldenPart1,
        title: 'Golden Boy, le Best Of — partie 1',
        duration: '7:01',
        description:
          'L’accroche, la bande « facho », le faux animateur radio, un fan, McDo, puis l’inconnu « qui cherche des femmes » : le cœur de la vidéo.',
        credits:
          'Musiques : « hiphop instrumental » (Portmore, Pixabay), « Murder In My Mind » (Kordhell), « Sneaky Snitch » — Kevin MacLeod (incompetech.com), licence CC BY 4.0, « Sahara » (Hensonn), « Clair de lune » (Debussy).',
      },
      {
        file: '/videos/golden-boy-best-of-partie2.mp4',
        fileLight: '/videos/golden-boy-best-of-partie2-480p.mp4',
        preview: '/videos/golden-boy-best-of-partie2-preview.mp4',
        poster: goldenPart2,
        title: 'Golden Boy, le Best Of — partie 2',
        duration: '7:42',
        description: '« Le mec qui tape les gays », l’« influenceur » à 4 viewers, le « président », la voiture, puis le ban d’OmeTV.',
        credits:
          'Musiques : « Metamorphosis » (INTERWORLD), « Sad Violin », « Dior », instrumental (Pop Smoke, prod. 808Melo), « hiphop instrumental » (Portmore, Pixabay), « Jazzy Beat » (Kulakovka, Pixabay), « Frolic » (Luciano Michelini).',
      },
    ],
  },

  {
    slug: 'golden-boy-shorts',
    title: 'Golden Boy, *en 9:16*',
    creator: 'Golden Boy',
    subtitle: 'Extraits du live OmeTV du 24 novembre 2026',
    categories: ['format-court', 'divertissement'],
    editType: 'Extraits verticaux',
    platform: 'TikTok, Reels, Shorts',
    format: '9:16',
    date: '2026-11',
    description:
      'Trois extraits verticaux du même live : l’inconnu qui croit le reconnaître, les messages du chat, deux gars qui l’insultent depuis leur voiture.',
    context: [
      'Dans le live, j’ai cherché les passages qui tiennent seuls, sans contexte : une confrontation, une question qui met mal à l’aise, une chute. Golden Boy reste calme face à des inconnus qui s’emballent : c’est ce contraste qui fait ses vidéos.',
      'Chaque extrait commence en plein échange, sans intro. Dans celui du chat, chaque message s’affiche à l’écran avant sa réponse, pour qu’on suive sans avoir vu le live.',
    ],
    poster: goldenReconnait,
    channels: channels.goldenBoy,
    /* Chiffres du dossier de montage (short_montage/live_goldenboy_24nov/LISEZMOI.md). */
    facts: [
      { value: '3', label: 'extraits verticaux' },
      { value: '1:06 · 0:47 · 1:06', label: 'durée des extraits' },
      { value: '1', label: 'morceau par extrait' },
    ],
    work: [
      { type: 'selection', detail: 'Les passages qui tiennent seuls : une confrontation, une question du chat, une chute.' },
      { type: 'structure', detail: 'Chaque extrait s’ouvre sur la phrase la plus tendue et se ferme sèchement, sur une réplique.' },
      { type: 'habillage', detail: 'Un titre en bandeau blanc ; dans l’extrait du chat, chaque message s’affiche avant la réponse.' },
      { type: 'effets', detail: 'Fin de l’extrait du chat : sa webcam, simple vignette dans le live, agrandie par IA pour passer en plein écran.' },
      { type: 'sousTitres', detail: 'Mot à mot, en jaune et en majuscules.' },
      { type: 'musique', detail: 'Un seul morceau par extrait, bas sous la voix, coupé net juste avant chaque grosse réplique.' },
    ],
    videos: [
      {
        file: '/videos/golden-boy-short-reconnait.mp4',
        preview: '/videos/plan-gb-short-reconnait.mp4',
        poster: goldenReconnait,
        title: 'Il croit me reconnaître sur OmeTV',
        duration: '1:06',
        description: '« C’est pas toi qui vas dans la rue insulter les gays ? » L’inconnu mène l’enquête, Golden Boy reste calme.',
        credits: 'Musique : « Dreamy » (TrapoloskiBeatz).',
      },
      {
        file: '/videos/golden-boy-short-chat.mp4',
        preview: '/videos/plan-gb-short-chat.mp4',
        poster: goldenChat,
        title: 'Mon chat dit : « 99 % physique »',
        duration: '0:47',
        description: 'Il lit les messages du chat à voix haute et les recadre, un par un.',
        credits: 'Musique : « Rapture » (INTERWORLD).',
      },
      {
        file: '/videos/golden-boy-short-voiture.mp4',
        preview: '/videos/plan-gb-short-voiture.mp4',
        poster: goldenVoiture,
        title: 'Ils m’insultent depuis leur voiture',
        duration: '1:06',
        description: '« T’as mis le bonnet de ta sœur ou quoi ? », jusqu’à « 3 500 € par mois, je remplis 4 fois ton frigo ».',
        credits: 'Musique : « No Limit » (NSM Beats).',
      },
    ],
  },

  {
    slug: 'nyxoperateur-best-of',
    title: 'Nyxopérateur, *le Best Of*',
    creator: 'Nyxopérateur',
    subtitle: 'Live du 27 novembre 2026 · Fortnite, map NainSpeed',
    categories: ['gaming', 'long-format'],
    editType: 'Best Of de live',
    platform: 'YouTube',
    date: '2026-11',
    duration: '10:07',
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
    subtitle: 'Extraits du live du 27 novembre 2026 · Fortnite, map NainSpeed',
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
      { value: '0:40 · 0:39 · 0:53', label: 'durée des extraits' },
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
 * La page des coulisses (/portfolio/behind-the-edit) : le film de démonstration FilmCraft.
 * Tout vient de src/data/coulisses.ts (vidéos, chapitres, crédit musique) : modifiez-le là-bas.
 * Si `videos` est vidé, la page disparaît et `teaser` s'affiche à la place, sans faux contenu.
 */
const clock = (s: number): string => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

export const behindTheEdit: ProjectEntry & { teaser: string } = {
  slug: 'behind-the-edit',
  title: 'Behind *the Edit*',
  subtitle: 'Deux montages repris à la timeline, dans FilmCraft',
  editType: 'Coulisses du montage',
  teaser: 'Une vidéo est en préparation : les coulisses d’un montage, de l’analyse des rushs à la livraison.',
  description:
    '25 secondes dans FilmCraft : un but de Rocket League et le best-of de Marty, repris à la timeline. Coupes, étalonnage, ralenti, titres et sous-titres, puis le résultat.',
  poster: coulisses.poster,
  duration: '0:25',
  videos: [
    {
      file: coulisses.file,
      fileLight: coulisses.fileLight,
      preview: '/videos/plan-coulisses.mp4',
      poster: coulisses.poster,
      title: coulisses.title,
      playLabel: 'Regarder avec le son',
      duration: '0:25',
      chapters: coulisses.chapters.map((c) => ({ time: clock(c.start), seconds: c.start, label: c.label })),
      credits: coulisses.credits,
    },
  ],
  tools: ['FilmCraft'],
  process: coulisses.chapters.filter((c) => c.num).map((c) => ({ title: c.label, text: c.text })),
};
