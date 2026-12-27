-- Removes the word "flagship" from the saved content of the site: the Pasig
-- address takes the name of the other one, "AFROPINAS Barbershop", and
-- "Pasig Flagship Lounge" becomes "Pasig Lounge" everywhere else.
-- Only the texts holding this word change. Safe to run more than once.

update public.content_items
set data = jsonb_set(data, '{name}', '"AFROPINAS Barbershop"')
where collection = 'branches'
  and id = 'pasig'
  and data->>'name' ilike '%flagship%';

update public.content_items
set data = regexp_replace(data::text, '\mflagship\M ?', '', 'gi')::jsonb
where data::text ~* '\mflagship\M';

update public.site_texts
set value = regexp_replace(value, '\mflagship\M ?', '', 'gi')
where value ~* '\mflagship\M';

-- What is left with this word: must show 0 and 0.
select
  (select count(*) from public.content_items where data::text ilike '%flagship%') as content_left,
  (select count(*) from public.site_texts where value ilike '%flagship%') as texts_left;
