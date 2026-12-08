# Espace client : brancher Supabase

L'espace client (`/espace`) garde les comptes et les commandes dans un projet Supabase, sur l'offre gratuite.
Tant que l'adresse et la clé de `src/config/account.ts` sont vides, le site marche comme avant : pas de bouton
« Se connecter », et les boutons des tarifs ouvrent directement Apa.

Comptez une demi-heure pour tout brancher.

## 1. Créer le projet

1. Sur [supabase.com](https://supabase.com), créez un compte puis **New project**.
2. **Region** : une région de l'Union européenne, par exemple Francfort. Notez-la dans `src/config/legal.ts`
   (`accountRegion`) : la page Confidentialité l'affiche.
3. **Database password** : générez-le et gardez-le dans votre gestionnaire de mots de passe. Il ne va nulle part
   dans le site.

## 2. Créer la base

**SQL Editor** → **New query** → collez tout le contenu de [`schema.sql`](schema.sql) → **Run**.

Le fichier crée deux tables (`profiles`, `orders`) et leurs règles d'accès. Il peut être relancé sans risque après
une mise à jour : il ne supprime rien.

## 3. Pas de connexion Discord

Les clients se connectent uniquement avec un lien reçu par e-mail (étape 6). La connexion Discord a été retirée le
7 décembre 2026 : le site ne la propose plus, et le fournisseur Discord est désactivé dans **Authentication** →
**Sign In / Providers** → **Discord**. Un compte créé avant avec Discord reste valable : son titulaire se connecte
avec le lien envoyé à la même adresse e-mail. Les boutons « Écrire sur Discord » du site servent seulement à vous
contacter.

## 4. Les adresses de retour

**Authentication** → **URL Configuration** :

- **Site URL** : `https://friizzeee.github.io`
- **Redirect URLs** (**Add URL**) :
  - `https://friizzeee.github.io/espace**`
  - `http://localhost:4321/espace**` (pour tester sur votre ordinateur)

Après la connexion, Supabase renvoie le client sur `/espace`, avec l'offre choisie quand il venait d'un bouton
« Payer ». Une adresse absente de cette liste est remplacée par la Site URL : le client atterrirait sur l'accueil.

## 5. Brancher le site

Dans `src/config/account.ts` :

- `url` : `https://<ref>.supabase.co`, où `<ref>` est l'identifiant qui suit `/project/` dans l'adresse de votre
  tableau de bord Supabase.
- `publicKey` : **Project Settings** → **API Keys** → la clé **publishable** (`sb_publishable_…`), ou l'ancienne clé
  `anon`.

Ces deux valeurs sont publiques par nature : ce sont les règles de la base qui protègent les commandes. Ne collez
jamais la clé **secret** (`sb_secret_…`) ni `service_role` : elles donnent tous les droits sur la base, et le build
s'arrête si vous le faites.

Publiez ensuite le site comme d'habitude. Les boutons « Payer » demandent alors de se connecter, et
« Se connecter » apparaît en haut de page, sous la méthode, sous les tarifs et dans le contact.

Le même jour, mettez la date du jour dans `updated` (`src/config/legal.ts`) : la page Confidentialité et les CGV
décrivent alors l'espace client, et leur date de mise à jour doit le montrer.

## 6. La connexion par e-mail

C'est la seule façon de se connecter : le client saisit son adresse, reçoit un lien et arrive sur son espace.
Supabase n'envoie ses propres e-mails qu'aux membres de votre équipe Supabase, en petit nombre : il faut donc un
service d'envoi (6.1, fait le 7 décembre 2026 avec Gmail). Sans lui, un client qui demande un lien voit « L'envoi
n'a pas marché ».

### 6.1 Envoyer depuis nether.1support@gmail.com

1. Sur ce compte Google, activez la validation en deux étapes, puis créez un **mot de passe d'application**
   (https://myaccount.google.com/apppasswords). Gardez-le pour l'étape suivante, nulle part ailleurs.
2. Supabase → **Authentication** → **Emails** → **SMTP Settings**
   (https://supabase.com/dashboard/project/shzwlhrnshqwbawsvrdk/auth/smtp) → **Enable custom SMTP** :
   - Sender email : `nether.1support@gmail.com` · Sender name : `nether`
   - Host : `smtp.gmail.com` · Port : `587` · Username : `nether.1support@gmail.com`
   - Password : le mot de passe d'application (16 lettres, sans espaces)
3. **Authentication** → **Rate Limits** : « Rate limit for sending emails » est à 30 par heure ; c'est assez pour
   commencer. Au-delà, le client lit « Trop de liens envoyés cette heure-ci ».

Gmail limite l'envoi à quelques centaines d'e-mails par jour : largement assez pour des liens de connexion. Si un
jour cela ne suffit plus, un service d'envoi (Brevo, Resend…) se branche au même endroit.

### 6.2 Les e-mails en français

**Authentication** → **Emails** → **Templates** (https://supabase.com/dashboard/project/shzwlhrnshqwbawsvrdk/auth/templates) :

| Modèle Supabase | Objet | Corps à coller |
|---|---|---|
| Magic link | Votre lien de connexion nether | `supabase/emails/connexion.html` |
| Confirm sign up | Confirmez votre adresse pour nether | `supabase/emails/inscription.html` |

Le premier lien d'une nouvelle adresse passe par « Confirm sign up », les suivants par « Magic link ». Gardez ces
e-mails courts et sans publicité : les filtres anti-spam se méfient des e-mails de connexion « marketing ».

### 6.3 Tester

Ouvrez `/connexion` dans une fenêtre privée, entrez une adresse à vous qui n'est pas dans l'équipe Supabase, puis
cliquez sur le lien reçu : vous devez arriver sur `/espace`, connecté. Si l'e-mail arrive dans les indésirables,
marquez-le « non spam » une fois.

## Au quotidien : suivre les commandes

Le plus simple : la page **`/admin`** du site, connecté avec le compte du monteur. Elle liste toutes les
commandes (les demandes à confirmer en premier, encadrées de jaune), avec le client, le lien des rushs et ses
consignes, et un formulaire par commande pour remplir les colonnes ci-dessous. L'onglet affiche le nombre de
demandes à confirmer et se met à jour toutes les minutes. Le compte du monteur est celui marqué `is_admin` :

```sql
update public.profiles set is_admin = true where email = '<votre e-mail>';
```

Sans cette page, tout se fait aussi dans **Table Editor** → `orders`. Une demande envoyée depuis l'espace arrive
avec le statut `requested`. Un client ne peut que lire ses commandes et envoyer une demande : les colonnes
ci-dessous ne s'écrivent que par vous.

| Statut        | Quand                                    | À remplir                                                       | Ce que voit le client                  |
| ------------- | ---------------------------------------- | --------------------------------------------------------------- | -------------------------------------- |
| `requested`   | La demande vient d'arriver               | rien                                                            | « À confirmer »                        |
| `confirmed`   | Délai et tarif convenus avec le client   | `due_on`, `price_usd`, `billing`, et `title` si vous voulez     | La prochaine livraison et sa date      |
| `in_progress` | Le montage avance                        | `step`, de 0 à 5                                                | L'étape en cours, sur les six          |
| `delivered`   | La vidéo est livrée                      | `delivered_at`, `delivery_url`, `durations`, `live_duration`    | « À régler », avec le bouton de paiement |
| `paid`        | Le paiement est reçu                     | `paid_at`                                                       | L'historique de ses commandes          |
| `cancelled`   | La commande est abandonnée               | rien                                                            | Plus rien                              |

Les étapes (`step`) : 0 Analyse, 1 Sélection, 2 Montage, 3 Sound design, 4 Effets, 5 Finitions.

Les durées s'écrivent comme on les lit : `3 h 40` ou `1:12:30` pour le live, `13:52` ou `0:41, 0:58, 1:12` pour
les vidéos livrées. Une commande livrée dont les deux durées sont remplies entre dans le total « Ce qui reste de vos
lives ».

Pour une commande passée sur Discord par un client qui a déjà un compte : **Insert row**, avec son identifiant dans
`client_id` (table `profiles`, ou **Authentication** → **Users**).

### Le bouton de paiement

Le client ne voit jamais un bouton qui ferait payer autre chose que le montant affiché :

- **Une vidéo au prix d'une offre du site** : laissez `pay_url` vide. Le bouton reprend le lien Apa de l'offre
  (même format, même façon de régler). Si vous remplissez `price_usd`, mettez le prix plein de l'offre, celui de la
  page Apa.
- **Tout autre montant** (plusieurs vidéos, tarif sur mesure) : créez sur Apa un lien de paiement de ce montant,
  puis remplissez `pay_url` (il doit commencer par `https://apa.app/pay/`) et `price_usd`.
- Sinon, le client voit « Demander le lien de paiement », qui ouvre Discord.

La connexion avant de payer est une étape, pas un verrou : les pages Apa restent publiques.

## Supprimer un client

**Authentication** → **Users** → le client → **Delete user**. Son profil et ses commandes sont effacés avec lui.
Gardez à part ce que la loi oblige à conserver (factures, pièces comptables).

## Garder le projet éveillé

L'offre gratuite met en pause un projet resté 7 jours sans activité : l'espace client ne répondrait plus. La tâche
[`.github/workflows/supabase-keep-alive.yml`](../.github/workflows/supabase-keep-alive.yml) l'interroge tous les
3 jours, dès que `src/config/account.ts` est rempli.

GitHub arrête les tâches planifiées d'un dépôt public resté 60 jours sans modification, et vous prévient par
e-mail : relancez-la depuis l'onglet **Actions** du dépôt. Si le projet est quand même en pause, relancez-le depuis
le tableau de bord Supabase (**Restore project**).

## Facultatif : être prévenu sur Discord

Pour recevoir un message à chaque nouvelle demande :

1. **Database** → **Extensions** : activez `pg_net`.
2. Dans Discord, sur un salon privé : **Modifier le salon** → **Intégrations** → **Webhooks** → **Nouveau webhook**
   → **Copier l'URL du webhook**.
3. Dans **SQL Editor** (jamais dans un fichier du dépôt, qui est public) :

   ```sql
   select vault.create_secret('<URL du webhook>', 'discord_webhook');
   ```

Sans ce secret, rien n'est envoyé. Une notification ratée ne bloque jamais une demande.

## Ce qui est public, ce qui ne l'est pas

| Public (dans le site)              | Secret (jamais dans ce dépôt)                                     |
| ---------------------------------- | ----------------------------------------------------------------- |
| L'adresse du projet                | Le mot de passe de la base                                        |
| La clé publishable (ou `anon`)     | Les clés `sb_secret_…` et `service_role`                          |
|                                    | Le Client Secret Discord (il vit dans Supabase)                   |
|                                    | L'URL du webhook Discord (elle vit dans le coffre de Supabase)    |

## Tester sans Supabase

`npm run dev`, puis `http://localhost:4321/espace?demo` : un espace rempli de commandes d'exemple, visible
seulement en local. Variantes : `?demo=empty` (aucune commande), `?demo=out` (déconnecté), `?demo=error`
(chargement raté).
