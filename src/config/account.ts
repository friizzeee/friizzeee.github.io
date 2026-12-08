/**
 * ─────────────────────────────────────────────────────────────
 *  ESPACE CLIENT (comptes et commandes)
 *  Les comptes et les commandes sont gardés par Supabase (offre gratuite).
 *  Collez ici l'adresse du projet et sa clé publique (Supabase → Project Settings → API Keys).
 *  Ces deux valeurs sont faites pour être publiques : ce sont les règles de la base
 *  (supabase/schema.sql) qui empêchent un client de voir les commandes d'un autre.
 *
 *  Tant que `url` ou `publicKey` est vide, le site marche comme avant : pas de bouton
 *  « Se connecter », et les boutons des tarifs ouvrent directement Apa.
 *  Mode d'emploi complet : supabase/README.md.
 * ─────────────────────────────────────────────────────────────
 */
export const account = {
  /** Adresse du projet, par ex. https://abcdefghijkl.supabase.co */
  url: 'https://shzwlhrnshqwbawsvrdk.supabase.co',
  /** Clé publique : « publishable » (sb_publishable_…) ou « anon ». Jamais la clé « secret » ni « service_role ». */
  publicKey: 'sb_publishable_g2GmbSKkeM2Ofm16DvLLSg_vQy6oC5k',
};

/* ── Helpers (rien à modifier ci-dessous) ─────────────────────── */

export const isAccountConfigured = /^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(account.url) && account.publicKey.length > 20;

/** Rôle inscrit dans une clé au format JWT (les anciennes clés « anon » et « service_role »). */
function jwtRole(key: string): string | undefined {
  try {
    const payload = key.split('.')[1] ?? '';
    return JSON.parse(atob(payload.replace(/-/g, '+').replace(/_/g, '/'))).role;
  } catch {
    return undefined;
  }
}

// Une clé secrète publiée donnerait à n'importe qui tous les droits sur la base : le build s'arrête.
if (account.publicKey.startsWith('sb_secret_') || jwtRole(account.publicKey) === 'service_role') {
  throw new Error('[nether] src/config/account.ts : cette clé est secrète. Collez la clé publique (publishable ou anon).');
}
if (account.url && !isAccountConfigured) {
  console.warn('\n[nether] ⚠️  Espace client : adresse ou clé Supabase incomplète dans src/config/account.ts. Il reste masqué.\n');
}
