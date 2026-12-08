/**
 * Session de l'espace client, sans charger Supabase : savoir si le visiteur est connecté, et où revenir après
 * la connexion. Le client Supabase complet (client.ts) n'est chargé que sur /espace ou à l'envoi d'un lien par e-mail.
 */
/** Clé où le client Supabase garde la session dans le navigateur (localStorage). */
export const SESSION_KEY = 'nether-session';

/** Une session est enregistrée dans ce navigateur (même expirée : elle se renouvelle à l'ouverture de l'espace). */
export function hasSession(): boolean {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return Boolean(raw && JSON.parse(raw)?.refresh_token);
  } catch {
    return false;
  }
}

/** Où revenir après la connexion : l'espace client, avec l'offre à régler s'il y en a une. */
export function backTo(payer?: string | null): string {
  const url = new URL('/espace', location.origin);
  if (payer) url.searchParams.set('payer', payer);
  return url.href;
}

/** Identifiant d'offre lisible dans l'adresse (?payer=courte-une-fois), sinon null. */
export function payerFromUrl(): string | null {
  const value = new URL(location.href).searchParams.get('payer');
  return value && /^[a-z0-9-]{1,40}$/.test(value) ? value : null;
}
