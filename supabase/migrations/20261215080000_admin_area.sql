-- AFROPINAS: admin area. Administrators edit the website content, upload
-- images, and follow reservations and messages from /admin.
--
-- To make an account an administrator, run this in the SQL Editor:
--   insert into public.admins (user_id)
--   select id from auth.users where email = 'owner@example.com';

-- Administrators -------------------------------------------------------------

create table public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

-- No policy and no grant: only the Supabase dashboard can add or remove one.
alter table public.admins enable row level security;
revoke all on public.admins from anon, authenticated;

create function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.admins where user_id = (select auth.uid()));
$$;

revoke execute on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated;

-- Website content ------------------------------------------------------------

create table public.content_items (
  collection text not null check (collection in (
    'products', 'services', 'gallery', 'testimonials',
    'branches', 'showcase', 'trust', 'metrics'
  )),
  id text not null check (id ~ '^[a-z0-9-]{1,80}$'),
  position integer not null default 0,
  visible boolean not null default true,
  data jsonb not null
    check (jsonb_typeof(data) = 'object' and char_length(data::text) <= 20000),
  primary key (collection, id)
);

create table public.site_texts (
  key text primary key check (char_length(key) between 1 and 80),
  value text not null check (char_length(value) <= 5000)
);

alter table public.content_items enable row level security;
alter table public.site_texts enable row level security;
revoke all on public.content_items, public.site_texts from anon, authenticated;
grant select on public.content_items, public.site_texts to anon, authenticated;
grant insert, update, delete on public.content_items, public.site_texts to authenticated;

create policy "Everyone reads visible content" on public.content_items
  for select to anon, authenticated using (visible);
create policy "Admins manage content" on public.content_items
  for all to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));

create policy "Everyone reads site texts" on public.site_texts
  for select to anon, authenticated using (true);
create policy "Admins manage site texts" on public.site_texts
  for all to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));

-- Reservations and messages --------------------------------------------------

grant update (status), delete on public.reservations to authenticated;
grant select, update (status), delete on public.contact_messages to authenticated;

create policy "Admins read reservations" on public.reservations
  for select to authenticated using ((select public.is_admin()));
create policy "Admins update reservations" on public.reservations
  for update to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "Admins delete reservations" on public.reservations
  for delete to authenticated using ((select public.is_admin()));

create policy "Admins read messages" on public.contact_messages
  for select to authenticated using ((select public.is_admin()));
create policy "Admins update messages" on public.contact_messages
  for update to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "Admins delete messages" on public.contact_messages
  for delete to authenticated using ((select public.is_admin()));

-- Branches and time slots can now be changed in the admin area, so they are no
-- longer limited to fixed values.
alter table public.profiles
  drop constraint profiles_preferred_branch_id_check,
  add constraint profiles_preferred_branch_id_check
    check (preferred_branch_id ~ '^[a-z0-9-]{1,80}$');
alter table public.reservations
  drop constraint reservations_branch_id_check,
  add constraint reservations_branch_id_check check (branch_id ~ '^[a-z0-9-]{1,80}$'),
  drop constraint reservations_time_window_check,
  add constraint reservations_time_window_check check (char_length(time_window) <= 60);
alter table public.contact_messages
  drop constraint contact_messages_branch_id_check,
  add constraint contact_messages_branch_id_check check (branch_id ~ '^[a-z0-9-]{1,80}$');

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, full_name, phone, preferred_branch_id)
  values (
    new.id,
    left(coalesce(new.raw_user_meta_data ->> 'full_name', ''), 120),
    left(coalesce(new.raw_user_meta_data ->> 'phone', ''), 40),
    case when new.raw_user_meta_data ->> 'preferred_branch_id' ~ '^[a-z0-9-]{1,80}$'
      then new.raw_user_meta_data ->> 'preferred_branch_id' else 'pasig' end
  );
  return new;
end;
$$;

-- Images ---------------------------------------------------------------------

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('site-media', 'site-media', true, 5242880, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do nothing;

create policy "Admins manage site images" on storage.objects
  for all to authenticated
  using (bucket_id = 'site-media' and (select public.is_admin()))
  with check (bucket_id = 'site-media' and (select public.is_admin()));

-- Start from the content that the website shows today.
insert into public.content_items (collection, id, position, data) values
  ('products', 'revitalize-hair-serum', 1, $seed${"name":"Hair & Scalp Conditioning Elixir","category":"Hair & Scalp","price":"","subtitle":"Salon Hair Serum & Deep Moisture Mask","description":"Salon-curated hair elixir and moisture treatment mask designed to keep textured and styled hair soft, manageable, and conditioned between appointments.","keyNotes":["Scalp Care","Daily Moisture","Natural & Styled Hair"],"branchAvailability":"Pasig & Taguig Inquiries","branchId":"pasig","imageSrc":"/src/assets/images/product_hair_elixir_1797301595735.jpg","imageAlt":"Matte-black and champagne-gold hair serum dropper and moisture mask jar"}$seed$),
  ('products', 'braid-sheen-edge-kit', 2, $seed${"name":"Braid Sheen Mist & Edge Control","category":"Braids & Styling","price":"","subtitle":"Protective Style Care & Satin Hair Wrap","description":"Lightweight edge styling pomade paired with a finishing braid mist and satin wrap to support neat protective hairstyles at home.","keyNotes":["Edge Styling","Protective Care","Satin Wrap Set"],"branchAvailability":"Pasig & Taguig Inquiries","branchId":"pasig","imageSrc":"/src/assets/images/product_braid_care_1797301597161.jpg","imageAlt":"Braid sheen spray, edge control jar, and black satin wrap on dark marble"}$seed$),
  ('products', 'gentleman-beard-ritual', 3, $seed${"name":"Signature Beard Oil & Sculpting Balm","category":"Beard & Grooming","price":"","subtitle":"Conditioning Oil, Balm & Grooming Brush","description":"Barbershop grooming trio featuring beard conditioning oil, sculpting balm, and a firm bristle brush for neat daily beard maintenance.","keyNotes":["Beard Conditioning","Clean Shaping","Daily Grooming"],"branchAvailability":"Taguig & Pasig Inquiries","branchId":"taguig","imageSrc":"/src/assets/images/product_beard_kit_1797301596665.jpg","imageAlt":"Matte-black and gold beard oil bottle, sculpting balm tin, and wooden grooming brush"}$seed$),
  ('products', 'botanical-body-scrub-serum', 4, $seed${"name":"Body Scrub & Facial Glow Ritual","category":"Skin & Body","price":"","subtitle":"Exfoliating Body Scrub, Facial Serum & Body Butter","description":"At-home spa care set inspired by AFROPINAS body scrub and facial sessions, combining gentle exfoliation with rich skin hydration.","keyNotes":["Body Exfoliation","Facial Care","Rich Hydration"],"branchAvailability":"Pasig Lounge Inquiries","branchId":"pasig","imageSrc":"/src/assets/images/product_body_ritual_1797301598562.jpg","imageAlt":"Black and gold exfoliating body scrub jar, facial serum, and whipped body butter"}$seed$),
  ('products', 'color-lock-gloss-care', 5, $seed${"name":"Color-Care Gloss & Silk Mist","category":"Hair & Scalp","price":"","subtitle":"Post-Color Conditioning & Styling Care","description":"Designed to complement salon coloring and blowout sessions, helping maintain smooth texture and polished shine in daily styling.","keyNotes":["Color Care","Smooth Finish","Salon Styling Support"],"branchAvailability":"Pasig Lounge Inquiries","branchId":"pasig","imageSrc":"/src/assets/images/service_hair_color_1797300638250.jpg","imageAlt":"Salon color gloss treatment and protective care ritual"}$seed$),
  ('products', 'cuticle-velvet-nail-care', 6, $seed${"name":"Cuticle & Hand Conditioning Elixir","category":"Skin & Body","price":"","subtitle":"Cuticle Nourishment & Nail Care Routine","description":"Lightweight conditioning oil and hand care treatment crafted to support neat cuticles and polished manicure or nail extension upkeep.","keyNotes":["Cuticle Care","Manicure Upkeep","Smooth Finish"],"branchAvailability":"Pasig Lounge Inquiries","branchId":"pasig","imageSrc":"/src/assets/images/service_nail_artistry_1797300367434.jpg","imageAlt":"Glossy manicured almond nails cared for with cuticle conditioning elixir"}$seed$),
  ('services', 'haircuts-hairstyling', 1, $seed${"title":"Haircuts & Hairstyling","category":"Hair & Barber","eyebrow":"Precision Barbering & Salon Cuts","description":"Tailored cuts, crisp skin fades, beard sculpting, and polished blowouts calibrated to your hair texture, crown geometry, and daily styling rhythm.","craftFocus":["Executive skin fades, tapers, and razor line-ups","Beard shaping, detailing, and hot-towel grooming","Layered women’s cuts, silk presses, and signature blowouts"],"branchNote":"Pasig Lounge & Taguig Barbershop","branchId":"taguig","imageSrc":"/src/assets/images/service_barber_grooming_1797300367675.jpg","imageAlt":"Tailored fade and beard grooming at AFROPINAS Barbershop","isPortrait":true}$seed$),
  ('services', 'african-hairstyles', 2, $seed${"title":"African Hairstyles","category":"Hair & Barber","eyebrow":"Protective Braiding & Textured Artistry","description":"Authentic braiding and protective hair artistry crafted with clean geometric parting, lightweight tension control, and refined finishing across natural and extended textures.","craftFocus":["Knotless box braids, bohemian braids, and goddess styles","Precision cornrows, stitch braids, and feed-in designs","Loc maintenance, twists, weaves, and seamless extensions"],"branchNote":"Pasig Lounge & Taguig Barbershop","branchId":"pasig","imageSrc":"/src/assets/images/service_african_braids_1797300366508.jpg","imageAlt":"Master stylist parting and braiding neat knotless braids at AFROPINAS","isPortrait":true}$seed$),
  ('services', 'hair-color-treatments', 3, $seed${"title":"Hair Color & Treatments","category":"Hair & Barber","eyebrow":"Dimensional Tone & Restorative Care","description":"Custom color formulation paired with deep conditioning and scalp-balancing rituals designed to preserve luster, elasticity, and strength across textured and straight hair.","craftFocus":["Rich tonal coloring, glossing, and dimensional highlights","Deep protein reconstruction and moisture infusion masks","Soothing scalp detoxification and curl-defining therapy"],"branchNote":"Pasig Flagship Lounge","branchId":"pasig","imageSrc":"/src/assets/images/service_hair_color_1797300638250.jpg","imageAlt":"Stylist applying warm honey-bronze color gloss and treatment at AFROPINAS","isPortrait":true}$seed$),
  ('services', 'nails', 4, $seed${"title":"Nails","category":"Beauty & Nails","eyebrow":"Sculpted Extensions & Gel Artistry","description":"Meticulous cuticle care, structural nail enhancements, and high-gloss finishes spanning timeless neutrals, deep velvet tones, and champagne-gold chrome details.","craftFocus":["Soft-gel extensions, acrylic sculpting, and natural overlays","Custom nail artistry, velvet cat-eye, and chrome accents","Restorative spa manicure and pedicure grooming"],"branchNote":"Pasig Flagship Lounge","branchId":"pasig","imageSrc":"/src/assets/images/service_nail_artistry_1797300367434.jpg","imageAlt":"Sculpted burgundy and champagne-gold almond nails at AFROPINAS","isPortrait":false}$seed$),
  ('services', 'makeup-beauty', 5, $seed${"title":"Makeup & Beauty","category":"Beauty & Nails","eyebrow":"Complexion Artistry & Event Glam","description":"Editorial, bridal, and evening makeup artistry tailored to celebrate every skin tone and undertone with luminous, camera-ready balance.","craftFocus":["Soft-matte and radiant complexion matching across all tones","Bridal, red-carpet, and editorial beauty transformations","Precision brow sculpting and custom lash placement"],"branchNote":"Pasig Flagship Lounge","branchId":"pasig","imageSrc":"/src/assets/images/service_makeup_glam_1797300637786.jpg","imageAlt":"Editorial luxury makeup artistry featuring golden shimmer and sculpted glow","isPortrait":true}$seed$),
  ('services', 'body-scrub-massage', 6, $seed${"title":"Body Scrub & Massage","category":"Wellness & Studio","eyebrow":"Botanical Exfoliation & Bodywork","description":"Unhurried spa rituals combining aromatic botanical exfoliation with soothing full-body massage techniques to ease tension and leave skin supple.","craftFocus":["Full-body relaxation and targeted deep-tissue bodywork","Botanical exfoliating body scrubs for renewed radiance","Warm aromatic oil rituals in tranquil treatment suites"],"branchNote":"Pasig Flagship Lounge","branchId":"pasig","imageSrc":"/src/assets/images/service_body_massage_1797300638703.jpg","imageAlt":"Candlelit aromatherapy back massage and botanical body scrub ritual","isPortrait":false}$seed$),
  ('services', 'facial-treatment', 7, $seed${"title":"Facial Treatment","category":"Wellness & Studio","eyebrow":"Dermal Clarity & Hydration Rituals","description":"Customized facial therapies focused on gentle purification, barrier nourishment, and calm lymphatic sculpting for balanced, refreshed skin.","craftFocus":["Deep pore cleansing and gentle exfoliating resurfacing","Calming hydration masks and barrier-restoring serums","Relaxing facial massage to support natural luminosity"],"branchNote":"Pasig Flagship Lounge","branchId":"pasig","imageSrc":"/src/assets/images/service_spa_wellness_1797300365154.jpg","imageAlt":"Calm candlelit facial treatment ritual at AFROPINAS wellness lounge","isPortrait":false}$seed$),
  ('services', 'photography-studio', 8, $seed${"title":"Photography & Studio","category":"Wellness & Studio","eyebrow":"In-House Editorial Portrait Sessions","description":"Step directly from the styling chair into our dedicated lighting studio for high-contrast beauty portraits, personal branding sessions, and fashion lookbooks.","craftFocus":["Beauty, fashion, and lifestyle portrait sessions","Guided posing and sculpted champagne-gold studio lighting","Seamless post-styling shoots for events and milestones"],"branchNote":"Pasig Flagship Lounge","branchId":"pasig","imageSrc":"/src/assets/images/service_photo_studio_1797300641103.jpg","imageAlt":"AFROPINAS in-house photography studio with warm studio lighting","isPortrait":false}$seed$),
  ('gallery', 'gallery-waves', 1, $seed${"title":"Voluminous Salon Blowout","category":"Hair & Braids","caption":"Luminous waves and warm champagne highlights styled at our Pasig flagship lounge.","serviceId":"haircuts-hairstyling","branchId":"pasig","imageSrc":"/src/assets/images/hero_afropinas_portrait_1797300365775.jpg","imageAlt":"AFROPINAS voluminous wavy hairstyling portrait","isPortrait":true}$seed$),
  ('gallery', 'gallery-braids', 2, $seed${"title":"Precision Knotless Braids","category":"Hair & Braids","caption":"Clean geometric parting and lightweight tension-controlled braiding.","serviceId":"african-hairstyles","branchId":"pasig","imageSrc":"/src/assets/images/service_african_braids_1797300366508.jpg","imageAlt":"Master stylist creating neat knotless box braids at AFROPINAS","isPortrait":true}$seed$),
  ('gallery', 'gallery-color', 3, $seed${"title":"Dimensional Gloss & Moisture","category":"Hair & Braids","caption":"Rich warm tonal coloring paired with restorative conditioning care.","serviceId":"hair-color-treatments","branchId":"pasig","imageSrc":"/src/assets/images/service_hair_color_1797300638250.jpg","imageAlt":"Stylist applying honey-bronze color gloss treatment","isPortrait":true}$seed$),
  ('gallery', 'gallery-barber', 4, $seed${"title":"Executive Skin Fade & Beard","category":"Barber & Fades","caption":"Sharp razor line-ups and sculpted beard symmetry at AFROPINAS Barbershop.","serviceId":"haircuts-hairstyling","branchId":"taguig","imageSrc":"/src/assets/images/service_barber_grooming_1797300367675.jpg","imageAlt":"Tailored skin fade and sculpted beard grooming in Taguig","isPortrait":true}$seed$),
  ('gallery', 'gallery-makeup', 5, $seed${"title":"Editorial Champagne Glam","category":"Nails & Makeup","caption":"Luminous complexion artistry and golden shimmer tailored across every skin tone.","serviceId":"makeup-beauty","branchId":"pasig","imageSrc":"/src/assets/images/service_makeup_glam_1797300637786.jpg","imageAlt":"Luxury champagne-gold eyeshadow and editorial makeup portrait","isPortrait":true}$seed$),
  ('gallery', 'gallery-nails', 6, $seed${"title":"Velvet Burgundy & Chrome Nails","category":"Nails & Makeup","caption":"Sculpted almond extensions pairing deep burgundy gloss with champagne chrome.","serviceId":"nails","branchId":"pasig","imageSrc":"/src/assets/images/service_nail_artistry_1797300367434.jpg","imageAlt":"Sculpted burgundy and champagne-gold almond nails","isPortrait":false}$seed$),
  ('gallery', 'gallery-massage', 7, $seed${"title":"Candlelit Body Scrub & Massage","category":"Wellness & Studio","caption":"Unhurried botanical exfoliation and restorative bodywork in serene suites.","serviceId":"body-scrub-massage","branchId":"pasig","imageSrc":"/src/assets/images/service_body_massage_1797300638703.jpg","imageAlt":"Candlelit restorative massage and botanical body scrub session","isPortrait":false}$seed$),
  ('gallery', 'gallery-facial', 8, $seed${"title":"Purifying Facial Ritual","category":"Wellness & Studio","caption":"Gentle dermal cleansing and hydration therapy for calm, balanced radiance.","serviceId":"facial-treatment","branchId":"pasig","imageSrc":"/src/assets/images/service_spa_wellness_1797300365154.jpg","imageAlt":"Serene candlelit facial treatment session at AFROPINAS","isPortrait":false}$seed$),
  ('gallery', 'gallery-studio', 9, $seed${"title":"In-House Photography Studio","category":"Wellness & Studio","caption":"Sculpted studio lighting and portrait direction immediately following styling.","serviceId":"photography-studio","branchId":"pasig","imageSrc":"/src/assets/images/service_photo_studio_1797300641103.jpg","imageAlt":"AFROPINAS photography studio portrait session","isPortrait":false}$seed$),
  ('gallery', 'gallery-lounge', 10, $seed${"title":"Pasig Flagship Sanctuary","category":"Wellness & Studio","caption":"Arched backlit mirrors and obsidian marble finishes inside our De Castro lounge.","serviceId":"haircuts-hairstyling","branchId":"pasig","imageSrc":"/src/assets/images/salon_luxury_interior_1797300368049.jpg","imageAlt":"AFROPINAS luxury black-and-gold salon interior","isPortrait":false}$seed$),
  ('testimonials', 'review-1', 1, $seed${"quote":"Best knotless braids I have had in Metro Manila. Gentle parting, zero tension, and the Pasig lounge feels calm and refined from start to finish.","author":"Amara O.","service":"African Hairstyles · Pasig","avatarSrc":"/src/assets/images/service_african_braids_1797300366508.jpg"}$seed$),
  ('testimonials', 'review-2', 2, $seed${"quote":"Cleanest skin fade and beard line-up in Taguig. The barbers take their time and understand afro-textured hair effortlessly.","author":"Marcus D.","service":"Barbershop · Taguig","avatarSrc":"/src/assets/images/service_barber_grooming_1797300367675.jpg"}$seed$),
  ('testimonials', 'review-3', 3, $seed${"quote":"Booked my birthday glam, sculpted gel nails, and studio portrait in one afternoon. Walking straight into photography after styling made it effortless.","author":"Camille R.","service":"Makeup, Nails & Studio · Pasig","avatarSrc":"/src/assets/images/hero_afropinas_portrait_1797300365775.jpg"}$seed$),
  ('testimonials', 'review-4', 4, $seed${"quote":"Their body scrub and facial treatment completely reset my skin. Warm candlelight, attentive therapists, and truly serene hospitality.","author":"Nadia T.","service":"Spa & Facial · Pasig","avatarSrc":"/src/assets/images/service_spa_wellness_1797300365154.jpg"}$seed$),
  ('testimonials', 'review-5', 5, $seed${"quote":"Consistent quality every visit—whether I bring my partner for nails or book a quick executive taper before a shoot.","author":"Daniel K.","service":"Haircuts & Nails · Taguig","avatarSrc":"/src/assets/images/service_nail_artistry_1797300367434.jpg"}$seed$),
  ('testimonials', 'review-6', 6, $seed${"quote":"Finally a beauty house in the Philippines that celebrates both African hair heritage and modern luxury salon finishes.","author":"Bea S.","service":"Color & Styling · Pasig","avatarSrc":"/src/assets/images/salon_luxury_interior_1797300368049.jpg"}$seed$),
  ('branches', 'pasig', 1, $seed${"city":"Pasig City","name":"AFROPINAS Flagship Lounge","address":"ACM Building, Ground Floor, De Castro, Pasig","specialty":"Full Salon, African Hairstyles, Nails, Makeup, Spa & Photography Studio","availabilityNote":"Appointments & Walk-In Inquiries"}$seed$),
  ('branches', 'taguig', 2, $seed${"city":"Taguig City","name":"AFROPINAS Barbershop","address":"Lakeview Building, Taguig","specialty":"Precision Fades, Beard Grooming, Braids & Men’s Styling","availabilityNote":"Appointments & Walk-In Inquiries"}$seed$),
  ('showcase', 'hair-styling', 1, $seed${"shortTitleTop":"HAIR CARE","shortTitleBottom":"& STYLING","iconKey":"sparkles","imageSrc":"/src/assets/images/service_hair_color_1797300638250.jpg","imageAlt":"Hair coloring, glossing, and restorative salon care at AFROPINAS","isPortrait":true,"serviceId":"hair-color-treatments"}$seed$),
  ('showcase', 'african-braids', 2, $seed${"shortTitleTop":"AFRICAN","shortTitleBottom":"HAIRSTYLES","iconKey":"crown","imageSrc":"/src/assets/images/service_african_braids_1797300366508.jpg","imageAlt":"Intricate neat knotless braids styled at AFROPINAS","isPortrait":true,"serviceId":"african-hairstyles"}$seed$),
  ('showcase', 'makeup-beauty', 3, $seed${"shortTitleTop":"MAKEUP","shortTitleBottom":"& BEAUTY","iconKey":"camera","imageSrc":"/src/assets/images/service_makeup_glam_1797300637786.jpg","imageAlt":"Editorial luxury makeup and complexion artistry at AFROPINAS","isPortrait":true,"serviceId":"makeup-beauty"}$seed$),
  ('showcase', 'nail-art', 4, $seed${"shortTitleTop":"NAIL ART","shortTitleBottom":"& EXTENSIONS","iconKey":"hand","imageSrc":"/src/assets/images/service_nail_artistry_1797300367434.jpg","imageAlt":"Sculpted burgundy and champagne-gold chrome nails","isPortrait":false,"serviceId":"nails"}$seed$),
  ('showcase', 'body-spa', 5, $seed${"shortTitleTop":"BODY SPA","shortTitleBottom":"& FACIALS","iconKey":"flower","imageSrc":"/src/assets/images/service_body_massage_1797300638703.jpg","imageAlt":"Candlelit restorative spa massage and botanical body scrub","isPortrait":false,"serviceId":"body-scrub-massage"}$seed$),
  ('showcase', 'barber-studio', 6, $seed${"shortTitleTop":"BARBER &","shortTitleBottom":"PHOTO STUDIO","iconKey":"scissors","imageSrc":"/src/assets/images/service_barber_grooming_1797300367675.jpg","imageAlt":"Precision fades and studio grooming at AFROPINAS Barbershop","isPortrait":true,"serviceId":"haircuts-hairstyling"}$seed$),
  ('trust', 'products', 1, $seed${"iconKey":"gem","topLabel":"PREMIUM","bottomLabel":"QUALITY PRODUCTS"}$seed$),
  ('trust', 'stylists', 2, $seed${"iconKey":"scissors","topLabel":"EXPERT","bottomLabel":"PROFESSIONALS"}$seed$),
  ('trust', 'hygiene', 3, $seed${"iconKey":"shield","topLabel":"HYGIENE","bottomLabel":"& SAFETY"}$seed$),
  ('trust', 'craft', 4, $seed${"iconKey":"sparkles","topLabel":"AFRICAN &","bottomLabel":"FILIPINO CRAFT"}$seed$),
  ('trust', 'clients', 5, $seed${"iconKey":"heart","topLabel":"1000+","bottomLabel":"HAPPY CLIENTS"}$seed$),
  ('metrics', 'clients', 1, $seed${"value":"1000+","label":"Happy Clients","iconKey":"users"}$seed$),
  ('metrics', 'disciplines', 2, $seed${"value":"8","label":"House Disciplines","iconKey":"award"}$seed$),
  ('metrics', 'pillars', 3, $seed${"value":"4","label":"Lifestyle Pillars","iconKey":"sparkles"}$seed$),
  ('metrics', 'branches', 4, $seed${"value":"2","label":"Metro Studios","iconKey":"map"}$seed$),
  ('metrics', 'satisfaction', 5, $seed${"value":"100%","label":"Tailored Care","iconKey":"heart"}$seed$);
