-- Lets the admin area manage the short videos of the "Behind the Scenes"
-- section of the home page, lets it upload video files, and adds the makeup
-- products seen in the salon videos and the massages of the AFROPINAS Spa flyer.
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

-- Makeup products seen in the salon videos. Prices stay empty (nothing is
-- displayed) until they are typed in the admin area.
insert into public.content_items (collection, id, position, data) values
  ('products', 'makeup-foundations', 100, $seed${"name": "Professional Foundations", "category": "Makeup", "price": "", "subtitle": "Estée Lauder Double Wear & NARS Foundations", "description": "The long-wear liquid foundations of our makeup studio, in a wide range of shades for every skin tone. Ask our artists to find your match.", "keyNotes": ["Long Wear", "Wide Shade Range", "Shade Matching"], "branchAvailability": "", "branchId": "pasig", "imageSrc": "/src/assets/images/product_makeup_foundations.webp", "imageAlt": "Estée Lauder Double Wear and NARS foundation bottles on the AFROPINAS makeup table"}$seed$),
  ('products', 'makeup-eyeshadow-palettes', 101, $seed${"name": "Eyeshadow Palettes", "category": "Makeup", "price": "", "subtitle": "Too Faced Born This Way The Natural Nudes & e.l.f. Palette", "description": "Warm nudes for everyday looks and bold colors for editorial and event makeup.", "keyNotes": ["Nude Tones", "Bold Colors", "Event Makeup"], "branchAvailability": "", "branchId": "pasig", "imageSrc": "/src/assets/images/product_makeup_palettes.webp", "imageAlt": "Too Faced Born This Way The Natural Nudes and e.l.f. eyeshadow palettes"}$seed$),
  ('products', 'makeup-dior-backstage', 102, $seed${"name": "Dior Backstage Collection", "category": "Makeup", "price": "", "subtitle": "Eye Palette, Face Glow Palette & Rosy Glow Blush", "description": "Dior Backstage eye and face palettes with the Rosy Glow blush, for a radiant finish.", "keyNotes": ["Eyes", "Highlight", "Blush"], "branchAvailability": "", "branchId": "pasig", "imageSrc": "/src/assets/images/product_makeup_dior_backstage.webp", "imageAlt": "Dior Backstage eye palette, face glow palette and Rosy Glow blush"}$seed$),
  ('products', 'makeup-setting-powders', 103, $seed${"name": "Setting Powders", "category": "Makeup", "price": "", "subtitle": "Anastasia Beverly Hills & Loose Setting Powders", "description": "Loose and pressed powders to set makeup and keep it in place all day.", "keyNotes": ["Setting", "Matte Finish", "All-Day Hold"], "branchAvailability": "", "branchId": "pasig", "imageSrc": "/src/assets/images/product_makeup_powders.webp", "imageAlt": "Anastasia Beverly Hills and loose setting powders on the AFROPINAS makeup table"}$seed$),
  ('products', 'makeup-mascara-lips', 104, $seed${"name": "Mascaras & Lip Gloss", "category": "Makeup", "price": "", "subtitle": "Maybelline Hyper Curl, Teviant & Dior Lip Maximizer", "description": "Curling and volumizing mascaras with glossy lip care to finish the look.", "keyNotes": ["Curl", "Volume", "Glossy Lips"], "branchAvailability": "", "branchId": "pasig", "imageSrc": "/src/assets/images/product_makeup_lips.webp", "imageAlt": "Maybelline Hyper Curl and Teviant mascaras with lip glosses and Dior Lip Maximizer"}$seed$),
  ('products', 'makeup-lashes-brushes', 105, $seed${"name": "False Lashes & Brushes", "category": "Makeup", "price": "", "subtitle": "Strip Lash Sets, Brushes & Pencils", "description": "Strip lash sets in several styles, with the brushes and pencils of our makeup artists.", "keyNotes": ["Natural to Dramatic", "Brushes", "Pencils"], "branchAvailability": "", "branchId": "pasig", "imageSrc": "/src/assets/images/product_makeup_lashes_tools.webp", "imageAlt": "False lash sets, makeup brushes and pencils at AFROPINAS"}$seed$)
on conflict (collection, id) do nothing;

-- Massages and prices of the AFROPINAS Spa flyer. Prices and durations can be
-- changed in the admin area (Services).
insert into public.content_items (collection, id, position, data) values
  ('services', 'full-body-massage', 100, $seed${"title": "Full Body Massage", "category": "Massage", "eyebrow": "Relax your whole body", "description": "A complete head-to-toe massage that releases tension and leaves the whole body relaxed.", "craftFocus": ["1 hour · ₱600", "1 hour 30 minutes · ₱900", "2 hours · ₱1,100 (discount)"], "branchNote": "Pasig Flagship Lounge", "branchId": "pasig", "imageSrc": "/src/assets/images/service_massage_full_body.webp", "imageAlt": "Full Body Massage at AFROPINAS Spa", "isPortrait": false, "priceFrom": "₱600", "duration": "1–2 h"}$seed$),
  ('services', 'swedish-massage', 101, $seed${"title": "Swedish Massage", "category": "Massage", "eyebrow": "Gentle & relaxing massage", "description": "Long, flowing strokes with gentle pressure for deep relaxation and better circulation.", "craftFocus": ["1 hour · ₱700", "1 hour 30 minutes · ₱1,000", "2 hours · ₱1,300 (discount)"], "branchNote": "Pasig Flagship Lounge", "branchId": "pasig", "imageSrc": "/src/assets/images/service_massage_swedish.webp", "imageAlt": "Swedish Massage at AFROPINAS Spa", "isPortrait": false, "priceFrom": "₱700", "duration": "1–2 h"}$seed$),
  ('services', 'deep-tissue-massage', 102, $seed${"title": "Deep Tissue Massage", "category": "Massage", "eyebrow": "Relieve deep muscle tension", "description": "Firm, slow pressure on the deeper muscle layers to relieve knots and lasting tension.", "craftFocus": ["1 hour · ₱700", "1 hour 30 minutes · ₱1,000", "2 hours · ₱1,300 (discount)"], "branchNote": "Pasig Flagship Lounge", "branchId": "pasig", "imageSrc": "/src/assets/images/service_massage_deep_tissue.webp", "imageAlt": "Deep Tissue Massage at AFROPINAS Spa", "isPortrait": false, "priceFrom": "₱700", "duration": "1–2 h"}$seed$),
  ('services', 'sports-massage', 103, $seed${"title": "Sports Massage", "category": "Massage", "eyebrow": "For active bodies & athletes", "description": "Targeted work on the muscles you train, to recover faster and move more freely.", "craftFocus": ["1 hour · ₱1,000", "1 hour 30 minutes · ₱1,500", "2 hours · ₱2,000"], "branchNote": "Pasig Flagship Lounge", "branchId": "pasig", "imageSrc": "/src/assets/images/service_massage_sports.webp", "imageAlt": "Sports Massage at AFROPINAS Spa", "isPortrait": false, "priceFrom": "₱1,000", "duration": "1–2 h"}$seed$),
  ('services', 'hot-stone-massage', 104, $seed${"title": "Hot Stone Massage", "category": "Massage", "eyebrow": "Soothing warmth, deep relaxation", "description": "Smooth heated stones placed and glided along the body to melt away tension.", "craftFocus": ["1 hour · ₱700", "1 hour 30 minutes · ₱1,000", "2 hours · ₱1,300"], "branchNote": "Pasig Flagship Lounge", "branchId": "pasig", "imageSrc": "/src/assets/images/service_massage_hot_stone.webp", "imageAlt": "Hot Stone Massage at AFROPINAS Spa", "isPortrait": false, "priceFrom": "₱700", "duration": "1–2 h"}$seed$),
  ('services', 'aromatherapy-massage', 105, $seed${"title": "Aromatherapy Massage", "category": "Massage", "eyebrow": "Healing touch with natural oils", "description": "A relaxing massage with natural essential oils to calm the mind and soothe the body.", "craftFocus": ["1 hour · ₱700", "1 hour 30 minutes · ₱1,000", "2 hours · ₱1,300"], "branchNote": "Pasig Flagship Lounge", "branchId": "pasig", "imageSrc": "/src/assets/images/service_body_massage_1797300638703.webp", "imageAlt": "Aromatherapy Massage at AFROPINAS Spa", "isPortrait": false, "priceFrom": "₱700", "duration": "1–2 h"}$seed$),
  ('services', 'thai-massage', 106, $seed${"title": "Thai Massage", "category": "Massage", "eyebrow": "Stretch, balance & energy", "description": "Assisted stretches and rhythmic pressure to restore flexibility, balance and energy.", "craftFocus": ["1 hour · ₱700", "1 hour 30 minutes · ₱1,000", "2 hours · ₱1,300"], "branchNote": "Pasig Flagship Lounge", "branchId": "pasig", "imageSrc": "/src/assets/images/service_massage_swedish.webp", "imageAlt": "Thai Massage at AFROPINAS Spa", "isPortrait": false, "priceFrom": "₱700", "duration": "1–2 h"}$seed$),
  ('services', 'foot-massage', 107, $seed${"title": "Foot Massage", "category": "Massage", "eyebrow": "Relax tired feet", "description": "A soothing massage of the feet and lower legs to relieve tired, heavy feet.", "craftFocus": ["1 hour · ₱500", "1 hour 30 minutes · ₱750", "2 hours · ₱1,000"], "branchNote": "Pasig Flagship Lounge", "branchId": "pasig", "imageSrc": "/src/assets/images/service_spa_wellness_1797300365154.webp", "imageAlt": "Foot Massage at AFROPINAS Spa", "isPortrait": false, "priceFrom": "₱500", "duration": "1–2 h"}$seed$)
on conflict (collection, id) do nothing;
