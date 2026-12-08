/**
 * Espaces de la typographie française, posées sur le HTML rendu (src/middleware.ts) :
 * espace fine insécable avant « ; ! ? », insécable avant « : » et dans les guillemets, et entre un nombre et son
 * unité ou ses milliers. Un « ? » ou un « $ » ne tombe plus seul en début de ligne.
 * Seul le texte est touché : balises, attributs, <script>, <style>, <textarea> et <pre> restent tels quels.
 */
const NBSP = ' ';
const THIN = ' ';

// Parties à ne jamais modifier : blocs de code/données, puis toute balise (avec ses attributs).
const SKIP = /<(script|style|textarea|pre)\b[\s\S]*?<\/\1>|<!--[\s\S]*?-->|<[^>]+>/gi;

export const frenchText = (text: string): string =>
  text
    .replace(/[  ]([;!?])(?=[\s<]|$)/g, `${THIN}$1`) // « Pourquoi ? », même si une insécable large était déjà là
    .replace(/ :(?=\s)/g, `${NBSP}:`) // « Pseudo : frizze »
    .replace(/« /g, `«${NBSP}`)
    .replace(/ »/g, `${NBSP}»`)
    .replace(/(\d) (\d{3})(?!\d)/g, `$1${THIN}$2`) // 55 000
    .replace(/(\d) (%|\$|€|h|min|s|i\/s|Mo|Go|LUFS)(?=[\s,.;:)<]|$)/g, `$1${THIN}$2`); // 14 $, 7 h 07, 4 %

export const frenchSpaces = (html: string): string => {
  let out = '';
  let last = 0;
  for (const m of html.matchAll(SKIP)) {
    out += frenchText(html.slice(last, m.index)) + m[0];
    last = m.index + m[0].length;
  }
  return out + frenchText(html.slice(last));
};
