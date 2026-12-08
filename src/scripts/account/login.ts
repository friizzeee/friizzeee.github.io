/**
 * Connexion à l'espace client (rien ne se passe tant que src/config/account.ts n'est pas rempli) :
 *  - « Se connecter » (en haut de page, méthode, tarifs, contact) devient « Mon espace » quand une session existe ;
 *  - un bouton de paiement (data-pay) demande d'abord de se connecter, puis mène à l'offre dans l'espace client ;
 *  - la fenêtre de connexion et les panneaux de /connexion et /espace : un lien de connexion par e-mail.
 * C'est une étape du parcours, pas un verrou : les liens Apa eux-mêmes restent publics.
 */
import { isAccountConfigured } from '../../config/account';
import { $, $$, listen, type Cleanup } from '../lib/dom';
import { backTo, hasSession, payerFromUrl } from './session';

/** Prépare un panneau de connexion : le texte selon la raison, et l'offre à régler pour le retour du lien. */
export function preparePanel(panel: Element, payer: string | null): void {
  const mode = payer ? 'pay' : 'espace';
  panel.querySelectorAll<HTMLElement>('[data-for]').forEach((el) => (el.hidden = el.dataset.for !== mode));
  const form = panel.querySelector<HTMLFormElement>('[data-login-mail]');
  if (form) form.dataset.loginPayer = payer ?? '';
}

async function sendLink(form: HTMLFormElement): Promise<void> {
  const input = form.querySelector<HTMLInputElement>('input[type="email"]');
  const msg = form.querySelector<HTMLElement>('[data-login-msg]');
  const button = form.querySelector<HTMLButtonElement>('button[type="submit"]');
  if (!input || !msg || !button) return;
  const email = input.value.trim();
  if (!input.checkValidity() || !email) {
    msg.textContent = 'Saisissez une adresse e-mail valide.';
    input.focus();
    return;
  }
  button.disabled = true;
  msg.textContent = 'Envoi…';
  try {
    const { supabase } = await import('./client');
    const { error } = await supabase().auth.signInWithOtp({
      email,
      options: { emailRedirectTo: backTo(form.dataset.loginPayer || null) },
    });
    msg.textContent = !error
      ? `Lien envoyé à ${email}. Ouvrez-le sur cet appareil ; s’il n’arrive pas, regardez dans les indésirables.`
      : error.code === 'over_email_send_rate_limit'
        ? 'Trop de liens envoyés cette heure-ci. Réessayez plus tard, ou écrivez-moi sur Discord.'
        : 'L’envoi n’a pas marché. Réessayez dans une minute, ou écrivez-moi sur Discord.';
  } catch {
    msg.textContent = 'Connexion impossible pour le moment. Réessayez dans une minute, ou écrivez-moi sur Discord.';
  } finally {
    button.disabled = false;
  }
}

export function initAccount(): Cleanup {
  if (!isAccountConfigured) return () => {};
  const cleanups: Cleanup[] = [];
  const signedIn = hasSession();

  // Déjà connecté : la page de connexion mène directement à l'espace.
  if (signedIn && location.pathname.replace(/\/$/, '') === '/connexion') {
    location.replace(backTo(payerFromUrl()));
    return () => {};
  }

  if (signedIn) {
    $$<HTMLAnchorElement>('[data-account]').forEach((a) => {
      a.href = '/espace';
      const label = $('[data-account-label]', a);
      if (label) label.textContent = 'Mon espace';
    });
  }

  // Panneaux posés dans la page (/connexion, /espace déconnecté).
  $$('[data-login-panel]').forEach((panel) => {
    if (!panel.closest('dialog')) preparePanel(panel, payerFromUrl());
  });

  const dialog = $<HTMLDialogElement>('[data-login-dialog]');
  const open = (payer: string | null): void => {
    const panel = dialog && $('[data-login-panel]', dialog);
    if (!dialog || !panel) {
      location.href = payer ? `/connexion?payer=${payer}` : '/connexion';
      return;
    }
    preparePanel(panel, payer);
    dialog.showModal();
    $<HTMLInputElement>('input[type="email"]', dialog)?.focus();
  };

  cleanups.push(
    listen(document, 'click', (e) => {
      const event = e as MouseEvent;
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) return;
      const target = event.target as Element;
      const pay = target.closest<HTMLElement>('[data-pay]');
      if (pay) {
        event.preventDefault();
        if (hasSession()) location.href = backTo(pay.dataset.pay);
        else open(pay.dataset.pay ?? null);
        return;
      }
      if (target.closest('[data-account]') && !hasSession()) {
        event.preventDefault();
        open(null);
      }
    }),
    listen(document, 'submit', (e) => {
      const form = (e.target as Element).closest<HTMLFormElement>('[data-login-mail]');
      if (!form) return;
      e.preventDefault();
      void sendLink(form);
    }),
  );
  // Un clic à côté de la fenêtre la ferme.
  if (dialog) cleanups.push(listen(dialog, 'click', (e) => e.target === dialog && dialog.close()));

  return () => cleanups.forEach((fn) => fn());
}
