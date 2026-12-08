/**
 * ─────────────────────────────────────────────────────────────
 *  MA MÉTHODE DE MONTAGE : les six étapes que l'espace client et /admin suivent pour chaque commande
 *  (la section « Du rush au master » a été retirée de l'accueil le 08/12/2026)
 *  Six étapes. Chacune a un texte général (`text`), ce qu'elle a donné sur
 *  un vrai montage (`example`, le Best Of de Marty) et ses chiffres mesurés (`fact`).
 *  Gardez l'ordre des six étapes : l'espace client suit chaque commande sur elles.
 *
 *  À ne pas confondre avec src/data/process.ts : le déroulé d'une commande
 *  (contact, discussion, livraison, paiement).
 * ─────────────────────────────────────────────────────────────
 */

export interface MethodStep {
  title: string;
  /** Libellé court, dans la frise des commandes de l'espace client. */
  short: string;
  text: string;
  example: string;
  /** Les chiffres mesurés de l'étape sur le Best Of de Marty (affichés en petits caractères). */
  fact: string;
}

export const method: {
  title: string;
  lead: string;
  /** Sous les étapes, quand l'espace client est branché (src/config/account.ts). */
  account: string;
  steps: MethodStep[];
} = {
  title: 'Du rush au master.',

  lead: 'Sur un vrai montage : les 7 heures de lives de Marty devenues un Best Of de 18 minutes.',

  account: 'Votre espace client montre à quelle étape en est votre commande.',

  steps: [
    {
      title: 'Analyse des rushs',
      short: 'Analyse',
      text: 'Je récupère les vidéos originales et j’analyse leur contenu pour comprendre le contexte, le style et les moments intéressants.',
      example: 'Quatre lives de Marty, 7 h 07 en tout, en 1920 × 1080 à 60 images par seconde : ses graphiques, sa webcam et sa voix. Tout est retranscrit avant de choisir.',
      fact: '4 lives · 1920 × 1080 · 60 i/s · graphiques, webcam et voix',
    },
    {
      title: 'Sélection des meilleurs passages',
      short: 'Sélection',
      text: 'Je sélectionne les passages pertinents, supprime les longueurs et construis une structure cohérente.',
      example: 'Le hack de Binance, la chasse aux liquidations, le 4 novembre à 15h48, le crash de la TradFi : les moments forts des quatre lives. Il reste 18 min 15.',
      fact: '7 h 07 → 18 min 15 · 6 h 49 coupées',
    },
    {
      title: 'Montage et rythme',
      short: 'Montage',
      text: 'Je travaille le rythme, les coupes, les zooms et la structure, pour que chaque minute donne envie de regarder la suivante.',
      example: '248 plans et cartons en 8 chapitres. Chaque coupe tombe sur un silence de sa voix, avec un peu d’air avant et après : les phrases restent entières.',
      fact: '248 plans et cartons · 8 chapitres',
    },
    {
      title: 'Sound design',
      short: 'Sound design',
      text: 'Effets sonores, musique et mixage : le son raconte autant que l’image, surtout quand il n’y a pas de voix.',
      example: '45 effets sonores posés sur l’action. Un morceau par chapitre, gardé 23 LU sous la voix pour qu’on la comprenne toujours : voici la vraie courbe du mix.',
      fact: '−14,1 LUFS intégrés · 8 morceaux · 45 effets',
    },
    {
      title: 'Transitions et effets visuels',
      short: 'Effets',
      text: 'Transitions, textes, ralentis et effets, seulement là où ils servent l’histoire.',
      example: '38 pop-ups : les logos des entreprises citées, de petits schémas et quatre memes. Un carton ouvre chaque chapitre, et 139 phrases s’affichent une par une, au rythme de la voix.',
      fact: '38 pop-ups · 139 phrases sous-titrées · 8 cartons',
    },
    {
      title: 'Finitions et livraison',
      short: 'Finitions',
      text: 'Je vérifie le résultat, les enchaînements, le son et la qualité générale, puis je livre le montage final.',
      example: 'Mix mesuré à −14,1 LUFS (YouTube vise −14), crêtes à −1 dBTP, export en 1920 × 1080 à 60 images par seconde : un fichier complet et trois parties.',
      fact: '1920 × 1080 · 60 i/s · −14,1 LUFS · 3 parties',
    },
  ],
};
