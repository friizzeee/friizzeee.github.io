/**
 * ─────────────────────────────────────────────────────────────
 *  INFORMATIONS LÉGALES (mentions légales, confidentialité, CGV)
 *  À compléter AVANT de publier ces pages. Un champ laissé à `null`
 *  s'affiche sur le site en « À compléter avant publication », et le
 *  build le signale dans le terminal. Rien n'est deviné ici : seul
 *  l'hébergeur est rempli (relevé sur docs.github.com le 02/12/2026).
 *  Le détail de chaque champ est dans le rapport d'audit du 02/12/2026.
 * ─────────────────────────────────────────────────────────────
 */

import { isAccountConfigured } from './account';

type Maybe = string | null;

interface Legal {
  /** Date de mise à jour affichée en tête des pages juridiques (AAAA-MM-JJ). */
  updated: string;
  /** L'éditeur du site : c'est aussi le prestataire (CGV) et le responsable du traitement (RGPD). */
  editor: {
    /** Prénom et nom (LCEN, art. 1-1, I, 1°). */
    name: Maybe;
    /** Statut, tel qu'il figure au registre. Ex. : « Entrepreneur individuel (EI), régime de la micro-entreprise ». */
    status: Maybe;
    /** Immatriculation. Ex. : « SIREN 123 456 789, immatriculé au RNE ». */
    registration: Maybe;
    /** Adresse : domicile, ou adresse de domiciliation de l'entreprise. */
    address: Maybe;
    /** Numéro de téléphone (obligatoire pour l'éditeur d'un site professionnel). */
    phone: Maybe;
    /** « TVA non applicable, art. 293 B du CGI » (franchise en base), ou votre numéro de TVA intracommunautaire. */
    vat: Maybe;
  };
  /** Directeur de la publication : en général, l'éditeur lui-même (prénom et nom). */
  publicationDirector: Maybe;
  /** Hébergeur des deux sites GitHub Pages (friizzeee.github.io et /nether-videos/). */
  host: { name: string; address: string; phone: Maybe; url: string };
  /** Médiateur de la consommation référencé par la CECMC (obligatoire si vous vendez à des particuliers). */
  mediator: { name: Maybe; url: Maybe; address: Maybe };
  /** Durée de conservation des rushes et fichiers de travail après la livraison. Ex. : « 3 mois ». */
  filesRetention: Maybe;
  /** Services utilisés pour recevoir les rushes et livrer les vidéos. Ex. : « Discord, Google Drive ». */
  fileTransfer: Maybe;
  /**
   * Espace client : région des serveurs du projet Supabase, choisie à sa création (Project Settings → General).
   * Ex. : « Francfort (Allemagne, Union européenne) ». Demandé seulement une fois l'espace client branché.
   */
  accountRegion: Maybe;
}

export const legal: Legal = {
  updated: '2026-12-09',

  editor: {
    name: null,
    status: null,
    registration: null,
    address: null,
    phone: null,
    vat: null,
  },

  publicationDirector: null,

  host: {
    name: 'GitHub, Inc.',
    address: '88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis',
    // GitHub ne publie aucun numéro (« None available », docs.github.com, fiche RFC 2350) : à obtenir auprès de GitHub.
    phone: null,
    url: 'https://github.com',
  },

  mediator: {
    name: null,
    url: null,
    address: null,
  },

  filesRetention: null,
  fileTransfer: null,
  accountRegion: 'Paris (France, Union européenne)',
};

/* ── Garde-fou au build (rien à modifier ci-dessous) ─────────── */

const required: [string, Maybe][] = [
  ['editor.name', legal.editor.name],
  ['editor.status', legal.editor.status],
  ['editor.registration', legal.editor.registration],
  ['editor.address', legal.editor.address],
  ['editor.phone', legal.editor.phone],
  ['editor.vat', legal.editor.vat],
  ['publicationDirector', legal.publicationDirector],
  ['host.phone', legal.host.phone],
  ['mediator.name', legal.mediator.name],
  ['mediator.url', legal.mediator.url],
  ['mediator.address', legal.mediator.address],
  ['filesRetention', legal.filesRetention],
  ['fileTransfer', legal.fileTransfer],
  ...(isAccountConfigured ? ([['accountRegion', legal.accountRegion]] as [string, Maybe][]) : []),
];

/** Champs encore vides : les pages juridiques ne sont pas prêtes à être publiées tant que cette liste n'est pas vide. */
export const legalMissing = required.filter(([, v]) => !v?.trim()).map(([k]) => k);

if (legalMissing.length) {
  console.warn(
    `\n[nether] ⚠️  Pages juridiques incomplètes : ${legalMissing.length} champ(s) à remplir dans src/config/legal.ts (${legalMissing.join(', ')}).\n`,
  );
}
