---
version: 1
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: ["src/layouts/BaseLayout.astro","src/styles/global.css","src/components/layout/Header.astro","src/components/layout/Footer.astro"]
---

## Scope and mode

Home page of nether and the shared base (header, footer, buttons, dialogs) that every page inherits. Mode: Persuade. Build path: code-led (the round's recorded path); the round-3 sketch `.impeccable/mocks/decision/round3-lettre-nuit.html` is the composition the build matches, with the account entry points added in round 4 (`round4-blanc.html`, read on the dark ground the user chose).

Audience and job: a streamer or YouTuber arriving from a Discord link, often on a phone, decides in seconds. Action: watch a real best-of and its short, see the price, write on Discord. Clients who already order sign in to pay and follow their orders (see the client space brief, `src/pages/espace.astro`).

## Direction contract

THESIS: one letter read at night, set between two frames cut from the same live, the 16:9 best-of and the 9:16 short. It refuses the showreel default: no full-bleed reel hero, no logo wall, no gradient call to action, no marquee.

OWN-WORLD: near-black ground, warm off-white text, one subtitle yellow used only as a fill (primary button, kept-time bars, measured tags). Crop marks, four L-shaped 1.5px ticks, frame every video, button and dialog; edges stay square. Newsreader serif headings with an italic second line, Schibsted Grotesk text, DM Mono only on measured data (durations, formats, timecodes).

STORY: the visitor sees a real best-of beside the short cut from the same live, understands the two services (montage 16:9, clipping 9:16), sees how little of each live stays on screen, reads the method and the prices, and writes on Discord. Paying asks for an account first; the account opens the client space.

FIRST VIEWPORT: header strip (frame logo with italic wordmark, five anchors, availability, Se connecter, yellow Discord button). Centered two-line serif headline, about 64px on desktop, lede under it. Then the pair at 400px high: Golden Boy best-of 16:9 and its 9:16 short, captions in mono under each. A yellow crop frame slides once from the short across the 16:9. Under the pair, the primary action: yellow Écrire sur Discord, framed Copier mon pseudo, then the payment note.

Signature interaction and motion grammar: the reframe plays once on load; crop marks tighten on hover and focus (12px out to 5px); the active anchor in the header is framed by crop marks that slide between anchors as the reader scrolls. Native scrolling, no scroll hijack. Reduced motion: no reframe, no sliding, marks shown in place.

FORM: a blend of the ordered list's La lettre (1) and Deux formats (2, the card the user locked), night variant, as the user asked. seed:c1b5df5ba7cf8226

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Open decisions

None blocking. The behind-the-scenes FilmCraft video is announced as Prochainement until it is remade.
