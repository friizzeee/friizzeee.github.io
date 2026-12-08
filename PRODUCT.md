# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

French-speaking content creators who stream or publish long videos: streamers and YouTubers (crypto and trading lives, clash and debate lives, Fortnite gaming). They have hours of live footage and need it cut into a YouTube best-of (10 minutes and more) and vertical shorts (TikTok, Instagram Reels). They arrive from a Discord message or a shared link, on a phone or a computer, and decide quickly: they want to see real edits, know the price, and talk to the editor.

## Product Purpose

The site of **nether**, a freelance video editor (monteur vidéo). It must get a creator to watch real edits, understand the offers and prices, and send a message on Discord. Success is a Discord message (or an e-mail) about a project; payment happens later, after delivery.

## Positioning

nether turns long lives into the minutes worth watching, and cuts shorts from the same live. Two services, named the way creators name them: **clipping** (vertical shorts cut from lives, 9:16, TikTok and Reels) and **montage vidéo** (YouTube best-ofs of 10 minutes and more, 16:9). The proof is measured on real work: four lives of Marty (7 h 07 min) became an 18 min 15 best-of; a 3 h 10 live of Golden Boy became 13 min 48; a 1 h 11 Fortnite live of Nyxopérateur became 10 min 07 in 1080p60. The editor follows crypto, trading and finance closely (a personal interest, not a profession) and understands those subjects without explanation. The client pays only after the video is delivered.

## Operating Context

- Contact happens on Discord (profile link and handle `frizze_1d`), or by e-mail (`nether.1support@gmail.com`). A first-message template can be copied from the site.
- Payment: hosted Apa pages (apa.app, crypto: USDT, USDC, BTC, ETH, SOL…). The site only links to them.
- Offers: 2 formats (short video 9:16, long video 16:9) × 2 ways to pay (once, after delivery; or at the end of the month for regular clients, never a subscription). Amounts, links, promo codes and their end dates live in `src/config/payment.ts`.
- Hosting: GitHub Pages (100 MB per file, 1 GB for the whole site); NainSpeed videos are served by a second Pages site, `nether-videos`.

## Capabilities and Constraints

- Static Astro site, French only, formal "vous".
- Pages: home, portfolio (index and one page per project), contact, legal pages (mentions légales, confidentialité and cookies, CGV), 404.
- Video player with chapters, quality choice (1080p / 720p / 480p), parts played in sequence, keyboard control.
- Works without JavaScript and with reduced motion (content stays readable and complete).
- The behind-the-scenes FilmCraft video ("Coulisses") is being remade: until then it is announced as coming soon ("Prochainement"), never shown.
- Legal identity fields in `src/config/legal.ts` are still to be filled by the owner: never invent them.

## Brand Commitments

- Name: **nether**, lowercase. Role: monteur vidéo freelance.
- Copy in French with "vous". Never claim things that are not measured or true.
- The current visual direction (night corridor, cream, tungsten, pills, script lettering) is being replaced; the logo mark (a filled frame next to an outlined frame) may be redrawn with the new direction.
- The user removed the English tagline "Raw footage in. Watch time out." from the home page: do not bring it back.
- Premium and simple, and a showcase of the product first: real edits are shown before anything is explained. The owner pointed to a one-column sales page (headline, the video right under it, checklist, proof, prices, FAQ) as the level of simplicity wanted, to be adapted to clipping and editing, never copied.
- No scrolling text bands (marquees) and no generic template look.

## Evidence on Hand

- Real edits with their files, posters, chapters and credits in `src/data/portfolio.ts`: Marty (best-of in 3 parts + 3 shorts), Golden Boy (best-of in 2 parts + 3 shorts), Nyxopérateur (best-of 1080p60 + 3 shorts).
- Measured facts about the Marty best-of (6-step method, loudness curve at −14.1 LUFS) in `src/data/method.ts` and `src/data/marty-loudness.ts`.
- Real Discord profile (avatar, display name, tag, bio) in `src/data/coulisses.ts`.
- Absent, never to be fabricated: testimonials, client logos, view counts or growth numbers, reviews, legal identity.

## Product Principles

1. Show the work before talking about it: real edits come first.
2. Every number on the site is measured on a real project.
3. One clear next step at every point: watch, see the price, write on Discord.
4. Fast on a phone: the visitor decides in seconds, often from a Discord link.
5. Honest about limits: what is not ready says so ("Prochainement"), what is not known is not invented.

## Accessibility & Inclusion

Readable and usable without JavaScript, with reduced motion, by keyboard and with a screen reader; touch targets of at least 44 px; captions and labels in French.
