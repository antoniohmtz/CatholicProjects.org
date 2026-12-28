-- CatholicProjects.org admin dashboard access through the signed-in admin session.
-- Safe to copy-paste and run in the Supabase SQL editor more than once.
-- Lets /portal/admin read member, download, request, and visit rows with RLS
-- when SUPABASE_SERVICE_ROLE_KEY is missing or cannot read those tables.
-- Does not drop existing user or self-row policies.
-- site_events stores page path, optional click label, referrer host, and language only.
-- No IP address, user id, email, cookie, or fingerprint is stored.

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------------------
-- is_admin() — security definer so RLS policies never recurse on profiles
-- ---------------------------------------------------------------------------

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.profiles
    where id = auth.uid()
      and account_role = 'admin'
  );
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to authenticated;
grant execute on function public.is_admin() to service_role;

comment on function public.is_admin() is
  'True when the signed-in user has account_role admin. Security definer to avoid RLS recursion.';

-- ---------------------------------------------------------------------------
-- site_events
-- ---------------------------------------------------------------------------

create table if not exists public.site_events (
  id uuid primary key default gen_random_uuid(),
  event_type text not null,
  path text not null,
  label text,
  referrer_host text,
  lang text,
  created_at timestamptz not null default now()
);

create index if not exists site_events_created_at_idx
  on public.site_events (created_at desc);

create index if not exists site_events_type_created_idx
  on public.site_events (event_type, created_at desc);

alter table public.site_events enable row level security;

grant insert on public.site_events to anon;
grant insert, select on public.site_events to authenticated;
grant all on public.site_events to service_role;

drop policy if exists "anon insert site events" on public.site_events;
create policy "anon insert site events"
  on public.site_events
  for insert
  to anon
  with check (event_type in ('page_view', 'click'));

drop policy if exists "authenticated insert site events" on public.site_events;
create policy "authenticated insert site events"
  on public.site_events
  for insert
  to authenticated
  with check (event_type in ('page_view', 'click'));

drop policy if exists "admins select site events" on public.site_events;
create policy "admins select site events"
  on public.site_events
  for select
  to authenticated
  using (public.is_admin());

comment on table public.site_events is
  'Anonymous CatholicProjects.org page views and key clicks. No personal identifiers.';

-- ---------------------------------------------------------------------------
-- Admin SELECT (and feedback UPDATE) through the signed-in admin session
-- ---------------------------------------------------------------------------

do $$
begin
  if to_regclass('public.profiles') is not null then
    execute 'grant select on public.profiles to authenticated';
    execute 'drop policy if exists "admins select all profiles" on public.profiles';
    execute $policy$
      create policy "admins select all profiles"
        on public.profiles
        for select
        to authenticated
        using (public.is_admin())
    $policy$;
  end if;
end $$;

do $$
begin
  if to_regclass('public.printable_downloads') is not null then
    execute 'grant select on public.printable_downloads to authenticated';
    execute 'drop policy if exists "admins select all printable downloads" on public.printable_downloads';
    execute $policy$
      create policy "admins select all printable downloads"
        on public.printable_downloads
        for select
        to authenticated
        using (public.is_admin())
    $policy$;
  end if;
end $$;

do $$
begin
  if to_regclass('public.worksheet_requests') is not null then
    execute 'grant select on public.worksheet_requests to authenticated';
    execute 'drop policy if exists "admins select all worksheet requests" on public.worksheet_requests';
    execute $policy$
      create policy "admins select all worksheet requests"
        on public.worksheet_requests
        for select
        to authenticated
        using (public.is_admin())
    $policy$;
  end if;
end $$;

do $$
begin
  if to_regclass('public.parish_prep_subscribers') is not null then
    execute 'grant select on public.parish_prep_subscribers to authenticated';
    execute 'drop policy if exists "admins select all parish prep subscribers" on public.parish_prep_subscribers';
    execute $policy$
      create policy "admins select all parish prep subscribers"
        on public.parish_prep_subscribers
        for select
        to authenticated
        using (public.is_admin())
    $policy$;
  end if;
end $$;

do $$
begin
  if to_regclass('public.feedback_messages') is not null then
    execute 'grant select, update on public.feedback_messages to authenticated';
    execute 'drop policy if exists "admins select all feedback" on public.feedback_messages';
    execute $policy$
      create policy "admins select all feedback"
        on public.feedback_messages
        for select
        to authenticated
        using (public.is_admin())
    $policy$;

    execute 'drop policy if exists "admins update all feedback" on public.feedback_messages';
    execute $policy$
      create policy "admins update all feedback"
        on public.feedback_messages
        for update
        to authenticated
        using (public.is_admin())
        with check (public.is_admin())
    $policy$;
  end if;
end $$;
