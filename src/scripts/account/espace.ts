/**
 * L'espace client (src/pages/espace.astro) : la session, les commandes du client, leur affichage, la demande d'une
 * nouvelle vidéo et la déconnexion. Les commandes sont lues dans Supabase : la base ne renvoie que celles du client
 * connecté (règles de supabase/schema.sql). Tout texte venu de la base est posé en texte, jamais en HTML.
 */
import type { SupabaseClient, User } from '@supabase/supabase-js';
import { isAccountConfigured } from '../../config/account';
import { billings, formatUsd, isApaLink, packageFor } from '../../config/payment';
import { discordHref, isDiscordConfigured } from '../../config/site';
import { method } from '../../data/method';
import { daysUntil } from '../../lib/promo-date';
import { $, $$ } from '../lib/dom';
import { SESSION_KEY, payerFromUrl } from './session';
import {
  clock,
  daysAgo,
  formatSpan,
  groupOrders,
  keptTotals,
  orderLabel,
  parseDuration,
  parseDurations,
  payFor,
  summary,
  timeline,
  type Order,
} from './orders';

type State = 'off' | 'loading' | 'out' | 'error' | 'ready';

/** Ce dont la page a besoin : Supabase en ligne, des exemples en développement (/espace?demo). */
export interface Api {
  load(): Promise<{ user: User | null; orders: Order[] }>;
  request(fields: Record<string, unknown>): Promise<void>;
  signOut(): Promise<void>;
}

/* ── Petits outils d'affichage ── */

type Child = Node | string | null | undefined | false;

function h<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  attrs: Record<string, string> | string = {},
  ...children: Child[]
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (typeof attrs === 'string') node.className = attrs;
  else for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
  for (const child of children) if (child) node.append(child);
  return node;
}

const slot = (key: string): HTMLElement | null => document.querySelector(`[data-f="${key}"]`);

function text(key: string, value: string): void {
  const el = slot(key);
  if (el) el.textContent = value;
}

function reveal(key: string, visible: boolean): void {
  const el = slot(key);
  if (el) el.hidden = !visible;
}

const srOnly = (value: string): HTMLSpanElement => h('span', 'sr-only', value);
const external: Record<string, string> = isDiscordConfigured ? { target: '_blank', rel: 'noopener noreferrer' } : {};
const FORMAT_NAME = { long: 'Vidéo longue', short: 'Vidéo courte' } as const;
const KIND = { long: 'Montage · 16:9', short: 'Clipping · 9:16' } as const;
const STATE_NAME = { done: ', terminée', now: ', en cours', next: ', à venir' } as const;

function fmtIcon(format: Order['format'], el: HTMLElement = h('span')): HTMLElement {
  el.className = 'fmt';
  el.dataset.format = format;
  el.setAttribute('role', 'img');
  el.setAttribute('aria-label', FORMAT_NAME[format]);
  return el;
}

function checkIcon(): Node | null {
  const tpl = document.querySelector<HTMLTemplateElement>('#esp-check');
  return tpl?.content.firstElementChild?.cloneNode(true) ?? null;
}

/* ── Dates : « jeudi 10 décembre », « sam. 12 déc. », l'année seulement si ce n'est pas celle-ci ── */

const toDate = (value: string): Date => new Date(/^\d{4}-\d{2}-\d{2}$/.test(value) ? `${value}T12:00:00` : value);

function day(value: string, options: Intl.DateTimeFormatOptions): string {
  const d = toDate(value);
  const year = d.getFullYear() === new Date().getFullYear() ? undefined : 'numeric';
  return new Intl.DateTimeFormat('fr-FR', { ...options, year }).format(d);
}

const longDay = (v: string): string => day(v, { weekday: 'long', day: 'numeric', month: 'long' });
const shortDay = (v: string): string => day(v, { weekday: 'short', day: 'numeric', month: 'short' });
const dayMonth = (v: string): string => day(v, { day: 'numeric', month: 'long' });
const dayShort = (v: string): string => day(v, { day: 'numeric', month: 'short' });

function today(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

/* ── Les morceaux du tableau de bord ── */

const durationsText = (o: Order): string => parseDurations(o.durations).map(clock).join(' · ');

function metaLine(o: Order): string {
  const live = parseDuration(o.live_duration);
  return [
    KIND[o.format],
    o.title && o.count > 1 && `${o.count} vidéos`,
    live > 0 && `live de ${formatSpan(live)}`,
    o.billing === 'fin-de-mois' ? 'réglé en fin de mois' : 'réglé en une fois',
  ]
    .filter(Boolean)
    .join(' · ');
}

function watchLink(o: Order): HTMLAnchorElement | null {
  if (!o.delivery_url || !/^https:\/\//.test(o.delivery_url)) return null;
  return h(
    'a',
    { class: 'lnk', href: o.delivery_url, target: '_blank', rel: 'noopener noreferrer' },
    'Revoir',
    srOnly(` : ${orderLabel(o)} (nouvel onglet)`),
  );
}

function row(o: Order, info: string, ...ends: Child[]): HTMLLIElement {
  return h('li', 'row', fmtIcon(o.format), h('div', 'what', h('b', '', orderLabel(o)), h('span', '', info)), ...ends);
}

function activeRow(o: Order): HTMLLIElement {
  const states = timeline(o);
  const now = states.indexOf('now');
  const step = method.steps[now];
  return row(
    o,
    step ? `Étape ${now + 1} sur 6 · ${step.title}` : 'Confirmée · démarrage à venir',
    h('span', { class: 'mini', 'aria-hidden': 'true' }, ...states.map((s) => h('i', `is-${s}`))),
    h('span', 'when mono', o.due_on ? shortDay(o.due_on) : 'date à confirmer'),
  );
}

function requestedRow(o: Order): HTMLLIElement {
  const ago = daysAgo(o.created_at);
  const when = ago <= 0 ? 'aujourd’hui' : ago === 1 ? 'hier' : `le ${dayMonth(o.created_at)}`;
  return row(
    o,
    `Demande envoyée ${when}. Je vous confirme le délai et le tarif avant de démarrer.`,
    h('span', 'wait mono', 'en attente'),
  );
}

function toPayRow(o: Order): HTMLLIElement {
  const offer = packageFor(o.billing, o.format);
  const pay = payFor(o, offer);
  // Défense en plus des règles de la base : seul un lien Apa devient un bouton de paiement.
  const href = pay.href && isApaLink(pay.href) ? pay.href : null;
  const info = [
    o.delivered_at ? `Livrée le ${longDay(o.delivered_at)}` : 'Livrée',
    durationsText(o),
    o.billing === 'fin-de-mois' ? 'en fin de mois' : 'en une fois',
  ]
    .filter(Boolean)
    .join(' · ');
  return row(
    o,
    info,
    h('span', 'amt', pay.amount === null ? '' : `${formatUsd(pay.amount)} $`),
    h(
      'span',
      'acts',
      watchLink(o),
      href
        ? h(
            'a',
            { class: 'btn btn--y btn--sm', href, target: '_blank', rel: 'noopener noreferrer' },
            billings[o.billing].cta,
            srOnly(` : ${orderLabel(o)}, page Apa, nouvel onglet`),
          )
        : h('a', { class: 'btn btn--sm', href: discordHref, ...external }, 'Demander le lien de paiement'),
    ),
  );
}

function doneRow(o: Order): HTMLTableRowElement {
  return h(
    'tr',
    '',
    h('td', 'mono', o.delivered_at ? dayShort(o.delivered_at) : '–'),
    h('td', '', h('span', 'c', fmtIcon(o.format), orderLabel(o))),
    h('td', 'mono h-dur', durationsText(o) || '–'),
    h('td', 'h-st', h('span', 'ok', checkIcon(), 'Réglée')),
    h('td', '', watchLink(o)),
  );
}

function renderNext(o: Order | null): void {
  const block = $('[data-block="next"]');
  if (!block) return;
  block.hidden = !o;
  if (!o) return;

  const left = o.due_on ? daysUntil(o.due_on) : null;
  text('next-title', o.due_on ? `Prochaine livraison : ${longDay(o.due_on)}` : 'Prochaine livraison');
  text('next-when', left === 0 ? 'aujourd’hui' : left === 1 ? 'demain' : `dans ${left} jours`);
  reveal('next-when', left !== null && left >= 0);
  const icon = slot('next-fmt');
  if (icon) fmtIcon(o.format, icon);
  text('next-label', orderLabel(o));
  text('next-meta', metaLine(o));

  const states = timeline(o);
  $$('.tl6 li', block).forEach((li, i) => {
    const state = states[i] ?? 'next';
    li.className = `is-${state}`;
    if (state === 'now') li.setAttribute('aria-current', 'step');
    else li.removeAttribute('aria-current');
    const sr = $('[data-step-state]', li);
    if (sr) sr.textContent = STATE_NAME[state];
  });
  const now = states.indexOf('now');
  $('.ph', block)?.style.setProperty('--p', now < 0 ? '0' : String((now + 0.75) / 6));

  const step = method.steps[now];
  text('now-title', step ? step.title : 'Commande confirmée');
  text('now-count', step ? `étape ${now + 1} sur 6` : '');
  text('now-text', step ? step.text : 'Le délai et le tarif sont fixés. Je commence par l’analyse des rushs.');
}

function renderList<T extends Node>(key: string, items: T[]): void {
  const list = $(`[data-list="${key}"]`);
  list?.replaceChildren(...items);
  const block = $(`[data-block="${key}"]`);
  if (block) block.hidden = items.length === 0;
}

function renderKept(orders: Order[]): void {
  const t = keptTotals(orders);
  reveal('keep', t.count > 0);
  reveal('keep-empty', t.count === 0);
  if (!t.count || !t.since) return;
  const pct = (t.kept / t.live) * 100;
  const rounded = Math.round(pct);
  text('keep-kept', formatSpan(t.kept));
  text('keep-tag', `${formatSpan(t.kept)} gardées · ${rounded >= 1 ? rounded : '< 1'} %`);
  text('keep-live', `${formatSpan(t.live)} de live`);
  text(
    'keep-since',
    t.count > 1
      ? `Sur vos ${t.count} vidéos livrées depuis le ${dayMonth(t.since)}.`
      : `Sur votre vidéo livrée le ${dayMonth(t.since)}.`,
  );
  const bar = slot('keep-bar');
  bar?.setAttribute('aria-label', `${formatSpan(t.kept)} gardées sur ${formatSpan(t.live)} de live`);
  bar?.querySelector('span')?.style.setProperty('width', `${Math.min(100, Math.max(pct, 0.6))}%`);
}

function renderAccount(user: User): string {
  const meta = (user.user_metadata ?? {}) as Record<string, unknown>;
  const claims = (meta.custom_claims ?? {}) as Record<string, unknown>;
  const name = String(claims.global_name || meta.full_name || '').trim();
  // Comptes créés avant le 07/12/2026 avec Discord : full_name est le pseudo ; name y ajoute « #0 », l'ancien discriminant.
  const viaDiscord = user.app_metadata?.provider === 'discord';
  const handle = viaDiscord ? String(meta.full_name || meta.name || '').replace(/#0$/, '') : '';
  const email = user.email ?? '';

  text('initial', [...(name || email || '?')][0].toUpperCase()); // par caractère, pas par moitié d'emoji ou de lettre décorative
  text('name', name || 'Mon compte');
  text('via', 'l’adresse');
  text('handle', email);
  text('acc-discord-v', handle ? `@${handle}` : '');
  reveal('acc-discord', Boolean(handle));
  text('acc-email-v', email);
  reveal('acc-email', Boolean(email));
  return name;
}

function render(user: User, orders: Order[]): void {
  const name = renderAccount(user);
  const g = groupOrders(orders);
  const live = orders.filter((o) => o.status !== 'cancelled');

  text('hello', name ? `Bonjour, ${name}.` : 'Bonjour.');
  text('summary', summary(g) || (live.length ? 'Rien en cours pour le moment.' : ''));
  $('[data-block="empty"]')?.toggleAttribute('hidden', live.length > 0);

  renderNext(g.next);
  renderList('active', g.active.map(activeRow));
  renderList('requested', g.requested.map(requestedRow));
  renderList('toPay', g.toPay.map(toPayRow));
  renderList('done', g.done.map(doneRow));
  renderKept(orders);

  const monthly = live.some((o) => o.billing === 'fin-de-mois');
  $$('[data-billing]').forEach((el) => (el.hidden = el.dataset.billing !== (monthly ? 'fin-de-mois' : 'une-fois')));
}

/* ── Le déroulé de la page ── */

function show(root: HTMLElement, state: State): void {
  root.dataset.state = state;
  $$('[data-show]', root).forEach((el) => (el.hidden = el.dataset.show !== state));
  $$('[data-order-open], [data-acct]').forEach((el) => (el.hidden = state !== 'ready'));
}

function supabaseApi(sb: SupabaseClient): Api {
  return {
    async load() {
      const { data, error } = await sb.auth.getSession();
      // Réseau coupé : une erreur ; jeton refusé ou expiré : simplement déconnecté.
      if (error?.name === 'AuthRetryableFetchError') throw error;
      if (!data.session) return { user: null, orders: [] };
      // Le compte du monteur lit toutes les commandes (/admin) : ici, seulement les siennes.
      const res = await sb
        .from('orders')
        .select('*')
        .eq('client_id', data.session.user.id)
        .order('created_at', { ascending: false });
      if (res.error) throw res.error;
      return { user: data.session.user, orders: res.data as Order[] };
    },
    async request(fields) {
      const { error } = await sb.from('orders').insert(fields);
      if (error) throw error;
    },
    async signOut() {
      await sb.auth.signOut();
    },
  };
}

function wire(root: HTMLElement, api: Api, refresh: () => Promise<void>): void {
  const dialog = $<HTMLDialogElement>('[data-order]');
  const form = $<HTMLFormElement>('[data-order-form]');
  const ok = $('[data-order-ok]');
  const msg = $('[data-order-msg]');
  const date = $<HTMLInputElement>('[data-order-date]');

  document.addEventListener('click', (e) => {
    const target = e.target as Element;
    if (target.closest('[data-order-open]') && dialog && form && ok && msg) {
      form.hidden = false;
      ok.hidden = true;
      msg.textContent = '';
      if (date) date.min = today();
      dialog.showModal();
    }
    if (target.closest('[data-signout]')) {
      void api
        .signOut()
        .catch(() => undefined)
        .finally(() => {
          localStorage.removeItem(SESSION_KEY);
          location.assign('/');
        });
    }
    if (target.closest('[data-retry]')) {
      show(root, 'loading');
      void refresh();
    }
  });

  dialog?.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close();
  });

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const button = form.querySelector<HTMLButtonElement>('button[type="submit"]');
    const notes = String(data.get('notes') ?? '').trim();
    const fields = {
      format: data.get('format') === 'short' ? 'short' : 'long',
      count: Number(data.get('count')) || 1,
      source_url: String(data.get('source_url') ?? '').trim(),
      wanted_by: data.get('wanted_by') || null,
      notes: notes || null,
    };
    if (button) button.disabled = true;
    if (msg) msg.textContent = '';
    api
      .request(fields)
      .then(() => {
        form.reset();
        form.hidden = true;
        if (ok) {
          ok.hidden = false;
          ok.focus();
        }
        void refresh();
      })
      .catch((err: { code?: string }) => {
        if (!msg) return;
        // 42501 : la règle de la base refuse une 6e demande en attente.
        msg.textContent =
          err?.code === '42501'
            ? 'Vous avez déjà 5 demandes en attente. Attendez ma réponse sur Discord avant d’en envoyer une autre.'
            : 'L’envoi n’a pas marché. Réessayez dans un instant, ou écrivez-moi sur Discord.';
      })
      .finally(() => {
        if (button) button.disabled = false;
      });
  });
}

async function start(root: HTMLElement): Promise<void> {
  const params = new URLSearchParams(location.search);
  // Retour d'un lien e-mail expiré ou déjà utilisé : le motif arrive dans l'adresse.
  const failed = new URLSearchParams(location.hash.slice(1)).has('error') || params.has('error');

  let api: Api;
  if (import.meta.env.DEV && params.has('demo')) {
    api = (await import('./demo')).demoApi();
  } else if (isAccountConfigured) {
    try {
      const { supabase } = await import('./client');
      api = supabaseApi(supabase());
    } catch {
      show(root, 'error');
      return;
    }
  } else {
    show(root, 'off');
    return;
  }

  const refresh = async (): Promise<void> => {
    try {
      const { user, orders } = await api.load();
      if (!user) {
        show(root, 'out');
        const msg = $('[data-espace-msg]');
        if (msg && failed) msg.textContent = 'La connexion n’a pas abouti. Réessayez.';
        return;
      }
      render(user, orders);
      show(root, 'ready');
    } catch {
      show(root, 'error');
    }
  };

  wire(root, api, refresh);
  await refresh();
  if (failed) {
    const clean = new URL(location.href);
    ['error', 'error_code', 'error_description'].forEach((k) => clean.searchParams.delete(k));
    clean.hash = '';
    history.replaceState(null, '', clean);
  }

  // L'offre choisie dans les tarifs : visible tout en haut, et annoncée.
  const payer = payerFromUrl();
  const block = payer ? $(`[data-payer="${payer}"]`) : null;
  if (block && root.dataset.state === 'ready') {
    block.hidden = false;
    block.focus();
  }
}

export function initEspace(): void {
  const root = $('[data-espace]');
  if (root) void start(root);
}
