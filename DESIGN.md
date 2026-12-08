---
name: nether
description: Monteur vidéo freelance, best-of 16:9 et shorts 9:16. Une lettre lue la nuit, les vidéos d'abord.
colors:
  nuit: "#0b0b0b"
  nuit-relief: "#161615"
  nuit-relief-2: "#20201e"
  ivoire: "#f2f0ea"
  blanc: "#ffffff"
  gris-sourdine: "#a29f98"
  filet: "rgb(242 240 234 / 0.12)"
  filet-fort: "rgb(242 240 234 / 0.34)"
  jaune-sous-titre: "#ffd43b"
  papier: "#f6f4ee"
  encre: "#171614"
  encre-sourdine: "#5f5a53"
  jaune-sur-papier: "#6b5200"
typography:
  display:
    fontFamily: "Newsreader, Georgia, serif"
    fontSize: "clamp(2.5rem, 1.2rem + 5.2vw, 4rem)"
    fontWeight: 500
    lineHeight: 1.04
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Newsreader, Georgia, serif"
    fontSize: "clamp(2.25rem, 4.4vw, 3.25rem)"
    fontWeight: 500
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Newsreader, Georgia, serif"
    fontSize: "1.25rem"
    fontWeight: 500
    lineHeight: 1.2
  lede:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.0625rem, 1.3vw, 1.1875rem)"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
  button:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.1
  mono:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.4
rounded:
  none: "0"
spacing:
  gutter: "clamp(1.25rem, 4vw, 3rem)"
  section: "clamp(5.5rem, 9vw, 8.125rem)"
  header: "4.5rem"
  wrap: "75rem"
  wide: "62.5rem"
  col: "47.5rem"
  actions-gap: "1rem 1.375rem"
components:
  button-primary:
    backgroundColor: "{colors.jaune-sous-titre}"
    textColor: "{colors.nuit}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: "0 1.4rem"
    height: "3rem"
  button-primary-hover:
    backgroundColor: "{colors.blanc}"
    textColor: "{colors.nuit}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.ivoire}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: "0 1.4rem"
    height: "3rem"
  button-large:
    padding: "0 1.6rem"
    height: "3.25rem"
  button-small:
    padding: "0 1rem"
    height: "2.75rem"
  tag:
    backgroundColor: "transparent"
    textColor: "{colors.ivoire}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: "0"
  frame-soon:
    backgroundColor: "{colors.nuit-relief}"
    textColor: "{colors.gris-sourdine}"
    typography: "{typography.mono}"
    rounded: "{rounded.none}"
---

# Design System: nether

## Overview

**Creative North Star : « La lettre, de nuit »**

Le site se lit comme une lettre posée sur du noir. Un titre en serif, une colonne de texte étroite, et le produit,
les vidéos, cadré comme des plans dans un logiciel de montage. Le métier tient en deux formats tirés du même live :
le best-of 16:9 (montage) et le short 9:16 (clipping). Le premier écran les montre côte à côte. Au chargement, un
cadre jaune part d'une fenêtre 9:16 au milieu du 16:9 et glisse jusqu'au short : c'est le recadrage, donc le métier.

Le détail qui reste en tête, ce sont les repères de recadrage : quatre équerres autour des vidéos,
qui se resserrent au survol. Tout le reste se tait : angles nets, aucune ombre, aucun halo, un seul jaune.

Refus confirmés par le propriétaire du site : rien de générique, pas de bandeaux défilants, plus de balade 3D
(l'ancien « Plan-séquence »), une page noire dans l'esprit de la référence hugotournier.fr.

**Key Characteristics :**
- Noir presque monochrome, un seul jaune, en aplat.
- Serif éditoriale pour la voix et les légendes (italique), grotesque pour les actions et les chiffres ; plus de mono.
- Les actions s'écrivent : du texte souligné, le trait jaune pour l'action principale ; pas de boutons encadrés sur le site public.
- Pas de lignes d'étiquettes « A · B · C » ni de numéros « 01 » hors d'une vraie suite : des phrases courtes.
- Typographie française : espaces fines insécables avant « ; ! ? », insécables avant « : » et dans « » (src/middleware.ts).
- Rectangles nets partout (rayon 0) et repères de recadrage comme signature.
- Les vraies vidéos d'abord. Quand une vidéo n'est pas prête, une ardoise « Prochainement », jamais de faux contenu.

## Colors

Une nuit presque monochrome, ivoire sur noir, et le jaune des sous-titres en aplat.

### Primary
- **Jaune sous-titre** (#ffd43b) : bouton principal, barre du temps gardé, carré devant un chiffre mesuré (`.tag`),
  point d'état du premier écran, étape en cours de l'espace client, anneau de focus (2px, décalé de 4px), sélection de
  texte. Jamais de texte surligné. Le texte posé dessus est en nuit (`--on-y`).

### Neutral
- **Nuit** (#0b0b0b) : le fond de toutes les pages sombres et du haut de page.
- **Nuit relief** (#161615) et **Nuit relief 2** (#20201e) : surfaces posées sur la nuit (ardoises
  « Prochainement », cartes du lecteur, partie en cours).
- **Ivoire** (#f2f0ea) : texte, repères de recadrage, contour de la partie en cours dans le lecteur.
- **Gris sourdine** (#a29f98, 7,4:1 sur la nuit) : texte secondaire, étiquettes, en-têtes de tableau.
- **Filet** (ivoire à 12 %) et **Filet fort** (ivoire à 34 %) : séparateurs et contour des boutons secondaires.

### Papier (pages juridiques)
- **Papier** (#f6f4ee), **Encre** (#171614), **Encre sourdine** (#5f5a53) : le contexte `.paper` remplace les
  couleurs du texte, des filets et du focus. **Jaune sur papier** (#6b5200, 6,4:1) : le jaune quand il doit rester
  lisible sur le papier.

### Named Rules
**The Subtitle Rule.** Le jaune est un aplat (bouton, barre, étiquette, point), jamais une couleur de texte sur la
nuit, jamais un grand fond. Un seul bouton jaune par groupe d'actions : les autres sont secondaires.

## Typography

**Display Font :** Newsreader (repli Georgia)
**Body Font :** Schibsted Grotesk (repli system-ui)
**Label/Mono Font :** plus de police à chasse fixe depuis le 09/12/2026 : `--mono` = la grotesque (chiffres tabulaires sur `.dur`)

Les trois polices sont hébergées avec le site, sous licence OFL : le visiteur n'appelle aucun service externe.

**Character :** la serif parle (titres et texte de la lettre), la grotesque fait le travail (boutons, données,
formulaires, espace client), la mono ne sert qu'aux timecodes posés sur une image et aux codes promo.

### Hierarchy
- **Display** (500, `clamp(2.5rem, 1.2rem + 5.2vw, 4rem)`, 1,04, −0,02em) : titre du premier écran et titres de
  page (h1), qui montent un peu moins vite (`clamp(2.5rem, 1.2rem + 3.6vw, 4rem)`). Un titre se lit d'un seul
  tenant, en romain : les `<em>` et `.script` d'un titre sont neutralisés dans `global.css`, sans exception (le
  premier écran et la conclusion passent seulement leur seconde ligne à la ligne).
- **Headline** (500, `clamp(2.25rem, 4.4vw, 3.25rem)`, 1,08) : titres de section (`.h-title`, h2).
- **Title** (500, 1,25rem, 1,2) : h3 des étapes et des blocs.
- **Lede** (serif 400, `clamp(1.1875rem, 1rem + 0.5vw, 1.3125rem)`, 1,55) : le chapeau sous un titre.
- **Texte de la lettre** (serif 400, 1,125 à 1,1875rem, 1,55 à 1,6, `--fg-text` = ivoire à 80 %) : `.intro`, textes
  des réalisations, des étapes, des questions, des pages Contact, projet et juridiques. Le gris sourdine reste aux
  petites lignes en grotesque.
- **Label / données** (`.label`, `.mono` : grotesque 0,875rem, gris sourdine) : durées, formats, dates, comme la ligne
  « vues · date » sous une vidéo. Pas de chiffres tabulaires : dans Schibsted, ils élargissent aussi la virgule.

### Named Rules
**The Sentence-Case Rule.** Aucun surtitre en capitales au-dessus d'un titre, aucune étiquette en capitales : le
titre se suffit, les étiquettes sont en casse normale et en gris sourdine.

## Layout

- **Conteneurs :** `.wrap` = min(100 % − 2 × gouttière, 75rem) ; `.wide` = 62,5rem ; `.col` = 47,5rem, la colonne
  de la lettre. Gouttière : `clamp(1.25rem, 4vw, 3rem)`.
- **Rythme :** chaque section de l'accueil commence à `clamp(5.5rem, 9vw, 8.125rem)` ; rien de collant : la rangée marque / espace client fait 4,5rem (`--header-h`).
- **Accueil, dans l'ordre :** premier écran et sa paire 16:9 / 9:16, ce qui reste des lives, montage, clipping,
  réalisations, relance, méthode, tarifs et questions, relance, à propos, contact.
- **Groupes de boutons :** écart de `1rem 1.375rem`, pour laisser la place aux repères.
- **Responsive :** les grilles passent sur une colonne sur téléphone ; aucun débordement horizontal à 390 px.

## Elevation & Depth

À plat. La profondeur vient des tons (nuit, puis nuit relief, puis nuit relief 2) et des filets de 1px, jamais
d'une ombre sur une surface. Seule exception : le grand bouton lecture du lecteur, posé sur l'image
(`box-shadow: 0 14px 34px -10px rgb(0 0 0 / 0.9)`) pour rester lisible sur n'importe quel plan.

### Named Rules
**The No-Glow Rule.** Pas de halo, de dégradé radial ni de flou derrière un titre ou une vidéo.

## Shapes

Rayon 0 partout : boutons, cadres vidéo, cartes, contrôles du lecteur, curseurs, étiquettes. Les jetons
`--radius-sm/md/lg` valent 0 et ne servent plus qu'à l'ancien code.

La forme récurrente est le repère de recadrage : quatre équerres dessinées par `::after` avec huit
`linear-gradient`. Variables : `--c` (couleur), `--l` (longueur des branches : 14px par défaut, 9px sur les
boutons), `--t` (épaisseur, 1,5px), `--cm-i` (écart avec le bord). Classe utilitaire : `.cm`.

## Components

### Actions (`.btn`), refaites le 09/12/2026 : écrites, pas encadrées
- **Site public :** une action est un texte en grotesque 600, parfois précédé d'une icône (lecture, Discord, copier,
  e-mail), souligné d'un filet (ivoire à 34 %, ivoire au survol). Hauteur de clic : 2,75rem.
- **Principale (`.btn--y`) :** le même texte, souligné d'un trait jaune de 3px : l'aplat des sous-titres. Un seul par
  groupe. Le choix en cours (`aria-pressed`, `aria-current`) prend le même trait.
- **Fin de la lettre (Contact) :** « Écrire sur Discord » en serif à la taille d'un titre, trait jaune, puis le pseudo
  (copie au clic) et l'e-mail en dessous, comme une signature.
- **Espace client, /admin, /connexion et fenêtres (`.app`, `dialog`) :** de vrais boutons, car ce sont des
  formulaires : rectangle net, quatre repères de recadrage qui se resserrent au survol, aplat jaune pour le principal.
- **Liens (`.lnk`) :** soulignés, jamais suivis d'une flèche « → ». Une flèche ne reste que sur un lien qui sort du
  site (chaîne YouTube, « Ouvrir sur YouTube ») et sur le retour « Réalisations ».
- `.btn--quiet` : fond nuit à 62 % quand l'action est posée sur une image.

### Cadre vidéo (`.frame`), le composant signature
- L'affiche, puis la boucle muette par-dessus, qui n'apparaît (en fondu) qu'une fois lancée : l'affiche ne
  clignote pas.
- Repères ivoire autour ; sur un cadre cliquable, ils se resserrent à −4px au survol. Durée dans l'angle (`.dur`,
  grotesque à chiffres tabulaires sur noir à 78 %). Un clic ouvre le lecteur du site.
- **`.frame--soon` :** ardoise 16:9 en nuit relief avec une étiquette mono : « Prochainement » pour les coulisses,
  « Média hors ligne » sur la page 404.

### Tags
- **Style (`.tag`) :** un carré jaune de 0,5rem (l'aplat), puis le texte en grotesque 500 ivoire : un chiffre mesuré,
  jamais une décoration. Même style sous les deux vidéos du premier écran (« Montage en 16:9 »).
- **Légendes (`.entry__meta`, `.sg__meta`, `.menu__spec`) :** une phrase en serif italique, en sourdine, comme sous une
  photo dans un livre : « Tiré de 7 h 07 de live, en 3 parties. »
- **Code promo (`.line__code`, `.code`) :** ticket à découper, filet pointillé, code en mono ivoire ; le filet devient
  plein au survol.

### Navigation
- Pas d'en-tête collant ni de menu. En haut (`Top.astro`) : l'accroche sur une bande papier, centrée, sans surlignage
  (`site.hook`), puis la marque et « Se connecter » / « Mon espace » (`AccountLink`), sans filet.
- **Marque (`Logo.astro`) :** le nom seul, « nether » en serif italique 600. Le dessin des deux cadres a été retiré
  (demande du propriétaire, 07/12) ; le favicon n'a pas changé.
- **Texte :** une phrase par réalisation sur l'accueil, le détail vit sur la fiche du projet. Les étapes de la méthode
  n'affichent que leur titre et leurs chiffres.
- Sous le premier écran, les ancres de la page en serif, sans numéros ni étiquette (`navigation.ts`), sous un filet.
  Le pied de page les reprend.
- « Écrire sur Discord » n'est qu'une fois sur le site public : dans Contact (les relances `Next.astro` et la section
  Méthode ont été retirées le 08/12). L'espace client est sous les tarifs et dans le contact.

### Lecteur vidéo (`PlayerDialog`)
- Fenêtre plein écran ; contrôles carrés ; la partie en cours est entourée d'ivoire. La pastille HD prend un
  contour jaune quand le 1080p est actif. Les crédits restent affichés sous la vidéo (licences CC BY).

### Espace client (`/espace`)
- Mêmes jetons et mêmes formes : c'est une surface de travail, plus dense, sans effet. Ses états (rempli, vide,
  déconnecté, erreur) se voient en local avec `/espace?demo`, `?demo=empty`, `?demo=out` et `?demo=error`.

## Do's and Don'ts

### Do:
- **Do** garder un rayon de 0 sur toute nouvelle surface.
- **Do** réserver `--y` aux aplats (bouton principal, barre, `.tag`, point d'état), avec le texte en `--on-y`.
- **Do** entourer de repères (`.cm`, `.btn`, `.frame`) ce qui se lance ou se cadre, et leur laisser au moins 1rem.
- **Do** montrer les vraies vidéos, dans leur format (16:9 ou 9:16), avec leur affiche ; une ardoise
  « Prochainement » quand une vidéo manque.
- **Do** n'animer que `transform` et `opacity`, un mouvement utile par surface. Avec « réduire les animations », aucun
  déplacement : des fondus courts seulement (règle globale de `global.css`).
- **Do** écrire en français, au vouvoiement, en casse normale.

### Don't:
- **Don't** écrire en jaune sur la nuit, ni en faire un grand fond.
- **Don't** remettre de surtitre en capitales au-dessus d'un titre.
- **Don't** ajouter de bandeau défilant ni d'image d'ambiance générique.
- **Don't** ajouter d'ombre portée sur une surface, de halo ni de dégradé.
- **Don't** arrondir un angle, ni faire de bouton en pilule ou en cercle.
- **Don't** revenir aux polices Archivo et Corinthia ni à l'ancien rouge (#e5162a, #ff4d5a).
