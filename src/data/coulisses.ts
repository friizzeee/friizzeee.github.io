/**
 * Les coulisses : la vidéo de démonstration FilmCraft (page /portfolio/behind-the-edit, et le bureau au bout de la
 * balade de l'accueil) et ses chapitres ; plus bas, la carte du vrai profil Discord (À propos, Contact).
 */
import ouverture from '../assets/coulisses/coulisses-ouverture.jpg';
import fin from '../assets/coulisses/coulisses-fin.jpg';
import avatar from '../assets/coulisses/discord-avatar.png';
import tagBadge from '../assets/coulisses/discord-tag-fibo.png';

export const coulisses = {
  /**
   * Version 1080p (19,3 Mo) et version allégée 720p (5,8 Mo), tirées de coulisses/claude-montage-filmcraft-HORIZONTAL-V2.mp4
   * à partir de son image 500 (16,67 s, début de « 02 ROCKET LEAGUE ») : le passage Fortnite est retiré (27/11/2026).
   */
  file: '/videos/coulisses-filmcraft.mp4',
  fileLight: '/videos/coulisses-filmcraft-720p.mp4',
  /** Première image (0:00) et carton de fin (0:23), extraits de la vidéo. */
  poster: ouverture,
  endFrame: fin,
  duration: 25.4,
  title: 'Coulisses : deux montages dans FilmCraft',
  /** Licence CC BY 4.0 : le crédit doit rester affiché sous la vidéo. */
  credits: 'Musique : « Brain Dance », Kevin MacLeod (incompetech.com), licence CC BY 4.0.',
  /** Début de chaque partie, en secondes, relevé image par image. `led` = couleur des LED du décor dans la vidéo. */
  chapters: [
    {
      start: 0,
      num: '02',
      label: 'Rocket League',
      led: '#3d8bff',
      text: 'Coupe au Ctrl+K, étalonnage « Tons foncés bleu canard », vitesse à 47 %, titre « GOAL ! » et but au ralenti.',
    },
    {
      start: 9.73,
      num: '03',
      label: 'Marty',
      led: '#34c46a',
      text: 'Best-of de Marty : un live de 2 h dans le moniteur Source, points d’entrée et de sortie, sous-titres et pop-up, puis le résultat.',
    },
    {
      start: 21.43,
      num: '',
      label: 'Fin',
      led: '#e5162a',
      text: 'Raw footage in. Watch time out.',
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
