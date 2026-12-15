import type { SiteIconKey } from '../data/brand';
import type { CollectionName } from '../data/siteContent';

export type FieldKind =
  | 'text'
  | 'long'
  | 'lines'
  | 'image'
  | 'toggle'
  | 'category'
  | 'icon'
  | 'branch'
  | 'service';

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
    intro: 'Les produits affichés sur la page Products et dans le formulaire de réservation.',
    titleField: 'name',
    subtitleField: 'category',
    imageField: 'imageSrc',
    fields: [
      { name: 'name', label: 'Nom du produit', required: true, max: 100 },
      { name: 'price', label: 'Prix', hint: 'Par exemple ₱850. Laissez vide pour ne rien afficher.', max: 30 },
      { name: 'category', label: 'Catégorie', kind: 'category', required: true, max: 40 },
      { name: 'imageSrc', label: 'Photo', kind: 'image', required: true },
      { name: 'subtitle', label: 'Sous-titre', max: 100 },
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
      { name: 'imageSrc', label: 'Photo', kind: 'image', required: true },
      PORTRAIT,
      { name: 'eyebrow', label: 'Petit titre', max: 80 },
      { name: 'description', label: 'Description', kind: 'long', max: 800 },
      { name: 'craftFocus', label: 'Détail des prestations', kind: 'lines', hint: 'Une prestation par ligne.' },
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
      { name: 'availabilityNote', label: 'Accueil', hint: 'Par exemple vos horaires.', max: 80 },
    ],
  },
  {
    name: 'showcase',
    label: 'Cartes de l’accueil',
    addLabel: 'Ajouter une carte',
    intro: 'Les cartes de services de la page d’accueil. Six cartes remplissent une ligne sur ordinateur.',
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
