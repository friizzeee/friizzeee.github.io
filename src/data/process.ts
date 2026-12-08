/**
 * ─────────────────────────────────────────────────────────────
 *  ÉTAPES D'UNE COLLABORATION
 *  `steps`       : la frise « Processus » de la page d'accueil.
 *  `orderSteps`  : le déroulé détaillé d'une commande (page Contact).
 * ─────────────────────────────────────────────────────────────
 */

export interface Step {
  title: string;
  text: string;
  /** Petite étiquette affichée sur l’étape (facultatif). */
  note?: string;
}

export const steps: Step[] = [
  {
    title: 'Contact',
    text: 'Vous me contactez sur Discord avec quelques mots sur votre projet.',
  },
  {
    title: 'Discussion',
    text: 'On définit ensemble le projet et vos attentes : style, références, délai et tarif.',
  },
  {
    title: 'Réalisation',
    text: 'Je réalise le montage en suivant vos indications : rythme, style, textes, musique.',
  },
  {
    title: 'Livraison',
    text: 'Vous recevez la vidéo finale, prête à être publiée.',
  },
  {
    title: 'Paiement',
    text: 'Une fois le montage livré, vous réglez la prestation via l’offre Apa convenue.',
    note: 'Après livraison',
  },
];

export const orderSteps: Step[] = [
  {
    title: 'Premier message sur Discord',
    text: 'Le type de vidéo, la durée des rushs, la plateforme.',
  },
  {
    title: 'Discussion et tarif',
    text: 'Le style, les références, le délai et l’offre.',
  },
  {
    title: 'Réalisation',
    text: 'Je monte la vidéo comme convenu.',
  },
  {
    title: 'Livraison',
    text: 'La vidéo finale, prête à publier.',
  },
  {
    title: 'Paiement via Apa',
    text: 'Une fois la vidéo reçue, avec l’offre convenue.',
    note: 'Après livraison',
  },
];

/** Modèle de brief que le visiteur peut copier puis coller sur Discord. */
export const briefTemplate = `Bonjour ! J'ai un projet de montage :
• Plateforme : (YouTube / TikTok / Reels / autre)
• Type de vidéo :
• Durée des rushs :
• Durée finale souhaitée :
• Références / style :
• Délai : `;
