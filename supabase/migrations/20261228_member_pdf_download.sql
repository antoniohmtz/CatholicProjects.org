-- Let signed-in members download published printable PDFs.
-- Files stay in the private printable-pdfs bucket. Drafts remain admin-only.
-- The download API still requires a signed-in session.
-- Run this in the Supabase SQL editor if it has not been applied yet.

drop policy if exists "members read printable pdfs" on storage.objects;
create policy "members read printable pdfs"
  on storage.objects
  for select
  to authenticated
  using (
    bucket_id = 'printable-pdfs'
    and (
      public.is_admin()
      or exists (
        select 1
        from public.resources r
        where r.status = 'published'
          and storage.objects.name in (
            r.en_color_pdf_path,
            r.en_bw_pdf_path,
            r.es_color_pdf_path,
            r.es_bw_pdf_path
          )
      )
    )
  );
