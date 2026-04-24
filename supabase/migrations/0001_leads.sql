-- supabase/migrations/0001_leads.sql
create extension if not exists "pgcrypto";

create table if not exists public.leads (
  id          uuid        primary key default gen_random_uuid(),
  email       text        not null,
  name        text,
  created_at  timestamptz not null default now()
);

create index if not exists leads_email_idx      on public.leads (email);
create index if not exists leads_created_at_idx on public.leads (created_at desc);

alter table public.leads enable row level security;

-- anon can ONLY insert (bounded email length); no select policy → reads return empty
drop policy if exists "public insert" on public.leads;
create policy "public insert"
  on public.leads for insert to anon
  with check (char_length(email) between 5 and 254);
