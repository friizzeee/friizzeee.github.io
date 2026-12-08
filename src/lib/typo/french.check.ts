// Vérification rapide : npx tsx src/lib/typo/french.check.ts (ou node --experimental-strip-types)
import assert from 'node:assert/strict';
import { frenchSpaces, frenchText } from './french.ts';

assert.equal(frenchText('Pourquoi ?'), 'Pourquoi ?');
assert.equal(frenchText('Déjà client ?'), 'Déjà client ?');
assert.equal(frenchText('Pseudo : frizze'), 'Pseudo : frizze');
assert.equal(frenchText('« coupez »'), '« coupez »');
assert.equal(frenchText('à 55 000 $ ?'), 'à 55 000 $ ?');
assert.equal(frenchText('7 h 07 de live, 4 %.'), '7 h 07 de live, 4 %.');
assert.equal(frenchText('1:24 et 16:9'), '1:24 et 16:9'); // les durées et formats ne bougent pas
assert.equal(frenchSpaces('<a title="Vous ?">Vous ?</a><script>a ? b : c</script>'), '<a title="Vous ?">Vous ?</a><script>a ? b : c</script>');
assert.equal(frenchSpaces('<style>a :hover {}</style><p>Oui !</p>'), '<style>a :hover {}</style><p>Oui !</p>');
console.log('french.ts : ok');
