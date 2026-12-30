-- Allow Bible Stories as a printable library category.
-- Production currently uses resources_category_check from the prayers migration.
-- Drop both names so this check can be reapplied safely.

alter table public.resources
  drop constraint if exists resources_category_check;

alter table public.resources
  drop constraint if exists resources_category_allowed;

alter table public.resources
  add constraint resources_category_check check (
    category in (
      'prayers',
      'mass',
      'sacraments',
      'saints',
      'bible-stories',
      'advent-christmas',
      'lent-easter',
      'liturgical-year'
    )
  );

comment on column public.resources.category is
  'prayers, mass, sacraments, saints, bible-stories, advent-christmas, lent-easter, or liturgical-year.';
