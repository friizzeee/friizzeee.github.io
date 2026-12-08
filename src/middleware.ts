import { defineMiddleware } from 'astro:middleware';
import { frenchSpaces } from './lib/typo/french';

/** Toutes les pages HTML passent par les espaces françaises (src/lib/typo/french.ts), au build comme en dev. */
export const onRequest = defineMiddleware(async (_context, next) => {
  const response = await next();
  // Au build, les pages prérendues n'ont pas toujours de content-type : on se fie alors au début du document.
  const type = response.headers.get('content-type');
  if ((type && !type.includes('text/html')) || !response.body) return response;
  const html = await response.text();
  if (!type && !/^\s*<(!doctype|html)/i.test(html)) return new Response(html, response);
  const headers = new Headers(response.headers);
  headers.delete('content-length'); // les espaces fines prennent 3 octets : l'ancienne longueur tronquerait la page
  return new Response(frenchSpaces(html), { status: response.status, statusText: response.statusText, headers });
});
