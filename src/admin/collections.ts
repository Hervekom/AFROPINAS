import type { SiteIconKey } from '../data/brand';
import type { CollectionName } from '../data/siteContent';

export type FieldKind =
  | 'text'
  | 'long'
  | 'lines'
  | 'image'
  | 'video'
  | 'toggle'
  | 'category'
  | 'icon'
  | 'branch'
  | 'service'
  | 'audience';

export interface FieldConfig {
  name: string;
  label: string;
  kind?: FieldKind;
  required?: boolean;
  hint?: string;
  max?: number;
}

export interface CollectionConfig {
  name: CollectionName;
  label: string;
  /** Singular with its article, for buttons and messages. */
  addLabel: string;
  intro: string;
  /** Field shown as the title of an entry. */
  titleField: string;
  subtitleField?: string;
  imageField?: string;
  fields: FieldConfig[];
}

const IMAGE_ALT: FieldConfig = {
  name: 'imageAlt',
  label: 'Description de la photo',
  hint: 'Lue aux personnes malvoyantes et par Google. Si elle est vide, le titre est utilisé.',
  max: 200,
};

const PORTRAIT: FieldConfig = {
  name: 'isPortrait',
  label: 'Cadrer sur le haut de la photo',
  kind: 'toggle',
  hint: 'À cocher pour un portrait, afin de ne pas couper le visage.',
};

const ICON: FieldConfig = { name: 'iconKey', label: 'Icône', kind: 'icon' };

export const COLLECTION_CONFIGS: CollectionConfig[] = [
  {
    name: 'products',
    label: 'Produits',
    addLabel: 'Ajouter un produit',
    intro: 'Les produits affichés dans la boutique (page Shop) et dans le formulaire de réservation.',
    titleField: 'name',
    subtitleField: 'category',
    imageField: 'imageSrc',
    fields: [
      { name: 'name', label: 'Nom du produit', required: true, max: 100 },
      { name: 'price', label: 'Prix', hint: 'Par exemple ₱850. Laissez vide pour ne rien afficher.', max: 30 },
      { name: 'oldPrice', label: 'Ancien prix (promotion)', hint: 'Par exemple ₱1,000. Affiché barré avec le pourcentage de remise s’il est plus élevé que le prix. Laissez vide sans promotion.', max: 30 },
      { name: 'soldOut', label: 'Rupture de stock', kind: 'toggle', hint: 'Le produit reste visible, mais ne peut plus être mis au panier.' },
      { name: 'featured', label: 'Mettre en avant', kind: 'toggle', hint: 'Affiché dans « Notre sélection » en haut de la boutique.' },
      { name: 'category', label: 'Rayon', kind: 'category', required: true, max: 40 },
      { name: 'imageSrc', label: 'Photo', kind: 'image', required: true },
      { name: 'subtitle', label: 'Type de produit', hint: 'Par exemple Shampoo. Les produits du même type sont rangés ensemble dans leur rayon.', max: 100 },
      { name: 'brand', label: 'Marque', hint: 'Si elle est vide, le premier point clé sert de marque quand le nom du produit commence par lui.', max: 60 },
      { name: 'description', label: 'Description', kind: 'long', max: 800 },
      { name: 'keyNotes', label: 'Points clés', kind: 'lines', hint: 'Un point par ligne.' },
      { name: 'branchAvailability', label: 'Disponibilité', hint: 'Par exemple : Pasig & Taguig Inquiries.', max: 80 },
      { name: 'branchId', label: 'Adresse proposée en premier', kind: 'branch' },
      IMAGE_ALT,
    ],
  },
  {
    name: 'services',
    label: 'Services',
    addLabel: 'Ajouter un service',
    intro: 'Les services de la page Services et du formulaire de rendez-vous. Leur numéro suit leur ordre.',
    titleField: 'title',
    subtitleField: 'category',
    imageField: 'imageSrc',
    fields: [
      { name: 'title', label: 'Nom du service', required: true, max: 80 },
      { name: 'category', label: 'Catégorie', kind: 'category', required: true, max: 40 },
      { name: 'group', label: 'Groupe', hint: 'Par exemple Hairstyles. Les services du même groupe partagent une carte et une tuile d’accueil, où le client choisit. Laissez vide pour un service seul.', max: 40 },
      { name: 'variantLabel', label: 'Nom du choix dans le groupe', hint: 'Par exemple African ou Filipino & Asian.', max: 40 },
      { name: 'section', label: 'Rubrique dans la catégorie', hint: 'Par exemple Massages. Les services d’une catégorie sont rangés sous leur rubrique. Laissez vide si la catégorie n’en a pas besoin.', max: 40 },
      { name: 'imageSrc', label: 'Photo', kind: 'image', required: true },
      { name: 'menImageSrc', label: 'Photo de la partie Hommes', kind: 'image', hint: 'Utilisée quand des styles de ce service sont classés Hommes. Sans photo, la photo du service est utilisée.' },
      { name: 'menIntro', label: 'Petit texte de la partie Hommes', hint: 'Par exemple : Coupes, barbe et soins.', max: 80 },
      { name: 'womenImageSrc', label: 'Photo de la partie Femmes', kind: 'image', hint: 'Utilisée quand des styles de ce service sont classés Femmes. Sans photo, la photo du service est utilisée.' },
      { name: 'womenIntro', label: 'Petit texte de la partie Femmes', hint: 'Par exemple : Coiffures, coloration et soins.', max: 80 },
      PORTRAIT,
      { name: 'eyebrow', label: 'Petit titre', max: 80 },
      { name: 'description', label: 'Description', kind: 'long', max: 800 },
      { name: 'craftFocus', label: 'Détail des prestations', kind: 'lines', hint: 'Une prestation par ligne. Une ligne « durée · prix » (par exemple 1 hour · ₱600) devient un bouton de choix que le client sélectionne avant de réserver.' },
      { name: 'priceFrom', label: 'Prix de départ', hint: 'Affiché « From ₱350 ». Par exemple ₱350. Laissez vide pour ne rien afficher.', max: 30 },
      { name: 'duration', label: 'Durée', hint: 'Par exemple 45 min ou 2–3 h. Laissez vide pour ne rien afficher.', max: 30 },
      { name: 'branchNote', label: 'Où est-il proposé ?', hint: 'Par exemple : Pasig Lounge & Taguig Barbershop.', max: 80 },
      { name: 'branchId', label: 'Adresse proposée en premier', kind: 'branch' },
      IMAGE_ALT,
    ],
  },
  {
    name: 'gallery',
    label: 'Galerie',
    addLabel: 'Ajouter une photo',
    intro: 'Les photos de la page Gallery.',
    titleField: 'title',
    subtitleField: 'category',
    imageField: 'imageSrc',
    fields: [
      { name: 'title', label: 'Titre', required: true, max: 80 },
      { name: 'category', label: 'Catégorie', kind: 'category', required: true, max: 40 },
      { name: 'imageSrc', label: 'Photo', kind: 'image', required: true },
      PORTRAIT,
      { name: 'caption', label: 'Légende', kind: 'long', max: 300 },
      { name: 'serviceId', label: 'Service réservé avec « Book This Look »', kind: 'service' },
      { name: 'branchId', label: 'Adresse proposée en premier', kind: 'branch' },
      IMAGE_ALT,
    ],
  },
  {
    name: 'testimonials',
    label: 'Avis clients',
    addLabel: 'Ajouter un avis',
    intro: 'Les avis que vous gérez vous-même, affichés sur la page d’accueil après ceux des clients. Les avis envoyés par les clients sont dans « Avis reçus ».',
    titleField: 'author',
    subtitleField: 'service',
    imageField: 'avatarSrc',
    fields: [
      { name: 'author', label: 'Nom du client', required: true, max: 60 },
      { name: 'service', label: 'Service et adresse', hint: 'Par exemple : Nails · Pasig.', max: 60 },
      { name: 'quote', label: 'Avis', kind: 'long', required: true, max: 500 },
      { name: 'avatarSrc', label: 'Photo', kind: 'image', hint: 'Facultative. Sans photo, l’initiale du client est affichée.' },
    ],
  },
  {
    name: 'branches',
    label: 'Adresses',
    addLabel: 'Ajouter une adresse',
    intro: 'Vos salons. Ils sont affichés sur les pages About et Contact, sur la carte, en bas de page et dans les formulaires.',
    titleField: 'name',
    subtitleField: 'city',
    fields: [
      { name: 'city', label: 'Ville', required: true, max: 40 },
      { name: 'name', label: 'Nom du salon', required: true, max: 80 },
      { name: 'address', label: 'Adresse', required: true, max: 200 },
      {
        name: 'mapPlace',
        label: 'Position exacte sur la carte',
        hint: 'Facultative. Elle remplace l’adresse sur la carte : le nom du lieu sur Google Maps, ou ses coordonnées (par exemple 14.5764, 121.0851). À corriger si le salon déménage.',
        max: 200,
      },
      { name: 'specialty', label: 'Spécialités', kind: 'long', max: 300 },
      {
        name: 'hours',
        label: 'Horaires d’ouverture',
        kind: 'lines',
        hint: 'Un jour ou groupe de jours par ligne, en anglais comme le site. Par exemple : « Mon-Fri 10:00-20:00 », « Sat 9am-9pm », « Sun closed ». Le site affiche alors « Open now » ou « Closed » à l’heure de Manille. Laissez vide pour ne rien afficher.',
      },
      { name: 'availabilityNote', label: 'Accueil', hint: 'Par exemple : Appointments & Walk-In Inquiries.', max: 80 },
    ],
  },
  {
    name: 'showcase',
    label: 'Cartes de l’accueil',
    addLabel: 'Ajouter une carte',
    intro: 'Les cartes de services de la page d’accueil. Six cartes remplissent une ligne sur ordinateur. Une seule carte par groupe de services est montrée, avec le nom du groupe.',
    titleField: 'shortTitleTop',
    subtitleField: 'shortTitleBottom',
    imageField: 'imageSrc',
    fields: [
      { name: 'shortTitleTop', label: 'Titre, ligne 1', required: true, max: 20 },
      { name: 'shortTitleBottom', label: 'Titre, ligne 2', max: 20 },
      { name: 'serviceId', label: 'Service ouvert au clic', kind: 'service', required: true },
      ICON,
      { name: 'imageSrc', label: 'Photo', kind: 'image', required: true },
      PORTRAIT,
      IMAGE_ALT,
    ],
  },
  {
    name: 'trust',
    label: 'Points forts',
    addLabel: 'Ajouter un point fort',
    intro: 'La bande sous la bannière de l’accueil. Cinq points remplissent la ligne.',
    titleField: 'topLabel',
    subtitleField: 'bottomLabel',
    fields: [
      { name: 'topLabel', label: 'Ligne 1', required: true, max: 20 },
      { name: 'bottomLabel', label: 'Ligne 2', max: 24 },
      ICON,
    ],
  },
  {
    name: 'metrics',
    label: 'Chiffres clés',
    addLabel: 'Ajouter un chiffre',
    intro: 'Les chiffres de l’accueil et de la page About. Cinq chiffres remplissent la ligne.',
    titleField: 'value',
    subtitleField: 'label',
    fields: [
      { name: 'value', label: 'Chiffre', required: true, max: 10 },
      { name: 'label', label: 'Libellé', required: true, max: 24 },
      ICON,
    ],
  },
];

COLLECTION_CONFIGS.push({
  name: 'team',
  label: 'Équipe',
  addLabel: 'Ajouter une personne',
  intro: 'Les membres de l’équipe, présentés sur la page About Us. La section reste cachée tant que la liste est vide.',
  titleField: 'name',
  subtitleField: 'role',
  imageField: 'photoSrc',
  fields: [
    { name: 'name', label: 'Prénom', required: true, max: 60 },
    { name: 'role', label: 'Spécialité', required: true, hint: 'Par exemple : Braids & Locs, Barber, Nail Artist.', max: 60 },
    { name: 'photoSrc', label: 'Portrait', kind: 'image', required: true, hint: 'De préférence en hauteur, même fond pour tout le monde.' },
    { name: 'branchId', label: 'Salon', kind: 'branch' },
    { name: 'bio', label: 'Petite présentation', kind: 'long', max: 300 },
  ],
});

COLLECTION_CONFIGS.push({
  name: 'videos',
  label: 'Vidéos',
  addLabel: 'Ajouter une vidéo',
  intro: 'Les courtes vidéos de la section « Behind the Scenes » de l’accueil. Elles passent sans le son, en boucle. La section reste cachée tant que la liste est vide.',
  titleField: 'title',
  imageField: 'posterSrc',
  fields: [
    { name: 'title', label: 'Titre', required: true, max: 40 },
    {
      name: 'videoSrc',
      label: 'Vidéo',
      kind: 'video',
      required: true,
      hint: 'MP4 de préférence, filmé en hauteur, quelques secondes. 50 Mo au plus.',
    },
    {
      name: 'posterSrc',
      label: 'Image d’aperçu',
      kind: 'image',
      hint: 'Facultative. Montrée avant le début de la vidéo.',
    },
  ],
});

export const ICON_LABELS: Record<SiteIconKey, string> = {
  sparkles: 'Étincelles',
  crown: 'Couronne',
  scissors: 'Ciseaux',
  hand: 'Main',
  flower: 'Fleur',
  camera: 'Appareil photo',
  gem: 'Diamant',
  shield: 'Bouclier',
  heart: 'Cœur',
  users: 'Personnes',
  award: 'Médaille',
  map: 'Repère de carte',
};

COLLECTION_CONFIGS.push({
  name: 'styles',
  label: 'Styles',
  addLabel: 'Ajouter un style',
  intro: 'Les styles de chaque service, avec leur photo : par exemple les coiffures (knotless braids, cornrows, rebond…). Ils s’affichent sur la page de la catégorie du service. Rien n’est affiché tant que la liste est vide.',
  titleField: 'name',
  imageField: 'imageSrc',
  fields: [
    { name: 'name', label: 'Nom du style', required: true, max: 60 },
    { name: 'serviceId', label: 'Service', kind: 'service', required: true, hint: 'Le style apparaît sous ce service. Par exemple African Hairstyles.' },
    { name: 'audience', label: 'Pour', kind: 'audience', hint: 'Hommes ou Femmes. Quand des styles d’un service sont classés, sa page propose d’abord Hommes et Femmes ; un style sans classement n’y apparaît alors pas.' },
    { name: 'imageSrc', label: 'Photo', kind: 'image', required: true, hint: 'De préférence en hauteur.' },
    { name: 'description', label: 'Petite description', kind: 'long', max: 200 },
    IMAGE_ALT,
  ],
});
