/**
 * Tests des commandes de l'espace client : node --test src/scripts/account/orders.test.ts
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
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
} from './orders.ts';

test('parseDuration lit les durées telles qu’on les saisit', () => {
  assert.equal(parseDuration('3 h 40'), 13_200);
  assert.equal(parseDuration('3h40'), 13_200);
  assert.equal(parseDuration('45 min'), 2_700);
  assert.equal(parseDuration('7 h 07 min 46 s'), 25_666);
  assert.equal(parseDuration('1:12:30'), 4_350);
  assert.equal(parseDuration('13:52'), 832);
  assert.equal(parseDuration('2 h'), 7_200);
  assert.equal(parseDuration(''), 0);
  assert.equal(parseDuration('bientôt'), 0);
  assert.equal(parseDuration(null), 0);
});

test('parseDurations lit une liste de shorts', () => {
  assert.deepEqual(parseDurations('0:41, 0:58, 1:12'), [41, 58, 72]);
  assert.deepEqual(parseDurations('0:41 et 0:58'), [41, 58]);
  assert.deepEqual(parseDurations('13:52'), [832]);
  assert.deepEqual(parseDurations('?, 1:00'), [60]);
});

test('clock écrit une durée de vidéo', () => {
  assert.equal(clock(832), '13:52');
  assert.equal(clock(41), '0:41');
  assert.equal(clock(4_350), '1:12:30');
});

test('formatSpan écrit des durées courtes', () => {
  assert.equal(formatSpan(2_640), '44 min');
  assert.equal(formatSpan(33_600), '9 h 20');
  assert.equal(formatSpan(7_200), '2 h');
  assert.equal(formatSpan(41), '41 s');
});

const order = (o: Partial<Order>): Order => ({
  id: 1,
  created_at: '2026-12-01T10:00:00Z',
  format: 'long',
  title: null,
  count: 1,
  source_url: 'https://www.twitch.tv/videos/1',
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
  ...o,
});

test('orderLabel : le titre, sinon le format', () => {
  assert.equal(orderLabel(order({ title: '  Best-of du 4 décembre ' })), 'Best-of du 4 décembre');
  assert.equal(orderLabel(order({})), 'Vidéo longue');
  assert.equal(orderLabel(order({ format: 'short', count: 3 })), '3 vidéos courtes');
});

test('timeline : étapes faites, en cours, à venir', () => {
  assert.deepEqual(timeline({ status: 'in_progress', step: 2 }), ['done', 'done', 'now', 'next', 'next', 'next']);
  assert.deepEqual(timeline({ status: 'confirmed', step: 0 }), ['next', 'next', 'next', 'next', 'next', 'next']);
  assert.deepEqual(timeline({ status: 'paid', step: 5 }), Array(6).fill('done'));
  assert.deepEqual(timeline({ status: 'in_progress', step: 9 }).at(-1), 'now');
});

test('groupOrders : la prochaine livraison est la plus proche', () => {
  const g = groupOrders([
    order({ id: 1, status: 'in_progress', due_on: '2026-12-12' }),
    order({ id: 2, status: 'confirmed', due_on: '2026-12-10' }),
    order({ id: 3, status: 'in_progress' }),
    order({ id: 4, status: 'requested' }),
    order({ id: 5, status: 'delivered', delivered_at: '2026-12-02T09:00:00Z' }),
    order({ id: 6, status: 'paid', delivered_at: '2026-11-24T09:00:00Z' }),
    order({ id: 7, status: 'cancelled' }),
  ]);
  assert.equal(g.next?.id, 2);
  assert.deepEqual(g.active.map((o) => o.id), [1, 3]);
  assert.deepEqual(g.requested.map((o) => o.id), [4]);
  assert.deepEqual(g.toPay.map((o) => o.id), [5]);
  assert.deepEqual(g.done.map((o) => o.id), [6]);
});

test('keptTotals : seulement les commandes livrées avec leurs deux durées', () => {
  const t = keptTotals([
    order({ status: 'paid', live_duration: '3 h 10', durations: '13:48', delivered_at: '2026-11-24T09:00:00Z' }),
    order({ status: 'delivered', format: 'short', count: 3, live_duration: '3 h 10', durations: '1:17, 1:34, 2:01', delivered_at: '2026-12-02T09:00:00Z' }),
    order({ status: 'in_progress', live_duration: '2 h', durations: '10:00' }),
    order({ status: 'paid', live_duration: '1 h' }),
  ]);
  assert.equal(t.live, 22_800);
  assert.equal(t.kept, 828 + 77 + 94 + 121);
  assert.equal(t.count, 4);
  assert.equal(t.since, '2026-11-24T09:00:00Z');
});

test('payFor : jamais un lien qui ferait payer un autre montant', () => {
  const offer = { amount: 18, href: 'https://apa.app/pay/longue' };
  const one = { count: 1, price_usd: null, pay_url: null };
  assert.deepEqual(payFor(one, offer), offer);
  assert.deepEqual(payFor({ ...one, price_usd: 18 }, offer), offer);
  assert.deepEqual(payFor({ ...one, price_usd: 15 }, offer), { amount: 15, href: null });
  assert.deepEqual(payFor({ ...one, count: 3 }, offer), { amount: null, href: null });
  assert.deepEqual(payFor({ ...one, count: 3, price_usd: 7.05, pay_url: 'https://apa.app/pay/trois' }, offer), {
    amount: 7.05,
    href: 'https://apa.app/pay/trois',
  });
  assert.deepEqual(payFor(one), { amount: null, href: null });
});

test('summary : ce qui est en cours, au singulier comme au pluriel', () => {
  const g = groupOrders([
    order({ id: 1, status: 'in_progress' }),
    order({ id: 2, status: 'confirmed' }),
    order({ id: 3, status: 'requested' }),
    order({ id: 4, status: 'delivered' }),
  ]);
  assert.equal(summary(g), '2 commandes en cours · 1 demande à confirmer · 1 commande à régler');
  assert.equal(summary(groupOrders([order({ status: 'paid' })])), '');
});

test('daysAgo compte les jours du calendrier', () => {
  const now = new Date('2026-12-06T12:00:00Z');
  assert.equal(daysAgo('2026-12-06T11:00:00Z', now), 0);
  assert.equal(daysAgo('2026-12-05T12:00:00Z', now), 1);
  assert.equal(daysAgo('2026-11-24T12:00:00Z', now), 12);
});
