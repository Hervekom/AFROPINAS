-- Lets the admin area manage "Styles": the styles of each service with their
-- photo (for example braid styles under African Hairstyles). They show on the
-- service's category page of the Services page. Safe to run more than once.

alter table public.content_items
  drop constraint if exists content_items_collection_check;

alter table public.content_items
  add constraint content_items_collection_check check (collection in (
    'products', 'services', 'gallery', 'testimonials',
    'branches', 'showcase', 'trust', 'metrics', 'team', 'videos', 'styles'
  ));
