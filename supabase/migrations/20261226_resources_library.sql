-- CatholicProjects.org printable resource library
-- Already applied in production. Kept here so the repo stays in sync.
-- Creates private PDF storage, public preview storage, and public.resources.
-- Admins manage every row and file through public.is_admin().
-- Signed-in members may read published rows only.
-- No personal names are stored in this migration.

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------------------
-- Storage buckets
-- ---------------------------------------------------------------------------

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  (
    'printable-pdfs',
    'printable-pdfs',
    false,
    26214400,
    array['application/pdf']
  ),
  (
    'printable-previews',
    'printable-previews',
    true,
    5242880,
    array['image/png', 'image/jpeg', 'image/webp']
  )
on conflict (id) do update
set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

-- ---------------------------------------------------------------------------
-- public.resources
-- ---------------------------------------------------------------------------

create table if not exists public.resources (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  category text not null,
  title_en text not null,
  title_es text,
  description_en text,
  description_es text,
  grade_range text,
  resource_type text not null default 'worksheet',
  en_color_pdf_path text,
  en_bw_pdf_path text,
  es_color_pdf_path text,
  es_bw_pdf_path text,
  en_color_preview_path text,
  en_bw_preview_path text,
  es_color_preview_path text,
  es_bw_preview_path text,
  status text not null default 'draft',
  sort_order integer not null default 0,
  created_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.resources add column if not exists slug text;
alter table public.resources add column if not exists category text;
alter table public.resources add column if not exists title_en text;
alter table public.resources add column if not exists title_es text;
alter table public.resources add column if not exists description_en text;
alter table public.resources add column if not exists description_es text;
alter table public.resources add column if not exists grade_range text;
alter table public.resources add column if not exists resource_type text;
alter table public.resources add column if not exists en_color_pdf_path text;
alter table public.resources add column if not exists en_bw_pdf_path text;
alter table public.resources add column if not exists es_color_pdf_path text;
alter table public.resources add column if not exists es_bw_pdf_path text;
alter table public.resources add column if not exists en_color_preview_path text;
alter table public.resources add column if not exists en_bw_preview_path text;
alter table public.resources add column if not exists es_color_preview_path text;
alter table public.resources add column if not exists es_bw_preview_path text;
alter table public.resources add column if not exists status text;
alter table public.resources add column if not exists sort_order integer;
alter table public.resources add column if not exists created_by uuid;
alter table public.resources add column if not exists created_at timestamptz;
alter table public.resources add column if not exists updated_at timestamptz;

update public.resources
set resource_type = 'worksheet'
where resource_type is null or char_length(trim(resource_type)) = 0;

update public.resources
set status = 'draft'
where status is null or status not in ('draft', 'published', 'archived');

update public.resources
set sort_order = 0
where sort_order is null;

update public.resources
set created_at = now()
where created_at is null;

update public.resources
set updated_at = now()
where updated_at is null;

alter table public.resources alter column resource_type set default 'worksheet';
alter table public.resources alter column resource_type set not null;
alter table public.resources alter column status set default 'draft';
alter table public.resources alter column status set not null;
alter table public.resources alter column sort_order set default 0;
alter table public.resources alter column sort_order set not null;
alter table public.resources alter column created_at set default now();
alter table public.resources alter column created_at set not null;
alter table public.resources alter column updated_at set default now();
alter table public.resources alter column updated_at set not null;

alter table public.resources drop constraint if exists resources_slug_key;
alter table public.resources add constraint resources_slug_key unique (slug);

alter table public.resources drop constraint if exists resources_category_allowed;
alter table public.resources
  add constraint resources_category_allowed
  check (category in ('mass', 'sacraments', 'saints', 'advent-christmas', 'lent-easter', 'liturgical-year'));

alter table public.resources drop constraint if exists resources_status_allowed;
alter table public.resources
  add constraint resources_status_allowed
  check (status in ('draft', 'published', 'archived'));

alter table public.resources drop constraint if exists resources_slug_present;
alter table public.resources
  add constraint resources_slug_present
  check (char_length(trim(slug)) > 0);

alter table public.resources drop constraint if exists resources_title_en_present;
alter table public.resources
  add constraint resources_title_en_present
  check (char_length(trim(title_en)) > 0);

create index if not exists resources_status_idx
  on public.resources (status);

create index if not exists resources_category_idx
  on public.resources (category);

create index if not exists resources_sort_order_idx
  on public.resources (sort_order, title_en);

create index if not exists resources_created_by_idx
  on public.resources (created_by);

drop trigger if exists resources_set_updated_at on public.resources;
create trigger resources_set_updated_at
  before update on public.resources
  for each row
  execute procedure public.set_updated_at();

alter table public.resources enable row level security;

drop policy if exists "admins manage all resources" on public.resources;
create policy "admins manage all resources"
  on public.resources
  for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "members select published resources" on public.resources;
create policy "members select published resources"
  on public.resources
  for select
  to authenticated
  using (status = 'published');

grant select, insert, update, delete on public.resources to authenticated;
grant all on public.resources to service_role;

comment on table public.resources is
  'CatholicProjects.org printable library. One row per bilingual worksheet or related resource.';
comment on column public.resources.category is
  'mass, sacraments, saints, advent-christmas, lent-easter, or liturgical-year.';
comment on column public.resources.status is
  'draft, published, or archived. Members may read published rows only.';
comment on column public.resources.resource_type is
  'Kind of printable, such as worksheet. Defaults to worksheet.';

-- ---------------------------------------------------------------------------
-- Storage RLS
-- ---------------------------------------------------------------------------

drop policy if exists "admins manage printable pdfs" on storage.objects;
create policy "admins manage printable pdfs"
  on storage.objects
  for all
  to authenticated
  using (bucket_id = 'printable-pdfs' and public.is_admin())
  with check (bucket_id = 'printable-pdfs' and public.is_admin());

drop policy if exists "public read printable previews" on storage.objects;
create policy "public read printable previews"
  on storage.objects
  for select
  to public
  using (bucket_id = 'printable-previews');

drop policy if exists "admins manage printable previews" on storage.objects;
create policy "admins manage printable previews"
  on storage.objects
  for all
  to authenticated
  using (bucket_id = 'printable-previews' and public.is_admin())
  with check (bucket_id = 'printable-previews' and public.is_admin());
