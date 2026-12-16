-- Lets the admin area manage the short videos of the "Behind the Scenes"
-- section of the home page, and lets it upload video files.
-- Run once in the Supabase SQL editor, like the earlier scripts. It also
-- includes the team list of 20261216090000_team_collection.sql, so running
-- this one is enough.

alter table public.content_items
  drop constraint if exists content_items_collection_check;

alter table public.content_items
  add constraint content_items_collection_check check (collection in (
    'products', 'services', 'gallery', 'testimonials',
    'branches', 'showcase', 'trust', 'metrics', 'team', 'videos'
  ));

-- Videos up to 50 MB (the largest file a free Supabase project accepts).
update storage.buckets
set file_size_limit = 52428800,
    allowed_mime_types = array[
      'image/jpeg', 'image/png', 'image/webp',
      'video/mp4', 'video/webm', 'video/quicktime'
    ]
where id = 'site-media';

-- Start with the four clips filmed in the salon, which ship with the website.
insert into public.content_items (collection, id, position, data) values
  ('videos', 'gel-extensions', 0, '{"title": "Gel Extensions", "videoSrc": "/videos/gel-extensions.mp4", "posterSrc": "/videos/gel-extensions.webp"}'),
  ('videos', 'chrome-finish', 1, '{"title": "Chrome Almond Finish", "videoSrc": "/videos/chrome-finish.mp4", "posterSrc": "/videos/chrome-finish.webp"}'),
  ('videos', 'makeup-kit', 2, '{"title": "Our Makeup Kit", "videoSrc": "/videos/makeup-kit.mp4", "posterSrc": "/videos/makeup-kit.webp"}'),
  ('videos', 'nail-artistry', 3, '{"title": "Nail Artistry", "videoSrc": "/videos/nail-artistry.mp4", "posterSrc": "/videos/nail-artistry.webp"}')
on conflict (collection, id) do nothing;
