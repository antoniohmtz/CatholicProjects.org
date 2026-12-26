-- CatholicProjects.org member profiles and feedback
-- Run this in the Supabase SQL editor. It is safe to run more than once.
-- Creates public.profiles and public.feedback_messages, with RLS,
-- a new-user trigger, and a backfill for existing accounts.
-- No personal names are stored in this migration.

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------------------
-- profiles
-- ---------------------------------------------------------------------------

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text,
  full_name text,
  title text,
  parish_name text,
  city text,
  state_region text,
  country text,
  grade_level text,
  faith_background text,
  how_heard text,
  primary_interest text,
  preferred_language text not null default 'en',
  account_role text not null default 'member',
  onboarding_completed boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles add column if not exists email text;
alter table public.profiles add column if not exists full_name text;
alter table public.profiles add column if not exists title text;
alter table public.profiles add column if not exists parish_name text;
alter table public.profiles add column if not exists city text;
alter table public.profiles add column if not exists state_region text;
alter table public.profiles add column if not exists country text;
alter table public.profiles add column if not exists grade_level text;
alter table public.profiles add column if not exists faith_background text;
alter table public.profiles add column if not exists how_heard text;
alter table public.profiles add column if not exists primary_interest text;
alter table public.profiles add column if not exists preferred_language text;
alter table public.profiles add column if not exists account_role text;
alter table public.profiles add column if not exists onboarding_completed boolean;
alter table public.profiles add column if not exists created_at timestamptz;
alter table public.profiles add column if not exists updated_at timestamptz;

update public.profiles
set preferred_language = 'en'
where preferred_language is null or preferred_language not in ('en', 'es');

update public.profiles
set account_role = 'member'
where account_role is null or account_role not in ('member', 'admin');

update public.profiles
set onboarding_completed = false
where onboarding_completed is null;

update public.profiles
set created_at = now()
where created_at is null;

update public.profiles
set updated_at = now()
where updated_at is null;

alter table public.profiles alter column preferred_language set default 'en';
alter table public.profiles alter column preferred_language set not null;
alter table public.profiles alter column account_role set default 'member';
alter table public.profiles alter column account_role set not null;
alter table public.profiles alter column onboarding_completed set default false;
alter table public.profiles alter column onboarding_completed set not null;
alter table public.profiles alter column created_at set default now();
alter table public.profiles alter column created_at set not null;
alter table public.profiles alter column updated_at set default now();
alter table public.profiles alter column updated_at set not null;

alter table public.profiles drop constraint if exists profiles_preferred_language_allowed;
alter table public.profiles
  add constraint profiles_preferred_language_allowed
  check (preferred_language in ('en', 'es'));

alter table public.profiles drop constraint if exists profiles_account_role_allowed;
alter table public.profiles
  add constraint profiles_account_role_allowed
  check (account_role in ('member', 'admin'));

alter table public.profiles drop constraint if exists profiles_title_allowed;
alter table public.profiles
  add constraint profiles_title_allowed
  check (
    title is null
    or title in (
      'personal_study',
      'exploring_faith',
      'parent_homeschool',
      'educator_researcher',
      'catechist',
      'dre_coordinator',
      'catholic_school_teacher',
      'clergy_religious',
      'youth_minister',
      'volunteer',
      'parishioner',
      'other'
    )
  );

alter table public.profiles drop constraint if exists profiles_faith_background_allowed;
alter table public.profiles
  add constraint profiles_faith_background_allowed
  check (
    faith_background is null
    or faith_background in (
      'catholic',
      'returning_exploring',
      'other_christian',
      'other_or_none',
      'prefer_not_to_say'
    )
  );

alter table public.profiles drop constraint if exists profiles_how_heard_allowed;
alter table public.profiles
  add constraint profiles_how_heard_allowed
  check (
    how_heard is null
    or how_heard in (
      'facebook',
      'instagram',
      'youtube',
      'tiktok',
      'parish_or_teacher',
      'search',
      'other'
    )
  );

alter table public.profiles drop constraint if exists profiles_primary_interest_allowed;
alter table public.profiles
  add constraint profiles_primary_interest_allowed
  check (
    primary_interest is null
    or primary_interest in (
      'faith_formation',
      'sacrament_prep',
      'saint_stories',
      'family_home',
      'spanish_resources',
      'exploring'
    )
  );

create index if not exists profiles_account_role_idx
  on public.profiles (account_role);

create index if not exists profiles_onboarding_completed_idx
  on public.profiles (onboarding_completed);

-- ---------------------------------------------------------------------------
-- updated_at
-- ---------------------------------------------------------------------------

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists profiles_set_updated_at on public.profiles;
create trigger profiles_set_updated_at
  before update on public.profiles
  for each row
  execute procedure public.set_updated_at();

-- ---------------------------------------------------------------------------
-- is_admin() — security definer so RLS policies never recurse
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

-- ---------------------------------------------------------------------------
-- Keep members from changing account_role on their own row
-- ---------------------------------------------------------------------------

create or replace function public.protect_profile_account_role()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.id is distinct from old.id then
    raise exception 'profiles.id cannot be changed';
  end if;

  if new.account_role is distinct from old.account_role then
    if auth.uid() is null then
      return new;
    end if;
    if not public.is_admin() then
      raise exception 'account_role cannot be changed';
    end if;
  end if;

  return new;
end;
$$;

drop trigger if exists profiles_protect_account_role on public.profiles;
create trigger profiles_protect_account_role
  before update on public.profiles
  for each row
  execute procedure public.protect_profile_account_role();

-- ---------------------------------------------------------------------------
-- Create a profile row when a new auth user is inserted
-- ---------------------------------------------------------------------------

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name, account_role)
  values (
    new.id,
    new.email,
    nullif(
      trim(
        coalesce(
          new.raw_user_meta_data->>'full_name',
          new.raw_user_meta_data->>'name',
          ''
        )
      ),
      ''
    ),
    'member'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

revoke all on function public.handle_new_user() from public;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row
  execute procedure public.handle_new_user();

insert into public.profiles (id, email, full_name, account_role)
select
  users.id,
  users.email,
  nullif(
    trim(
      coalesce(
        users.raw_user_meta_data->>'full_name',
        users.raw_user_meta_data->>'name',
        ''
      )
    ),
    ''
  ),
  'member'
from auth.users as users
on conflict (id) do nothing;

-- ---------------------------------------------------------------------------
-- profiles RLS
-- ---------------------------------------------------------------------------

alter table public.profiles enable row level security;

drop policy if exists "users select own profile" on public.profiles;
create policy "users select own profile"
  on public.profiles
  for select
  to authenticated
  using (auth.uid() = id);

drop policy if exists "admins select all profiles" on public.profiles;
create policy "admins select all profiles"
  on public.profiles
  for select
  to authenticated
  using (public.is_admin());

drop policy if exists "users insert own member profile" on public.profiles;
create policy "users insert own member profile"
  on public.profiles
  for insert
  to authenticated
  with check (auth.uid() = id and account_role = 'member');

drop policy if exists "users update own profile" on public.profiles;
create policy "users update own profile"
  on public.profiles
  for update
  to authenticated
  using (auth.uid() = id)
  with check (auth.uid() = id);

grant select, insert, update on public.profiles to authenticated;
grant all on public.profiles to service_role;

comment on table public.profiles is
  'CatholicProjects.org member profiles. One row per signed-in account.';
comment on column public.profiles.title is
  'Member role or title, such as catechist, personal study, or exploring the Catholic faith.';
comment on column public.profiles.parish_name is
  'Optional parish, school, or organization name.';
comment on column public.profiles.country is
  'Optional country, useful for international and Spanish-speaking visitors.';
comment on column public.profiles.faith_background is
  'Optional faith background, including visitors returning, exploring, or outside the Church.';
comment on column public.profiles.how_heard is
  'Optional note of how the member found CatholicProjects.org.';
comment on column public.profiles.primary_interest is
  'Optional primary interest, such as faith formation printables or saint stories.';
comment on column public.profiles.account_role is
  'member or admin. Members cannot change this value from the client.';
comment on function public.is_admin() is
  'True when the signed-in user has account_role admin. Security definer to avoid RLS recursion.';

-- ---------------------------------------------------------------------------
-- feedback_messages
-- ---------------------------------------------------------------------------

create table if not exists public.feedback_messages (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users (id) on delete set null,
  email text,
  full_name text,
  parish_name text,
  city text,
  category text not null default 'general',
  subject text not null,
  message text not null,
  status text not null default 'new',
  created_at timestamptz not null default now()
);

alter table public.feedback_messages add column if not exists user_id uuid;
alter table public.feedback_messages add column if not exists email text;
alter table public.feedback_messages add column if not exists full_name text;
alter table public.feedback_messages add column if not exists parish_name text;
alter table public.feedback_messages add column if not exists city text;
alter table public.feedback_messages add column if not exists category text;
alter table public.feedback_messages add column if not exists subject text;
alter table public.feedback_messages add column if not exists message text;
alter table public.feedback_messages add column if not exists status text;
alter table public.feedback_messages add column if not exists created_at timestamptz;

update public.feedback_messages
set category = 'general'
where category is null
   or category not in ('resource_request', 'general', 'feedback', 'issue');

update public.feedback_messages
set status = 'new'
where status is null or status not in ('new', 'reviewed', 'resolved');

update public.feedback_messages
set created_at = now()
where created_at is null;

alter table public.feedback_messages alter column category set default 'general';
alter table public.feedback_messages alter column category set not null;
alter table public.feedback_messages alter column status set default 'new';
alter table public.feedback_messages alter column status set not null;
alter table public.feedback_messages alter column created_at set default now();
alter table public.feedback_messages alter column created_at set not null;

alter table public.feedback_messages drop constraint if exists feedback_messages_category_allowed;
alter table public.feedback_messages
  add constraint feedback_messages_category_allowed
  check (category in ('resource_request', 'general', 'feedback', 'issue'));

alter table public.feedback_messages drop constraint if exists feedback_messages_status_allowed;
alter table public.feedback_messages
  add constraint feedback_messages_status_allowed
  check (status in ('new', 'reviewed', 'resolved'));

alter table public.feedback_messages drop constraint if exists feedback_messages_subject_present;
alter table public.feedback_messages
  add constraint feedback_messages_subject_present
  check (char_length(trim(subject)) > 0);

alter table public.feedback_messages drop constraint if exists feedback_messages_message_present;
alter table public.feedback_messages
  add constraint feedback_messages_message_present
  check (char_length(trim(message)) > 0);

create index if not exists feedback_messages_user_id_idx
  on public.feedback_messages (user_id);

create index if not exists feedback_messages_created_at_idx
  on public.feedback_messages (created_at desc);

create index if not exists feedback_messages_status_idx
  on public.feedback_messages (status);

alter table public.feedback_messages enable row level security;

drop policy if exists "users insert own feedback" on public.feedback_messages;
create policy "users insert own feedback"
  on public.feedback_messages
  for insert
  to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "users select own feedback" on public.feedback_messages;
create policy "users select own feedback"
  on public.feedback_messages
  for select
  to authenticated
  using (auth.uid() = user_id);

drop policy if exists "admins select all feedback" on public.feedback_messages;
create policy "admins select all feedback"
  on public.feedback_messages
  for select
  to authenticated
  using (public.is_admin());

drop policy if exists "admins update all feedback" on public.feedback_messages;
create policy "admins update all feedback"
  on public.feedback_messages
  for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

grant select, insert on public.feedback_messages to authenticated;
grant update on public.feedback_messages to authenticated;
grant all on public.feedback_messages to service_role;

comment on table public.feedback_messages is
  'CatholicProjects.org contact and feedback notes from signed-in members.';
comment on column public.feedback_messages.category is
  'resource_request, general, feedback, or issue.';
comment on column public.feedback_messages.status is
  'new, reviewed, or resolved.';
