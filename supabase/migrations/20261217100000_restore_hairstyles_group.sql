-- Restores the Barbershop layout: Hairstyles, then African or Filipino & Asian,
-- then Men or Women.
--
-- Saving these two services in the admin, before this fix, wrote empty values
-- for fields the site was showing from its built-in defaults (group, choice
-- name, Men and Women photos and texts). This removes those empty values, so
-- that the defaults show again. Fields with text typed in the admin are kept.
-- Safe to run more than once.

update public.content_items
set data = data - array(
  select key
  from jsonb_each(data)
  where key in ('group', 'variantLabel', 'menImageSrc', 'menIntro', 'womenImageSrc', 'womenIntro')
    and (value = 'null'::jsonb or value = '""'::jsonb)
)
where collection = 'services'
  and id in ('african-hairstyles', 'filipino-asian-hairstyles');

-- The same for their French versions, typed in the admin.
update public.content_items
set data = jsonb_set(data, '{fr}', (data->'fr') - array(
  select key
  from jsonb_each(data->'fr')
  where key in ('group', 'variantLabel', 'menIntro', 'womenIntro')
    and (value = 'null'::jsonb or value = '""'::jsonb)
))
where collection = 'services'
  and id in ('african-hairstyles', 'filipino-asian-hairstyles')
  and jsonb_typeof(data->'fr') = 'object';
