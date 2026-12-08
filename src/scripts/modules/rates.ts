/**
 * Tarifs (components/home/Rates.astro) : les promos dont la date est passée disparaissent, même si le site
 * n'a pas été reconstruit. Une offre revient à son prix normal ; un texte lié à la promo est retiré.
 */
import { $$, type Cleanup } from '../lib/dom';
import { promoEnd } from '../../lib/promo-date';

export function initRates(): Cleanup {
  $$('[data-promo-until]').forEach((el) => {
    if (Date.now() <= promoEnd(el.dataset.promoUntil ?? '').getTime()) return;
    if (!el.matches('[data-offer]')) {
      el.remove();
      return;
    }
    el.querySelectorAll('[data-promo]').forEach((node) => node.remove());
    el.querySelectorAll<HTMLElement>('[data-promo-off]').forEach((node) => (node.hidden = false));
  });
  return () => {};
}
