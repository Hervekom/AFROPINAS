import { getLang } from '../lib/i18n';
import { preferWebp } from '../lib/images';
import { BRAND_IMAGES } from './brand';
import { SITE_TEXTS_FR } from './siteTextsFr';

// Every text and single image of the website that can be changed in the admin
// area, with its default value. The database only stores what was changed.

export type SiteTextKind = 'text' | 'long' | 'lines' | 'image';

export interface SiteTextField {
  key: string;
  label: string;
  value: string;
  kind?: SiteTextKind;
  /** Longest text that fits the design. */
  max?: number;
  hint?: string;
}

export interface SiteTextGroup {
  id: string;
  label: string;
  fields: readonly SiteTextField[];
}

export const SITE_TEXT_GROUPS = [
  {
    id: 'contact',
    label: 'Coordonnées',
    fields: [
      { key: 'contact.phone', label: 'Téléphone', value: '+63 947 928 5946', max: 25, hint: 'Avec l’indicatif du pays, par exemple +63.' },
      { key: 'contact.whatsapp', label: 'WhatsApp', value: '+63 956 127 0625', max: 25, hint: 'Avec l’indicatif du pays, par exemple +63.' },
      { key: 'contact.email', label: 'E-mail', value: 'afropinas@gmail.com', max: 100 },
    ],
  },
  {
    id: 'images',
    label: 'Logo et grandes photos',
    fields: [
      { key: 'image.emblem', label: 'Emblème du logo (en-tête et bas de page)', value: '/emblem.webp', kind: 'image', hint: 'L’emblème seul, sur fond transparent (PNG ou WebP). Le nom AFROPINAS est écrit à côté.' },
      { key: 'brand.tagline', label: 'Slogan sous le nom AFROPINAS', value: 'Barbershop - Fashion - Wellness - Photography', max: 50, hint: 'Écrit en capitales espacées sous le nom, comme sur le logo (en-tête, bas de page, page About Us).' },
      { key: 'image.logo', label: 'Logo complet (fond des pages)', value: BRAND_IMAGES.officialLogo, kind: 'image' },
      { key: 'image.hero', label: 'Grande photo de l’accueil', value: BRAND_IMAGES.heroPortrait, kind: 'image' },
      { key: 'image.about', label: 'Photo du bloc « About Us »', value: BRAND_IMAGES.team, kind: 'image' },
      { key: 'image.studios', label: 'Photo du bloc « Studios »', value: BRAND_IMAGES.barber, kind: 'image' },
      { key: 'image.client1', label: 'Petite photo cliente 1', value: BRAND_IMAGES.heroPortrait, kind: 'image' },
      { key: 'image.client2', label: 'Petite photo cliente 2', value: BRAND_IMAGES.braids, kind: 'image' },
      { key: 'image.client3', label: 'Petite photo cliente 3', value: BRAND_IMAGES.makeup, kind: 'image' },
      { key: 'image.client4', label: 'Petite photo cliente 4', value: BRAND_IMAGES.barber, kind: 'image' },
    ],
  },
  {
    id: 'hero',
    label: 'Accueil : bannière',
    fields: [
      { key: 'hero.title1', label: 'Titre, première ligne', value: 'Barbershop - Fashion', max: 30 },
      { key: 'hero.title2', label: 'Titre, ligne dorée', value: 'Wellness - Photography', max: 30 },
      { key: 'hero.subtitle', label: 'Sous-titre', value: 'AFROPINAS Salon & Studio', max: 34 },
      { key: 'hero.text', label: 'Texte', kind: 'long', value: 'Experience world-class African and Filipino & Asian hairstyles, barbering, beauty, wellness & studio photography in Pasig and Taguig.' },
      { key: 'hero.trust.before', label: 'Preuve client, début', value: 'Trusted by', max: 30 },
      { key: 'hero.trust.number', label: 'Preuve client, nombre', value: '1000+', max: 10 },
      { key: 'hero.trust.after', label: 'Preuve client, fin', value: 'Happy Clients', max: 30 },
      { key: 'hero.crest.number', label: 'Couronne, nombre', value: '2', max: 4 },
      { key: 'hero.crest.label', label: 'Couronne, mot', value: 'Studios', max: 10 },
      { key: 'hero.crest.places', label: 'Couronne, villes', value: 'Pasig · Taguig', max: 24 },
    ],
  },
  {
    id: 'home',
    label: 'Accueil : sections',
    fields: [
      { key: 'home.services.eyebrow', label: 'Services, petit titre', value: 'Our Services', max: 40 },
      { key: 'home.services.title', label: 'Services, titre', value: 'Luxury Beauty & Grooming Services', max: 80 },
      { key: 'home.about.eyebrow', label: 'À propos, petit titre', value: 'About Us', max: 40 },
      { key: 'home.about.title1', label: 'À propos, titre ligne 1', value: 'Where Beauty', max: 40 },
      { key: 'home.about.title2', label: 'À propos, titre ligne 2', value: 'Meets Excellence', max: 40 },
      { key: 'home.about.text', label: 'À propos, texte', kind: 'long', value: 'AFROPINAS is a luxury beauty salon, barbershop, wellness sanctuary, and photography studio in the Philippines—uniting African beauty heritage and modern Filipino craftsmanship.' },
      { key: 'home.about.signature', label: 'À propos, signature', value: 'Afropinas', max: 30 },
      { key: 'home.studios.eyebrow', label: 'Studios, petit titre', value: 'AFROPINAS Studios', max: 40 },
      { key: 'home.studios.title1', label: 'Studios, titre ligne 1', value: 'Two Destinations,', max: 40 },
      { key: 'home.studios.title2', label: 'Studios, titre ligne 2', value: 'One Standard', max: 40 },
      { key: 'home.studios.text', label: 'Studios, texte', kind: 'long', value: 'Visit our Pasig beauty lounge or our Taguig barbershop for precision styling, restorative wellness, and portrait photography.' },
      { key: 'home.studios.points', label: 'Studios, points forts', kind: 'lines', hint: 'Un point par ligne.', value: 'ACM Building, Ground Floor, De Castro Pasig\nAFROPINAS Barbershop, Lakeview Building, Taguig\nHaircuts, African Hairstyles, Nails & Makeup\nBody Scrub, Massage, Facials & Photo Studio' },
      { key: 'home.videos.eyebrow', label: 'Vidéos, petit titre', value: 'In the Studio', max: 40 },
      { key: 'home.videos.title', label: 'Vidéos, titre', value: 'Behind the Scenes', max: 60 },
      { key: 'home.reviews.eyebrow', label: 'Avis, petit titre', value: 'Client Love', max: 40 },
      { key: 'home.reviews.title', label: 'Avis, titre', value: 'What Our Clients Say', max: 80 },
    ],
  },
  {
    id: 'about',
    label: 'Page About Us',
    fields: [
      { key: 'about.eyebrow', label: 'Petit titre', value: 'Our Heritage & Studios', max: 50 },
      { key: 'about.title', label: 'Titre', value: 'About AFROPINAS', max: 40 },
      { key: 'about.subtitle', label: 'Sous-titre', value: 'Barbershop - Fashion - Wellness - Photography', max: 50 },
      { key: 'about.text', label: 'Texte', kind: 'long', value: 'Born in the Philippines, AFROPINAS bridges African beauty culture and modern Filipino salon craftsmanship—offering haircare, protective braiding, barbering, nails, makeup, wellness rituals, and studio photography under one roof.' },
      { key: 'team.eyebrow', label: 'Équipe, petit titre', value: 'The Artists', max: 40 },
      { key: 'team.title', label: 'Équipe, titre', value: 'Meet the AFROPINAS Team', max: 60 },
      { key: 'team.text', label: 'Équipe, texte', kind: 'long', max: 300, value: 'The stylists, barbers and artists who will take care of you in Pasig and Taguig.' },
      { key: 'about.locations.eyebrow', label: 'Adresses, petit titre', value: 'Visit Us', max: 40 },
      { key: 'about.locations.title', label: 'Adresses, titre', value: 'Pasig & Taguig Locations', max: 60 },
    ],
  },
  {
    id: 'services',
    label: 'Page Services',
    fields: [
      { key: 'services.eyebrow', label: 'Petit titre', value: 'AFROPINAS House Menu', max: 50 },
      { key: 'services.title', label: 'Titre', value: 'Our Services', max: 40 },
      { key: 'services.subtitle', label: 'Sous-titre', value: 'Barbershop - Fashion - Wellness - Photography', max: 50 },
      { key: 'services.text', label: 'Texte', kind: 'long', value: 'AFROPINAS unites African hair heritage and modern Filipino salon artistry across eight dedicated disciplines. Every appointment is tailored to your texture, style, and personal rhythm across our Pasig and Taguig studios.' },
    ],
  },
  {
    id: 'products',
    label: 'Page Shop',
    fields: [
      { key: 'products.eyebrow', label: 'Petit titre', value: 'AFROPINAS Beauty Collection', max: 50 },
      { key: 'products.title', label: 'Titre', value: 'Shop', max: 40 },
      { key: 'products.subtitle', label: 'Sous-titre', value: 'Wigs, Hair Care, Makeup & Facial Care', max: 42 },
      { key: 'products.text', label: 'Texte', kind: 'long', value: 'Lace front wigs in every length, texture and color, plus hair care, makeup and facial care from the brands you know, available for studio pickup in Pasig and Taguig.' },
    ],
  },
  {
    id: 'gallery',
    label: 'Page Gallery',
    fields: [
      { key: 'gallery.eyebrow', label: 'Petit titre', value: 'AFROPINAS Lookbook', max: 50 },
      { key: 'gallery.title', label: 'Titre', value: 'Our Gallery', max: 40 },
      { key: 'gallery.subtitle', label: 'Sous-titre', value: 'Hair · Barber · Beauty · Studio', max: 42 },
      { key: 'gallery.text', label: 'Texte', kind: 'long', value: 'Explore signature braiding, tailored fades, editorial makeup, sculpted nails, and candlelit spa sessions crafted across our Pasig and Taguig studios.' },
    ],
  },
  {
    id: 'contactPage',
    label: 'Page Contact Us',
    fields: [
      { key: 'contactPage.eyebrow', label: 'Petit titre', value: 'Concierge & Studios', max: 50 },
      { key: 'contactPage.title', label: 'Titre', value: 'Contact Us', max: 40 },
      { key: 'contactPage.subtitle', label: 'Sous-titre', value: 'Pasig · Taguig · Philippines', max: 42 },
      { key: 'contactPage.text', label: 'Texte', kind: 'long', value: 'Reach our concierge team directly by phone, WhatsApp, or email, or send an inquiry for either our Pasig Lounge or Taguig Barbershop.' },
      { key: 'contactPage.branches.eyebrow', label: 'Adresses, petit titre', value: 'Select a Branch', max: 40 },
      { key: 'contactPage.branches.title', label: 'Adresses, titre', value: 'Two Metro Studios', max: 60 },
      { key: 'contactPage.form.eyebrow', label: 'Formulaire, petit titre', value: 'Send a Message', max: 40 },
      { key: 'contactPage.form.title', label: 'Formulaire, titre', value: 'Direct Studio Inquiry', max: 60 },
    ],
  },
  {
    id: 'banner',
    label: 'Bandeau de réservation',
    fields: [
      { key: 'banner.title1', label: 'Titre, ligne 1', value: 'Ready to Transform', max: 40 },
      { key: 'banner.title2', label: 'Titre, ligne 2', value: 'Your Look?', max: 40 },
      { key: 'banner.text', label: 'Texte', kind: 'long', value: 'Book your appointment today and experience the AFROPINAS difference.' },
      { key: 'banner.booking', label: 'Réservation, petite phrase', value: 'Quick & Easy Booking', max: 40 },
      { key: 'banner.whatsapp.title', label: 'WhatsApp, titre', value: 'WhatsApp Us', max: 20 },
      { key: 'banner.whatsapp.text', label: 'WhatsApp, petite phrase', value: 'Chat with our Team', max: 40 },
      { key: 'banner.call', label: 'Téléphone, petite phrase', value: 'Call Us Now', max: 30 },
    ],
  },
  {
    id: 'buttons',
    label: 'Menu et boutons',
    fields: [
      { key: 'nav.home', label: 'Menu : accueil', value: 'Home', max: 16 },
      { key: 'nav.about', label: 'Menu : à propos', value: 'About Us', max: 16 },
      { key: 'nav.services', label: 'Menu : services', value: 'Services', max: 16 },
      { key: 'nav.products', label: 'Menu : boutique', value: 'Shop', max: 16 },
      { key: 'nav.gallery', label: 'Menu : galerie', value: 'Gallery', max: 16 },
      { key: 'nav.reviews', label: 'Menu : avis', value: 'Reviews', max: 16 },
      { key: 'nav.contact', label: 'Menu : contact', value: 'Contact Us', max: 16 },
      { key: 'button.book', label: 'Bouton réserver', value: 'Book Appointment', max: 24 },
      { key: 'button.services', label: 'Bouton découvrir les services', value: 'Explore Services', max: 24 },
      { key: 'button.allServices', label: 'Bouton tous les services', value: 'View All Services', max: 24 },
      { key: 'button.about', label: 'Bouton en savoir plus', value: 'Know More About Us', max: 24 },
      { key: 'button.addToBag', label: 'Bouton ajouter au panier', value: 'Add to Bag', max: 16 },
      { key: 'button.reserve', label: 'Bouton réserver un produit', value: 'Reserve', max: 16 },
      { key: 'button.look', label: 'Bouton réserver ce look', value: 'Book This Look', max: 24 },
    ],
  },
  {
    id: 'mobileBar',
    label: 'Barre d’actions sur téléphone',
    fields: [
      { key: 'mobileBar.book', label: 'Bouton réserver', value: 'Book', max: 12 },
      { key: 'mobileBar.call', label: 'Bouton appeler', value: 'Call', max: 12 },
      { key: 'mobileBar.directions', label: 'Bouton itinéraire', value: 'Directions', max: 12 },
    ],
  },
  {
    id: 'booking',
    label: 'Formulaire de réservation',
    fields: [
      { key: 'booking.eyebrow', label: 'Rendez-vous, petit titre', value: 'Concierge Inquiry', max: 40 },
      { key: 'booking.title', label: 'Rendez-vous, titre', value: 'Book Your AFROPINAS Appointment', max: 60 },
      { key: 'booking.product.eyebrow', label: 'Produit, petit titre', value: 'Beauty Product Reservation', max: 40 },
      { key: 'booking.product.title', label: 'Produit, titre', value: 'Reserve AFROPINAS Beauty Products', max: 60 },
      { key: 'booking.times', label: 'Créneaux proposés', kind: 'lines', hint: 'Un créneau par ligne.', value: 'Morning\nAfternoon\nEvening' },
      { key: 'booking.delivery.label', label: 'Livraison de produits, nom du choix', value: 'Delivery', max: 30, hint: 'Laisser vide pour ne plus proposer la livraison.' },
      { key: 'booking.delivery.note', label: 'Livraison de produits, explication', kind: 'long', value: 'We will contact you to confirm the delivery and its cost before sending your order.', max: 200 },
      { key: 'booking.delivery.areas', label: 'Livraison de produits, zones desservies', kind: 'lines', value: '', hint: 'Une ville ou un quartier par ligne. Laisser vide pour ne rien afficher.' },
      { key: 'booking.home.label', label: 'Service à domicile, nom du choix', value: 'Home Service', max: 30, hint: 'Laisser vide pour ne plus proposer le service à domicile.' },
      { key: 'booking.home.note', label: 'Service à domicile, explication', kind: 'long', value: 'Our team comes to your home, condo or hotel. We will call you to confirm the details before your appointment.', max: 200 },
      { key: 'booking.home.areas', label: 'Service à domicile, zones desservies', kind: 'lines', value: '', hint: 'Une ville ou un quartier par ligne. Laisser vide pour ne rien afficher.' },
    ],
  },
  {
    id: 'map',
    label: 'Carte',
    fields: [
      { key: 'map.eyebrow', label: 'Petit titre', value: 'Find Us', max: 40 },
      { key: 'map.title', label: 'Titre', value: 'Get to Our Studios', max: 60 },
      { key: 'map.button', label: 'Bouton d’itinéraire', value: 'Get Directions', max: 24 },
    ],
  },
  {
    id: 'footer',
    label: 'Bas de page et Google',
    fields: [
      { key: 'footer.copyright', label: 'Droits réservés', value: 'AFROPINAS. All rights reserved.', max: 80 },
      { key: 'footer.places', label: 'Villes', value: 'Pasig City · Taguig City · Philippines', max: 80 },
      { key: 'seo.title', label: 'Titre dans l’onglet et sur Google', value: 'AFROPINAS — Barbershop - Fashion - Wellness - Photography', max: 70 },
      { key: 'seo.description', label: 'Description sur Google', kind: 'long', max: 220, value: 'AFROPINAS — Luxury beauty salon, barbershop, wellness sanctuary, and photography studio in the Philippines, uniting African beauty heritage with modern Filipino craftsmanship.' },
    ],
  },
  {
    id: 'seoPages',
    label: 'Google : titre de chaque page',
    fields: [
      { key: 'seo.about.title', label: 'About Us : titre', value: 'About AFROPINAS | African Hair Salon & Barbershop in Pasig and Taguig', max: 70 },
      { key: 'seo.about.description', label: 'About Us : description', kind: 'long', max: 220, value: 'Meet AFROPINAS: an African and Filipino beauty house with a lounge in Pasig and a barbershop in Taguig, Metro Manila.' },
      { key: 'seo.services.title', label: 'Services : titre', value: 'Braids, Fades, Nails & Spa in Pasig and Taguig | AFROPINAS', max: 70 },
      { key: 'seo.services.description', label: 'Services : description', kind: 'long', max: 220, value: 'Knotless braids, cornrows, locs, skin fades, hair color, nails, makeup, massage, facials and studio photography. Book online or on WhatsApp.' },
      { key: 'seo.products.title', label: 'Products : titre', value: 'Shop Wigs, Hair Care & Makeup | AFROPINAS Pasig & Taguig', max: 70 },
      { key: 'seo.products.description', label: 'Products : description', kind: 'long', max: 220, value: 'Lace front wigs, shampoos, treatments, hair color, makeup and facial care, for pickup at our Pasig and Taguig studios.' },
      { key: 'seo.gallery.title', label: 'Gallery : titre', value: 'Gallery: Braids, Fades, Nails & Glam | AFROPINAS', max: 70 },
      { key: 'seo.gallery.description', label: 'Gallery : description', kind: 'long', max: 220, value: 'Real looks from AFROPINAS: braids, skin fades, nail art, makeup and spa sessions at our Pasig and Taguig studios.' },
      { key: 'seo.contact.title', label: 'Contact : titre', value: 'Contact & Opening Hours | AFROPINAS Pasig and Taguig', max: 70 },
      { key: 'seo.contact.description', label: 'Contact : description', kind: 'long', max: 220, value: 'Call, WhatsApp or email AFROPINAS. Addresses and opening hours of our Pasig lounge and Taguig barbershop.' },
    ],
  },
] as const satisfies readonly SiteTextGroup[];

export type SiteTextKey = (typeof SITE_TEXT_GROUPS)[number]['fields'][number]['key'];

/** Prefix of the stored French version of a text, as in "fr:hero.title1". */
export const FR_PREFIX = 'fr:';

const defaults = new Map<string, string>(
  SITE_TEXT_GROUPS.flatMap((group) => group.fields.map((field) => [field.key, field.value] as const)),
);
const texts = new Map<string, string>(defaults);
const frenchTexts = new Map<string, string>();

/** Texts that read the same in every language: contact details and images. */
export function isTranslatable(field: SiteTextField): boolean {
  return field.kind !== 'image' && !field.key.startsWith('contact.');
}

/**
 * French version of a text: the one typed in the admin area, else the built-in
 * translation while the English text is still the original one, else the
 * English text, so that a changed fact is never hidden behind an old translation.
 */
export function frenchText(key: string, english: string, typed?: string): string {
  if (typed) return typed;
  const builtIn = (SITE_TEXTS_FR as Record<string, string | undefined>)[key];
  return builtIn && english === defaults.get(key) ? builtIn : english;
}

/** Current value of a site text or image, in the visitor's language. */
export function t(key: SiteTextKey): string {
  const english = texts.get(key) ?? '';
  return getLang() === 'fr' ? frenchText(key, english, frenchTexts.get(key)) : english;
}

/** Non-empty lines of a text that holds a list. */
export function tLines(key: SiteTextKey): string[] {
  return t(key)
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
}

export function applySiteTexts(rows: Array<{ key: string; value: string }>): void {
  for (const [key, value] of defaults) texts.set(key, value);
  frenchTexts.clear();
  for (const row of rows) {
    if (row.key.startsWith(FR_PREFIX)) {
      const key = row.key.slice(FR_PREFIX.length);
      if (defaults.has(key) && row.value.trim()) frenchTexts.set(key, row.value);
    } else if (texts.has(row.key)) {
      texts.set(row.key, preferWebp(row.value));
    }
  }
}

/** Contact details with ready-to-use links. */
export const CONTACT = {
  get phone() {
    return t('contact.phone');
  },
  get phoneHref() {
    return `tel:${t('contact.phone').replace(/[^\d+]/g, '')}`;
  },
  get whatsapp() {
    return t('contact.whatsapp');
  },
  get whatsappHref() {
    return `https://wa.me/${t('contact.whatsapp').replace(/\D/g, '')}`;
  },
  get email() {
    return t('contact.email');
  },
  get emailHref() {
    return `mailto:${t('contact.email')}`;
  },
};
