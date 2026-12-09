-- Schéma Supabase pour la landing (version RÉELLE, non branchée dans ce prototype).
-- Le prototype collecte les e-mails en local (database/leads-demo.json).
-- Pour passer au réel : exécute ce SQL dans Supabase (SQL Editor),
-- puis rebranche DepotLeads / DepotEvenements dans les routes pages/api/.

create table leads (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  role text not null check (role in ('vendeur','acheteur','les_deux')),
  secteur text not null check (secteur in ('bois','metal','les_deux')),
  consentement boolean not null default false,
  created_at timestamptz not null default now()
);
create unique index leads_email_unique on leads (lower(email));

create table evenements (
  id uuid primary key default gen_random_uuid(),
  type text not null,
  session_id text,
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

alter table leads enable row level security;
alter table evenements enable row level security;

grant usage on schema public to service_role;
grant all on table public.leads, public.evenements to service_role;
