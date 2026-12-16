-- One "Hairstyles" section (African / Filipino & Asian), listed first, and the
-- former "Haircuts & Hairstyling" renamed "Barbering & Grooming" so the two no
-- longer look like duplicates. Women's cuts and blowouts move into Hairstyles.
-- Only entries still holding the original texts are changed, so edits made in
-- the admin area are kept. Safe to run more than once.

-- 1. Barbering & Grooming (was Haircuts & Hairstyling).
update public.content_items
set data = data || $json${
  "title": "Barbering & Grooming",
  "eyebrow": "Fades, Tapers & Beard Care",
  "description": "Crisp skin fades, clean tapers, and sculpted beards, cut to your hair texture and head shape at our Taguig barbershop and Pasig lounge.",
  "craftFocus": ["Executive skin fades, tapers, and razor line-ups", "Beard shaping, detailing, and hot-towel grooming", "Classic men’s cuts, kids’ cuts, and scissor finishes"]
}$json$::jsonb
where collection = 'services' and id = 'haircuts-hairstyling' and data->>'title' = 'Haircuts & Hairstyling';

-- 2. Cuts and blowouts added to each hairstyle choice.
update public.content_items
set data = jsonb_set(data, '{craftFocus}', (data->'craftFocus') || '["Cuts, silk presses, and blowouts for natural and textured hair"]'::jsonb)
where collection = 'services' and id = 'african-hairstyles'
  and jsonb_typeof(data->'craftFocus') = 'array'
  and not (data->'craftFocus') ? 'Cuts, silk presses, and blowouts for natural and textured hair';

update public.content_items
set data = jsonb_set(data, '{craftFocus}', (data->'craftFocus') || '["Blowouts, hair spa, and everyday styling"]'::jsonb)
where collection = 'services' and id = 'filipino-asian-hairstyles'
  and jsonb_typeof(data->'craftFocus') = 'array'
  and not (data->'craftFocus') ? 'Blowouts, hair spa, and everyday styling';

-- 3. Hairstyles first, then Barbering & Grooming. Only when the three are still
--    in their original order (Haircuts, African, Filipino & Asian).
with p as (
  select
    max(position) filter (where id = 'haircuts-hairstyling') as cuts,
    max(position) filter (where id = 'african-hairstyles') as african,
    max(position) filter (where id = 'filipino-asian-hairstyles') as filipino
  from public.content_items
  where collection = 'services'
)
update public.content_items c
set position = case c.id
  when 'african-hairstyles' then p.cuts
  when 'filipino-asian-hairstyles' then p.african
  when 'haircuts-hairstyling' then p.filipino
end
from p
where c.collection = 'services'
  and c.id in ('haircuts-hairstyling', 'african-hairstyles', 'filipino-asian-hairstyles')
  and p.cuts < p.african and p.african < p.filipino;
