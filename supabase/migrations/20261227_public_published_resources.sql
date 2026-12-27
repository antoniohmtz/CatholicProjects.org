-- Let the public landing page read published printable metadata.
-- Preview images already live in the public printable-previews bucket.
-- PDF files stay private. Draft and archived rows stay hidden.

grant select on public.resources to anon;

drop policy if exists "public select published resources" on public.resources;
create policy "public select published resources"
  on public.resources
  for select
  to anon
  using (status = 'published');

comment on column public.resources.status is
  'draft, published, or archived. Published rows may be previewed on the public landing page; members may read published rows in the library.';
