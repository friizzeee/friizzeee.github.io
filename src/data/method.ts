/**
 * ─────────────────────────────────────────────────────────────
 *  MA MÉTHODE DE MONTAGE (section « Du rush au master » de l'accueil)
 *  Six étapes. Chacune a un texte général (`text`) et ce qu'elle a donné sur
 *  un vrai montage (`example`) : le Best Of de Marty, dont la bande animée à côté
 *  reprend les vrais chiffres (src/data/marty-loudness.ts pour le son).
 *  `stage` règle l'état de la bande : gardez l'ordre des six étapes.
 *
 *  À ne pas confondre avec src/data/process.ts : le déroulé d'une commande
 *  (contact, discussion, livraison, paiement).
 * ─────────────────────────────────────────────────────────────
 */

export type MethodStage = 'rush' | 'cut' | 'edit' | 'sound' | 'fx' | 'master';

export interface MethodStep {
  title: string;
  text: string;
  example: string;
  stage: MethodStage;
}

export const method: {
  title: string;
  lead: string;
  steps: MethodStep[];
} = {
  title: 'Du rush au master.',

  lead: 'Monter, ce n’est pas seulement couper. Voici les six étapes de chaque vidéo, montrées sur un vrai montage : les 7 heures de lives de Marty devenues un Best Of de 18 minutes.',

  steps: [
    {
      title: 'Analyse des rushs',
      text: 'Je récupère les vidéos originales et j’analyse leur contenu pour comprendre le contexte, le style et les moments intéressants.',
      example: 'Quatre lives de Marty, 7 h 07 en tout, en 1920 × 1080 à 60 images par seconde : ses graphiques, sa webcam et sa voix. Tout est retranscrit avant de choisir.',
      stage: 'rush',
    },
    {
      title: 'Sélection des meilleurs passages',
      text: 'Je sélectionne les passages pertinents, supprime les longueurs et construis une structure cohérente.',
      example: 'Le hack de Binance, la chasse aux liquidations, le 4 novembre à 15h48, le crash de la TradFi : les moments forts des quatre lives. Il reste 18 min 15.',
      stage: 'cut',
    },
    {
      title: 'Montage et rythme',
      text: 'Je travaille le rythme, les coupes, les zooms et la structure, pour que chaque minute donne envie de regarder la suivante.',
      example: '248 plans et cartons en 8 chapitres. Chaque coupe tombe sur un silence de sa voix, avec un peu d’air avant et après : les phrases restent entières.',
      stage: 'edit',
    },
    {
      title: 'Sound design',
      text: 'Effets sonores, musique et mixage : le son raconte autant que l’image, surtout quand il n’y a pas de voix.',
      example: '45 effets sonores posés sur l’action. Un morceau par chapitre, gardé 23 LU sous la voix pour qu’on la comprenne toujours : voici la vraie courbe du mix.',
      stage: 'sound',
    },
    {
      title: 'Transitions et effets visuels',
      text: 'Transitions, textes, ralentis et effets, seulement là où ils servent l’histoire.',
      example: '38 pop-ups : les logos des entreprises citées, de petits schémas et quatre memes. Un carton ouvre chaque chapitre, et 139 phrases s’affichent une par une, au rythme de la voix.',
      stage: 'fx',
    },
    {
      title: 'Finitions et livraison',
      text: 'Je vérifie le résultat, les enchaînements, le son et la qualité générale, puis je livre le montage final.',
      example: 'Mix mesuré à −14,1 LUFS (YouTube vise −14), crêtes à −1 dBTP, export en 1920 × 1080 à 60 images par seconde : un fichier complet et trois parties.',
      stage: 'master',
    },
  ],
};
