-- CatholicProjects.org anonymous visit and click counts.
-- Run this once in the Supabase SQL editor.
-- Stores page path, optional click label, referrer host, and language only.
-- No IP address, user id, email, cookie, or fingerprint is stored.
-- Share / Copy link actions are never recorded.
-- Public visitors cannot read this table. The site inserts through the server.

create extension if not exists pgcrypto;

create table if not exists public.site_events (
  id uuid primary key default gen_random_uuid(),
  event_type text not null,
  path text not null,
  label text,
  referrer_host text,
  lang text,
  created_at timestamptz not null default now(),
  constraint site_events_type_allowed
    check (event_type in ('page_view', 'click')),
  constraint site_events_path_present
    check (char_length(trim(path)) > 0),
  constraint site_events_lang_allowed
    check (lang is null or lang in ('en', 'es'))
);

create index if not exists site_events_created_at_idx
  on public.site_events (created_at desc);

create index if not exists site_events_type_created_idx
  on public.site_events (event_type, created_at desc);

create index if not exists site_events_path_idx
  on public.site_events (path);

alter table public.site_events enable row level security;

revoke all on public.site_events from anon;
revoke all on public.site_events from authenticated;
grant all on public.site_events to service_role;

comment on table public.site_events is
  'Anonymous CatholicProjects.org page views and key clicks. No personal identifiers.';
comment on column public.site_events.event_type is
  'page_view or click.';
comment on column public.site_events.path is
  'Site pathname, such as / or /printables/saints/example.';
comment on column public.site_events.label is
  'Short click label. Null for page views.';
comment on column public.site_events.referrer_host is
  'External referrer hostname only. Null for direct or internal visits.';
