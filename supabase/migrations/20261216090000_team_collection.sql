-- Lets the admin area manage the team shown on the About Us page.
-- Run once in the Supabase SQL editor, like the earlier scripts.

alter table public.content_items
  drop constraint if exists content_items_collection_check;

alter table public.content_items
  add constraint content_items_collection_check check (collection in (
    'products', 'services', 'gallery', 'testimonials',
    'branches', 'showcase', 'trust', 'metrics', 'team'
  ));
