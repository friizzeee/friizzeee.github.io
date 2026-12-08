/**
 * ─────────────────────────────────────────────────────────────
 *  CONFIGURATION PRINCIPALE DU SITE
 *  C'est le fichier à modifier en premier : nom, lien Discord,
 *  textes du hero, référencement.
 * ─────────────────────────────────────────────────────────────
 */

export const site = {
  /** Nom ou marque affiché partout (logo, titres, pied de page). */
  name: 'nether',

  /** Ce que vous faites, en quelques mots (balise title, SEO, JSON-LD). */
  role: 'Monteur vidéo freelance',

  /**
   * Contact Discord : le moyen de contact principal du site.
   * - url    : votre lien Discord, par ex. https://discord.com/users/123456789
   *            ou une invitation https://discord.gg/xxxxxx
   * - handle : votre pseudo Discord (facultatif). S'il est renseigné, un bouton
   *            « copier le pseudo » apparaît sur la page Contact.
   */
  discord: {
    url: 'https://discord.com/users/1570838778132693044',
    handle: 'frizze_1d',
  },

  /** Adresse e-mail de contact (affichée sur la page Contact et dans le pied de page). */
  email: 'nether.1support@gmail.com',

  /**
   * La phrase d'accroche, dans la bande claire tout en haut de chaque page.
   * `mark` est le mot surligné en jaune, comme un sous-titre ; `start` et `end` l'entourent.
   */
  hook: {
    start: 'Vous ne payez qu’',
    mark: 'après',
    end: ' avoir vu votre vidéo.',
  },

  /** Petit badge « disponible », sous les boutons du premier écran. Passez show à false pour le masquer. */
  availability: {
    show: true,
    label: 'Ouvert aux nouveaux projets',
  },

  /** Référencement et partage sur les réseaux. */
  seo: {
    title: 'nether — Monteur vidéo de lives · best-of YouTube et shorts',
    description:
      'Monteur vidéo pour streamers et YouTubeurs : best-of YouTube de 10 min et plus, shorts TikTok et Reels tirés de vos lives. Paiement après livraison.',
    ogImage: '/og.jpg',
  },
} as const;

/* ── Helpers Discord (rien à modifier ci-dessous) ─────────────── */

export const isDiscordConfigured = /^https:\/\//.test(site.discord.url);

/** Lien utilisé par tous les boutons Discord du site. */
export const discordHref = isDiscordConfigured ? site.discord.url : '#lien-discord-a-configurer';

if (!isDiscordConfigured) {
  console.warn(
    '\n[nether] ⚠️  Lien Discord non configuré : remplacez [DISCORD_LINK] dans src/config/site.ts\n',
  );
}
