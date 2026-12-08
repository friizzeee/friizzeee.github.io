---
version: 1
slug: "src-pages-espace-astro"
primary_target: "src/pages/espace.astro"
related_targets: ["src/pages/connexion.astro","src/components/account/LoginDialog.astro"]
---

## Scope and mode

The client space (`/espace`), the sign-in page (`/connexion`) and the sign-in dialog. Mode: Operate. Build path: code-led. Reference sketch: `.impeccable/mocks/decision/round4-espace.html`, read on the dark ground of the home page.

Audience and job: a client who orders edits from nether. Task: see the next delivery and where each video stands, send a new request, pay what was delivered, find past deliveries. Accounts live in Supabase (Discord sign-in, e-mail link when SMTP is set); the owner edits orders in the Supabase table editor.

## Direction contract

THESIS: the order list is an edit timeline. Each video sits on the six steps of the method, Analyse to Finitions, as clips on a track with a playhead at the current step. It refuses the SaaS default of cards, donut charts and status pills.

OWN-WORLD: the home page's world, quieter: near-black ground, off-white text, yellow only for the current step, amounts due and the primary button; crop marks on buttons, dialogs and the chosen format card; square edges; Newsreader headings, Schibsted Grotesk text, DM Mono for dates, durations and steps.

STORY: the client sees the next delivery date and its countdown, where that video stands and what the current step means, what is waiting for confirmation, what is left to pay with its button, and the history with links to watch again. A new request takes one dialog with the format drawn to scale.

FIRST VIEWPORT: header (logo, Mes commandes, Le site, yellow Nouvelle commande, account chip). Greeting h1 and a one-line summary of counts. Main column: Prochaine livraison with date, countdown, the order line and the six-step track with its playhead; right rail: what remains of the client's lives, billing, question, account.

Signature interaction and motion grammar: the playhead travels once from the start of the track to the current step; the chosen format card gains its crop marks. Everything else is still. Reduced motion: playhead placed, no travel.

FORM: same seed as the home page, the client space drawn in round 4. seed:c1b5df5ba7cf8226

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## States

Loading, empty (no order yet), error (retry), signed out (sign-in panel), not configured (Supabase keys missing: the page says the space opens soon and payment links work as before), request sent, payment intent carried from the price list (`?payer=`).
