/**
 * Commandes de l'espace client : lecture des durées saisies dans Supabase, tri par état, totaux.
 * Rien ici ne touche au navigateur : testé par orders.test.ts (node --test src/scripts/account/orders.test.ts).
 * Les colonnes sont décrites dans supabase/schema.sql.
 */

export type OrderStatus = 'requested' | 'confirmed' | 'in_progress' | 'delivered' | 'paid' | 'cancelled';

export interface Order {
  id: number;
  created_at: string;
  format: 'long' | 'short';
  title: string | null;
  count: number;
  source_url: string;
  wanted_by: string | null;
  notes: string | null;
  status: OrderStatus;
  /** Étape en cours, de 0 à 5 (les six étapes de src/data/method.ts). */
  step: number;
  billing: 'une-fois' | 'fin-de-mois';
  due_on: string | null;
  delivered_at: string | null;
  delivery_url: string | null;
  paid_at: string | null;
  /** Durée des sources, telle que saisie : « 3 h 40 », « 1:12:30 »… */
  live_duration: string | null;
  /** Durée des vidéos livrées : « 13:52 », ou « 0:41, 0:58, 1:12 » pour plusieurs shorts. */
  durations: string | null;
  /** Montant à régler, en dollars (celui de la page Apa). */
  price_usd: number | null;
  /** Lien Apa propre à la commande, quand le montant n'est pas celui d'une offre (plusieurs vidéos, prix convenu…). */
  pay_url: string | null;
}

const HUMAN = /^(?:(\d+)\s*h)?\s*(?:(\d+)\s*(?:min|mn|m)?)?\s*(?:(\d+)\s*s)?$/;

/** « 3 h 40 », « 3h40 », « 45 min », « 7 h 07 min 46 s », « 1:12:30 », « 13:52 » → secondes (0 si illisible). */
export function parseDuration(text: string | null | undefined): number {
  const t = (text ?? '').trim().toLowerCase();
  if (!t) return 0;
  if (/^\d+(:\d{1,2}){1,2}$/.test(t)) return t.split(':').reduce((total, part) => total * 60 + Number(part), 0);
  const m = HUMAN.exec(t);
  if (!m || (!m[1] && !m[2] && !m[3])) return 0;
  return Number(m[1] ?? 0) * 3600 + Number(m[2] ?? 0) * 60 + Number(m[3] ?? 0);
}

/** « 0:41, 0:58 et 1:12 » → [41, 58, 72] (les valeurs illisibles sont ignorées). */
export const parseDurations = (text: string | null | undefined): number[] =>
  (text ?? '')
    .split(/[,;·/+]|\bet\b/)
    .map(parseDuration)
    .filter((s) => s > 0);

/** 832 → « 13:52 », 4350 → « 1:12:30 ». */
export function clock(seconds: number): string {
  const v = Math.max(0, Math.round(seconds));
  const h = Math.floor(v / 3600);
  const m = Math.floor((v % 3600) / 60);
  const s = String(v % 60).padStart(2, '0');
  return h > 0 ? `${h}:${String(m).padStart(2, '0')}:${s}` : `${m}:${s}`;
}

/** 2640 → « 44 min », 33600 → « 9 h 20 », 41 → « 41 s ». */
export function formatSpan(seconds: number): string {
  const total = Math.max(0, Math.round(seconds));
  if (total < 60) return `${total} s`;
  const h = Math.floor(total / 3600);
  const min = Math.round((total % 3600) / 60);
  if (h === 0) return `${min} min`;
  return min === 0 ? `${h} h` : `${h} h ${String(min).padStart(2, '0')}`;
}

const NAMES = { long: ['Vidéo longue', 'vidéos longues'], short: ['Vidéo courte', 'vidéos courtes'] } as const;

/** Nom d'une commande : son titre, sinon son format (« Vidéo longue », « 3 vidéos courtes »). */
export function orderLabel(o: Pick<Order, 'title' | 'format' | 'count'>): string {
  const title = o.title?.trim();
  if (title) return title;
  return o.count > 1 ? `${o.count} ${NAMES[o.format][1]}` : NAMES[o.format][0];
}

/** État des six étapes d'une commande : faites, en cours, à venir. */
export function timeline(o: Pick<Order, 'status' | 'step'>): ('done' | 'now' | 'next')[] {
  const finished = o.status === 'delivered' || o.status === 'paid';
  const current = o.status === 'in_progress' ? Math.min(5, Math.max(0, o.step)) : -1;
  return Array.from({ length: 6 }, (_, i) => (finished || i < current ? 'done' : i === current ? 'now' : 'next'));
}

const byDue = (a: Order, b: Order): number =>
  (a.due_on ?? '9999-12-31').localeCompare(b.due_on ?? '9999-12-31') || a.created_at.localeCompare(b.created_at);

const latestFirst = (a: Order, b: Order): number =>
  (b.delivered_at ?? b.created_at).localeCompare(a.delivered_at ?? a.created_at);

/** Les commandes rangées comme dans l'espace : la prochaine livraison, les autres en cours, à confirmer, à régler, réglées. */
export function groupOrders(orders: Order[]) {
  const active = orders.filter((o) => o.status === 'confirmed' || o.status === 'in_progress').sort(byDue);
  return {
    next: active[0] ?? null,
    active: active.slice(1),
    requested: orders.filter((o) => o.status === 'requested').sort((a, b) => b.created_at.localeCompare(a.created_at)),
    toPay: orders.filter((o) => o.status === 'delivered').sort(latestFirst),
    done: orders.filter((o) => o.status === 'paid').sort(latestFirst),
  };
}

/**
 * Montant et lien de paiement d'une commande livrée. Le lien saisi sur la commande d'abord ; sinon l'offre standard,
 * seulement si elle facture bien ce montant (une vidéo, au prix de l'offre). Sinon pas de lien : jamais un bouton
 * qui ferait payer autre chose que le montant affiché.
 */
export function payFor(
  o: Pick<Order, 'count' | 'price_usd' | 'pay_url'>,
  offer?: { amount: number; href: string },
): { amount: number | null; href: string | null } {
  if (o.pay_url) return { amount: o.price_usd, href: o.pay_url };
  if (offer && o.count === 1 && (o.price_usd === null || o.price_usd === offer.amount)) return offer;
  return { amount: o.price_usd, href: null };
}

const plural = (n: number, one: string, many: string): string => `${n} ${n > 1 ? many : one}`;

/** « 2 commandes en cours · 1 demande à confirmer · 1 commande à régler » (vide s'il n'y a rien en cours). */
export function summary(g: ReturnType<typeof groupOrders>): string {
  const active = (g.next ? 1 : 0) + g.active.length;
  return [
    active && plural(active, 'commande en cours', 'commandes en cours'),
    g.requested.length && plural(g.requested.length, 'demande à confirmer', 'demandes à confirmer'),
    g.toPay.length && plural(g.toPay.length, 'commande à régler', 'commandes à régler'),
  ]
    .filter(Boolean)
    .join(' · ');
}

/** Jours calendaires écoulés depuis une date (0 : aujourd'hui, 1 : hier), heure locale. */
export function daysAgo(iso: string, now: Date = new Date()): number {
  const d = new Date(iso);
  const day = (x: Date): number => Date.UTC(x.getFullYear(), x.getMonth(), x.getDate());
  return Math.round((day(now) - day(d)) / 86_400_000);
}

/** Ce qui reste des lives, sur les commandes livrées dont les deux durées sont renseignées. */
export function keptTotals(orders: Order[]): { live: number; kept: number; count: number; since: string | null } {
  let live = 0;
  let kept = 0;
  let count = 0;
  let since: string | null = null;
  for (const o of orders) {
    if (o.status !== 'delivered' && o.status !== 'paid') continue;
    const l = parseDuration(o.live_duration);
    const k = parseDurations(o.durations).reduce((a, b) => a + b, 0);
    if (!l || !k) continue;
    live += l;
    kept += k;
    count += Math.max(1, o.count);
    const day = o.delivered_at ?? o.created_at;
    if (!since || day < since) since = day;
  }
  return { live, kept, count, since };
}
