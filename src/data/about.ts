/**
 * ─────────────────────────────────────────────────────────────
 *  SECTION « À PROPOS »
 *  Chaque paragraphe peut avoir une image, posée à côté du texte
 *  (en dessous sur téléphone) ; les images changent de côté d'un
 *  bloc à l'autre. Images : src/assets/about/, des objets sur fond
 *  transparent, rendus par tools/about/render_about.py (Blender).
 * ─────────────────────────────────────────────────────────────
 */
import type { ImageMetadata } from 'astro';
import telephone from '../assets/about/short-telephone.png';
import bougies from '../assets/about/trading-bougies.png';
import pieces from '../assets/about/pieces-crypto.png';

export const about: {
  title: [string, string];
  paragraphs: { text: string; image?: ImageMetadata; alt?: string }[];
  interests: string[];
  note: string;
} = {
  /** Titre en deux parties : la seconde passe en italique serif. */
  title: ['Un monteur qui parle', 'votre langage.'],

  paragraphs: [
    {
      text: 'Derrière nether, il y a un monteur : moi. C’est moi qui vous réponds sur Discord, et moi qui monte votre vidéo. Mon terrain de jeu préféré : les vidéos courtes (shorts, TikTok, Reels), où chaque seconde doit donner envie de regarder la suivante.',
      /** Un téléphone qui lit un vrai short monté par nether (marty-short-buffett). */
      image: telephone,
      alt: 'Un téléphone qui lit un short monté par nether : « Pourquoi Buffett n’a jamais acheté de Bitcoin ? »',
    },
    {
      text: 'À côté du montage, je trade, et je suis rentable. L’argent que me rapportent vos vidéos part sur mon compte de trading. Quand vous me confiez une vidéo sur la finance ou la crypto, je connais donc le vocabulaire. Je sais aussi quoi garder à l’écran : le graphique, le prix d’entrée, le moment où le trade se retourne.',
      /** Décoratif (alt vide) : des bougies stylisées, pas les données d'un vrai compte. */
      image: bougies,
      alt: '',
    },
    {
      text: 'La tech, l’IA et la crypto m’intéressent autant que le trading. C’est pour ça que je ne prends que des paiements en crypto : USDT, USDC, BTC, ETH ou SOL, sur Apa.',
      /** Décoratif (alt vide) : trois pièces ₿, Ξ et ₮. */
      image: pieces,
      alt: '',
    },
  ],

  interests: ['Cryptomonnaies', 'Marchés financiers', 'Nouvelles technologies', 'Économie numérique', 'Création de contenu'],

  note: 'Mon trading reste personnel : je ne donne aucun conseil en investissement.',
};
