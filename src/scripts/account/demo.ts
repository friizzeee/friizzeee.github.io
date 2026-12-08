/**
 * Des commandes d'exemple pour voir l'espace client sans Supabase, en développement seulement
 * (chargé derrière import.meta.env.DEV : jamais dans le site en ligne). Ce ne sont pas de vraies commandes.
 *   /espace?demo        un client avec des commandes à tous les stades
 *   /espace?demo=empty  un client sans commande
 *   /espace?demo=out    déconnecté
 *   /espace?demo=error  la base ne répond pas
 */
import type { User } from '@supabase/supabase-js';
import type { Api } from './espace';
import type { Order } from './orders';

const iso = (days: number): string => new Date(Date.now() + days * 86_400_000).toISOString();
const date = (days: number): string => iso(days).slice(0, 10);

const base: Order = {
  id: 0,
  created_at: iso(-10),
  format: 'long',
  title: null,
  count: 1,
  source_url: 'https://www.twitch.tv/videos/exemple',
  wanted_by: null,
  notes: null,
  status: 'requested',
  step: 0,
  billing: 'une-fois',
  due_on: null,
  delivered_at: null,
  delivery_url: null,
  paid_at: null,
  live_duration: null,
  durations: null,
  price_usd: null,
  pay_url: null,
};

const watch = 'https://www.youtube.com/';

const sample = (): Order[] => [
  { ...base, id: 1, status: 'in_progress', step: 2, title: 'Best-of du live du 4 décembre', due_on: date(4), live_duration: '3 h 40' },
  { ...base, id: 2, format: 'short', count: 3, status: 'in_progress', step: 1, title: '3 shorts du live du 4 décembre', due_on: date(6) },
  { ...base, id: 3, created_at: iso(-1), title: 'Best-of du live du 5 décembre' },
  {
    ...base,
    id: 4,
    status: 'delivered',
    title: 'Best-of du live du 28 novembre',
    delivered_at: iso(-4),
    live_duration: '3 h 05',
    durations: '13:52',
    price_usd: 14,
    delivery_url: watch,
  },
  {
    ...base,
    id: 5,
    status: 'paid',
    title: 'Best-of du live du 19 novembre',
    delivered_at: iso(-12),
    live_duration: '2 h 50',
    durations: '12:31',
    delivery_url: watch,
  },
  {
    ...base,
    id: 6,
    format: 'short',
    count: 3,
    status: 'paid',
    title: '3 shorts du live du 19 novembre',
    delivered_at: iso(-12),
    live_duration: '2 h 50',
    durations: '0:41, 0:58, 1:12',
    delivery_url: watch,
  },
  {
    ...base,
    id: 7,
    status: 'paid',
    title: 'Best-of du live du 3 novembre',
    delivered_at: iso(-26),
    live_duration: '3 h 25',
    durations: '15:09',
    delivery_url: watch,
  },
];

const user = {
  id: 'demo',
  email: 'leo@exemple.fr',
  app_metadata: { provider: 'discord' },
  user_metadata: { full_name: 'leo.live', custom_claims: { global_name: 'Léo' } },
} as unknown as User;

export function demoApi(): Api {
  const mode = new URLSearchParams(location.search).get('demo');
  const orders = mode === 'empty' ? [] : sample();
  return {
    async load() {
      if (mode === 'error') throw new Error('exemple : la base ne répond pas');
      return mode === 'out' ? { user: null, orders: [] } : { user, orders };
    },
    async request(fields) {
      orders.unshift({ ...base, ...(fields as Partial<Order>), id: Date.now(), created_at: new Date().toISOString() });
    },
    async signOut() {},
  };
}
