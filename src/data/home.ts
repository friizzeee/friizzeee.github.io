/**
 * ─────────────────────────────────────────────────────────────
 *  TEXTES DE L'ACCUEIL
 *  Le titre, puis une phrase (`lede`) pour chaque réalisation montrée : une seule, le reste est sur la
 *  fiche du projet. Vidéos, durées, affiches et liens viennent de src/data/portfolio.ts
 *  (la clé = le slug du projet) : un projet sans texte ici s'affiche avec sa description.
 * ─────────────────────────────────────────────────────────────
 */

export const hero = {
  /**
   * Le titre raconte la paire montrée juste dessous : le live de Golden Boy (3 h 10) devenu un best-of de 13 min 48.
   * Si vous changez les vidéos du premier écran, changez aussi ces chiffres.
   */
  title: 'Trois heures de live.',
  /** Seconde ligne du titre. */
  titleEnd: 'Treize minutes de best-of.',
  lede: 'Je monte vos lives en best-of YouTube, et en shorts pour TikTok et Reels.',
  /** Le best-of et le short tirés du même live, côte à côte (boucles muettes). */
  wide: { slug: 'golden-boy-best-of', loop: '/videos/plan-golden-boy.mp4', caption: 'Golden Boy, le Best Of' },
  tall: { slug: 'golden-boy-shorts', caption: 'Le même live, en short' },
};

/** Ce qui reste des lives : durées relevées sur les sources (src/data/portfolio.ts, champ `compression`). */
export const keep = {
  title: 'Ce qui reste',
  titleEnd: 'de vos lives',
  intro: 'La barre pâle, c’est le live. Le trait jaune, ce qui reste à l’écran.',
  /** Ce qui a été monté, par projet (slug). */
  sources: {
    'marty-best-of': '4 lives de crypto et de trading',
    'golden-boy-best-of': '1 live de clashs',
    'nyxoperateur-best-of': '1 live Fortnite',
  } as Record<string, string>,
};

export const contact = {
  title: 'Le tournage, c’est vous.',
  titleEnd: 'Après « coupez », c’est moi.',
  lede: 'Expliquez-moi votre projet sur Discord.',
  note: 'Un message privé suffit, sur Discord ou par e-mail. Le délai et le tarif sont confirmés avant de démarrer, et vous ne payez qu’après la livraison.',
};

export const montage = {
  title: 'Les best-of',
  titleEnd: 'pour YouTube',
  intro: 'Des heures de live, une vidéo de 10 minutes et plus : une accroche, des chapitres, une fin.',
};

export const clipping = {
  title: 'Les shorts',
  titleEnd: 'pour TikTok et Reels',
  intro: 'Des extraits qui se comprennent sans avoir vu le live.',
};

export const entries: Record<string, { lede: string }> = {
  'marty-best-of': {
    lede: 'Chaque coupe tombe sur un silence de sa voix : 139 phrases sous-titrées, 38 pop-ups au moment où il en parle.',
  },
  'golden-boy-best-of': {
    lede: 'La manif, la pizza, les comptes de Vincent Lapierre, sa vidéo à la Pride. 14 zooms secs sur les répliques.',
  },
  'nyxoperateur-best-of': {
    lede: 'La molette cassée, à chasser le record du monde. Les deux meilleures runs passent en entier, en 1080p60.',
  },
  'marty-shorts': {
    lede: 'Des passages entiers, jamais coupés au milieu d’une phrase.',
  },
  'golden-boy-shorts': {
    lede: 'Sa vidéo en haut, sa webcam en bas, des mèmes posés sur le mot exact.',
  },
  'nyxoperateur-shorts': {
    lede: 'Le jeu au pixel près, la webcam au-dessus, les coupes sur les kicks de la phonk.',
  },
};
