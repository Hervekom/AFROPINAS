-- Filipino & Asian hairstyles: a service and a home page tile that sit next to
-- African Hairstyles, so both clienteles have their own section.
-- No price is set: fill it in from Admin › Services. The French text is built in.
-- Safe to run more than once.

-- services: place 'filipino-asian-hairstyles' right after 'african-hairstyles' and push the next entries down by one.
update public.content_items set position = position + 1
where collection = 'services'
  and position > coalesce((select position from public.content_items where collection = 'services' and id = 'african-hairstyles'), 2)
  and not exists (select 1 from public.content_items where collection = 'services' and id = 'filipino-asian-hairstyles');

insert into public.content_items (collection, id, position, data)
select 'services', 'filipino-asian-hairstyles',
  coalesce((select position from public.content_items where collection = 'services' and id = 'african-hairstyles'), 2) + 1,
  $seed${"title": "Filipino & Asian Hairstyles", "category": "Hair & Barber", "eyebrow": "Rebond, Keratin, Perms & Asian Cuts", "description": "Smoothing, perming, and cutting techniques made for Filipino and Asian hair: sleek straight finishes, soft natural waves, and modern cuts that keep their shape and shine.", "craftFocus": ["Hair rebonding, keratin, and Brazilian blowout smoothing", "Digital perm, soft waves, and volume perm", "Korean and Asian cuts, layers, bangs, and men’s two-block styles"], "branchNote": "Pasig Lounge & Taguig Barbershop", "branchId": "pasig", "imageSrc": "/src/assets/images/hero_afropinas_portrait_1797300365775.webp", "imageAlt": "Sleek, glossy long hair styled at AFROPINAS", "isPortrait": true}$seed$::jsonb
on conflict (collection, id) do nothing;

-- showcase: place 'filipino-asian' right after 'african-braids' and push the next entries down by one.
update public.content_items set position = position + 1
where collection = 'showcase'
  and position > coalesce((select position from public.content_items where collection = 'showcase' and id = 'african-braids'), 2)
  and not exists (select 1 from public.content_items where collection = 'showcase' and id = 'filipino-asian');

insert into public.content_items (collection, id, position, data)
select 'showcase', 'filipino-asian',
  coalesce((select position from public.content_items where collection = 'showcase' and id = 'african-braids'), 2) + 1,
  $seed${"shortTitleTop": "FILIPINO &", "shortTitleBottom": "ASIAN HAIRSTYLES", "iconKey": "sparkles", "imageSrc": "/src/assets/images/hero_afropinas_portrait_1797300365775.webp", "imageAlt": "Sleek, glossy long hair styled at AFROPINAS", "isPortrait": true, "serviceId": "filipino-asian-hairstyles"}$seed$::jsonb
on conflict (collection, id) do nothing;
