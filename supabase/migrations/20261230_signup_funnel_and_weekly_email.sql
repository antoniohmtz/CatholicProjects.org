-- CatholicProjects.org sign-up funnel counts and weekly liturgical email consent.
-- Run this in the Supabase SQL Editor. Do not run it from the app.
-- Safe to run more than once.
-- Funnel events store path, language, and a short label only. No email or user id.
-- Weekly email consent is optional and unchecked by default. This migration does not send email.

-- ---------------------------------------------------------------------------
-- Weekly liturgical email consent on member profiles
-- ---------------------------------------------------------------------------

alter table public.profiles
  add column if not exists weekly_liturgical_email boolean not null default false;

alter table public.profiles
  add column if not exists weekly_liturgical_email_at timestamptz;

comment on column public.profiles.weekly_liturgical_email is
  'True when the member asked for a weekly note on the Church year. Default false.';
comment on column public.profiles.weekly_liturgical_email_at is
  'When the member last changed the weekly liturgical email choice.';

-- Copy consent from auth metadata when a new account is created, if present.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name, account_role, weekly_liturgical_email, weekly_liturgical_email_at)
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
    'member',
    lower(coalesce(new.raw_user_meta_data->>'weekly_liturgical_email', 'false')) in ('true', 't', '1'),
    case
      when lower(coalesce(new.raw_user_meta_data->>'weekly_liturgical_email', 'false')) in ('true', 't', '1')
        then now()
      else null
    end
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

-- ---------------------------------------------------------------------------
-- First-party funnel events on site_events
-- ---------------------------------------------------------------------------

alter table public.site_events drop constraint if exists site_events_type_allowed;
alter table public.site_events
  add constraint site_events_type_allowed
  check (
    event_type in (
      'page_view',
      'click',
      'preview_view',
      'download_click',
      'auth_prompt_shown',
      'auth_method_selected',
      'signup_complete',
      'pdf_download_complete'
    )
  );

drop policy if exists "anon insert site events" on public.site_events;
create policy "anon insert site events"
  on public.site_events
  for insert
  to anon
  with check (
    event_type in (
      'page_view',
      'click',
      'preview_view',
      'download_click',
      'auth_prompt_shown',
      'auth_method_selected',
      'signup_complete',
      'pdf_download_complete'
    )
  );

drop policy if exists "authenticated insert site events" on public.site_events;
create policy "authenticated insert site events"
  on public.site_events
  for insert
  to authenticated
  with check (
    event_type in (
      'page_view',
      'click',
      'preview_view',
      'download_click',
      'auth_prompt_shown',
      'auth_method_selected',
      'signup_complete',
      'pdf_download_complete'
    )
  );

comment on table public.site_events is
  'Anonymous CatholicProjects.org page views, clicks, and sign-up funnel counts. No personal identifiers.';
comment on column public.site_events.event_type is
  'page_view, click, or a first-party funnel step such as download_click.';
