-- Parish community tables for CatholicProjects.org
-- Run this in the Supabase SQL editor when you are ready to store
-- Thursday Parish Prep sign-ups and worksheet requests.
-- Both tables accept anonymous inserts from the public site.
-- No names are collected.

create extension if not exists pgcrypto;

create table if not exists public.parish_prep_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  role text,
  language text not null default 'en',
  created_at timestamptz not null default now(),
  constraint parish_prep_subscribers_email_format
    check (email ~* '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'),
  constraint parish_prep_subscribers_role_allowed
    check (role is null or role in ('catechist', 'parishioner', 'teacher')),
  constraint parish_prep_subscribers_language_allowed
    check (language in ('en', 'es', 'both'))
);

create unique index if not exists parish_prep_subscribers_email_uidx
  on public.parish_prep_subscribers (lower(email));

create table if not exists public.worksheet_requests (
  id uuid primary key default gen_random_uuid(),
  topic text not null,
  grade_level text not null,
  email text,
  created_at timestamptz not null default now(),
  constraint worksheet_requests_topic_present check (char_length(trim(topic)) > 0),
  constraint worksheet_requests_grade_present check (char_length(trim(grade_level)) > 0)
);

alter table public.parish_prep_subscribers enable row level security;
alter table public.worksheet_requests enable row level security;

drop policy if exists "anon insert parish prep" on public.parish_prep_subscribers;
create policy "anon insert parish prep"
  on public.parish_prep_subscribers
  for insert
  to anon
  with check (true);

drop policy if exists "anon insert worksheet requests" on public.worksheet_requests;
create policy "anon insert worksheet requests"
  on public.worksheet_requests
  for insert
  to anon
  with check (true);

comment on table public.parish_prep_subscribers is
  'Optional Thursday Parish Prep emails. Email, optional role, and language only.';
comment on table public.worksheet_requests is
  'Parish worksheet requests. Topic, grade, and optional email only.';
