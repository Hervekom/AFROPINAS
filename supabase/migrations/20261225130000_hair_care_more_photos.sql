-- Photos for 18 more hair care products of the Shop.
--
-- Only products that still show their drawing get a photo. Safe to run more than once.

update public.content_items as c
set data = jsonb_set(c.data, '{imageSrc}', to_jsonb(p.photo))
from (values
  ('w-bp-50005604', '/shop/care/photos/bp-50005604.webp'),
  ('w-bp-10010740', '/shop/care/photos/bp-10010740.webp'),
  ('w-bp-50002868', '/shop/care/photos/bp-50002868.webp'),
  ('w-bp-50034194', '/shop/care/photos/bp-50034194.webp'),
  ('w-bp-50014443', '/shop/care/photos/bp-50014443.webp'),
  ('w-bp-10054790', '/shop/care/photos/bp-10054790.webp'),
  ('w-bp-50011007', '/shop/care/photos/bp-50011007.webp'),
  ('w-bp-10069030', '/shop/care/photos/bp-10069030.webp'),
  ('w-bp-50025787', '/shop/care/photos/bp-50025787.webp'),
  ('w-bp-50009434', '/shop/care/photos/bp-50009434.webp'),
  ('w-bp-10098403', '/shop/care/photos/bp-10098403.webp'),
  ('w-bp-50014442', '/shop/care/photos/bp-50014442.webp'),
  ('w-bp-50002870', '/shop/care/photos/bp-50002870.webp'),
  ('w-bp-10010732', '/shop/care/photos/bp-10010732.webp'),
  ('w-bp-50025788', '/shop/care/photos/bp-50025788.webp'),
  ('w-bp-50034195', '/shop/care/photos/bp-50034195.webp'),
  ('w-bp-10026561', '/shop/care/photos/bp-10026561.webp'),
  ('w-bp-10069726', '/shop/care/photos/bp-10069726.webp')
) as p(id, photo)
where c.collection = 'products'
  and c.id = p.id
  and c.data->>'imageSrc' like '/shop/care/%.svg';
