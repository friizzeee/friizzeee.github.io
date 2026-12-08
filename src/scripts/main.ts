/**
 * Point d'entrée unique des scripts du site.
 * Chaque page est un vrai chargement (le changement de page est un fondu au noir géré par le navigateur,
 * voir @view-transition dans global.css) : chaque module s'initialise une fois et ne fait rien
 * si sa section n'est pas sur la page. Le défilement est celui du navigateur.
 */
import { gsap } from 'gsap';

import { initRates } from './modules/rates';
import { initWorks } from './modules/works';
import { initReveal } from './modules/reveal';
import { initCopy } from './modules/copy';
import { setupPlayer } from './modules/player';
import { initAccount } from './account/login';

gsap.config({ nullTargetWarn: false });

// Les promos expirées disparaissent d'abord : rien ne doit s'afficher sur un prix qui n'existe plus.
const cleanups = [initRates(), initWorks(), initReveal(), initCopy(), initAccount()];
setupPlayer(cleanups);
