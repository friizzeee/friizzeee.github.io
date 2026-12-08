/**
 * Les coulisses : la vidéo « Montage dans Premiere Pro » (page /portfolio/behind-the-edit et accueil,
 * voir src/data/portfolio.ts) et ses chapitres ; plus bas, la carte du vrai profil Discord (À propos, Contact).
 * Fabrication, et ce qui est réel ou recomposé : coulisses/premiere/COMPTE_RENDU.md.
 */
import miniature from '../assets/coulisses/premiere-miniature.jpg';
import fin from '../assets/coulisses/premiere-fin.jpg';
import avatar from '../assets/coulisses/discord-avatar.png';
import tagBadge from '../assets/coulisses/discord-tag-fibo.png';

export const coulisses = {
  /** Version 1080p et version allégée 720p de coulisses/claude-montage-premiere-16x9.mp4 (08/12/2026). */
  file: '/videos/coulisses-premiere.mp4',
  fileLight: '/videos/coulisses-premiere-720p.mp4',
  /** Miniature : l'image fournie par l'utilisateur (nether/imageimage, recadrée en 16:9) ; carton de fin : 33 s. */
  poster: miniature,
  endFrame: fin,
  duration: 33.8,
  title: 'Coulisses : montage dans Premiere Pro',
  /** Licence CC BY 4.0 : le crédit doit rester affiché sous la vidéo. */
  credits: 'Musique : « Realizer », Kevin MacLeod (incompetech.com), licence CC BY 4.0.',
  /** Début de chaque partie, en secondes (grille de coupe de coulisses/premiere/scripts/edl.py). `led` = couleur des LED du décor. */
  chapters: [
    {
      start: 0,
      num: '01',
      label: 'Golden Boy',
      led: '#ffd43b',
      text: 'Le live de 3 h 10 dans le moniteur Source : points d’entrée et de sortie, insertion, deux coupes à la lame, une phrase retirée, recadrage à 115 % pour cacher la coupe, puis la lecture.',
    },
    {
      start: 14.69,
      num: '02',
      label: 'Marty',
      led: '#ffd43b',
      text: 'Un short 9:16 : le plan inséré, recadré sur Marty, le titre « 55 000 DOLLARS ? » tapé, mis en gras et centré, puis la lecture.',
    },
    {
      start: 30.88,
      num: '',
      label: 'Fin',
      led: '#ffd43b',
      text: 'Trois heures de live. Treize minutes de best-of.',
    },
  ],
} as const;

/**
 * Profil Discord, recopié du profil réel (relevé le 20/11/2026 sur discord.com/users/1570838778132693044).
 * Le lien et le pseudo viennent de src/config/site.ts.
 */
export const discordProfile = {
  avatar,
  /** Nom affiché : une seule lettre gothique (U+1D56F). */
  displayName: '𝕯',
  displayNameSpoken: 'D',
  tag: 'FIBO',
  tagBadge,
  /** Bio telle qu'affichée par Discord : tout en gras italique, deux passages soulignés. */
  bio: [
    { text: '"\'--' },
    { text: 'Monter\'"', underline: true },
    { text: '--"\'\'"\'--' },
    { text: 'Finance and trading\'"', underline: true },
    { text: '--"\'\'' },
  ],
} as const;
