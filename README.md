# nether — site de monteur vidéo

Astro 7, Tailwind 4 (remise à zéro), GSAP pour le lecteur vidéo. Direction artistique : **« La lettre, de nuit »**
(refonte du 6 décembre 2026, le détail dans [`DESIGN.md`](DESIGN.md)). La page est noire et se lit comme une lettre :
- les titres sont en Newsreader, le texte en Schibsted Grotesk, les chiffres en DM Mono ;
- un seul jaune, celui des sous-titres, réservé aux aplats : bouton principal, temps gardé, chiffres mesurés. Jamais en texte ;
- les boutons et les vidéos portent des repères de recadrage, qui se resserrent au survol.

L'accueil s'ouvre sur deux vidéos tirées du même live, le best-of 16:9 et son short 9:16. Un cadre jaune glisse de l'une à
l'autre : le recadrage.

## Lancer le site

```sh
npm install        # une seule fois
npm run dev        # http://localhost:4321
npm run build      # version finale dans dist/
npm run preview    # tester la version finale
npx astro check    # vérification des types (0 erreur attendue)
node --test src/scripts/account/orders.test.ts   # tests de l'espace client
```

## Où modifier quoi

| Quoi | Fichier |
|---|---|
| Lien Discord, pseudo, e-mail, SEO | `src/config/site.ts` |
| **Offres, prix, liens Apa, codes promo et dates** | `src/config/payment.ts` |
| **Espace client** (adresse et clé Supabase) | `src/config/account.ts`, mode d'emploi dans [`supabase/README.md`](supabase/README.md) |
| Informations légales (éditeur, médiateur, durées) | `src/config/legal.ts` |
| Textes de l'accueil : premier écran et sa paire de vidéos, ce qui reste des lives, montage, clipping, contact | `src/data/home.ts` |
| Réalisations (projets, vidéos, catégories, travail fait) | `src/data/portfolio.ts` |
| Chaînes YouTube des créateurs et leur bio (bloc « Le créateur »), mention « à savoir » d'un projet (`note`) | `src/data/portfolio.ts` (`channels`, `note`) |
| Méthode : les 6 étapes, que l'espace client reprend pour suivre chaque commande | `src/data/method.ts` |
| À propos | `src/data/about.ts` |
| Formats / services, univers | `src/data/services.ts` |
| Déroulé d'une commande, modèle de message | `src/data/process.ts` |
| Film des coulisses (« Prochainement » tant que `videos` est vide), profil Discord | `src/data/portfolio.ts` (`behindTheEdit`), `src/data/coulisses.ts` |
| Menu et pied de page | `src/data/navigation.ts` |
| Couleurs, polices, tempos | `src/styles/global.css` (haut du fichier) |

Chaque section de l'accueil a son composant dans `src/components/home/`, dans l'ordre de `src/pages/index.astro`.

## Ajouter une réalisation

1. Miniature dans `src/assets/portfolio/`, vidéo (et boucle muette d'aperçu, facultative) dans `public/videos/`.
2. Copiez le bloc « NOUVEAU PROJET » de `src/data/portfolio.ts` et remplissez-le (catégories, vidéos, travail).

Le projet apparaît tout seul dans **Réalisations** (avec son filtre de catégorie) et obtient sa page `/portfolio/<slug>`.
Format vertical : `format: '9:16'`. Pour préparer la vidéo web, inspirez-vous des fonctions de
`tools/videos/encode_all.sh` (voir « Les vidéos » plus bas).

## L'espace client

Un client se connecte avec un lien reçu par e-mail (`/connexion`), puis retrouve ses commandes sur `/espace` :
- la prochaine livraison, avec l'étape en cours sur les six de la méthode ;
- les demandes à confirmer et les vidéos à régler ;
- l'historique, et ce qui reste de ses lives.

Il peut aussi y demander une nouvelle vidéo.

Les comptes et les commandes sont gardés par Supabase (offre gratuite). Tant que `src/config/account.ts` est vide,
l'espace reste masqué et les boutons des tarifs ouvrent directement Apa. Une fois branché, un bouton « Payer » demande
d'abord de se connecter. Tout le branchement, et le suivi des commandes au quotidien, sont dans
[`supabase/README.md`](supabase/README.md).

Pour voir l'espace sans Supabase : `npm run dev`, puis `http://localhost:4321/espace?demo` (seulement en local).

## Les vidéos

Toutes les versions web sont faites par `tools/videos/encode_all.sh` (et `encode_golden_boy_loops.sh` pour les boucles,
aperçus et miniatures de Golden Boy), à partir des exports d'origine : 1080p, H.264, « faststart ». Deux limites d'hébergement :
**100 Mo par fichier** (GitHub) et **1 Go pour tout le site** (GitHub Pages). C'est pourquoi les best-of sont en
plusieurs parties, et chacun a une version légère (480p ou 720p) choisie d'office sur téléphone ou connexion lente.

**NainSpeed (30/11/2026) : sur un 2e site.** En vraie qualité 1080p60, ce Fortnite très rapide pèse trop lourd pour
le 1 Go du site. Ses vidéos sont faites par `tools/videos/encode_nainspeed.sh` : 1080p60 en AV1 (~5 Mbit/s) et
720p60 en H.264 (version légère, et version de secours des navigateurs sans AV1 : le lecteur choisit seul, voir
`codec` dans `src/data/portfolio.ts`). Elles sont servies par le dépôt `friizzeee/nether-videos`
(https://friizzeee.github.io/nether-videos/, mode d'emploi dans `../nether-videos/README.md`). La copie locale est
dans `public/nether-videos/`, ignorée par git : `npm run dev` les sert à la même adresse qu'en ligne, mais un
`npm run build` local les copie dans `dist/` (le `dist/` publié par GitHub, lui, ne les contient pas). L'aperçu et les
miniatures restent sur ce site.

## Paiement

Les boutons ouvrent les pages Apa de `src/config/payment.ts` (le site ne fait que rediriger), directement ou après
connexion à l'espace client s'il est branché. Une promo disparaît d'elle-même après sa date `until`, même sans
reconstruire le site. Le paiement en fin de mois n'est pas un abonnement.

## Revenir à l'ancien site

Le site d'avant la refonte du 6 décembre 2026 (le « Plan-séquence », la balade dans le studio) est en sécurité à trois
endroits :

- la branche `main`, qui est aussi le site en ligne tant que la refonte n'y est pas fusionnée ;
- l'étiquette git `avant-refonte-2026-12-06` (commit `9e3817a`) ;
- une copie complète dans `../_backup/site-avant-refonte-2026-12-06/`, avec son mode d'emploi
  `LISEZMOI-RESTAURATION.md`. Elle contient aussi les images du couloir et l'outil de rendu Blender
  (`tools/plan-sequence/`), retirés de la refonte.

La refonte est sur la branche `refonte-2026-12`. Une fois qu'elle y est enregistrée (commit), cette commande remet
l'ancien site dans le dossier :

```sh
git switch main
```

Le site encore plus ancien, d'avant le plan-séquence, est dans `../backup-site-original/site/`.
