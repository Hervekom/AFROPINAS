-- Hairstyles for men and for women, Wellness and Studio.
--
-- 1. Adds a template of hairstyles to Admin › Styles, for African and for
--    Filipino & Asian hairstyles, each split into Men and Women. Each style has
--    a short description and a provisional picture (/styles/placeholder.svg).
--    Replace the picture, the name or the text of a style in the admin area,
--    or delete it. Styles that already exist are kept.
-- 2. Marks the template styles added by an earlier run as Men or Women, when
--    they are not marked yet.
-- 3. Removes the separate "Barbering & Grooming" and "Hair Color & Treatments"
--    services: their content is now in the Men and Women parts. Home tiles and
--    gallery photos that opened them now open African Hairstyles.
-- 4. Splits "Wellness & Studio": the photo studio becomes the "Studio"
--    category, and the body scrub, the facial and the massages (formerly the
--    "Massage" category) form the "Wellness" category, under the sections
--    "Body & Face Care" and "Massages". Prices are not changed.
-- 5. (Removed: the Studio sessions are now services, see 8.)
--
-- Safe to run more than once.

alter table public.content_items
  drop constraint if exists content_items_collection_check;

alter table public.content_items
  add constraint content_items_collection_check check (collection in (
    'products', 'services', 'gallery', 'testimonials',
    'branches', 'showcase', 'trust', 'metrics', 'team', 'videos', 'styles'
  ));

insert into public.content_items (collection, id, position, data) values
  ('styles', 'knotless-box-braids', 0, $seed${"name": "Knotless Box Braids", "serviceId": "african-hairstyles", "audience": "women", "imageSrc": "/styles/placeholder.svg", "imageAlt": "Knotless Box Braids: photo coming soon", "description": "Lightweight box braids started without a knot at the root, gentle on the scalp.", "fr": {"name": "Box braids sans nœud", "description": "Des box braids légères commencées sans nœud à la racine, douces pour le cuir chevelu.", "imageAlt": "Box braids sans nœud : photo à venir"}}$seed$),
  ('styles', 'bohemian-braids', 1, $seed${"name": "Bohemian Braids", "serviceId": "african-hairstyles", "audience": "women", "imageSrc": "/styles/placeholder.svg", "imageAlt": "Bohemian Braids: photo coming soon", "description": "Box braids with loose curly strands left out for a soft, boho look.", "fr": {"name": "Tresses bohèmes", "description": "Des box braids avec des mèches bouclées laissées libres pour un look bohème et doux.", "imageAlt": "Tresses bohèmes : photo à venir"}}$seed$),
  ('styles', 'goddess-braids', 2, $seed${"name": "Goddess Braids", "serviceId": "african-hairstyles", "audience": "women", "imageSrc": "/styles/placeholder.svg", "imageAlt": "Goddess Braids: photo coming soon", "description": "Thick, raised braids with curly ends, styled up or down.", "fr": {"name": "Goddess braids", "description": "Des tresses épaisses et en relief aux pointes bouclées, coiffées hautes ou lâchées.", "imageAlt": "Goddess braids : photo à venir"}}$seed$),
  ('styles', 'cornrows-stitch-braids', 3, $seed${"name": "Cornrows & Stitch Braids", "serviceId": "african-hairstyles", "audience": "women", "imageSrc": "/styles/placeholder.svg", "imageAlt": "Cornrows & Stitch Braids: photo coming soon", "description": "Neat braids close to the scalp in straight lines or custom patterns.", "fr": {"name": "Cornrows & stitch braids", "description": "Des tresses nettes plaquées sur le cuir chevelu, en lignes droites ou en motifs sur mesure.", "imageAlt": "Cornrows & stitch braids : photo à venir"}}$seed$),
  ('styles', 'feed-in-braids', 4, $seed${"name": "Feed-in Braids", "serviceId": "african-hairstyles", "audience": "women", "imageSrc": "/styles/placeholder.svg", "imageAlt": "Feed-in Braids: photo coming soon", "description": "Braids that start small and get fuller, for a natural look.", "fr": {"name": "Feed-in braids", "description": "Des tresses qui commencent fines et s’épaississent, pour un rendu naturel.", "imageAlt": "Feed-in braids : photo à venir"}}$seed$),
  ('styles', 'locs-retwist', 5, $seed${"name": "Locs & Retwist", "serviceId": "african-hairstyles", "audience": "women", "imageSrc": "/styles/placeholder.svg", "imageAlt": "Locs & Retwist: photo coming soon", "description": "New locs, retwist and styling for healthy, neat locs.", "fr": {"name": "Locks & retwist", "description": "Création de locks, retwist et coiffage pour des locks saines et nettes.", "imageAlt": "Locks & retwist : photo à venir"}}$seed$),
  ('styles', 'twists', 6, $seed${"name": "Twists", "serviceId": "african-hairstyles", "audience": "women", "imageSrc": "/styles/placeholder.svg", "imageAlt": "Twists: photo coming soon", "description": "Senegalese, passion or Marley twists in every length.", "fr": {"name": "Twists", "description": "Twists sénégalaises, passion ou Marley, dans toutes les longueurs.", "imageAlt": "Twists : photo à venir"}}$seed$),
  ('styles', 'weave-extensions', 7, $seed${"name": "Weave & Extensions", "serviceId": "african-hairstyles", "audience": "women", "imageSrc": "/styles/placeholder.svg", "imageAlt": "Weave & Extensions: photo coming soon", "description": "Sew-in weaves and extensions for length and volume.", "fr": {"name": "Tissage & extensions", "description": "Tissages cousus et extensions pour plus de longueur et de volume.", "imageAlt": "Tissage & extensions : photo à venir"}}$seed$),
  ('styles', 'african-women-silk-press', 8, $seed${"name": "Silk Press & Blowout", "serviceId": "african-hairstyles", "audience": "women", "imageSrc": "/styles/placeholder.svg", "imageAlt": "Silk Press & Blowout: photo coming soon", "description": "Smooth, shiny straight hair without chemicals, for natural hair.", "fr": {"name": "Silk press & brushing", "description": "Des cheveux lisses et brillants sans produit chimique, pour cheveux naturels.", "imageAlt": "Silk press & brushing : photo à venir"}}$seed$),
  ('styles', 'african-women-color', 9, $seed${"name": "Hair Color & Highlights", "serviceId": "african-hairstyles", "audience": "women", "imageSrc": "/styles/placeholder.svg", "imageAlt": "Hair Color & Highlights: photo coming soon", "description": "Rich color, gloss and highlights made for textured hair.", "fr": {"name": "Coloration & mèches", "description": "Couleurs intenses, gloss et mèches pensés pour les cheveux texturés.", "imageAlt": "Coloration & mèches : photo à venir"}}$seed$),
  ('styles', 'african-women-treatment', 10, $seed${"name": "Deep Conditioning & Scalp Care", "serviceId": "african-hairstyles", "audience": "women", "imageSrc": "/styles/placeholder.svg", "imageAlt": "Deep Conditioning & Scalp Care: photo coming soon", "description": "Moisture and protein masks with a soothing scalp treatment.", "fr": {"name": "Soin profond & cuir chevelu", "description": "Masques hydratants et protéinés avec un soin apaisant du cuir chevelu.", "imageAlt": "Soin profond & cuir chevelu : photo à venir"}}$seed$),
  ('styles', 'african-men-fade', 11, $seed${"name": "Skin Fade & Taper", "serviceId": "african-hairstyles", "audience": "men", "imageSrc": "/styles/placeholder.svg", "imageAlt": "Skin Fade & Taper: photo coming soon", "description": "Clean fades and tapers cut to your hair texture and head shape.", "fr": {"name": "Dégradé & taper", "description": "Des dégradés nets coupés selon la texture de vos cheveux et la forme de votre tête.", "imageAlt": "Dégradé & taper : photo à venir"}}$seed$),
  ('styles', 'african-men-line-up', 12, $seed${"name": "Razor Line-Up", "serviceId": "african-hairstyles", "audience": "men", "imageSrc": "/styles/placeholder.svg", "imageAlt": "Razor Line-Up: photo coming soon", "description": "Sharp hairline and edges finished with the razor.", "fr": {"name": "Contours au rasoir", "description": "Une ligne de cheveux et des contours précis, finis au rasoir.", "imageAlt": "Contours au rasoir : photo à venir"}}$seed$),
  ('styles', 'african-men-classic-cut', 13, $seed${"name": "Classic & Kids’ Cuts", "serviceId": "african-hairstyles", "audience": "men", "imageSrc": "/styles/placeholder.svg", "imageAlt": "Classic & Kids’ Cuts: photo coming soon", "description": "Classic men’s cuts, kids’ cuts and scissor finishes.", "fr": {"name": "Coupes classiques & enfants", "description": "Coupes homme classiques, coupes enfant et finitions aux ciseaux.", "imageAlt": "Coupes classiques & enfants : photo à venir"}}$seed$),
  ('styles', 'african-men-waves-twists', 14, $seed${"name": "Waves, Twists & Braids", "serviceId": "african-hairstyles", "audience": "men", "imageSrc": "/styles/placeholder.svg", "imageAlt": "Waves, Twists & Braids: photo coming soon", "description": "Waves, short twists, cornrows and braids for men.", "fr": {"name": "Waves, twists & tresses", "description": "Waves, twists courtes, cornrows et tresses pour hommes.", "imageAlt": "Waves, twists & tresses : photo à venir"}}$seed$),
  ('styles', 'african-men-beard-shaping', 15, $seed${"name": "Beard Shaping & Trim", "serviceId": "african-hairstyles", "audience": "men", "imageSrc": "/styles/placeholder.svg", "imageAlt": "Beard Shaping & Trim: photo coming soon", "description": "Beard trim, shape and detail to suit your face.", "fr": {"name": "Taille & contour de barbe", "description": "Taille, mise en forme et contours de barbe adaptés à votre visage.", "imageAlt": "Taille & contour de barbe : photo à venir"}}$seed$),
  ('styles', 'african-men-beard-care', 16, $seed${"name": "Hot-Towel Beard Care", "serviceId": "african-hairstyles", "audience": "men", "imageSrc": "/styles/placeholder.svg", "imageAlt": "Hot-Towel Beard Care: photo coming soon", "description": "Hot towel, oil and balm to soften and care for the beard.", "fr": {"name": "Soin de barbe à la serviette chaude", "description": "Serviette chaude, huile et baume pour adoucir et soigner la barbe.", "imageAlt": "Soin de barbe à la serviette chaude : photo à venir"}}$seed$),
  ('styles', 'african-men-treatment', 17, $seed${"name": "Scalp & Hair Treatment", "serviceId": "african-hairstyles", "audience": "men", "imageSrc": "/styles/placeholder.svg", "imageAlt": "Scalp & Hair Treatment: photo coming soon", "description": "Cleansing and moisture care for the scalp and hair.", "fr": {"name": "Soin cheveux & cuir chevelu", "description": "Un soin nettoyant et hydratant pour le cuir chevelu et les cheveux.", "imageAlt": "Soin cheveux & cuir chevelu : photo à venir"}}$seed$),
  ('styles', 'hair-rebond', 18, $seed${"name": "Hair Rebond", "serviceId": "filipino-asian-hairstyles", "audience": "women", "imageSrc": "/styles/placeholder.svg", "imageAlt": "Hair Rebond: photo coming soon", "description": "Straightening treatment for sleek, smooth hair that lasts for months.", "fr": {"name": "Rebond (lissage)", "description": "Un lissage qui rend les cheveux lisses et soyeux pendant des mois.", "imageAlt": "Rebond (lissage) : photo à venir"}}$seed$),
  ('styles', 'keratin-treatment', 19, $seed${"name": "Keratin Treatment", "serviceId": "filipino-asian-hairstyles", "audience": "women", "imageSrc": "/styles/placeholder.svg", "imageAlt": "Keratin Treatment: photo coming soon", "description": "Smooths frizz and adds shine while keeping natural movement.", "fr": {"name": "Soin à la kératine", "description": "Discipline les frisottis et apporte de la brillance tout en gardant le mouvement naturel.", "imageAlt": "Soin à la kératine : photo à venir"}}$seed$),
  ('styles', 'brazilian-blowout', 20, $seed${"name": "Brazilian Blowout", "serviceId": "filipino-asian-hairstyles", "audience": "women", "imageSrc": "/styles/placeholder.svg", "imageAlt": "Brazilian Blowout: photo coming soon", "description": "Smoothing treatment for softer, easier-to-style hair.", "fr": {"name": "Brushing brésilien", "description": "Un soin lissant pour des cheveux plus doux et plus faciles à coiffer.", "imageAlt": "Brushing brésilien : photo à venir"}}$seed$),
  ('styles', 'digital-perm', 21, $seed${"name": "Digital Perm", "serviceId": "filipino-asian-hairstyles", "audience": "women", "imageSrc": "/styles/placeholder.svg", "imageAlt": "Digital Perm: photo coming soon", "description": "Soft, bouncy curls and waves that look natural.", "fr": {"name": "Permanente digitale", "description": "Des boucles et ondulations souples et rebondies, au rendu naturel.", "imageAlt": "Permanente digitale : photo à venir"}}$seed$),
  ('styles', 'volume-perm', 22, $seed${"name": "Volume Perm", "serviceId": "filipino-asian-hairstyles", "audience": "women", "imageSrc": "/styles/placeholder.svg", "imageAlt": "Volume Perm: photo coming soon", "description": "Lifts flat hair at the root for lasting volume.", "fr": {"name": "Permanente volume", "description": "Redonne du volume aux cheveux plats dès la racine, pour longtemps.", "imageAlt": "Permanente volume : photo à venir"}}$seed$),
  ('styles', 'korean-layered-cut', 23, $seed${"name": "Korean Layered Cut", "serviceId": "filipino-asian-hairstyles", "audience": "women", "imageSrc": "/styles/placeholder.svg", "imageAlt": "Korean Layered Cut: photo coming soon", "description": "Soft layers that frame the face, in the Korean style.", "fr": {"name": "Coupe dégradée coréenne", "description": "Des dégradés doux qui encadrent le visage, à la coréenne.", "imageAlt": "Coupe dégradée coréenne : photo à venir"}}$seed$),
  ('styles', 'curtain-bangs', 24, $seed${"name": "Curtain Bangs", "serviceId": "filipino-asian-hairstyles", "audience": "women", "imageSrc": "/styles/placeholder.svg", "imageAlt": "Curtain Bangs: photo coming soon", "description": "Bangs parted in the middle that frame the face.", "fr": {"name": "Frange rideau", "description": "Une frange séparée au milieu qui encadre le visage.", "imageAlt": "Frange rideau : photo à venir"}}$seed$),
  ('styles', 'filipino-women-color', 25, $seed${"name": "Hair Color & Balayage", "serviceId": "filipino-asian-hairstyles", "audience": "women", "imageSrc": "/styles/placeholder.svg", "imageAlt": "Hair Color & Balayage: photo coming soon", "description": "Full color, balayage and highlights with a glossy finish.", "fr": {"name": "Coloration & balayage", "description": "Coloration complète, balayage et mèches avec une finition brillante.", "imageAlt": "Coloration & balayage : photo à venir"}}$seed$),
  ('styles', 'filipino-women-hair-spa', 26, $seed${"name": "Hair Spa & Treatment", "serviceId": "filipino-asian-hairstyles", "audience": "women", "imageSrc": "/styles/placeholder.svg", "imageAlt": "Hair Spa & Treatment: photo coming soon", "description": "Nourishing hair spa and repair care for soft, healthy hair.", "fr": {"name": "Hair spa & soin", "description": "Un hair spa nourrissant et un soin réparateur pour des cheveux doux et sains.", "imageAlt": "Hair spa & soin : photo à venir"}}$seed$),
  ('styles', 'mens-two-block-cut', 27, $seed${"name": "Men’s Two-Block Cut", "serviceId": "filipino-asian-hairstyles", "audience": "men", "imageSrc": "/styles/placeholder.svg", "imageAlt": "Men’s Two-Block Cut: photo coming soon", "description": "Short sides with longer hair on top, the classic K-style cut.", "fr": {"name": "Coupe two-block homme", "description": "Côtés courts et dessus plus long, la coupe K-style classique.", "imageAlt": "Coupe two-block homme : photo à venir"}}$seed$),
  ('styles', 'filipino-men-fade', 28, $seed${"name": "Fade & Taper", "serviceId": "filipino-asian-hairstyles", "audience": "men", "imageSrc": "/styles/placeholder.svg", "imageAlt": "Fade & Taper: photo coming soon", "description": "Clean fades and tapers, short or blended.", "fr": {"name": "Dégradé & taper", "description": "Des dégradés nets, courts ou fondus.", "imageAlt": "Dégradé & taper : photo à venir"}}$seed$),
  ('styles', 'filipino-men-textured-crop', 29, $seed${"name": "Textured Crop", "serviceId": "filipino-asian-hairstyles", "audience": "men", "imageSrc": "/styles/placeholder.svg", "imageAlt": "Textured Crop: photo coming soon", "description": "Short textured top with a natural, easy finish.", "fr": {"name": "Coupe texturée courte", "description": "Un dessus court et texturé, au rendu naturel et facile.", "imageAlt": "Coupe texturée courte : photo à venir"}}$seed$),
  ('styles', 'filipino-men-classic-cut', 30, $seed${"name": "Classic & Kids’ Cuts", "serviceId": "filipino-asian-hairstyles", "audience": "men", "imageSrc": "/styles/placeholder.svg", "imageAlt": "Classic & Kids’ Cuts: photo coming soon", "description": "Classic men’s cuts, kids’ cuts and scissor finishes.", "fr": {"name": "Coupes classiques & enfants", "description": "Coupes homme classiques, coupes enfant et finitions aux ciseaux.", "imageAlt": "Coupes classiques & enfants : photo à venir"}}$seed$),
  ('styles', 'filipino-men-perm', 31, $seed${"name": "Men’s Perm", "serviceId": "filipino-asian-hairstyles", "audience": "men", "imageSrc": "/styles/placeholder.svg", "imageAlt": "Men’s Perm: photo coming soon", "description": "Soft waves or curls for more volume and texture.", "fr": {"name": "Permanente homme", "description": "Des ondulations ou boucles souples pour plus de volume et de texture.", "imageAlt": "Permanente homme : photo à venir"}}$seed$),
  ('styles', 'filipino-men-beard', 32, $seed${"name": "Beard Trim & Shaping", "serviceId": "filipino-asian-hairstyles", "audience": "men", "imageSrc": "/styles/placeholder.svg", "imageAlt": "Beard Trim & Shaping: photo coming soon", "description": "Beard and moustache trimmed and shaped to suit your face.", "fr": {"name": "Taille de barbe", "description": "Barbe et moustache taillées et dessinées selon votre visage.", "imageAlt": "Taille de barbe : photo à venir"}}$seed$),
  ('styles', 'filipino-men-beard-care', 33, $seed${"name": "Hot-Towel Beard Care", "serviceId": "filipino-asian-hairstyles", "audience": "men", "imageSrc": "/styles/placeholder.svg", "imageAlt": "Hot-Towel Beard Care: photo coming soon", "description": "Hot towel, oil and balm to soften and care for the beard.", "fr": {"name": "Soin de barbe à la serviette chaude", "description": "Serviette chaude, huile et baume pour adoucir et soigner la barbe.", "imageAlt": "Soin de barbe à la serviette chaude : photo à venir"}}$seed$),
  ('styles', 'filipino-men-treatment', 34, $seed${"name": "Hair Color & Scalp Care", "serviceId": "filipino-asian-hairstyles", "audience": "men", "imageSrc": "/styles/placeholder.svg", "imageAlt": "Hair Color & Scalp Care: photo coming soon", "description": "Men’s color, grey coverage and scalp treatment.", "fr": {"name": "Coloration & soin du cuir chevelu", "description": "Coloration homme, couverture des cheveux blancs et soin du cuir chevelu.", "imageAlt": "Coloration & soin du cuir chevelu : photo à venir"}}$seed$)
on conflict (collection, id) do nothing;

update public.content_items c
set data = c.data || jsonb_build_object('audience', v.audience)
from (values
  ('knotless-box-braids', 'women'),
  ('bohemian-braids', 'women'),
  ('goddess-braids', 'women'),
  ('cornrows-stitch-braids', 'women'),
  ('feed-in-braids', 'women'),
  ('locs-retwist', 'women'),
  ('twists', 'women'),
  ('weave-extensions', 'women'),
  ('african-women-silk-press', 'women'),
  ('african-women-color', 'women'),
  ('african-women-treatment', 'women'),
  ('african-men-fade', 'men'),
  ('african-men-line-up', 'men'),
  ('african-men-classic-cut', 'men'),
  ('african-men-waves-twists', 'men'),
  ('african-men-beard-shaping', 'men'),
  ('african-men-beard-care', 'men'),
  ('african-men-treatment', 'men'),
  ('hair-rebond', 'women'),
  ('keratin-treatment', 'women'),
  ('brazilian-blowout', 'women'),
  ('digital-perm', 'women'),
  ('volume-perm', 'women'),
  ('korean-layered-cut', 'women'),
  ('curtain-bangs', 'women'),
  ('filipino-women-color', 'women'),
  ('filipino-women-hair-spa', 'women'),
  ('mens-two-block-cut', 'men'),
  ('filipino-men-fade', 'men'),
  ('filipino-men-textured-crop', 'men'),
  ('filipino-men-classic-cut', 'men'),
  ('filipino-men-perm', 'men'),
  ('filipino-men-beard', 'men'),
  ('filipino-men-beard-care', 'men'),
  ('filipino-men-treatment', 'men')
) as v(id, audience)
where c.collection = 'styles'
  and c.id = v.id
  and coalesce(c.data->>'audience', '') = '';

update public.content_items
set data = jsonb_set(data, '{serviceId}', '"african-hairstyles"')
where collection in ('showcase', 'gallery')
  and data->>'serviceId' in ('haircuts-hairstyling', 'hair-color-treatments');

delete from public.content_items
where collection = 'services'
  and id in ('haircuts-hairstyling', 'hair-color-treatments');

update public.content_items
set data = data || '{"category": "Studio"}'::jsonb
where collection = 'services' and id = 'photography-studio'
  and data->>'category' = 'Wellness & Studio';

update public.content_items
set data = data || jsonb_build_object(
  'category', 'Wellness',
  'section', case when data->>'category' = 'Massage' then 'Massages' else 'Body & Face Care' end
)
where collection = 'services'
  and data->>'category' in ('Wellness & Studio', 'Massage');

update public.content_items
set data = data - 'fr' || jsonb_build_object('fr', (data->'fr') - 'category')
where collection = 'services'
  and data ? 'fr'
  and data->'fr'->>'category' in ('Bien-être & studio', 'Massage');

-- 6. Wellness gets three sections: Scrubs, Massages and Facials. "Body Scrub &
--    Massage" becomes "Scrub & Massage" and "Facial Treatment" becomes "Deep
--    Cleansing Facial", and 9 scrub and facial types are added, each with
--    length · price choices. These prices are PROVISIONAL, to be confirmed by
--    the salon and changed in Admin › Services if needed.
update public.content_items
set position = 6, data = (data - 'fr') || $seed${"title": "Scrub & Massage", "category": "Wellness", "section": "Scrubs", "eyebrow": "Exfoliation + relaxing massage", "description": "A full-body scrub followed by a relaxing massage, for soft skin and a calm body.", "craftFocus": ["1 hour 30 minutes · ₱1,100", "2 hours · ₱1,400"], "branchNote": "Pasig Flagship Lounge", "branchId": "pasig", "imageSrc": "/src/assets/images/service_body_massage_1797300638703.webp", "imageAlt": "Scrub & Massage at AFROPINAS Spa", "isPortrait": false, "priceFrom": "₱1,100", "duration": "1 h 30 – 2 h"}$seed$::jsonb
where collection = 'services' and id = 'body-scrub-massage' and coalesce(data->>'section', '') <> 'Scrubs';

update public.content_items
set position = 111, data = (data - 'fr') || $seed${"title": "Deep Cleansing Facial", "category": "Wellness", "section": "Facials", "eyebrow": "Clear, fresh pores", "description": "Deep pore cleansing with steam, gentle extraction and a purifying mask.", "craftFocus": ["1 hour · ₱800", "1 hour 30 minutes · ₱1,100"], "branchNote": "Pasig Flagship Lounge", "branchId": "pasig", "imageSrc": "/src/assets/images/service_spa_wellness_1797300365154.webp", "imageAlt": "Deep Cleansing Facial at AFROPINAS Spa", "isPortrait": false, "priceFrom": "₱800", "duration": "1 h – 1 h 30"}$seed$::jsonb
where collection = 'services' and id = 'facial-treatment' and coalesce(data->>'section', '') <> 'Facials';

insert into public.content_items (collection, id, position, data) values
  ('services', 'sugar-body-scrub', 90, $seed${"title": "Sugar Body Scrub", "category": "Wellness", "section": "Scrubs", "eyebrow": "Gentle exfoliation", "description": "Fine sugar crystals gently remove dead skin and leave the skin soft and smooth.", "craftFocus": ["45 minutes · ₱600", "1 hour · ₱800"], "branchNote": "Pasig Flagship Lounge", "branchId": "pasig", "imageSrc": "/src/assets/images/service_body_massage_1797300638703.webp", "imageAlt": "Sugar Body Scrub at AFROPINAS Spa", "isPortrait": false, "priceFrom": "₱600", "duration": "45 min – 1 h"}$seed$),
  ('services', 'sea-salt-body-scrub', 91, $seed${"title": "Sea Salt Body Scrub", "category": "Wellness", "section": "Scrubs", "eyebrow": "Deep exfoliation & detox", "description": "Mineral-rich sea salt scrub that deeply exfoliates and refreshes tired skin.", "craftFocus": ["45 minutes · ₱650", "1 hour · ₱850"], "branchNote": "Pasig Flagship Lounge", "branchId": "pasig", "imageSrc": "/src/assets/images/service_body_massage_1797300638703.webp", "imageAlt": "Sea Salt Body Scrub at AFROPINAS Spa", "isPortrait": false, "priceFrom": "₱650", "duration": "45 min – 1 h"}$seed$),
  ('services', 'coffee-body-scrub', 92, $seed${"title": "Coffee Body Scrub", "category": "Wellness", "section": "Scrubs", "eyebrow": "Energizing & smoothing", "description": "Ground coffee scrub that boosts circulation and smooths the skin.", "craftFocus": ["45 minutes · ₱650", "1 hour · ₱850"], "branchNote": "Pasig Flagship Lounge", "branchId": "pasig", "imageSrc": "/src/assets/images/service_body_massage_1797300638703.webp", "imageAlt": "Coffee Body Scrub at AFROPINAS Spa", "isPortrait": false, "priceFrom": "₱650", "duration": "45 min – 1 h"}$seed$),
  ('services', 'milk-honey-body-scrub', 93, $seed${"title": "Milk & Honey Body Scrub", "category": "Wellness", "section": "Scrubs", "eyebrow": "Nourishing & brightening", "description": "Creamy milk and honey scrub that nourishes dry skin and brings back its glow.", "craftFocus": ["45 minutes · ₱700", "1 hour · ₱900"], "branchNote": "Pasig Flagship Lounge", "branchId": "pasig", "imageSrc": "/src/assets/images/service_body_massage_1797300638703.webp", "imageAlt": "Milk & Honey Body Scrub at AFROPINAS Spa", "isPortrait": false, "priceFrom": "₱700", "duration": "45 min – 1 h"}$seed$),
  ('services', 'scrub-body-wrap', 94, $seed${"title": "Scrub & Body Wrap", "category": "Wellness", "section": "Scrubs", "eyebrow": "Exfoliate, then wrap", "description": "A body scrub followed by a warm nourishing wrap for deeply hydrated skin.", "craftFocus": ["1 hour 30 minutes · ₱1,200", "2 hours · ₱1,500"], "branchNote": "Pasig Flagship Lounge", "branchId": "pasig", "imageSrc": "/src/assets/images/service_body_massage_1797300638703.webp", "imageAlt": "Scrub & Body Wrap at AFROPINAS Spa", "isPortrait": false, "priceFrom": "₱1,200", "duration": "1 h 30 – 2 h"}$seed$),
  ('services', 'hydrating-facial', 110, $seed${"title": "Hydrating Facial", "category": "Wellness", "section": "Facials", "eyebrow": "Moisture boost", "description": "Cleansing, a moisture mask and serums to plump and soothe dry or dull skin.", "craftFocus": ["45 minutes · ₱700", "1 hour · ₱900"], "branchNote": "Pasig Flagship Lounge", "branchId": "pasig", "imageSrc": "/src/assets/images/service_spa_wellness_1797300365154.webp", "imageAlt": "Hydrating Facial at AFROPINAS Spa", "isPortrait": false, "priceFrom": "₱700", "duration": "45 min – 1 h"}$seed$),
  ('services', 'brightening-facial', 112, $seed${"title": "Brightening Facial", "category": "Wellness", "section": "Facials", "eyebrow": "Even, radiant glow", "description": "Gentle exfoliation and vitamin C care for a brighter, more even complexion.", "craftFocus": ["1 hour · ₱900", "1 hour 30 minutes · ₱1,200"], "branchNote": "Pasig Flagship Lounge", "branchId": "pasig", "imageSrc": "/src/assets/images/service_spa_wellness_1797300365154.webp", "imageAlt": "Brightening Facial at AFROPINAS Spa", "isPortrait": false, "priceFrom": "₱900", "duration": "1 h – 1 h 30"}$seed$),
  ('services', 'anti-aging-facial', 113, $seed${"title": "Anti-Aging Facial", "category": "Wellness", "section": "Facials", "eyebrow": "Firming & smoothing", "description": "Firming massage, collagen mask and serums to smooth fine lines.", "craftFocus": ["1 hour · ₱1,000", "1 hour 30 minutes · ₱1,400"], "branchNote": "Pasig Flagship Lounge", "branchId": "pasig", "imageSrc": "/src/assets/images/service_spa_wellness_1797300365154.webp", "imageAlt": "Anti-Aging Facial at AFROPINAS Spa", "isPortrait": false, "priceFrom": "₱1,000", "duration": "1 h – 1 h 30"}$seed$),
  ('services', 'acne-treatment-facial', 114, $seed${"title": "Acne Treatment Facial", "category": "Wellness", "section": "Facials", "eyebrow": "Calm & clear skin", "description": "Purifying care that cleans pores, calms redness and helps prevent breakouts.", "craftFocus": ["1 hour · ₱900", "1 hour 30 minutes · ₱1,200"], "branchNote": "Pasig Flagship Lounge", "branchId": "pasig", "imageSrc": "/src/assets/images/service_spa_wellness_1797300365154.webp", "imageAlt": "Acne Treatment Facial at AFROPINAS Spa", "isPortrait": false, "priceFrom": "₱900", "duration": "1 h – 1 h 30"}$seed$)
on conflict (collection, id) do nothing;

-- 7. Beauty & Nails gets two sections: Nails and Makeup & Beauty. "Nails"
--    becomes "Manicure" and "Makeup & Beauty" becomes "Day Makeup", and 10
--    nail and makeup types are added, each with length · price choices.
--    These prices are PROVISIONAL, to be confirmed by the salon and changed
--    in Admin › Services if needed.
update public.content_items
set data = (data - 'fr') || $seed${"title": "Manicure", "category": "Beauty & Nails", "section": "Nails", "eyebrow": "Clean, shaped & polished", "description": "Nail shaping, cuticle care and regular polish for neat, healthy hands.", "craftFocus": ["30 minutes · ₱250", "45 minutes · ₱400 (spa)"], "branchNote": "Pasig Flagship Lounge", "branchId": "pasig", "imageSrc": "/src/assets/images/service_nail_artistry_1797300367434.webp", "imageAlt": "Manicure at AFROPINAS", "isPortrait": false, "priceFrom": "₱250", "duration": "30 min – 45 min"}$seed$::jsonb
where collection = 'services' and id = 'nails' and coalesce(data->>'section', '') = '';

update public.content_items
set data = (data - 'fr') || $seed${"title": "Day Makeup", "category": "Beauty & Nails", "section": "Makeup & Beauty", "eyebrow": "Fresh, natural look", "description": "A light, natural makeup for everyday, work or photos.", "craftFocus": ["45 minutes · ₱800", "1 hour · ₱1,000"], "branchNote": "Pasig Flagship Lounge", "branchId": "pasig", "imageSrc": "/src/assets/images/service_makeup_glam_1797300637786.webp", "imageAlt": "Day Makeup at AFROPINAS", "isPortrait": true, "priceFrom": "₱800", "duration": "45 min – 1 h"}$seed$::jsonb
where collection = 'services' and id = 'makeup-beauty' and coalesce(data->>'section', '') = '';

insert into public.content_items (collection, id, position, data) values
  ('services', 'pedicure', 40, $seed${"title": "Pedicure", "category": "Beauty & Nails", "section": "Nails", "eyebrow": "Soft feet, neat toes", "description": "Foot soak, scrub, cuticle care and polish for soft, well-groomed feet.", "craftFocus": ["45 minutes · ₱300", "1 hour · ₱450 (spa)"], "branchNote": "Pasig Flagship Lounge", "branchId": "pasig", "imageSrc": "/src/assets/images/service_nail_artistry_1797300367434.webp", "imageAlt": "Pedicure at AFROPINAS", "isPortrait": false, "priceFrom": "₱300", "duration": "45 min – 1 h"}$seed$),
  ('services', 'gel-polish', 41, $seed${"title": "Gel Polish", "category": "Beauty & Nails", "section": "Nails", "eyebrow": "Long-lasting shine", "description": "Semi-permanent gel polish that stays glossy for two to three weeks.", "craftFocus": ["45 minutes · ₱500", "1 hour 30 minutes · ₱900"], "branchNote": "Pasig Flagship Lounge", "branchId": "pasig", "imageSrc": "/src/assets/images/service_nail_artistry_1797300367434.webp", "imageAlt": "Gel Polish at AFROPINAS", "isPortrait": false, "priceFrom": "₱500", "duration": "45 min – 1 h 30"}$seed$),
  ('services', 'gel-extensions', 42, $seed${"title": "Gel Nail Extensions", "category": "Beauty & Nails", "section": "Nails", "eyebrow": "Length & shape", "description": "Soft-gel or builder-gel extensions shaped to the length and style you want.", "craftFocus": ["1 hour 30 minutes · ₱1,200", "2 hours · ₱1,500"], "branchNote": "Pasig Flagship Lounge", "branchId": "pasig", "imageSrc": "/src/assets/images/service_nail_artistry_1797300367434.webp", "imageAlt": "Gel Nail Extensions at AFROPINAS", "isPortrait": false, "priceFrom": "₱1,200", "duration": "1 h 30 – 2 h"}$seed$),
  ('services', 'acrylic-nails', 43, $seed${"title": "Acrylic Nails", "category": "Beauty & Nails", "section": "Nails", "eyebrow": "Strong & sculpted", "description": "Durable acrylic nails sculpted in almond, coffin, square or stiletto shapes.", "craftFocus": ["1 hour 30 minutes · ₱1,000", "2 hours · ₱1,300"], "branchNote": "Pasig Flagship Lounge", "branchId": "pasig", "imageSrc": "/src/assets/images/service_nail_artistry_1797300367434.webp", "imageAlt": "Acrylic Nails at AFROPINAS", "isPortrait": false, "priceFrom": "₱1,000", "duration": "1 h 30 – 2 h"}$seed$),
  ('services', 'nail-art', 44, $seed${"title": "Nail Art", "category": "Beauty & Nails", "section": "Nails", "eyebrow": "Designs, chrome & cat-eye", "description": "Hand-painted designs, chrome, cat-eye and charms, added to any manicure.", "craftFocus": ["30 minutes · ₱300 (simple)", "1 hour · ₱600 (detailed)"], "branchNote": "Pasig Flagship Lounge", "branchId": "pasig", "imageSrc": "/src/assets/images/service_nail_artistry_1797300367434.webp", "imageAlt": "Nail Art at AFROPINAS", "isPortrait": false, "priceFrom": "₱300", "duration": "30 min – 1 h"}$seed$),
  ('services', 'evening-glam-makeup', 50, $seed${"title": "Evening & Glam Makeup", "category": "Beauty & Nails", "section": "Makeup & Beauty", "eyebrow": "Bold & long-lasting", "description": "Full glam with contour, eyeshadow and lashes for parties and events.", "craftFocus": ["1 hour · ₱1,500", "1 hour 30 minutes · ₱2,000"], "branchNote": "Pasig Flagship Lounge", "branchId": "pasig", "imageSrc": "/src/assets/images/service_makeup_glam_1797300637786.webp", "imageAlt": "Evening & Glam Makeup at AFROPINAS", "isPortrait": true, "priceFrom": "₱1,500", "duration": "1 h – 1 h 30"}$seed$),
  ('services', 'bridal-makeup', 51, $seed${"title": "Bridal Makeup", "category": "Beauty & Nails", "section": "Makeup & Beauty", "eyebrow": "Your wedding day look", "description": "Long-wear bridal makeup made to last all day and look great in photos.", "craftFocus": ["2 hours · ₱4,000", "3 hours · ₱6,000 (with trial)"], "branchNote": "Pasig Flagship Lounge", "branchId": "pasig", "imageSrc": "/src/assets/images/service_makeup_glam_1797300637786.webp", "imageAlt": "Bridal Makeup at AFROPINAS", "isPortrait": true, "priceFrom": "₱4,000", "duration": "2 h – 3 h"}$seed$),
  ('services', 'brow-threading-sculpting', 52, $seed${"title": "Brow Threading & Sculpting", "category": "Beauty & Nails", "section": "Makeup & Beauty", "eyebrow": "Clean, defined brows", "description": "Threading, shaping and tinting for clean, well-defined eyebrows.", "craftFocus": ["15 minutes · ₱200", "30 minutes · ₱400"], "branchNote": "Pasig Flagship Lounge", "branchId": "pasig", "imageSrc": "/src/assets/images/service_makeup_glam_1797300637786.webp", "imageAlt": "Brow Threading & Sculpting at AFROPINAS", "isPortrait": true, "priceFrom": "₱200", "duration": "15 min – 30 min"}$seed$),
  ('services', 'lash-extensions', 53, $seed${"title": "Lash Extensions", "category": "Beauty & Nails", "section": "Makeup & Beauty", "eyebrow": "Longer, fuller lashes", "description": "Individual lash extensions, from natural classic to full volume.", "craftFocus": ["1 hour 30 minutes · ₱1,200 (classic)", "2 hours · ₱1,800 (volume)"], "branchNote": "Pasig Flagship Lounge", "branchId": "pasig", "imageSrc": "/src/assets/images/service_makeup_glam_1797300637786.webp", "imageAlt": "Lash Extensions at AFROPINAS", "isPortrait": true, "priceFrom": "₱1,200", "duration": "1 h 30 – 2 h"}$seed$),
  ('services', 'lash-lift-tint', 54, $seed${"title": "Lash Lift & Tint", "category": "Beauty & Nails", "section": "Makeup & Beauty", "eyebrow": "Natural curl, no extensions", "description": "Lifts and tints your own lashes for a curled look that lasts weeks.", "craftFocus": ["45 minutes · ₱800", "1 hour · ₱1,000"], "branchNote": "Pasig Flagship Lounge", "branchId": "pasig", "imageSrc": "/src/assets/images/service_makeup_glam_1797300637786.webp", "imageAlt": "Lash Lift & Tint at AFROPINAS", "isPortrait": true, "priceFrom": "₱800", "duration": "45 min – 1 h"}$seed$)
on conflict (collection, id) do nothing;

-- 8. Studio gets 6 session types: Individual Portrait (formerly Photography &
--    Studio), Family Memories, Group Photo Shoot, Weddings, Birthdays and
--    Special Events, each with length or package · price choices. These
--    prices are PROVISIONAL, to be confirmed by the salon and changed in
--    Admin › Services if needed. Studio session styles from a test version
--    are removed.
update public.content_items
set data = (data - 'fr') || $seed${"title": "Individual Portrait", "category": "Studio", "eyebrow": "Portraits of you, in our studio", "description": "A studio portrait session with guided posing and professional lighting, ideal after your hair and makeup.", "craftFocus": ["30 minutes · ₱1,500 (10 edited photos)", "1 hour · ₱2,500 (20 edited photos)"], "branchNote": "Pasig Flagship Lounge", "branchId": "pasig", "imageSrc": "/src/assets/images/service_photo_studio_1797300641103.webp", "imageAlt": "Individual Portrait at the AFROPINAS photo studio", "isPortrait": false, "priceFrom": "₱1,500"}$seed$::jsonb
where collection = 'services' and id = 'photography-studio'
  and coalesce(data->>'title', '') <> 'Individual Portrait'
  and coalesce(data->'craftFocus'->>0, '') not like '%·%';

insert into public.content_items (collection, id, position, data) values
  ('services', 'family-memories', 200, $seed${"title": "Family Memories", "category": "Studio", "eyebrow": "Moments to keep together", "description": "A relaxed family session in our studio, with parents, children and grandparents.", "craftFocus": ["1 hour · ₱3,000 (up to 5 people)", "1 hour 30 minutes · ₱4,500 (up to 10 people)"], "branchNote": "Pasig Flagship Lounge", "branchId": "pasig", "imageSrc": "/src/assets/images/service_photo_studio_1797300641103.webp", "imageAlt": "Family Memories at the AFROPINAS photo studio", "isPortrait": false, "priceFrom": "₱3,000"}$seed$),
  ('services', 'group-photo-shoot', 201, $seed${"title": "Group Photo Shoot", "category": "Studio", "eyebrow": "Friends, teams & classes", "description": "Group photos for friends, teams, classes or companies, with the studio set up for everyone.", "craftFocus": ["1 hour · ₱4,000 (up to 10 people)", "2 hours · ₱6,500 (up to 20 people)"], "branchNote": "Pasig Flagship Lounge", "branchId": "pasig", "imageSrc": "/src/assets/images/service_photo_studio_1797300641103.webp", "imageAlt": "Group Photo Shoot at the AFROPINAS photo studio", "isPortrait": false, "priceFrom": "₱4,000"}$seed$),
  ('services', 'weddings', 202, $seed${"title": "Weddings", "category": "Studio", "eyebrow": "Your day, beautifully captured", "description": "Wedding photography from getting ready to the celebration, with edited photos delivered after the event.", "craftFocus": ["Half day · ₱15,000", "Full day · ₱25,000"], "branchNote": "Pasig Flagship Lounge", "branchId": "pasig", "imageSrc": "/src/assets/images/service_photo_studio_1797300641103.webp", "imageAlt": "Weddings at the AFROPINAS photo studio", "isPortrait": false, "priceFrom": "₱15,000"}$seed$),
  ('services', 'birthdays', 203, $seed${"title": "Birthdays", "category": "Studio", "eyebrow": "Celebrate & remember", "description": "Photos of your birthday party or debut, at our studio or at your venue.", "craftFocus": ["2 hours · ₱5,000", "4 hours · ₱8,000"], "branchNote": "Pasig Flagship Lounge", "branchId": "pasig", "imageSrc": "/src/assets/images/service_photo_studio_1797300641103.webp", "imageAlt": "Birthdays at the AFROPINAS photo studio", "isPortrait": false, "priceFrom": "₱5,000"}$seed$),
  ('services', 'special-events', 204, $seed${"title": "Special Events", "category": "Studio", "eyebrow": "Launches, parties & ceremonies", "description": "Photo coverage for launches, graduations, ceremonies and other special events.", "craftFocus": ["2 hours · ₱6,000", "4 hours · ₱10,000"], "branchNote": "Pasig Flagship Lounge", "branchId": "pasig", "imageSrc": "/src/assets/images/service_photo_studio_1797300641103.webp", "imageAlt": "Special Events at the AFROPINAS photo studio", "isPortrait": false, "priceFrom": "₱6,000"}$seed$)
on conflict (collection, id) do nothing;

delete from public.content_items
where collection = 'styles' and id like 'studio-%';
