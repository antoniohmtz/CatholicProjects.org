-- Parish Portal download and print log for CatholicProjects.org
-- Run this in the Supabase SQL editor after enabling Auth
-- (email + password, and Google).
-- Authenticated users may insert their own rows.
-- The service role and the dashboard can read every row.

create extension if not exists pgcrypto;

create table if not exists public.printable_downloads (
  id uuid primary key default gen_random_uuid(),
  user_id uuid,
  email text,
  resource_slug text not null,
  resource_title text,
  action_type text not null,
  language text,
  created_at timestamptz default now(),
  constraint printable_downloads_slug_present
    check (char_length(trim(resource_slug)) > 0),
  constraint printable_downloads_action_allowed
    check (action_type in ('print', 'download')),
  constraint printable_downloads_language_allowed
    check (language is null or language in ('en', 'es'))
);

create index if not exists printable_downloads_email_idx
  on public.printable_downloads (email);

create index if not exists printable_downloads_user_id_idx
  on public.printable_downloads (user_id);

create index if not exists printable_downloads_resource_slug_idx
  on public.printable_downloads (resource_slug);

create index if not exists printable_downloads_created_at_idx
  on public.printable_downloads (created_at desc);

alter table public.printable_downloads enable row level security;

drop policy if exists "authenticated insert own printable downloads" on public.printable_downloads;
create policy "authenticated insert own printable downloads"
  on public.printable_downloads
  for insert
  to authenticated
  with check (auth.uid() = user_id);

comment on table public.printable_downloads is
  'Parish Portal print and download events. One row per signed-in use of a printable.';
