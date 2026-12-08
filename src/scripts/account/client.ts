/**
 * Le client Supabase, chargé à la demande (import dynamique) : il ne pèse rien sur les autres pages.
 * Flux « implicit » : au retour du lien e-mail, la session arrive dans l'adresse et le client
 * la range sous SESSION_KEY.
 */
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { account } from '../../config/account';
import { SESSION_KEY } from './session';

let client: SupabaseClient | null = null;

export function supabase(): SupabaseClient {
  client ??= createClient(account.url, account.publicKey, {
    auth: {
      flowType: 'implicit',
      storageKey: SESSION_KEY,
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
    },
  });
  return client;
}
