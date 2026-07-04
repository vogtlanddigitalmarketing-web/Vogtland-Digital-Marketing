-- Initiales Schema für die Local-SEO-Website
-- Ausführen im Supabase Dashboard: SQL Editor -> New query -> einfügen -> Run

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------------------
-- Kontaktformular (/kontakt)
-- ---------------------------------------------------------------------------
create table if not exists public.contact_submissions (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  unternehmen text,
  nachricht text not null,
  erstellt_am timestamptz not null default now()
);

alter table public.contact_submissions enable row level security;
-- Bewusst keine Policies: RLS ist aktiv, aber es existiert keine Regel, die
-- anon/authenticated Zugriff erlaubt -> Tabelle ist per API nicht lesbar/schreibbar.
-- Der service_role Key (nur serverseitig, siehe src/lib/supabase/server.ts)
-- umgeht RLS und kann Zeilen einfügen. Im Supabase Dashboard (Table Editor)
-- bleibt die Tabelle für dich als Projekt-Owner trotzdem sichtbar und bearbeitbar.

-- ---------------------------------------------------------------------------
-- Onboarding-Formular (/onboarding)
-- ---------------------------------------------------------------------------
create table if not exists public.client_onboarding (
  id uuid primary key default gen_random_uuid(),
  firmenname text not null,
  branche text not null,
  strasse text not null,
  plz text not null,
  ort text not null,
  telefon text not null,
  website text,
  email text not null,
  oeffnungszeiten jsonb not null,
  kurzbeschreibung text not null,
  leistungen text not null,
  logo_pfad text,
  google_profil_vorhanden boolean not null default false,
  google_profil_link text,
  status text not null default 'neu' check (status in ('neu', 'in Bearbeitung', 'fertig')),
  erstellt_am timestamptz not null default now()
);

alter table public.client_onboarding enable row level security;
-- Auch hier: keine Policies -> kein öffentlicher Zugriff, nur service_role.

-- ---------------------------------------------------------------------------
-- Storage-Bucket für Logo-/Foto-Upload im Onboarding-Formular
-- ---------------------------------------------------------------------------
insert into storage.buckets (id, name, public)
values ('onboarding-uploads', 'onboarding-uploads', false)
on conflict (id) do nothing;

-- Keine Storage-Policies für anon/authenticated -> Upload/Download nur über
-- den service_role Key (serverseitig), genau wie bei den Tabellen oben.
