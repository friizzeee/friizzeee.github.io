-- ─────────────────────────────────────────────────────────────
--  ESPACE CLIENT nether : la base Supabase
--  À exécuter une fois : Supabase → SQL Editor → New query → coller tout ce fichier → Run.
--  Il peut être relancé sans risque : rien n'est supprimé, tout est créé « si absent » ou remplacé.
--  Mode d'emploi : supabase/README.md.
--
--  Ce que la base garantit, quel que soit le code du site :
--    - un client ne lit que son profil et ses commandes ;
--    - il ne peut qu'envoyer une demande (format, nombre, lien, date souhaitée, consignes) ;
--    - statut, étapes, dates, prix et liens ne s'écrivent que par le monteur (/admin, ou le tableau de bord Supabase).
-- ─────────────────────────────────────────────────────────────


-- ── Profils : une ligne par compte, remplie à la première connexion ──

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text,
  discord text,
  email text,
  created_at timestamptz not null default now()
);

comment on table public.profiles is 'Un client de l''espace : son nom, son pseudo Discord et son e-mail.';

-- Discord : nom affiché (global_name) et pseudo (full_name) ; lien par e-mail : l'adresse seule.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, display_name, discord, email)
  values (
    new.id,
    coalesce(new.raw_user_meta_data -> 'custom_claims' ->> 'global_name', new.raw_user_meta_data ->> 'full_name'),
    case when new.raw_app_meta_data ->> 'provider' = 'discord' then new.raw_user_meta_data ->> 'full_name' end,
    new.email
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

-- Fonction de déclencheur : personne n'a à l'appeler par l'API (Supabase l'ouvre par défaut à anon et authenticated).
revoke execute on function public.handle_new_user() from public, anon, authenticated;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Les comptes créés avant ce fichier reçoivent aussi leur profil.
insert into public.profiles (id, display_name, discord, email)
select
  u.id,
  coalesce(u.raw_user_meta_data -> 'custom_claims' ->> 'global_name', u.raw_user_meta_data ->> 'full_name'),
  case when u.raw_app_meta_data ->> 'provider' = 'discord' then u.raw_user_meta_data ->> 'full_name' end,
  u.email
from auth.users u
on conflict (id) do nothing;


-- ── Commandes ──

do $$
begin
  create type public.order_status as enum ('requested', 'confirmed', 'in_progress', 'delivered', 'paid', 'cancelled');
exception
  when duplicate_object then null;
end $$;

create table if not exists public.orders (
  id bigint generated always as identity primary key,
  client_id uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  created_at timestamptz not null default now(),

  -- La demande, envoyée par le client depuis « Nouvelle commande »
  format text not null check (format in ('long', 'short')),
  count smallint not null default 1 check (count between 1 and 20),
  source_url text not null check (source_url ~ '^https://' and char_length(source_url) <= 500),
  wanted_by date,
  notes text check (char_length(notes) <= 1000),

  -- Le suivi, rempli par vous dans le Table Editor
  title text check (char_length(title) <= 120),
  status public.order_status not null default 'requested',
  step smallint not null default 0 check (step between 0 and 5),
  billing text not null default 'une-fois' check (billing in ('une-fois', 'fin-de-mois')),
  due_on date,
  live_duration text check (char_length(live_duration) <= 40),
  durations text check (char_length(durations) <= 200),
  delivered_at timestamptz,
  delivery_url text check (delivery_url ~ '^https://' and char_length(delivery_url) <= 500),
  price_usd numeric(10, 2) check (price_usd >= 0),
  pay_url text check (pay_url ~ '^https://apa\.app/pay/.+'),
  paid_at timestamptz
);

create index if not exists orders_client_id_idx on public.orders (client_id);

comment on table public.orders is 'Les commandes de l''espace client. Le mode d''emploi de chaque colonne : supabase/README.md.';
comment on column public.orders.title is 'Nom affiché (« Best-of du live du 4 décembre »). Vide : « Vidéo longue », « 3 vidéos courtes ».';
comment on column public.orders.status is 'requested → confirmed → in_progress → delivered → paid (ou cancelled).';
comment on column public.orders.step is 'Étape en cours, de 0 (Analyse) à 5 (Finitions), pendant in_progress.';
comment on column public.orders.due_on is 'Date de livraison prévue, annoncée au client.';
comment on column public.orders.live_duration is 'Durée des sources : « 3 h 40 », « 1:12:30 ».';
comment on column public.orders.durations is 'Durée des vidéos livrées : « 13:52 », ou « 0:41, 0:58, 1:12 ».';
comment on column public.orders.delivery_url is 'Lien de la vidéo livrée (https).';
comment on column public.orders.price_usd is 'Montant à régler, en dollars : celui de la page Apa.';
comment on column public.orders.pay_url is 'Lien Apa propre à la commande, si le montant n''est pas celui d''une offre du site.';


-- ── Les règles d'accès ──

alter table public.profiles enable row level security;
alter table public.orders enable row level security;

-- Le monteur : le compte marqué is_admin voit et suit toutes les commandes sur /admin.
-- À poser une fois dans le SQL Editor (jamais depuis le site) :
--   update public.profiles set is_admin = true where email = '<votre e-mail>';
alter table public.profiles add column if not exists is_admin boolean not null default false;

-- Fonctions des règles, dans un schéma que l'API n'expose pas. Elles lisent les tables hors règles :
-- une règle de orders qui relirait orders boucle (« infinite recursion detected in policy »).
create schema if not exists private;
revoke all on schema private from public;
grant usage on schema private to authenticated;

create or replace function private.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce((select p.is_admin from public.profiles p where p.id = (select auth.uid())), false)
$$;

create or replace function private.pending_requests()
returns bigint
language sql
stable
security definer
set search_path = ''
as $$
  select count(*) from public.orders o where o.client_id = (select auth.uid()) and o.status = 'requested'
$$;

revoke execute on function private.is_admin(), private.pending_requests() from public, anon;
grant execute on function private.is_admin(), private.pending_requests() to authenticated;

drop policy if exists "Un client lit son profil" on public.profiles;
create policy "Un client lit son profil" on public.profiles
  for select to authenticated
  using ((select auth.uid()) = id or (select private.is_admin()));

drop policy if exists "Un client lit ses commandes" on public.orders;
create policy "Un client lit ses commandes" on public.orders
  for select to authenticated
  using ((select auth.uid()) = client_id or (select private.is_admin()));

-- Jusqu'à 5 demandes en attente : au-delà, la base refuse (le site l'explique au client).
drop policy if exists "Un client demande une vidéo" on public.orders;
create policy "Un client demande une vidéo" on public.orders
  for insert to authenticated
  with check (
    (select auth.uid()) = client_id
    and status = 'requested'
    and (select private.pending_requests()) < 5
  );

drop policy if exists "Le monteur suit les commandes" on public.orders;
create policy "Le monteur suit les commandes" on public.orders
  for update to authenticated
  using ((select private.is_admin()))
  with check ((select private.is_admin()));

-- Supabase ouvre par défaut toutes les colonnes : on ne laisse au client que la lecture et sa demande.
revoke all on public.profiles, public.orders from anon, authenticated;
grant select on public.profiles, public.orders to authenticated;
grant insert (format, count, source_url, wanted_by, notes) on public.orders to authenticated;
-- Le suivi : seul le monteur a une règle d'écriture (ci-dessus), un client ne modifie aucune ligne.
grant update (title, status, step, billing, due_on, live_duration, durations, delivered_at, delivery_url, price_usd, pay_url, paid_at)
  on public.orders to authenticated;


-- ── Pour la tâche GitHub qui garde le projet éveillé (.github/workflows/supabase-keep-alive.yml) ──
-- L'offre gratuite met en pause un projet resté 7 jours sans activité : l'espace client ne répondrait plus.

create or replace function public.ping()
returns text
language sql
stable
set search_path = ''
as $$ select 'ok'::text $$;

revoke execute on function public.ping() from public;
grant execute on function public.ping() to anon, authenticated;


-- ── Facultatif : être prévenu sur Discord à chaque nouvelle demande ──
-- 1. Supabase → Database → Extensions : activez « pg_net ».
-- 2. Discord → paramètres d'un salon privé → Intégrations → Webhooks → Nouveau webhook → Copier l'URL.
-- 3. Dans le SQL Editor, jamais dans ce fichier (il est public) :
--      select vault.create_secret('<URL du webhook>', 'discord_webhook');
-- Sans ce secret, rien n'est envoyé. Une notification ratée ne bloque jamais une demande.

create or replace function public.notify_new_order()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  hook text;
  who text;
begin
  select decrypted_secret into hook from vault.decrypted_secrets where name = 'discord_webhook' limit 1;
  if hook is null then
    return new;
  end if;
  select coalesce(p.display_name, p.discord, p.email) into who from public.profiles p where p.id = new.client_id;
  perform net.http_post(
    url := hook,
    body := jsonb_build_object(
      'content', format(
        'Nouvelle demande de %s : %s %s. Source : %s',
        coalesce(who, 'un client'),
        new.count,
        case when new.format = 'long' then 'vidéo(s) longue(s)' else 'vidéo(s) courte(s)' end,
        new.source_url
      ),
      -- Un nom d'utilisateur ne peut pas notifier tout le salon (@everyone).
      'allowed_mentions', jsonb_build_object('parse', jsonb_build_array())
    )
  );
  return new;
exception
  when others then
    return new;
end;
$$;

revoke execute on function public.notify_new_order() from public, anon, authenticated;

drop trigger if exists on_order_requested on public.orders;
create trigger on_order_requested
  after insert on public.orders
  for each row execute function public.notify_new_order();
