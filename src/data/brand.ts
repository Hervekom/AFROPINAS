export type SiteIconKey =
  | 'sparkles'
  | 'crown'
  | 'scissors'
  | 'hand'
  | 'flower'
  | 'camera'
  | 'gem'
  | 'shield'
  | 'heart'
  | 'users'
  | 'award'
  | 'map';

export interface ServiceShowcaseCard {
  id: string;
  shortTitleTop: string;
  shortTitleBottom: string;
  iconKey: SiteIconKey;
  imageSrc: string;
  imageAlt: string;
  isPortrait: boolean;
  /** Id of the service that opens in the booking form. */
  serviceId: string;
}

export interface TrustPillar {
  id: string;
  iconKey: SiteIconKey;
  topLabel: string;
  bottomLabel: string;
}

export interface StudioMetric {
  id: string;
  iconKey: SiteIconKey;
  value: string;
  label: string;
}

export interface BranchLocation {
  id: string;
  city: string;
  name: string;
  address: string;
  /** Where the map points, when the address is not precise enough. */
  mapPlace: string;
  specialty: string;
  availabilityNote: string;
  /** Opening hours, one line per day or group of days, e.g. "Mon-Fri 10:00-20:00". */
  hours?: string[];
}

export interface ClientTestimonial {
  id: string;
  quote: string;
  author: string;
  service: string;
  avatarSrc: string;
}

export interface DetailedServiceItem {
  id: string;
  title: string;
  category: string;
  eyebrow: string;
  description: string;
  craftFocus: string[];
  branchNote: string;
  /** Branch selected first in the booking form. */
  branchId: string;
  imageSrc: string;
  imageAlt: string;
  isPortrait: boolean;
  /** Starting price shown on the card, e.g. "₱350". Hidden when empty. */
  priceFrom?: string;
  /** Usual length, e.g. "45 min". Hidden when empty. */
  duration?: string;
  /**
   * Services with the same group, such as "Hairstyles", share one card and one
   * home tile, where the client picks one of them.
   */
  group?: string;
  /** Name of this choice inside its group, such as "African". */
  variantLabel?: string;
  /** Heading under which the service is listed on its category page, such as Massages. */
  section?: string;
  /** Photo and short text of the Men and Women parts of the service page. */
  menImageSrc?: string;
  menIntro?: string;
  womenImageSrc?: string;
  womenIntro?: string;
}

export interface ProductItem {
  id: string;
  name: string;
  category: string;
  /** Free text such as "₱850". Nothing is displayed when it is empty. */
  price: string;
  subtitle: string;
  description: string;
  keyNotes: string[];
  branchAvailability: string;
  /** Branch selected first in the reservation form. */
  branchId: string;
  imageSrc: string;
  imageAlt: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  branchId: string;
  bio: string;
  photoSrc: string;
}

/** One style of a service, such as a braid style, shown with its photo on the service's category page. */
export interface StyleItem {
  id: string;
  name: string;
  /** The service it belongs to, such as african-hairstyles. */
  serviceId: string;
  imageSrc: string;
  imageAlt: string;
  /** Short note, optional. */
  description: string;
  /**
   * "men" or "women". When some styles of a service have one, its page first
   * offers Men and Women, and each shows its own styles.
   */
  audience: string;
}

export interface VideoClip {
  id: string;
  title: string;
  /** MP4 file, short and vertical. It plays without sound, in a loop. */
  videoSrc: string;
  /** Picture shown before the video starts. Optional. */
  posterSrc: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  caption: string;
  serviceId: string;
  branchId: string;
  imageSrc: string;
  imageAlt: string;
  isPortrait: boolean;
}

// Default content of the website. When the database is reachable, the lists
// below are replaced at start-up by what was saved in the admin area
// (see siteContent.ts). They stay as a fallback when it is not.

export const BRAND_IMAGES = {
  officialLogo: '/assets/aistudio/43526adda7791b6593575ea523ff2bc_893d1659.jpg',
  heroPortrait: '/src/assets/images/hero_afropinas_portrait_1797300365775.webp',
  braids: '/src/assets/images/service_african_braids_1797300366508.webp',
  barber: '/src/assets/images/service_barber_grooming_1797300367675.webp',
  hairColor: '/src/assets/images/service_hair_color_1797300638250.webp',
  nails: '/src/assets/images/service_nail_artistry_1797300367434.webp',
  makeup: '/src/assets/images/service_makeup_glam_1797300637786.webp',
  makeup_foundations: '/src/assets/images/product_makeup_foundations.webp',
  makeup_palettes: '/src/assets/images/product_makeup_palettes.webp',
  makeup_dior_backstage: '/src/assets/images/product_makeup_dior_backstage.webp',
  makeup_powders: '/src/assets/images/product_makeup_powders.webp',
  makeup_lips: '/src/assets/images/product_makeup_lips.webp',
  makeup_lashes_tools: '/src/assets/images/product_makeup_lashes_tools.webp',
  bodyMassage: '/src/assets/images/service_body_massage_1797300638703.webp',
  spa: '/src/assets/images/service_spa_wellness_1797300365154.webp',
  massage_deep_tissue: '/src/assets/images/service_massage_deep_tissue.webp',
  massage_full_body: '/src/assets/images/service_massage_full_body.webp',
  massage_hot_stone: '/src/assets/images/service_massage_hot_stone.webp',
  massage_sports: '/src/assets/images/service_massage_sports.webp',
  massage_swedish: '/src/assets/images/service_massage_swedish.webp',
  photoStudio: '/src/assets/images/service_photo_studio_1797300641103.webp',
  interior: '/src/assets/images/salon_luxury_interior_1797300368049.webp',
  team: '/src/assets/images/afropinas_team_pasig.webp',
  productHairElixir: '/src/assets/images/product_hair_elixir_1797301595735.webp',
  productBraidCare: '/src/assets/images/product_braid_care_1797301597161.webp',
  productBeardKit: '/src/assets/images/product_beard_kit_1797301596665.webp',
  productBodyRitual: '/src/assets/images/product_body_ritual_1797301598562.webp',
} as const;

export const BRAND_IDENTITY = {
  name: 'AFROPINAS',
  tagline: 'BARBERSHOP - FASHION - WELLNESS - PHOTOGRAPHY',
  officialLogoAlt:
    'Official AFROPINAS gold emblem featuring camera, feminine and masculine silhouettes, scissors, and Barbershop, Fashion, Wellness, Photography tagline',
} as const;

export const TRUST_PILLARS: TrustPillar[] = [
  {
    id: 'products',
    iconKey: 'gem',
    topLabel: 'PREMIUM',
    bottomLabel: 'QUALITY PRODUCTS',
  },
  {
    id: 'stylists',
    iconKey: 'scissors',
    topLabel: 'EXPERT',
    bottomLabel: 'PROFESSIONALS',
  },
  {
    id: 'hygiene',
    iconKey: 'shield',
    topLabel: 'HYGIENE',
    bottomLabel: '& SAFETY',
  },
  {
    id: 'craft',
    iconKey: 'sparkles',
    topLabel: 'AFRICAN &',
    bottomLabel: 'FILIPINO CRAFT',
  },
  {
    id: 'clients',
    iconKey: 'heart',
    topLabel: '1000+',
    bottomLabel: 'HAPPY CLIENTS',
  },
];

export const SERVICE_SHOWCASE_CARDS: ServiceShowcaseCard[] = [
  {
    id: 'hair-styling',
    shortTitleTop: 'HAIR CARE',
    shortTitleBottom: '& STYLING',
    iconKey: 'sparkles',
    imageSrc: BRAND_IMAGES.hairColor,
    imageAlt: 'Hair coloring, glossing, and restorative salon care at AFROPINAS',
    isPortrait: true,
    serviceId: 'african-hairstyles',
  },
  {
    id: 'african-braids',
    shortTitleTop: 'AFRICAN',
    shortTitleBottom: 'HAIRSTYLES',
    iconKey: 'crown',
    imageSrc: BRAND_IMAGES.braids,
    imageAlt: 'Intricate neat knotless braids styled at AFROPINAS',
    isPortrait: true,
    serviceId: 'african-hairstyles',
  },
  {
    id: 'makeup-beauty',
    shortTitleTop: 'MAKEUP',
    shortTitleBottom: '& BEAUTY',
    iconKey: 'camera',
    imageSrc: BRAND_IMAGES.makeup,
    imageAlt: 'Editorial luxury makeup and complexion artistry at AFROPINAS',
    isPortrait: true,
    serviceId: 'makeup-beauty',
  },
  {
    id: 'nail-art',
    shortTitleTop: 'NAIL ART',
    shortTitleBottom: '& EXTENSIONS',
    iconKey: 'hand',
    imageSrc: BRAND_IMAGES.nails,
    imageAlt: 'Sculpted burgundy and champagne-gold chrome nails',
    isPortrait: false,
    serviceId: 'nails',
  },
  {
    id: 'body-spa',
    shortTitleTop: 'BODY SPA',
    shortTitleBottom: '& FACIALS',
    iconKey: 'flower',
    imageSrc: BRAND_IMAGES.bodyMassage,
    imageAlt: 'Candlelit restorative spa massage and botanical body scrub',
    isPortrait: false,
    serviceId: 'body-scrub-massage',
  },
  {
    id: 'barber-studio',
    shortTitleTop: 'BARBER &',
    shortTitleBottom: 'PHOTO STUDIO',
    iconKey: 'scissors',
    imageSrc: BRAND_IMAGES.barber,
    imageAlt: 'Precision fades and studio grooming at AFROPINAS Barbershop',
    isPortrait: true,
    serviceId: 'african-hairstyles',
  },
];

export const BRANCH_LOCATIONS: BranchLocation[] = [
  {
    id: 'pasig',
    city: 'Pasig City',
    name: 'AFROPINAS Flagship Lounge',
    address: 'ACM Building, Ground Floor, De Castro, Pasig',
    mapPlace: '',
    specialty: 'Full Salon, African Hairstyles, Nails, Makeup, Spa & Photography Studio',
    availabilityNote: 'Appointments & Walk-In Inquiries',
  },
  {
    id: 'taguig',
    city: 'Taguig City',
    name: 'AFROPINAS Barbershop',
    address: 'Lakeview Building, Taguig',
    // Google Maps knows the barbershop but not this address.
    mapPlace: 'AfroPinas Barbershop, Taguig',
    specialty: 'Precision Fades, Beard Grooming, Braids & Men’s Styling',
    availabilityNote: 'Appointments & Walk-In Inquiries',
  },
];

export const STUDIO_METRICS: StudioMetric[] = [
  { id: 'clients', value: '1000+', label: 'Happy Clients', iconKey: 'users' },
  { id: 'disciplines', value: '8', label: 'House Disciplines', iconKey: 'award' },
  { id: 'pillars', value: '4', label: 'Lifestyle Pillars', iconKey: 'sparkles' },
  { id: 'branches', value: '2', label: 'Metro Studios', iconKey: 'map' },
  { id: 'satisfaction', value: '100%', label: 'Tailored Care', iconKey: 'heart' },
];

export const CLIENT_TESTIMONIALS: ClientTestimonial[] = [
  {
    id: 'review-1',
    quote:
      'Best knotless braids I have had in Metro Manila. Gentle parting, zero tension, and the Pasig lounge feels calm and refined from start to finish.',
    author: 'Amara O.',
    service: 'African Hairstyles · Pasig',
    avatarSrc: BRAND_IMAGES.braids,
  },
  {
    id: 'review-2',
    quote:
      'Cleanest skin fade and beard line-up in Taguig. The barbers take their time and understand afro-textured hair effortlessly.',
    author: 'Marcus D.',
    service: 'Barbershop · Taguig',
    avatarSrc: BRAND_IMAGES.barber,
  },
  {
    id: 'review-3',
    quote:
      'Booked my birthday glam, sculpted gel nails, and studio portrait in one afternoon. Walking straight into photography after styling made it effortless.',
    author: 'Camille R.',
    service: 'Makeup, Nails & Studio · Pasig',
    avatarSrc: BRAND_IMAGES.heroPortrait,
  },
  {
    id: 'review-4',
    quote:
      'Their body scrub and facial treatment completely reset my skin. Warm candlelight, attentive therapists, and truly serene hospitality.',
    author: 'Nadia T.',
    service: 'Spa & Facial · Pasig',
    avatarSrc: BRAND_IMAGES.spa,
  },
  {
    id: 'review-5',
    quote:
      'Consistent quality every visit—whether I bring my partner for nails or book a quick executive taper before a shoot.',
    author: 'Daniel K.',
    service: 'Haircuts & Nails · Taguig',
    avatarSrc: BRAND_IMAGES.nails,
  },
  {
    id: 'review-6',
    quote:
      'Finally a beauty house in the Philippines that celebrates both African hair heritage and modern luxury salon finishes.',
    author: 'Bea S.',
    service: 'Color & Styling · Pasig',
    avatarSrc: BRAND_IMAGES.interior,
  },
];

export const DETAILED_SERVICE_CATALOG: DetailedServiceItem[] = [
  {
    id: 'african-hairstyles',
    title: 'African Hairstyles',
    category: 'Hair & Barber',
    eyebrow: 'Protective Braiding & Textured Artistry',
    description:
      'Authentic braiding and protective hair artistry crafted with clean geometric parting, lightweight tension control, and refined finishing across natural and extended textures.',
    craftFocus: [
      'Knotless box braids, bohemian braids, and goddess styles',
      'Precision cornrows, stitch braids, and feed-in designs',
      'Loc maintenance, twists, weaves, and seamless extensions',
      'Cuts, silk presses, and blowouts for natural and textured hair',
    ],
    branchNote: 'Pasig Lounge & Taguig Barbershop',
    branchId: 'pasig',
    imageSrc: BRAND_IMAGES.braids,
    imageAlt: 'Master stylist parting and braiding neat knotless braids at AFROPINAS',
    isPortrait: true,
    group: 'Hairstyles',
    variantLabel: 'African',
    menImageSrc: BRAND_IMAGES.barber,
    menIntro: 'Cuts, fades, beard and hair care',
    womenImageSrc: BRAND_IMAGES.braids,
    womenIntro: 'Braids, styling, color and hair care',
  },
  {
    id: 'filipino-asian-hairstyles',
    title: 'Filipino & Asian Hairstyles',
    category: 'Hair & Barber',
    eyebrow: 'Rebond, Keratin, Perms & Asian Cuts',
    description:
      'Smoothing, perming, and cutting techniques made for Filipino and Asian hair: sleek straight finishes, soft natural waves, and modern cuts that keep their shape and shine.',
    craftFocus: [
      'Hair rebonding, keratin, and Brazilian blowout smoothing',
      'Digital perm, soft waves, and volume perm',
      'Korean and Asian cuts, layers, bangs, and men’s two-block styles',
      'Blowouts, hair spa, and everyday styling',
    ],
    branchNote: 'Pasig Lounge & Taguig Barbershop',
    branchId: 'pasig',
    imageSrc: BRAND_IMAGES.heroPortrait,
    imageAlt: 'Sleek, glossy long hair styled at AFROPINAS',
    isPortrait: true,
    group: 'Hairstyles',
    variantLabel: 'Filipino & Asian',
    menImageSrc: BRAND_IMAGES.barber,
    menIntro: 'Cuts, perms, beard and hair care',
    womenImageSrc: BRAND_IMAGES.hairColor,
    womenIntro: 'Rebond, perms, cuts, color and hair care',
  },
  {
    id: 'nails',
    title: "Manicure",
    category: 'Beauty & Nails',
    section: 'Nails',
    eyebrow: "Clean, shaped & polished",
    description: "Nail shaping, cuticle care and regular polish for neat, healthy hands.",
    // Provisional prices, to be confirmed by the salon in the admin area.
    craftFocus: ["30 minutes · ₱250", "45 minutes · ₱400 (spa)"],
    branchNote: 'Pasig Flagship Lounge',
    branchId: 'pasig',
    imageSrc: '/styles/beaute/classic-manicure.webp',
    imageAlt: "Manicure at AFROPINAS",
    isPortrait: false,
    priceFrom: '₱250',
    duration: '30 min – 45 min',
  },
  {
    id: 'pedicure',
    title: "Pedicure",
    category: 'Beauty & Nails',
    section: 'Nails',
    eyebrow: "Soft feet, neat toes",
    description: "Foot soak, scrub, cuticle care and polish for soft, well-groomed feet.",
    // Provisional prices, to be confirmed by the salon in the admin area.
    craftFocus: ["45 minutes · ₱300", "1 hour · ₱450 (spa)"],
    branchNote: 'Pasig Flagship Lounge',
    branchId: 'pasig',
    imageSrc: '/styles/beaute/classic-pedicure.webp',
    imageAlt: "Pedicure at AFROPINAS",
    isPortrait: false,
    priceFrom: '₱300',
    duration: '45 min – 1 h',
  },
  {
    id: 'gel-polish',
    title: "Gel Polish",
    category: 'Beauty & Nails',
    section: 'Nails',
    eyebrow: "Long-lasting shine",
    description: "Semi-permanent gel polish that stays glossy for two to three weeks.",
    // Provisional prices, to be confirmed by the salon in the admin area.
    craftFocus: ["45 minutes · ₱500", "1 hour 30 minutes · ₱900"],
    branchNote: 'Pasig Flagship Lounge',
    branchId: 'pasig',
    imageSrc: '/styles/beaute/gel-polish.webp',
    imageAlt: "Gel Polish at AFROPINAS",
    isPortrait: false,
    priceFrom: '₱500',
    duration: '45 min – 1 h 30',
  },
  {
    id: 'gel-extensions',
    title: "Gel Nail Extensions",
    category: 'Beauty & Nails',
    section: 'Nails',
    eyebrow: "Length & shape",
    description: "Soft-gel or builder-gel extensions shaped to the length and style you want.",
    // Provisional prices, to be confirmed by the salon in the admin area.
    craftFocus: ["1 hour 30 minutes · ₱1,200", "2 hours · ₱1,500"],
    branchNote: 'Pasig Flagship Lounge',
    branchId: 'pasig',
    imageSrc: '/styles/beaute/almond-shape.webp',
    imageAlt: "Gel Nail Extensions at AFROPINAS",
    isPortrait: false,
    priceFrom: '₱1,200',
    duration: '1 h 30 – 2 h',
  },
  {
    id: 'acrylic-nails',
    title: "Acrylic Nails",
    category: 'Beauty & Nails',
    section: 'Nails',
    eyebrow: "Strong & sculpted",
    description: "Durable acrylic nails sculpted in almond, coffin, square or stiletto shapes.",
    // Provisional prices, to be confirmed by the salon in the admin area.
    craftFocus: ["1 hour 30 minutes · ₱1,000", "2 hours · ₱1,300"],
    branchNote: 'Pasig Flagship Lounge',
    branchId: 'pasig',
    imageSrc: '/styles/beaute/coffin-shape.webp',
    imageAlt: "Acrylic Nails at AFROPINAS",
    isPortrait: false,
    priceFrom: '₱1,000',
    duration: '1 h 30 – 2 h',
  },
  {
    id: 'nail-art',
    title: "Nail Art",
    category: 'Beauty & Nails',
    section: 'Nails',
    eyebrow: "Designs, chrome & cat-eye",
    description: "Hand-painted designs, chrome, cat-eye and charms, added to any manicure.",
    // Provisional prices, to be confirmed by the salon in the admin area.
    craftFocus: ["30 minutes · ₱300 (simple)", "1 hour · ₱600 (detailed)"],
    branchNote: 'Pasig Flagship Lounge',
    branchId: 'pasig',
    imageSrc: '/styles/beaute/nail-art-design.webp',
    imageAlt: "Nail Art at AFROPINAS",
    isPortrait: false,
    priceFrom: '₱300',
    duration: '30 min – 1 h',
  },
  {
    id: 'makeup-beauty',
    title: "Day Makeup",
    category: 'Beauty & Nails',
    section: 'Makeup & Beauty',
    eyebrow: "Fresh, natural look",
    description: "A light, natural makeup for everyday, work or photos.",
    // Provisional prices, to be confirmed by the salon in the admin area.
    craftFocus: ["45 minutes · ₱800", "1 hour · ₱1,000"],
    branchNote: 'Pasig Flagship Lounge',
    branchId: 'pasig',
    imageSrc: '/styles/beaute/natural-look.webp',
    imageAlt: "Day Makeup at AFROPINAS",
    isPortrait: true,
    priceFrom: '₱800',
    duration: '45 min – 1 h',
  },
  {
    id: 'evening-glam-makeup',
    title: "Evening & Glam Makeup",
    category: 'Beauty & Nails',
    section: 'Makeup & Beauty',
    eyebrow: "Bold & long-lasting",
    description: "Full glam with contour, eyeshadow and lashes for parties and events.",
    // Provisional prices, to be confirmed by the salon in the admin area.
    craftFocus: ["1 hour · ₱1,500", "1 hour 30 minutes · ₱2,000"],
    branchNote: 'Pasig Flagship Lounge',
    branchId: 'pasig',
    imageSrc: '/styles/beaute/full-glam.webp',
    imageAlt: "Evening & Glam Makeup at AFROPINAS",
    isPortrait: true,
    priceFrom: '₱1,500',
    duration: '1 h – 1 h 30',
  },
  {
    id: 'bridal-makeup',
    title: "Bridal Makeup",
    category: 'Beauty & Nails',
    section: 'Makeup & Beauty',
    eyebrow: "Your wedding day look",
    description: "Long-wear bridal makeup made to last all day and look great in photos.",
    // Provisional prices, to be confirmed by the salon in the admin area.
    craftFocus: ["2 hours · ₱4,000", "3 hours · ₱6,000 (with trial)"],
    branchNote: 'Pasig Flagship Lounge',
    branchId: 'pasig',
    imageSrc: '/styles/beaute/bridal-make-up.webp',
    imageAlt: "Bridal Makeup at AFROPINAS",
    isPortrait: true,
    priceFrom: '₱4,000',
    duration: '2 h – 3 h',
  },
  {
    id: 'brow-threading-sculpting',
    title: "Brow Threading & Sculpting",
    category: 'Beauty & Nails',
    section: 'Makeup & Beauty',
    eyebrow: "Clean, defined brows",
    description: "Threading, shaping and tinting for clean, well-defined eyebrows.",
    // Provisional prices, to be confirmed by the salon in the admin area.
    craftFocus: ["15 minutes · ₱200", "30 minutes · ₱400"],
    branchNote: 'Pasig Flagship Lounge',
    branchId: 'pasig',
    imageSrc: '/styles/beaute/eyebrows.webp',
    imageAlt: "Brow Threading & Sculpting at AFROPINAS",
    isPortrait: true,
    priceFrom: '₱200',
    duration: '15 min – 30 min',
  },
  {
    id: 'lash-extensions',
    title: "Lash Extensions",
    category: 'Beauty & Nails',
    section: 'Makeup & Beauty',
    eyebrow: "Longer, fuller lashes",
    description: "Individual lash extensions, from natural classic to full volume.",
    // Provisional prices, to be confirmed by the salon in the admin area.
    craftFocus: ["1 hour 30 minutes · ₱1,200 (classic)", "2 hours · ₱1,800 (volume)"],
    branchNote: 'Pasig Flagship Lounge',
    branchId: 'pasig',
    imageSrc: '/styles/beaute/false-lashes.webp',
    imageAlt: "Lash Extensions at AFROPINAS",
    isPortrait: true,
    priceFrom: '₱1,200',
    duration: '1 h 30 – 2 h',
  },
  {
    id: 'lash-lift-tint',
    title: "Lash Lift & Tint",
    category: 'Beauty & Nails',
    section: 'Makeup & Beauty',
    eyebrow: "Natural curl, no extensions",
    description: "Lifts and tints your own lashes for a curled look that lasts weeks.",
    // Provisional prices, to be confirmed by the salon in the admin area.
    craftFocus: ["45 minutes · ₱800", "1 hour · ₱1,000"],
    branchNote: 'Pasig Flagship Lounge',
    branchId: 'pasig',
    imageSrc: '/styles/beaute/eyeliner.webp',
    imageAlt: "Lash Lift & Tint at AFROPINAS",
    isPortrait: true,
    priceFrom: '₱800',
    duration: '45 min – 1 h',
  },
  {
    id: 'body-scrub-massage',
    title: "Scrub & Massage",
    category: 'Wellness',
    section: 'Scrubs',
    eyebrow: "Exfoliation + relaxing massage",
    description: "A full-body scrub followed by a relaxing massage, for soft skin and a calm body.",
    // Provisional prices, to be confirmed by the salon in the admin area.
    craftFocus: ["1 hour 30 minutes · ₱1,100", "2 hours · ₱1,400"],
    branchNote: 'Pasig Flagship Lounge',
    branchId: 'pasig',
    imageSrc: BRAND_IMAGES.bodyMassage,
    imageAlt: "Scrub & Massage at AFROPINAS Spa",
    isPortrait: false,
    priceFrom: '₱1,100',
    duration: '1 h 30 – 2 h',
  },
  {
    id: 'sugar-body-scrub',
    title: "Sugar Body Scrub",
    category: 'Wellness',
    section: 'Scrubs',
    eyebrow: "Gentle exfoliation",
    description: "Fine sugar crystals gently remove dead skin and leave the skin soft and smooth.",
    // Provisional prices, to be confirmed by the salon in the admin area.
    craftFocus: ["45 minutes · ₱600", "1 hour · ₱800"],
    branchNote: 'Pasig Flagship Lounge',
    branchId: 'pasig',
    imageSrc: BRAND_IMAGES.bodyMassage,
    imageAlt: "Sugar Body Scrub at AFROPINAS Spa",
    isPortrait: false,
    priceFrom: '₱600',
    duration: '45 min – 1 h',
  },
  {
    id: 'sea-salt-body-scrub',
    title: "Sea Salt Body Scrub",
    category: 'Wellness',
    section: 'Scrubs',
    eyebrow: "Deep exfoliation & detox",
    description: "Mineral-rich sea salt scrub that deeply exfoliates and refreshes tired skin.",
    // Provisional prices, to be confirmed by the salon in the admin area.
    craftFocus: ["45 minutes · ₱650", "1 hour · ₱850"],
    branchNote: 'Pasig Flagship Lounge',
    branchId: 'pasig',
    imageSrc: BRAND_IMAGES.bodyMassage,
    imageAlt: "Sea Salt Body Scrub at AFROPINAS Spa",
    isPortrait: false,
    priceFrom: '₱650',
    duration: '45 min – 1 h',
  },
  {
    id: 'coffee-body-scrub',
    title: "Coffee Body Scrub",
    category: 'Wellness',
    section: 'Scrubs',
    eyebrow: "Energizing & smoothing",
    description: "Ground coffee scrub that boosts circulation and smooths the skin.",
    // Provisional prices, to be confirmed by the salon in the admin area.
    craftFocus: ["45 minutes · ₱650", "1 hour · ₱850"],
    branchNote: 'Pasig Flagship Lounge',
    branchId: 'pasig',
    imageSrc: BRAND_IMAGES.bodyMassage,
    imageAlt: "Coffee Body Scrub at AFROPINAS Spa",
    isPortrait: false,
    priceFrom: '₱650',
    duration: '45 min – 1 h',
  },
  {
    id: 'milk-honey-body-scrub',
    title: "Milk & Honey Body Scrub",
    category: 'Wellness',
    section: 'Scrubs',
    eyebrow: "Nourishing & brightening",
    description: "Creamy milk and honey scrub that nourishes dry skin and brings back its glow.",
    // Provisional prices, to be confirmed by the salon in the admin area.
    craftFocus: ["45 minutes · ₱700", "1 hour · ₱900"],
    branchNote: 'Pasig Flagship Lounge',
    branchId: 'pasig',
    imageSrc: BRAND_IMAGES.bodyMassage,
    imageAlt: "Milk & Honey Body Scrub at AFROPINAS Spa",
    isPortrait: false,
    priceFrom: '₱700',
    duration: '45 min – 1 h',
  },
  {
    id: 'scrub-body-wrap',
    title: "Scrub & Body Wrap",
    category: 'Wellness',
    section: 'Scrubs',
    eyebrow: "Exfoliate, then wrap",
    description: "A body scrub followed by a warm nourishing wrap for deeply hydrated skin.",
    // Provisional prices, to be confirmed by the salon in the admin area.
    craftFocus: ["1 hour 30 minutes · ₱1,200", "2 hours · ₱1,500"],
    branchNote: 'Pasig Flagship Lounge',
    branchId: 'pasig',
    imageSrc: BRAND_IMAGES.bodyMassage,
    imageAlt: "Scrub & Body Wrap at AFROPINAS Spa",
    isPortrait: false,
    priceFrom: '₱1,200',
    duration: '1 h 30 – 2 h',
  },
  {
    id: 'full-body-massage',
    title: 'Full Body Massage',
    category: 'Wellness',
    section: 'Massages',
    eyebrow: 'Relax your whole body',
    description: 'A complete head-to-toe massage that releases tension and leaves the whole body relaxed.',
    craftFocus: ['1 hour · ₱600', '1 hour 30 minutes · ₱900', '2 hours · ₱1,100 (discount)'],
    branchNote: 'Pasig Flagship Lounge',
    branchId: 'pasig',
    imageSrc: BRAND_IMAGES.massage_full_body,
    imageAlt: 'Full Body Massage at AFROPINAS Spa',
    isPortrait: false,
    priceFrom: '₱600',
    duration: '1–2 h',
  },
  {
    id: 'swedish-massage',
    title: 'Swedish Massage',
    category: 'Wellness',
    section: 'Massages',
    eyebrow: 'Gentle & relaxing massage',
    description: 'Long, flowing strokes with gentle pressure for deep relaxation and better circulation.',
    craftFocus: ['1 hour · ₱700', '1 hour 30 minutes · ₱1,000', '2 hours · ₱1,300 (discount)'],
    branchNote: 'Pasig Flagship Lounge',
    branchId: 'pasig',
    imageSrc: BRAND_IMAGES.massage_swedish,
    imageAlt: 'Swedish Massage at AFROPINAS Spa',
    isPortrait: false,
    priceFrom: '₱700',
    duration: '1–2 h',
  },
  {
    id: 'deep-tissue-massage',
    title: 'Deep Tissue Massage',
    category: 'Wellness',
    section: 'Massages',
    eyebrow: 'Relieve deep muscle tension',
    description: 'Firm, slow pressure on the deeper muscle layers to relieve knots and lasting tension.',
    craftFocus: ['1 hour · ₱700', '1 hour 30 minutes · ₱1,000', '2 hours · ₱1,300 (discount)'],
    branchNote: 'Pasig Flagship Lounge',
    branchId: 'pasig',
    imageSrc: BRAND_IMAGES.massage_deep_tissue,
    imageAlt: 'Deep Tissue Massage at AFROPINAS Spa',
    isPortrait: false,
    priceFrom: '₱700',
    duration: '1–2 h',
  },
  {
    id: 'sports-massage',
    title: 'Sports Massage',
    category: 'Wellness',
    section: 'Massages',
    eyebrow: 'For active bodies & athletes',
    description: 'Targeted work on the muscles you train, to recover faster and move more freely.',
    craftFocus: ['1 hour · ₱1,000', '1 hour 30 minutes · ₱1,500', '2 hours · ₱2,000'],
    branchNote: 'Pasig Flagship Lounge',
    branchId: 'pasig',
    imageSrc: BRAND_IMAGES.massage_sports,
    imageAlt: 'Sports Massage at AFROPINAS Spa',
    isPortrait: false,
    priceFrom: '₱1,000',
    duration: '1–2 h',
  },
  {
    id: 'hot-stone-massage',
    title: 'Hot Stone Massage',
    category: 'Wellness',
    section: 'Massages',
    eyebrow: 'Soothing warmth, deep relaxation',
    description: 'Smooth heated stones placed and glided along the body to melt away tension.',
    craftFocus: ['1 hour · ₱700', '1 hour 30 minutes · ₱1,000', '2 hours · ₱1,300'],
    branchNote: 'Pasig Flagship Lounge',
    branchId: 'pasig',
    imageSrc: BRAND_IMAGES.massage_hot_stone,
    imageAlt: 'Hot Stone Massage at AFROPINAS Spa',
    isPortrait: false,
    priceFrom: '₱700',
    duration: '1–2 h',
  },
  {
    id: 'aromatherapy-massage',
    title: 'Aromatherapy Massage',
    category: 'Wellness',
    section: 'Massages',
    eyebrow: 'Healing touch with natural oils',
    description: 'A relaxing massage with natural essential oils to calm the mind and soothe the body.',
    craftFocus: ['1 hour · ₱700', '1 hour 30 minutes · ₱1,000', '2 hours · ₱1,300'],
    branchNote: 'Pasig Flagship Lounge',
    branchId: 'pasig',
    imageSrc: BRAND_IMAGES.bodyMassage,
    imageAlt: 'Aromatherapy Massage at AFROPINAS Spa',
    isPortrait: false,
    priceFrom: '₱700',
    duration: '1–2 h',
  },
  {
    id: 'thai-massage',
    title: 'Thai Massage',
    category: 'Wellness',
    section: 'Massages',
    eyebrow: 'Stretch, balance & energy',
    description: 'Assisted stretches and rhythmic pressure to restore flexibility, balance and energy.',
    craftFocus: ['1 hour · ₱700', '1 hour 30 minutes · ₱1,000', '2 hours · ₱1,300'],
    branchNote: 'Pasig Flagship Lounge',
    branchId: 'pasig',
    imageSrc: BRAND_IMAGES.massage_swedish,
    imageAlt: 'Thai Massage at AFROPINAS Spa',
    isPortrait: false,
    priceFrom: '₱700',
    duration: '1–2 h',
  },
  {
    id: 'foot-massage',
    title: 'Foot Massage',
    category: 'Wellness',
    section: 'Massages',
    eyebrow: 'Relax tired feet',
    description: 'A soothing massage of the feet and lower legs to relieve tired, heavy feet.',
    craftFocus: ['1 hour · ₱500', '1 hour 30 minutes · ₱750', '2 hours · ₱1,000'],
    branchNote: 'Pasig Flagship Lounge',
    branchId: 'pasig',
    imageSrc: BRAND_IMAGES.spa,
    imageAlt: 'Foot Massage at AFROPINAS Spa',
    isPortrait: false,
    priceFrom: '₱500',
    duration: '1–2 h',
  },
  {
    id: 'hydrating-facial',
    title: "Hydrating Facial",
    category: 'Wellness',
    section: 'Facials',
    eyebrow: "Moisture boost",
    description: "Cleansing, a moisture mask and serums to plump and soothe dry or dull skin.",
    // Provisional prices, to be confirmed by the salon in the admin area.
    craftFocus: ["45 minutes · ₱700", "1 hour · ₱900"],
    branchNote: 'Pasig Flagship Lounge',
    branchId: 'pasig',
    imageSrc: BRAND_IMAGES.spa,
    imageAlt: "Hydrating Facial at AFROPINAS Spa",
    isPortrait: false,
    priceFrom: '₱700',
    duration: '45 min – 1 h',
  },
  {
    id: 'facial-treatment',
    title: "Deep Cleansing Facial",
    category: 'Wellness',
    section: 'Facials',
    eyebrow: "Clear, fresh pores",
    description: "Deep pore cleansing with steam, gentle extraction and a purifying mask.",
    // Provisional prices, to be confirmed by the salon in the admin area.
    craftFocus: ["1 hour · ₱800", "1 hour 30 minutes · ₱1,100"],
    branchNote: 'Pasig Flagship Lounge',
    branchId: 'pasig',
    imageSrc: BRAND_IMAGES.spa,
    imageAlt: "Deep Cleansing Facial at AFROPINAS Spa",
    isPortrait: false,
    priceFrom: '₱800',
    duration: '1 h – 1 h 30',
  },
  {
    id: 'brightening-facial',
    title: "Brightening Facial",
    category: 'Wellness',
    section: 'Facials',
    eyebrow: "Even, radiant glow",
    description: "Gentle exfoliation and vitamin C care for a brighter, more even complexion.",
    // Provisional prices, to be confirmed by the salon in the admin area.
    craftFocus: ["1 hour · ₱900", "1 hour 30 minutes · ₱1,200"],
    branchNote: 'Pasig Flagship Lounge',
    branchId: 'pasig',
    imageSrc: BRAND_IMAGES.spa,
    imageAlt: "Brightening Facial at AFROPINAS Spa",
    isPortrait: false,
    priceFrom: '₱900',
    duration: '1 h – 1 h 30',
  },
  {
    id: 'anti-aging-facial',
    title: "Anti-Aging Facial",
    category: 'Wellness',
    section: 'Facials',
    eyebrow: "Firming & smoothing",
    description: "Firming massage, collagen mask and serums to smooth fine lines.",
    // Provisional prices, to be confirmed by the salon in the admin area.
    craftFocus: ["1 hour · ₱1,000", "1 hour 30 minutes · ₱1,400"],
    branchNote: 'Pasig Flagship Lounge',
    branchId: 'pasig',
    imageSrc: BRAND_IMAGES.spa,
    imageAlt: "Anti-Aging Facial at AFROPINAS Spa",
    isPortrait: false,
    priceFrom: '₱1,000',
    duration: '1 h – 1 h 30',
  },
  {
    id: 'acne-treatment-facial',
    title: "Acne Treatment Facial",
    category: 'Wellness',
    section: 'Facials',
    eyebrow: "Calm & clear skin",
    description: "Purifying care that cleans pores, calms redness and helps prevent breakouts.",
    // Provisional prices, to be confirmed by the salon in the admin area.
    craftFocus: ["1 hour · ₱900", "1 hour 30 minutes · ₱1,200"],
    branchNote: 'Pasig Flagship Lounge',
    branchId: 'pasig',
    imageSrc: BRAND_IMAGES.spa,
    imageAlt: "Acne Treatment Facial at AFROPINAS Spa",
    isPortrait: false,
    priceFrom: '₱900',
    duration: '1 h – 1 h 30',
  },
  {
    id: 'photography-studio',
    title: "Individual Portrait",
    category: 'Studio',
    eyebrow: "Portraits of you, in our studio",
    description: "A studio portrait session with guided posing and professional lighting, ideal after your hair and makeup.",
    // Provisional prices, to be confirmed by the salon in the admin area.
    craftFocus: ["30 minutes · ₱1,500 (10 edited photos)", "1 hour · ₱2,500 (20 edited photos)"],
    branchNote: 'Pasig Flagship Lounge',
    branchId: 'pasig',
    imageSrc: BRAND_IMAGES.photoStudio,
    imageAlt: "Individual Portrait at the AFROPINAS photo studio",
    isPortrait: false,
    priceFrom: '₱1,500',
  },
  {
    id: 'family-memories',
    title: "Family Memories",
    category: 'Studio',
    eyebrow: "Moments to keep together",
    description: "A relaxed family session in our studio, with parents, children and grandparents.",
    // Provisional prices, to be confirmed by the salon in the admin area.
    craftFocus: ["1 hour · ₱3,000 (up to 5 people)", "1 hour 30 minutes · ₱4,500 (up to 10 people)"],
    branchNote: 'Pasig Flagship Lounge',
    branchId: 'pasig',
    imageSrc: BRAND_IMAGES.photoStudio,
    imageAlt: "Family Memories at the AFROPINAS photo studio",
    isPortrait: false,
    priceFrom: '₱3,000',
  },
  {
    id: 'group-photo-shoot',
    title: "Group Photo Shoot",
    category: 'Studio',
    eyebrow: "Friends, teams & classes",
    description: "Group photos for friends, teams, classes or companies, with the studio set up for everyone.",
    // Provisional prices, to be confirmed by the salon in the admin area.
    craftFocus: ["1 hour · ₱4,000 (up to 10 people)", "2 hours · ₱6,500 (up to 20 people)"],
    branchNote: 'Pasig Flagship Lounge',
    branchId: 'pasig',
    imageSrc: BRAND_IMAGES.photoStudio,
    imageAlt: "Group Photo Shoot at the AFROPINAS photo studio",
    isPortrait: false,
    priceFrom: '₱4,000',
  },
  {
    id: 'weddings',
    title: "Weddings",
    category: 'Studio',
    eyebrow: "Your day, beautifully captured",
    description: "Wedding photography from getting ready to the celebration, with edited photos delivered after the event.",
    // Provisional prices, to be confirmed by the salon in the admin area.
    craftFocus: ["Half day · ₱15,000", "Full day · ₱25,000"],
    branchNote: 'Pasig Flagship Lounge',
    branchId: 'pasig',
    imageSrc: BRAND_IMAGES.photoStudio,
    imageAlt: "Weddings at the AFROPINAS photo studio",
    isPortrait: false,
    priceFrom: '₱15,000',
  },
  {
    id: 'birthdays',
    title: "Birthdays",
    category: 'Studio',
    eyebrow: "Celebrate & remember",
    description: "Photos of your birthday party or debut, at our studio or at your venue.",
    // Provisional prices, to be confirmed by the salon in the admin area.
    craftFocus: ["2 hours · ₱5,000", "4 hours · ₱8,000"],
    branchNote: 'Pasig Flagship Lounge',
    branchId: 'pasig',
    imageSrc: BRAND_IMAGES.photoStudio,
    imageAlt: "Birthdays at the AFROPINAS photo studio",
    isPortrait: false,
    priceFrom: '₱5,000',
  },
  {
    id: 'special-events',
    title: "Special Events",
    category: 'Studio',
    eyebrow: "Launches, parties & ceremonies",
    description: "Photo coverage for launches, graduations, ceremonies and other special events.",
    // Provisional prices, to be confirmed by the salon in the admin area.
    craftFocus: ["2 hours · ₱6,000", "4 hours · ₱10,000"],
    branchNote: 'Pasig Flagship Lounge',
    branchId: 'pasig',
    imageSrc: BRAND_IMAGES.photoStudio,
    imageAlt: "Special Events at the AFROPINAS photo studio",
    isPortrait: false,
    priceFrom: '₱6,000',
  },
];

export const BEAUTY_PRODUCTS: ProductItem[] = [
  {
    id: 'revitalize-hair-serum',
    name: 'Hair & Scalp Conditioning Elixir',
    category: 'Hair & Scalp',
    price: '',
    subtitle: 'Salon Hair Serum & Deep Moisture Mask',
    description:
      'Salon-curated hair elixir and moisture treatment mask designed to keep textured and styled hair soft, manageable, and conditioned between appointments.',
    keyNotes: ['Scalp Care', 'Daily Moisture', 'Natural & Styled Hair'],
    branchAvailability: 'Pasig & Taguig Inquiries',
    branchId: 'pasig',
    imageSrc: BRAND_IMAGES.productHairElixir,
    imageAlt: 'Matte-black and champagne-gold hair serum dropper and moisture mask jar',
  },
  {
    id: 'braid-sheen-edge-kit',
    name: 'Braid Sheen Mist & Edge Control',
    category: 'Braids & Styling',
    price: '',
    subtitle: 'Protective Style Care & Satin Hair Wrap',
    description:
      'Lightweight edge styling pomade paired with a finishing braid mist and satin wrap to support neat protective hairstyles at home.',
    keyNotes: ['Edge Styling', 'Protective Care', 'Satin Wrap Set'],
    branchAvailability: 'Pasig & Taguig Inquiries',
    branchId: 'pasig',
    imageSrc: BRAND_IMAGES.productBraidCare,
    imageAlt: 'Braid sheen spray, edge control jar, and black satin wrap on dark marble',
  },
  {
    id: 'gentleman-beard-ritual',
    name: 'Signature Beard Oil & Sculpting Balm',
    category: 'Beard & Grooming',
    price: '',
    subtitle: 'Conditioning Oil, Balm & Grooming Brush',
    description:
      'Barbershop grooming trio featuring beard conditioning oil, sculpting balm, and a firm bristle brush for neat daily beard maintenance.',
    keyNotes: ['Beard Conditioning', 'Clean Shaping', 'Daily Grooming'],
    branchAvailability: 'Taguig & Pasig Inquiries',
    branchId: 'taguig',
    imageSrc: BRAND_IMAGES.productBeardKit,
    imageAlt: 'Matte-black and gold beard oil bottle, sculpting balm tin, and wooden grooming brush',
  },
  {
    id: 'botanical-body-scrub-serum',
    name: 'Body Scrub & Facial Glow Ritual',
    category: 'Skin & Body',
    price: '',
    subtitle: 'Exfoliating Body Scrub, Facial Serum & Body Butter',
    description:
      'At-home spa care set inspired by AFROPINAS body scrub and facial sessions, combining gentle exfoliation with rich skin hydration.',
    keyNotes: ['Body Exfoliation', 'Facial Care', 'Rich Hydration'],
    branchAvailability: 'Pasig Lounge Inquiries',
    branchId: 'pasig',
    imageSrc: BRAND_IMAGES.productBodyRitual,
    imageAlt: 'Black and gold exfoliating body scrub jar, facial serum, and whipped body butter',
  },
  {
    id: 'color-lock-gloss-care',
    name: 'Color-Care Gloss & Silk Mist',
    category: 'Hair & Scalp',
    price: '',
    subtitle: 'Post-Color Conditioning & Styling Care',
    description:
      'Designed to complement salon coloring and blowout sessions, helping maintain smooth texture and polished shine in daily styling.',
    keyNotes: ['Color Care', 'Smooth Finish', 'Salon Styling Support'],
    branchAvailability: 'Pasig Lounge Inquiries',
    branchId: 'pasig',
    imageSrc: BRAND_IMAGES.hairColor,
    imageAlt: 'Salon color gloss treatment and protective care ritual',
  },
  {
    id: 'cuticle-velvet-nail-care',
    name: 'Cuticle & Hand Conditioning Elixir',
    category: 'Skin & Body',
    price: '',
    subtitle: 'Cuticle Nourishment & Nail Care Routine',
    description:
      'Lightweight conditioning oil and hand care treatment crafted to support neat cuticles and polished manicure or nail extension upkeep.',
    keyNotes: ['Cuticle Care', 'Manicure Upkeep', 'Smooth Finish'],
    branchAvailability: 'Pasig Lounge Inquiries',
    branchId: 'pasig',
    imageSrc: BRAND_IMAGES.nails,
    imageAlt: 'Glossy manicured almond nails cared for with cuticle conditioning elixir',
  },
  {
    id: 'makeup-foundations',
    name: 'Professional Foundations',
    category: 'Makeup',
    price: '',
    subtitle: 'Estée Lauder Double Wear & NARS Foundations',
    description: 'The long-wear liquid foundations of our makeup studio, in a wide range of shades for every skin tone. Ask our artists to find your match.',
    keyNotes: ['Long Wear', 'Wide Shade Range', 'Shade Matching'],
    branchAvailability: '',
    branchId: 'pasig',
    imageSrc: BRAND_IMAGES.makeup_foundations,
    imageAlt: 'Estée Lauder Double Wear and NARS foundation bottles on the AFROPINAS makeup table',
  },
  {
    id: 'makeup-eyeshadow-palettes',
    name: 'Eyeshadow Palettes',
    category: 'Makeup',
    price: '',
    subtitle: 'Too Faced Born This Way The Natural Nudes & e.l.f. Palette',
    description: 'Warm nudes for everyday looks and bold colors for editorial and event makeup.',
    keyNotes: ['Nude Tones', 'Bold Colors', 'Event Makeup'],
    branchAvailability: '',
    branchId: 'pasig',
    imageSrc: BRAND_IMAGES.makeup_palettes,
    imageAlt: 'Too Faced Born This Way The Natural Nudes and e.l.f. eyeshadow palettes',
  },
  {
    id: 'makeup-dior-backstage',
    name: 'Dior Backstage Collection',
    category: 'Makeup',
    price: '',
    subtitle: 'Eye Palette, Face Glow Palette & Rosy Glow Blush',
    description: 'Dior Backstage eye and face palettes with the Rosy Glow blush, for a radiant finish.',
    keyNotes: ['Eyes', 'Highlight', 'Blush'],
    branchAvailability: '',
    branchId: 'pasig',
    imageSrc: BRAND_IMAGES.makeup_dior_backstage,
    imageAlt: 'Dior Backstage eye palette, face glow palette and Rosy Glow blush',
  },
  {
    id: 'makeup-setting-powders',
    name: 'Setting Powders',
    category: 'Makeup',
    price: '',
    subtitle: 'Anastasia Beverly Hills & Loose Setting Powders',
    description: 'Loose and pressed powders to set makeup and keep it in place all day.',
    keyNotes: ['Setting', 'Matte Finish', 'All-Day Hold'],
    branchAvailability: '',
    branchId: 'pasig',
    imageSrc: BRAND_IMAGES.makeup_powders,
    imageAlt: 'Anastasia Beverly Hills and loose setting powders on the AFROPINAS makeup table',
  },
  {
    id: 'makeup-mascara-lips',
    name: 'Mascaras & Lip Gloss',
    category: 'Makeup',
    price: '',
    subtitle: 'Maybelline Hyper Curl, Teviant & Dior Lip Maximizer',
    description: 'Curling and volumizing mascaras with glossy lip care to finish the look.',
    keyNotes: ['Curl', 'Volume', 'Glossy Lips'],
    branchAvailability: '',
    branchId: 'pasig',
    imageSrc: BRAND_IMAGES.makeup_lips,
    imageAlt: 'Maybelline Hyper Curl and Teviant mascaras with lip glosses and Dior Lip Maximizer',
  },
  {
    id: 'makeup-lashes-brushes',
    name: 'False Lashes & Brushes',
    category: 'Makeup',
    price: '',
    subtitle: 'Strip Lash Sets, Brushes & Pencils',
    description: 'Strip lash sets in several styles, with the brushes and pencils of our makeup artists.',
    keyNotes: ['Natural to Dramatic', 'Brushes', 'Pencils'],
    branchAvailability: '',
    branchId: 'pasig',
    imageSrc: BRAND_IMAGES.makeup_lashes_tools,
    imageAlt: 'False lash sets, makeup brushes and pencils at AFROPINAS',
  },
  {
    "id": "wig-body-wave-22",
    "name": "Body Wave Lace Front Wig 22\"",
    "category": "Wigs",
    "price": "",
    "subtitle": "13x4 Full Frontal Lace · 220% Density",
    "description": "Soft body wave on a 13x4 full frontal lace, 22 inches long, for a natural hairline. Available in 10 colors: NC (natural black), 99J, #350, 1BT4, 4/27, 4/30, 4/350, 1BT30, 1BT4T27 and 1BT4T30.",
    "keyNotes": [
      "22 inches",
      "10 colors",
      "Natural hairline"
    ],
    "branchAvailability": "",
    "branchId": "pasig",
    "imageSrc": "/shop/wigs/body-wave-22.webp",
    "imageAlt": "Body Wave Lace Front Wig 22\" at AFROPINAS"
  },
  {
    "id": "wig-straight-18-30",
    "name": "Straight Lace Front Wig 18\"–30\"",
    "category": "Wigs",
    "price": "",
    "subtitle": "13x4 Full Frontal Lace · 220% Density",
    "description": "Silky straight hair on a 13x4 full frontal lace, in natural black (NC), from 18 to 30 inches. The 22-inch length also comes in 99J, #350, 1BT4, 1BT30, 1BT4T30, 1BT4T27, 4/27, 4/30 and 4/350.",
    "keyNotes": [
      "18\" to 30\"",
      "Natural black",
      "Natural hairline"
    ],
    "branchAvailability": "",
    "branchId": "pasig",
    "imageSrc": "/shop/wigs/straight-18-30.webp",
    "imageAlt": "Straight Lace Front Wig 18\"–30\" at AFROPINAS"
  },
  {
    "id": "wig-colored-straight",
    "name": "Colored Straight Wigs",
    "category": "Wigs",
    "price": "",
    "subtitle": "Lace Front Catalogue · White, Orange, Yellow, Pink & Rainbow",
    "description": "Long straight lace front wigs in bold colors and two-tone looks. Tap the picture to see every model, then tell us the reference written under the wig you like.",
    "keyNotes": [
      "Bold colors",
      "Two-tone",
      "Long straight"
    ],
    "branchAvailability": "",
    "branchId": "pasig",
    "imageSrc": "/shop/wigs/colored-straight.webp",
    "imageAlt": "Colored Straight Wigs at AFROPINAS"
  },
  {
    "id": "wig-curly-and-wavy",
    "name": "Curly & Wavy Wigs",
    "category": "Wigs",
    "price": "",
    "subtitle": "Lace Front Catalogue · Deep Curls, Afro & Body Wave",
    "description": "Deep curly, afro and braided wigs in natural shades, with blonde and colored body wave models. Tap the picture to see every model, then tell us the reference written under the wig you like.",
    "keyNotes": [
      "Deep curls",
      "Afro",
      "Body wave"
    ],
    "branchAvailability": "",
    "branchId": "pasig",
    "imageSrc": "/shop/wigs/curly-and-wavy.webp",
    "imageAlt": "Curly & Wavy Wigs at AFROPINAS"
  },
  {
    "id": "wig-colored-body-wave",
    "name": "Colored Body Wave Wigs",
    "category": "Wigs",
    "price": "",
    "subtitle": "Lace Front Catalogue · Pastel, Blue, Pink & Red",
    "description": "Long body wave lace front wigs in pastel and bright colors. Tap the picture to see every model, then tell us the reference written under the wig you like.",
    "keyNotes": [
      "Pastels",
      "Bright colors",
      "Body wave"
    ],
    "branchAvailability": "",
    "branchId": "pasig",
    "imageSrc": "/shop/wigs/colored-body-wave.webp",
    "imageAlt": "Colored Body Wave Wigs at AFROPINAS"
  },
  {
    "id": "wig-long-wavy",
    "name": "Long Wavy Wigs",
    "category": "Wigs",
    "price": "",
    "subtitle": "Lace Front Catalogue · Blonde, Brown & Colored",
    "description": "Long wavy and curly lace front wigs in blonde, brown, copper and colored shades. Tap the picture to see every model, then tell us the reference written under the wig you like.",
    "keyNotes": [
      "Blonde & brown",
      "Copper",
      "Long waves"
    ],
    "branchAvailability": "",
    "branchId": "pasig",
    "imageSrc": "/shop/wigs/long-wavy.webp",
    "imageAlt": "Long Wavy Wigs at AFROPINAS"
  },
  {
    "id": "wig-water-wave",
    "name": "Water Wave Wigs",
    "category": "Wigs",
    "price": "",
    "subtitle": "Lace Front Catalogue · Blonde, Copper, Blue & Red",
    "description": "Water wave and loose wave lace front wigs, from platinum blonde to copper, sky blue and red. Tap the picture to see every model, then tell us the reference written under the wig you like.",
    "keyNotes": [
      "Water wave",
      "Platinum blonde",
      "Bright colors"
    ],
    "branchAvailability": "",
    "branchId": "pasig",
    "imageSrc": "/shop/wigs/water-wave.webp",
    "imageAlt": "Water Wave Wigs at AFROPINAS"
  },
  {
    "id": "wig-bob-and-short",
    "name": "Bob & Short Wigs",
    "category": "Wigs",
    "price": "",
    "subtitle": "Lace Front Catalogue · Bobs, Short Curls & Braided",
    "description": "Straight bobs, short curly wigs and braided lace wigs, in natural and colored shades. Tap the picture to see every model, then tell us the reference written under the wig you like.",
    "keyNotes": [
      "Bobs",
      "Short curls",
      "Braided"
    ],
    "branchAvailability": "",
    "branchId": "pasig",
    "imageSrc": "/shop/wigs/bob-and-short.webp",
    "imageAlt": "Bob & Short Wigs at AFROPINAS"
  },
  {
    "id": "wig-kinky-curly-and-bob",
    "name": "Kinky Curly & Colored Bob Wigs",
    "category": "Wigs",
    "price": "",
    "subtitle": "Lace Front Catalogue · Kinky Curls & Bright Bobs",
    "description": "Voluminous kinky curly wigs in pink, brown, red and blonde, with colored bob wigs. Tap the picture to see every model, then tell us the reference written under the wig you like.",
    "keyNotes": [
      "Kinky curls",
      "Colored bobs",
      "Volume"
    ],
    "branchAvailability": "",
    "branchId": "pasig",
    "imageSrc": "/shop/wigs/kinky-curly-and-bob.webp",
    "imageAlt": "Kinky Curly & Colored Bob Wigs at AFROPINAS"
  },
  {
    "id": "wig-colored-straight-and-black-wave",
    "name": "Bright Straight & Black Wave Wigs",
    "category": "Wigs",
    "price": "",
    "subtitle": "Lace Front Catalogue · Pink, Blue, Green & Natural Black",
    "description": "Long straight wigs in pink, blue, green and purple, with natural black body wave models. Tap the picture to see every model, then tell us the reference written under the wig you like.",
    "keyNotes": [
      "Bright colors",
      "Natural black",
      "Straight & wave"
    ],
    "branchAvailability": "",
    "branchId": "pasig",
    "imageSrc": "/shop/wigs/colored-straight-and-black-wave.webp",
    "imageAlt": "Bright Straight & Black Wave Wigs at AFROPINAS"
  },
  {
    "id": "wig-natural-and-red-straight",
    "name": "Natural, Brown & Red Straight Wigs",
    "category": "Wigs",
    "price": "",
    "subtitle": "Lace Front Catalogue · Black, Brown, Copper & Burgundy",
    "description": "Long straight lace front wigs in natural black, brown, copper, red and burgundy, some with bangs. Tap the picture to see every model, then tell us the reference written under the wig you like.",
    "keyNotes": [
      "Natural black",
      "Brown & copper",
      "Red & burgundy"
    ],
    "branchAvailability": "",
    "branchId": "pasig",
    "imageSrc": "/shop/wigs/natural-and-red-straight.webp",
    "imageAlt": "Natural, Brown & Red Straight Wigs at AFROPINAS"
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gallery-waves',
    title: 'Voluminous Salon Blowout',
    category: 'Hair & Braids',
    caption: 'Luminous waves and warm champagne highlights styled at our Pasig flagship lounge.',
    serviceId: 'african-hairstyles',
    branchId: 'pasig',
    imageSrc: BRAND_IMAGES.heroPortrait,
    imageAlt: 'AFROPINAS voluminous wavy hairstyling portrait',
    isPortrait: true,
  },
  {
    id: 'gallery-braids',
    title: 'Precision Knotless Braids',
    category: 'Hair & Braids',
    caption: 'Clean geometric parting and lightweight tension-controlled braiding.',
    serviceId: 'african-hairstyles',
    branchId: 'pasig',
    imageSrc: BRAND_IMAGES.braids,
    imageAlt: 'Master stylist creating neat knotless box braids at AFROPINAS',
    isPortrait: true,
  },
  {
    id: 'gallery-color',
    title: 'Dimensional Gloss & Moisture',
    category: 'Hair & Braids',
    caption: 'Rich warm tonal coloring paired with restorative conditioning care.',
    serviceId: 'african-hairstyles',
    branchId: 'pasig',
    imageSrc: BRAND_IMAGES.hairColor,
    imageAlt: 'Stylist applying honey-bronze color gloss treatment',
    isPortrait: true,
  },
  {
    id: 'gallery-barber',
    title: 'Executive Skin Fade & Beard',
    category: 'Barber & Fades',
    caption: 'Sharp razor line-ups and sculpted beard symmetry at AFROPINAS Barbershop.',
    serviceId: 'african-hairstyles',
    branchId: 'taguig',
    imageSrc: BRAND_IMAGES.barber,
    imageAlt: 'Tailored skin fade and sculpted beard grooming in Taguig',
    isPortrait: true,
  },
  {
    id: 'gallery-makeup',
    title: 'Editorial Champagne Glam',
    category: 'Nails & Makeup',
    caption: 'Luminous complexion artistry and golden shimmer tailored across every skin tone.',
    serviceId: 'makeup-beauty',
    branchId: 'pasig',
    imageSrc: BRAND_IMAGES.makeup,
    imageAlt: 'Luxury champagne-gold eyeshadow and editorial makeup portrait',
    isPortrait: true,
  },
  {
    id: 'gallery-nails',
    title: 'Velvet Burgundy & Chrome Nails',
    category: 'Nails & Makeup',
    caption: 'Sculpted almond extensions pairing deep burgundy gloss with champagne chrome.',
    serviceId: 'nails',
    branchId: 'pasig',
    imageSrc: BRAND_IMAGES.nails,
    imageAlt: 'Sculpted burgundy and champagne-gold almond nails',
    isPortrait: false,
  },
  {
    id: 'gallery-massage',
    title: 'Candlelit Body Scrub & Massage',
    category: 'Wellness & Studio',
    caption: 'Unhurried botanical exfoliation and restorative bodywork in serene suites.',
    serviceId: 'body-scrub-massage',
    branchId: 'pasig',
    imageSrc: BRAND_IMAGES.bodyMassage,
    imageAlt: 'Candlelit restorative massage and botanical body scrub session',
    isPortrait: false,
  },
  {
    id: 'gallery-facial',
    title: 'Purifying Facial Ritual',
    category: 'Wellness & Studio',
    caption: 'Gentle dermal cleansing and hydration therapy for calm, balanced radiance.',
    serviceId: 'facial-treatment',
    branchId: 'pasig',
    imageSrc: BRAND_IMAGES.spa,
    imageAlt: 'Serene candlelit facial treatment session at AFROPINAS',
    isPortrait: false,
  },
  {
    id: 'gallery-studio',
    title: 'In-House Photography Studio',
    category: 'Wellness & Studio',
    caption: 'Sculpted studio lighting and portrait direction immediately following styling.',
    serviceId: 'photography-studio',
    branchId: 'pasig',
    imageSrc: BRAND_IMAGES.photoStudio,
    imageAlt: 'AFROPINAS photography studio portrait session',
    isPortrait: false,
  },
  {
    id: 'gallery-lounge',
    title: 'Pasig Flagship Sanctuary',
    category: 'Wellness & Studio',
    caption: 'Arched backlit mirrors and obsidian marble finishes inside our De Castro lounge.',
    serviceId: 'african-hairstyles',
    branchId: 'pasig',
    imageSrc: BRAND_IMAGES.interior,
    imageAlt: 'AFROPINAS luxury black-and-gold salon interior',
    isPortrait: false,
  },
];

/** Title of a service, or of the first one when it no longer exists. */
export function getServiceTitle(serviceId: string): string {
  const service = DETAILED_SERVICE_CATALOG.find((item) => item.id === serviceId);
  return (service ?? DETAILED_SERVICE_CATALOG[0]).title;
}

/** Two-digit position of a service in the full catalog, such as "03". */
export function getServiceNumber(serviceId: string): string {
  const index = DETAILED_SERVICE_CATALOG.findIndex((item) => item.id === serviceId);
  return String(index + 1).padStart(2, '0');
}

// Filled from the admin area. The team section stays hidden while it is empty.
export const TEAM_MEMBERS: TeamMember[] = [];

// Short clips filmed in the salon, shown in the "Behind the Scenes" section of
// the home page. The SQL script 20261216120000_videos_collection.sql copies
// them into the admin area.
export const VIDEO_CLIPS: VideoClip[] = [
  { id: 'gel-extensions', title: 'Gel Extensions', videoSrc: '/videos/gel-extensions.mp4', posterSrc: '/videos/gel-extensions.webp' },
  { id: 'chrome-finish', title: 'Chrome Almond Finish', videoSrc: '/videos/chrome-finish.mp4', posterSrc: '/videos/chrome-finish.webp' },
  { id: 'makeup-kit', title: 'Our Makeup Kit', videoSrc: '/videos/makeup-kit.mp4', posterSrc: '/videos/makeup-kit.webp' },
  { id: 'nail-artistry', title: 'Nail Artistry', videoSrc: '/videos/nail-artistry.mp4', posterSrc: '/videos/nail-artistry.webp' },
];

/** The services that share a card with this one, itself included, in catalog order. */
export function getServiceGroup(service: DetailedServiceItem): DetailedServiceItem[] {
  const group = service.group?.trim();
  if (!group) return [service];
  return DETAILED_SERVICE_CATALOG.filter((item) => item.group?.trim() === group);
}

// Styles of each service, with their photos, managed in Admin › Styles.
// The hairstyles below come from the salon's four hairstyle charts (Black men,
// Black women, Filipino men, Filipina women): each picture was cut from the
// chart and enhanced (public/styles/coupes). The few care services at the end
// still show the provisional picture until the salon adds a photo in the
// admin area. The SQL script 20261217090000_hairstyle_templates.sql
// copies them there.
export const PLACEHOLDER_STYLE_IMAGE = '/styles/placeholder.svg';

export const STYLE_ITEMS: StyleItem[] = [
  { id: "african-men-afro", name: "Afro", serviceId: 'african-hairstyles', audience: 'men', imageSrc: "/styles/coupes/black-men-afro.webp", imageAlt: "Afro hairstyle on a Black man", description: '' },
  { id: "african-men-short-afro", name: "Short Afro", serviceId: 'african-hairstyles', audience: 'men', imageSrc: "/styles/coupes/black-men-short-afro.webp", imageAlt: "Short Afro hairstyle on a Black man", description: '' },
  { id: "african-men-buzz-cut", name: "Buzz Cut", serviceId: 'african-hairstyles', audience: 'men', imageSrc: "/styles/coupes/black-men-buzz-cut.webp", imageAlt: "Buzz Cut hairstyle on a Black man", description: '' },
  { id: "african-men-crew-cut", name: "Crew Cut", serviceId: 'african-hairstyles', audience: 'men', imageSrc: "/styles/coupes/black-men-crew-cut.webp", imageAlt: "Crew Cut hairstyle on a Black man", description: '' },
  { id: "african-men-caesar-cut", name: "Caesar Cut", serviceId: 'african-hairstyles', audience: 'men', imageSrc: "/styles/coupes/black-men-caesar-cut.webp", imageAlt: "Caesar Cut hairstyle on a Black man", description: '' },
  { id: "african-men-french-crop", name: "French Crop", serviceId: 'african-hairstyles', audience: 'men', imageSrc: "/styles/coupes/black-men-french-crop.webp", imageAlt: "French Crop hairstyle on a Black man", description: '' },
  { id: "african-men-textured-crop", name: "Textured Crop", serviceId: 'african-hairstyles', audience: 'men', imageSrc: "/styles/coupes/black-men-textured-crop.webp", imageAlt: "Textured Crop hairstyle on a Black man", description: '' },
  { id: "african-men-ivy-league", name: "Ivy League", serviceId: 'african-hairstyles', audience: 'men', imageSrc: "/styles/coupes/black-men-ivy-league.webp", imageAlt: "Ivy League hairstyle on a Black man", description: '' },
  { id: "african-men-side-part", name: "Side Part", serviceId: 'african-hairstyles', audience: 'men', imageSrc: "/styles/coupes/black-men-side-part.webp", imageAlt: "Side Part hairstyle on a Black man", description: '' },
  { id: "african-men-comb-over", name: "Comb Over", serviceId: 'african-hairstyles', audience: 'men', imageSrc: "/styles/coupes/black-men-comb-over.webp", imageAlt: "Comb Over hairstyle on a Black man", description: '' },
  { id: "african-men-slick-back", name: "Slick Back", serviceId: 'african-hairstyles', audience: 'men', imageSrc: "/styles/coupes/black-men-slick-back.webp", imageAlt: "Slick Back hairstyle on a Black man", description: '' },
  { id: "african-men-pompadour", name: "Pompadour", serviceId: 'african-hairstyles', audience: 'men', imageSrc: "/styles/coupes/black-men-pompadour.webp", imageAlt: "Pompadour hairstyle on a Black man", description: '' },
  { id: "african-men-low-fade", name: "Low Fade", serviceId: 'african-hairstyles', audience: 'men', imageSrc: "/styles/coupes/black-men-low-fade.webp", imageAlt: "Low Fade hairstyle on a Black man", description: '' },
  { id: "african-men-mid-fade", name: "Mid Fade", serviceId: 'african-hairstyles', audience: 'men', imageSrc: "/styles/coupes/black-men-mid-fade.webp", imageAlt: "Mid Fade hairstyle on a Black man", description: '' },
  { id: "african-men-high-fade", name: "High Fade", serviceId: 'african-hairstyles', audience: 'men', imageSrc: "/styles/coupes/black-men-high-fade.webp", imageAlt: "High Fade hairstyle on a Black man", description: '' },
  { id: "african-men-skin-fade", name: "Skin Fade", serviceId: 'african-hairstyles', audience: 'men', imageSrc: "/styles/coupes/black-men-skin-fade.webp", imageAlt: "Skin Fade hairstyle on a Black man", description: '' },
  { id: "african-men-drop-fade", name: "Drop Fade", serviceId: 'african-hairstyles', audience: 'men', imageSrc: "/styles/coupes/black-men-drop-fade.webp", imageAlt: "Drop Fade hairstyle on a Black man", description: '' },
  { id: "african-men-burst-fade", name: "Burst Fade", serviceId: 'african-hairstyles', audience: 'men', imageSrc: "/styles/coupes/black-men-burst-fade.webp", imageAlt: "Burst Fade hairstyle on a Black man", description: '' },
  { id: "african-men-taper-fade", name: "Taper Fade", serviceId: 'african-hairstyles', audience: 'men', imageSrc: "/styles/coupes/black-men-taper-fade.webp", imageAlt: "Taper Fade hairstyle on a Black man", description: '' },
  { id: "african-men-temp-fade", name: "Temp Fade", serviceId: 'african-hairstyles', audience: 'men', imageSrc: "/styles/coupes/black-men-temp-fade.webp", imageAlt: "Temp Fade hairstyle on a Black man", description: '' },
  { id: "african-men-shadow-fade", name: "Shadow Fade", serviceId: 'african-hairstyles', audience: 'men', imageSrc: "/styles/coupes/black-men-shadow-fade.webp", imageAlt: "Shadow Fade hairstyle on a Black man", description: '' },
  { id: "african-men-bald-fade", name: "Bald Fade", serviceId: 'african-hairstyles', audience: 'men', imageSrc: "/styles/coupes/black-men-bald-fade.webp", imageAlt: "Bald Fade hairstyle on a Black man", description: '' },
  { id: "african-men-mohawk-fade", name: "Mohawk Fade", serviceId: 'african-hairstyles', audience: 'men', imageSrc: "/styles/coupes/black-men-mohawk-fade.webp", imageAlt: "Mohawk Fade hairstyle on a Black man", description: '' },
  { id: "african-men-frohawk", name: "Frohawk", serviceId: 'african-hairstyles', audience: 'men', imageSrc: "/styles/coupes/black-men-frohawk.webp", imageAlt: "Frohawk hairstyle on a Black man", description: '' },
  { id: "african-men-natural-curls", name: "Natural Curls", serviceId: 'african-hairstyles', audience: 'men', imageSrc: "/styles/coupes/black-men-natural-curls.webp", imageAlt: "Natural Curls hairstyle on a Black man", description: '' },
  { id: "african-men-sponge-curls", name: "Sponge Curls", serviceId: 'african-hairstyles', audience: 'men', imageSrc: "/styles/coupes/black-men-sponge-curls.webp", imageAlt: "Sponge Curls hairstyle on a Black man", description: '' },
  { id: "african-men-twists", name: "Twists", serviceId: 'african-hairstyles', audience: 'men', imageSrc: "/styles/coupes/black-men-twists.webp", imageAlt: "Twists hairstyle on a Black man", description: '' },
  { id: "african-men-mini-twists", name: "Mini Twists", serviceId: 'african-hairstyles', audience: 'men', imageSrc: "/styles/coupes/black-men-mini-twists.webp", imageAlt: "Mini Twists hairstyle on a Black man", description: '' },
  { id: "african-men-coils", name: "Coils", serviceId: 'african-hairstyles', audience: 'men', imageSrc: "/styles/coupes/black-men-coils.webp", imageAlt: "Coils hairstyle on a Black man", description: '' },
  { id: "african-men-curly-top", name: "Curly Top", serviceId: 'african-hairstyles', audience: 'men', imageSrc: "/styles/coupes/black-men-curly-top.webp", imageAlt: "Curly Top hairstyle on a Black man", description: '' },
  { id: "african-men-high-top", name: "High Top", serviceId: 'african-hairstyles', audience: 'men', imageSrc: "/styles/coupes/black-men-high-top.webp", imageAlt: "High Top hairstyle on a Black man", description: '' },
  { id: "african-men-curly-fade", name: "Curly Fade", serviceId: 'african-hairstyles', audience: 'men', imageSrc: "/styles/coupes/black-men-curly-fade.webp", imageAlt: "Curly Fade hairstyle on a Black man", description: '' },
  { id: "african-men-afro-puff", name: "Afro Puff", serviceId: 'african-hairstyles', audience: 'men', imageSrc: "/styles/coupes/black-men-afro-puff.webp", imageAlt: "Afro Puff hairstyle on a Black man", description: '' },
  { id: "african-men-twist-out", name: "Twist Out", serviceId: 'african-hairstyles', audience: 'men', imageSrc: "/styles/coupes/black-men-twist-out.webp", imageAlt: "Twist Out hairstyle on a Black man", description: '' },
  { id: "african-men-textured-waves", name: "Textured Waves", serviceId: 'african-hairstyles', audience: 'men', imageSrc: "/styles/coupes/black-men-textured-waves.webp", imageAlt: "Textured Waves hairstyle on a Black man", description: '' },
  { id: "african-men-braided-top", name: "Braided Top", serviceId: 'african-hairstyles', audience: 'men', imageSrc: "/styles/coupes/black-men-braided-top.webp", imageAlt: "Braided Top hairstyle on a Black man", description: '' },
  { id: "african-men-cornrows", name: "Cornrows", serviceId: 'african-hairstyles', audience: 'men', imageSrc: "/styles/coupes/black-men-cornrows.webp", imageAlt: "Cornrows hairstyle on a Black man", description: '' },
  { id: "african-men-straight-back", name: "Straight Back", serviceId: 'african-hairstyles', audience: 'men', imageSrc: "/styles/coupes/black-men-straight-back.webp", imageAlt: "Straight Back hairstyle on a Black man", description: '' },
  { id: "african-men-feed-in-braids", name: "Feed In Braids", serviceId: 'african-hairstyles', audience: 'men', imageSrc: "/styles/coupes/black-men-feed-in-braids.webp", imageAlt: "Feed In Braids hairstyle on a Black man", description: '' },
  { id: "african-men-designs-braids", name: "Designs Braids", serviceId: 'african-hairstyles', audience: 'men', imageSrc: "/styles/coupes/black-men-designs-braids.webp", imageAlt: "Designs Braids hairstyle on a Black man", description: '' },
  { id: "african-men-box-braids", name: "Box Braids", serviceId: 'african-hairstyles', audience: 'men', imageSrc: "/styles/coupes/black-men-box-braids.webp", imageAlt: "Box Braids hairstyle on a Black man", description: '' },
  { id: "african-men-triangle-braids", name: "Triangle Braids", serviceId: 'african-hairstyles', audience: 'men', imageSrc: "/styles/coupes/black-men-triangle-braids.webp", imageAlt: "Triangle Braids hairstyle on a Black man", description: '' },
  { id: "african-men-fishbone-braids", name: "Fishbone Braids", serviceId: 'african-hairstyles', audience: 'men', imageSrc: "/styles/coupes/black-men-fishbone-braids.webp", imageAlt: "Fishbone Braids hairstyle on a Black man", description: '' },
  { id: "african-men-zig-zag-braids", name: "Zig Zag Braids", serviceId: 'african-hairstyles', audience: 'men', imageSrc: "/styles/coupes/black-men-zig-zag-braids.webp", imageAlt: "Zig Zag Braids hairstyle on a Black man", description: '' },
  { id: "african-men-man-bun-braids", name: "Man Bun Braids", serviceId: 'african-hairstyles', audience: 'men', imageSrc: "/styles/coupes/black-men-man-bun-braids.webp", imageAlt: "Man Bun Braids hairstyle on a Black man", description: '' },
  { id: "african-men-braided-ponytail", name: "Braided Ponytail", serviceId: 'african-hairstyles', audience: 'men', imageSrc: "/styles/coupes/black-men-braided-ponytail.webp", imageAlt: "Braided Ponytail hairstyle on a Black man", description: '' },
  { id: "african-men-brandade-braids", name: "Brandade Braids", serviceId: 'african-hairstyles', audience: 'men', imageSrc: "/styles/coupes/black-men-brandade-braids.webp", imageAlt: "Brandade Braids hairstyle on a Black man", description: '' },
  { id: "african-men-lemonade-braids", name: "Lemonade Braids", serviceId: 'african-hairstyles', audience: 'men', imageSrc: "/styles/coupes/black-men-lemonade-braids.webp", imageAlt: "Lemonade Braids hairstyle on a Black man", description: '' },
  { id: "african-men-half-braids", name: "Half Braids", serviceId: 'african-hairstyles', audience: 'men', imageSrc: "/styles/coupes/black-men-half-braids.webp", imageAlt: "Half Braids hairstyle on a Black man", description: '' },
  { id: "african-men-starter-locs", name: "Starter Locs", serviceId: 'african-hairstyles', audience: 'men', imageSrc: "/styles/coupes/black-men-starter-locs.webp", imageAlt: "Starter Locs hairstyle on a Black man", description: '' },
  { id: "african-men-freeform-locs", name: "Freeform Locs", serviceId: 'african-hairstyles', audience: 'men', imageSrc: "/styles/coupes/black-men-freeform-locs.webp", imageAlt: "Freeform Locs hairstyle on a Black man", description: '' },
  { id: "african-men-traditional-locs", name: "Traditional Locs", serviceId: 'african-hairstyles', audience: 'men', imageSrc: "/styles/coupes/black-men-traditional-locs.webp", imageAlt: "Traditional Locs hairstyle on a Black man", description: '' },
  { id: "african-men-loc-bun", name: "Loc Bun", serviceId: 'african-hairstyles', audience: 'men', imageSrc: "/styles/coupes/black-men-loc-bun.webp", imageAlt: "Loc Bun hairstyle on a Black man", description: '' },
  { id: "african-men-loc-ponytail", name: "Loc Ponytail", serviceId: 'african-hairstyles', audience: 'men', imageSrc: "/styles/coupes/black-men-loc-ponytail.webp", imageAlt: "Loc Ponytail hairstyle on a Black man", description: '' },
  { id: "african-men-half-up-locs", name: "Half Up Locs", serviceId: 'african-hairstyles', audience: 'men', imageSrc: "/styles/coupes/black-men-half-up-locs.webp", imageAlt: "Half Up Locs hairstyle on a Black man", description: '' },
  { id: "african-men-two-strand-locs", name: "Two Strand Locs", serviceId: 'african-hairstyles', audience: 'men', imageSrc: "/styles/coupes/black-men-two-strand-locs.webp", imageAlt: "Two Strand Locs hairstyle on a Black man", description: '' },
  { id: "african-men-faux-locs", name: "Faux Locs", serviceId: 'african-hairstyles', audience: 'men', imageSrc: "/styles/coupes/black-men-faux-locs.webp", imageAlt: "Faux Locs hairstyle on a Black man", description: '' },
  { id: "african-men-thin-locs", name: "Thin Locs", serviceId: 'african-hairstyles', audience: 'men', imageSrc: "/styles/coupes/black-men-thin-locs.webp", imageAlt: "Thin Locs hairstyle on a Black man", description: '' },
  { id: "african-men-thick-locs", name: "Thick Locs", serviceId: 'african-hairstyles', audience: 'men', imageSrc: "/styles/coupes/black-men-thick-locs.webp", imageAlt: "Thick Locs hairstyle on a Black man", description: '' },
  { id: "african-men-high-fade-locs", name: "High Fade Locs", serviceId: 'african-hairstyles', audience: 'men', imageSrc: "/styles/coupes/black-men-high-fade-locs.webp", imageAlt: "High Fade Locs hairstyle on a Black man", description: '' },
  { id: "african-men-tapered-locs", name: "Tapered Locs", serviceId: 'african-hairstyles', audience: 'men', imageSrc: "/styles/coupes/black-men-tapered-locs.webp", imageAlt: "Tapered Locs hairstyle on a Black man", description: '' },
  { id: "african-men-hair-designs", name: "Hair Designs", serviceId: 'african-hairstyles', audience: 'men', imageSrc: "/styles/coupes/black-men-hair-designs.webp", imageAlt: "Hair Designs hairstyle on a Black man", description: '' },
  { id: "african-men-sharp-line-up", name: "Sharp Line Up", serviceId: 'african-hairstyles', audience: 'men', imageSrc: "/styles/coupes/black-men-sharp-line-up.webp", imageAlt: "Sharp Line Up hairstyle on a Black man", description: '' },
  { id: "african-men-parting-design", name: "Parting Design", serviceId: 'african-hairstyles', audience: 'men', imageSrc: "/styles/coupes/black-men-parting-design.webp", imageAlt: "Parting Design hairstyle on a Black man", description: '' },
  { id: "african-men-temple-design", name: "Temple Design", serviceId: 'african-hairstyles', audience: 'men', imageSrc: "/styles/coupes/black-men-temple-design.webp", imageAlt: "Temple Design hairstyle on a Black man", description: '' },
  { id: "african-men-curly-design", name: "Curly Design", serviceId: 'african-hairstyles', audience: 'men', imageSrc: "/styles/coupes/black-men-curly-design.webp", imageAlt: "Curly Design hairstyle on a Black man", description: '' },
  { id: "african-men-diamond-design", name: "Diamond Design", serviceId: 'african-hairstyles', audience: 'men', imageSrc: "/styles/coupes/black-men-diamond-design.webp", imageAlt: "Diamond Design hairstyle on a Black man", description: '' },
  { id: "african-men-blonde-curls", name: "Blonde Curls", serviceId: 'african-hairstyles', audience: 'men', imageSrc: "/styles/coupes/black-men-blonde-curls.webp", imageAlt: "Blonde Curls hairstyle on a Black man", description: '' },
  { id: "african-men-platinum", name: "Platinum", serviceId: 'african-hairstyles', audience: 'men', imageSrc: "/styles/coupes/black-men-platinum.webp", imageAlt: "Platinum hairstyle on a Black man", description: '' },
  { id: "african-men-red-color", name: "Red Color", serviceId: 'african-hairstyles', audience: 'men', imageSrc: "/styles/coupes/black-men-red-color.webp", imageAlt: "Red Color hairstyle on a Black man", description: '' },
  { id: "african-men-blue-color", name: "Blue Color", serviceId: 'african-hairstyles', audience: 'men', imageSrc: "/styles/coupes/black-men-blue-color.webp", imageAlt: "Blue Color hairstyle on a Black man", description: '' },
  { id: "african-men-highlights", name: "Highlights", serviceId: 'african-hairstyles', audience: 'men', imageSrc: "/styles/coupes/black-men-highlights.webp", imageAlt: "Highlights hairstyle on a Black man", description: '' },
  { id: "african-men-multi-color", name: "Multi Color", serviceId: 'african-hairstyles', audience: 'men', imageSrc: "/styles/coupes/black-men-multi-color.webp", imageAlt: "Multi Color hairstyle on a Black man", description: '' },
  { id: "african-men-multilights", name: "Multilights", serviceId: 'african-hairstyles', audience: 'men', imageSrc: "/styles/coupes/black-men-multilights.webp", imageAlt: "Multilights hairstyle on a Black man", description: '' },
  { id: "african-men-gray-hair", name: "Gray Hair", serviceId: 'african-hairstyles', audience: 'men', imageSrc: "/styles/coupes/black-men-gray-hair.webp", imageAlt: "Gray Hair hairstyle on a Black man", description: '' },
  { id: "african-men-silver-fade", name: "Silver Fade", serviceId: 'african-hairstyles', audience: 'men', imageSrc: "/styles/coupes/black-men-silver-fade.webp", imageAlt: "Silver Fade hairstyle on a Black man", description: '' },
  { id: "african-men-beard-trim", name: "Beard Trim", serviceId: 'african-hairstyles', audience: 'men', imageSrc: "/styles/coupes/black-men-beard-trim.webp", imageAlt: "Beard Trim hairstyle on a Black man", description: '' },
  { id: "african-men-full-beard", name: "Full Beard", serviceId: 'african-hairstyles', audience: 'men', imageSrc: "/styles/coupes/black-men-full-beard.webp", imageAlt: "Full Beard hairstyle on a Black man", description: '' },
  { id: "african-men-goatee", name: "Goatee", serviceId: 'african-hairstyles', audience: 'men', imageSrc: "/styles/coupes/black-men-goatee.webp", imageAlt: "Goatee hairstyle on a Black man", description: '' },
  { id: "african-men-beard-line-up", name: "Beard Line Up", serviceId: 'african-hairstyles', audience: 'men', imageSrc: "/styles/coupes/black-men-beard-line-up.webp", imageAlt: "Beard Line Up hairstyle on a Black man", description: '' },
  { id: "african-women-afro", name: "Afro", serviceId: 'african-hairstyles', audience: 'women', imageSrc: "/styles/coupes/black-women-afro.webp", imageAlt: "Afro hairstyle on a Black woman", description: '' },
  { id: "african-women-tapered-natural", name: "Tapered Natural", serviceId: 'african-hairstyles', audience: 'women', imageSrc: "/styles/coupes/black-women-tapered-natural.webp", imageAlt: "Tapered Natural hairstyle on a Black woman", description: '' },
  { id: "african-women-twist-out", name: "Twist Out", serviceId: 'african-hairstyles', audience: 'women', imageSrc: "/styles/coupes/black-women-twist-out.webp", imageAlt: "Twist Out hairstyle on a Black woman", description: '' },
  { id: "african-women-bantu-knots", name: "Bantu Knots", serviceId: 'african-hairstyles', audience: 'women', imageSrc: "/styles/coupes/black-women-bantu-knots.webp", imageAlt: "Bantu Knots hairstyle on a Black woman", description: '' },
  { id: "african-women-frohawk", name: "Frohawk", serviceId: 'african-hairstyles', audience: 'women', imageSrc: "/styles/coupes/black-women-frohawk.webp", imageAlt: "Frohawk hairstyle on a Black woman", description: '' },
  { id: "african-women-defined-curls", name: "Defined Curls", serviceId: 'african-hairstyles', audience: 'women', imageSrc: "/styles/coupes/black-women-defined-curls.webp", imageAlt: "Defined Curls hairstyle on a Black woman", description: '' },
  { id: "african-women-natural-puff", name: "Natural Puff", serviceId: 'african-hairstyles', audience: 'women', imageSrc: "/styles/coupes/black-women-natural-puff.webp", imageAlt: "Natural Puff hairstyle on a Black woman", description: '' },
  { id: "african-women-two-puffs", name: "Two Puffs", serviceId: 'african-hairstyles', audience: 'women', imageSrc: "/styles/coupes/black-women-two-puffs.webp", imageAlt: "Two Puffs hairstyle on a Black woman", description: '' },
  { id: "african-women-silky-straight", name: "Silky Straight", serviceId: 'african-hairstyles', audience: 'women', imageSrc: "/styles/coupes/black-women-silky-straight.webp", imageAlt: "Silky Straight hairstyle on a Black woman", description: '' },
  { id: "african-women-bone-straight", name: "Bone Straight", serviceId: 'african-hairstyles', audience: 'women', imageSrc: "/styles/coupes/black-women-bone-straight.webp", imageAlt: "Bone Straight hairstyle on a Black woman", description: '' },
  { id: "african-women-layered-straight", name: "Layered Straight", serviceId: 'african-hairstyles', audience: 'women', imageSrc: "/styles/coupes/black-women-layered-straight.webp", imageAlt: "Layered Straight hairstyle on a Black woman", description: '' },
  { id: "african-women-blowout", name: "Blowout", serviceId: 'african-hairstyles', audience: 'women', imageSrc: "/styles/coupes/black-women-blowout.webp", imageAlt: "Blowout hairstyle on a Black woman", description: '' },
  { id: "african-women-side-part", name: "Side Part", serviceId: 'african-hairstyles', audience: 'women', imageSrc: "/styles/coupes/black-women-side-part.webp", imageAlt: "Side Part hairstyle on a Black woman", description: '' },
  { id: "african-women-flipped-ends", name: "Flipped Ends", serviceId: 'african-hairstyles', audience: 'women', imageSrc: "/styles/coupes/black-women-flipped-ends.webp", imageAlt: "Flipped Ends hairstyle on a Black woman", description: '' },
  { id: "african-women-press-and-curl", name: "Press & Curl", serviceId: 'african-hairstyles', audience: 'women', imageSrc: "/styles/coupes/black-women-press-and-curl.webp", imageAlt: "Press & Curl hairstyle on a Black woman", description: '' },
  { id: "african-women-body-wave", name: "Body Wave", serviceId: 'african-hairstyles', audience: 'women', imageSrc: "/styles/coupes/black-women-body-wave.webp", imageAlt: "Body Wave hairstyle on a Black woman", description: '' },
  { id: "african-women-box-braids", name: "Box Braids", serviceId: 'african-hairstyles', audience: 'women', imageSrc: "/styles/coupes/black-women-box-braids.webp", imageAlt: "Box Braids hairstyle on a Black woman", description: '' },
  { id: "african-women-knotless-braids", name: "Knotless Braids", serviceId: 'african-hairstyles', audience: 'women', imageSrc: "/styles/coupes/black-women-knotless-braids.webp", imageAlt: "Knotless Braids hairstyle on a Black woman", description: '' },
  { id: "african-women-boho-braids", name: "Boho Braids", serviceId: 'african-hairstyles', audience: 'women', imageSrc: "/styles/coupes/black-women-boho-braids.webp", imageAlt: "Boho Braids hairstyle on a Black woman", description: '' },
  { id: "african-women-lemonade-braids", name: "Lemonade Braids", serviceId: 'african-hairstyles', audience: 'women', imageSrc: "/styles/coupes/black-women-lemonade-braids.webp", imageAlt: "Lemonade Braids hairstyle on a Black woman", description: '' },
  { id: "african-women-feed-in-braids", name: "Feed In Braids", serviceId: 'african-hairstyles', audience: 'women', imageSrc: "/styles/coupes/black-women-feed-in-braids.webp", imageAlt: "Feed In Braids hairstyle on a Black woman", description: '' },
  { id: "african-women-tribal-braids", name: "Tribal Braids", serviceId: 'african-hairstyles', audience: 'women', imageSrc: "/styles/coupes/black-women-tribal-braids.webp", imageAlt: "Tribal Braids hairstyle on a Black woman", description: '' },
  { id: "african-women-goddess-braids", name: "Goddess Braids", serviceId: 'african-hairstyles', audience: 'women', imageSrc: "/styles/coupes/black-women-goddess-braids.webp", imageAlt: "Goddess Braids hairstyle on a Black woman", description: '' },
  { id: "african-women-jumbo-braids", name: "Jumbo Braids", serviceId: 'african-hairstyles', audience: 'women', imageSrc: "/styles/coupes/black-women-jumbo-braids.webp", imageAlt: "Jumbo Braids hairstyle on a Black woman", description: '' },
  { id: "african-women-straight-back", name: "Straight Back", serviceId: 'african-hairstyles', audience: 'women', imageSrc: "/styles/coupes/black-women-straight-back.webp", imageAlt: "Straight Back hairstyle on a Black woman", description: '' },
  { id: "african-women-side-cornrows", name: "Side Cornrows", serviceId: 'african-hairstyles', audience: 'women', imageSrc: "/styles/coupes/black-women-side-cornrows.webp", imageAlt: "Side Cornrows hairstyle on a Black woman", description: '' },
  { id: "african-women-zig-zag", name: "Zig Zag", serviceId: 'african-hairstyles', audience: 'women', imageSrc: "/styles/coupes/black-women-zig-zag.webp", imageAlt: "Zig Zag hairstyle on a Black woman", description: '' },
  { id: "african-women-heart-design", name: "Heart Design", serviceId: 'african-hairstyles', audience: 'women', imageSrc: "/styles/coupes/black-women-heart-design.webp", imageAlt: "Heart Design hairstyle on a Black woman", description: '' },
  { id: "african-women-triangle-part", name: "Triangle Part", serviceId: 'african-hairstyles', audience: 'women', imageSrc: "/styles/coupes/black-women-triangle-part.webp", imageAlt: "Triangle Part hairstyle on a Black woman", description: '' },
  { id: "african-women-swirl-design", name: "Swirl Design", serviceId: 'african-hairstyles', audience: 'women', imageSrc: "/styles/coupes/black-women-swirl-design.webp", imageAlt: "Swirl Design hairstyle on a Black woman", description: '' },
  { id: "african-women-stitch-braids", name: "Stitch Braids", serviceId: 'african-hairstyles', audience: 'women', imageSrc: "/styles/coupes/black-women-stitch-braids.webp", imageAlt: "Stitch Braids hairstyle on a Black woman", description: '' },
  { id: "african-women-half-cornrows", name: "Half Cornrows", serviceId: 'african-hairstyles', audience: 'women', imageSrc: "/styles/coupes/black-women-half-cornrows.webp", imageAlt: "Half Cornrows hairstyle on a Black woman", description: '' },
  { id: "african-women-senegalese-twists", name: "Senegalese Twists", serviceId: 'african-hairstyles', audience: 'women', imageSrc: "/styles/coupes/black-women-senegalese-twists.webp", imageAlt: "Senegalese Twists hairstyle on a Black woman", description: '' },
  { id: "african-women-passion-twists", name: "Passion Twists", serviceId: 'african-hairstyles', audience: 'women', imageSrc: "/styles/coupes/black-women-passion-twists.webp", imageAlt: "Passion Twists hairstyle on a Black woman", description: '' },
  { id: "african-women-marley-twists", name: "Marley Twists", serviceId: 'african-hairstyles', audience: 'women', imageSrc: "/styles/coupes/black-women-marley-twists.webp", imageAlt: "Marley Twists hairstyle on a Black woman", description: '' },
  { id: "african-women-spring-twists", name: "Spring Twists", serviceId: 'african-hairstyles', audience: 'women', imageSrc: "/styles/coupes/black-women-spring-twists.webp", imageAlt: "Spring Twists hairstyle on a Black woman", description: '' },
  { id: "african-women-havana-twists", name: "Havana Twists", serviceId: 'african-hairstyles', audience: 'women', imageSrc: "/styles/coupes/black-women-havana-twists.webp", imageAlt: "Havana Twists hairstyle on a Black woman", description: '' },
  { id: "african-women-mini-twists", name: "Mini Twists", serviceId: 'african-hairstyles', audience: 'women', imageSrc: "/styles/coupes/black-women-mini-twists.webp", imageAlt: "Mini Twists hairstyle on a Black woman", description: '' },
  { id: "african-women-kinky-twists", name: "Kinky Twists", serviceId: 'african-hairstyles', audience: 'women', imageSrc: "/styles/coupes/black-women-kinky-twists.webp", imageAlt: "Kinky Twists hairstyle on a Black woman", description: '' },
  { id: "african-women-jumbo-twists", name: "Jumbo Twists", serviceId: 'african-hairstyles', audience: 'women', imageSrc: "/styles/coupes/black-women-jumbo-twists.webp", imageAlt: "Jumbo Twists hairstyle on a Black woman", description: '' },
  { id: "african-women-starter-locs", name: "Starter Locs", serviceId: 'african-hairstyles', audience: 'women', imageSrc: "/styles/coupes/black-women-starter-locs.webp", imageAlt: "Starter Locs hairstyle on a Black woman", description: '' },
  { id: "african-women-sister-locs", name: "Sister Locs", serviceId: 'african-hairstyles', audience: 'women', imageSrc: "/styles/coupes/black-women-sister-locs.webp", imageAlt: "Sister Locs hairstyle on a Black woman", description: '' },
  { id: "african-women-faux-locs", name: "Faux Locs", serviceId: 'african-hairstyles', audience: 'women', imageSrc: "/styles/coupes/black-women-faux-locs.webp", imageAlt: "Faux Locs hairstyle on a Black woman", description: '' },
  { id: "african-women-butterfly-locs", name: "Butterfly Locs", serviceId: 'african-hairstyles', audience: 'women', imageSrc: "/styles/coupes/black-women-butterfly-locs.webp", imageAlt: "Butterfly Locs hairstyle on a Black woman", description: '' },
  { id: "african-women-traditional-locs", name: "Traditional Locs", serviceId: 'african-hairstyles', audience: 'women', imageSrc: "/styles/coupes/black-women-traditional-locs.webp", imageAlt: "Traditional Locs hairstyle on a Black woman", description: '' },
  { id: "african-women-high-bun-locs", name: "High Bun Locs", serviceId: 'african-hairstyles', audience: 'women', imageSrc: "/styles/coupes/black-women-high-bun-locs.webp", imageAlt: "High Bun Locs hairstyle on a Black woman", description: '' },
  { id: "african-women-loc-ponytail", name: "Loc Ponytail", serviceId: 'african-hairstyles', audience: 'women', imageSrc: "/styles/coupes/black-women-loc-ponytail.webp", imageAlt: "Loc Ponytail hairstyle on a Black woman", description: '' },
  { id: "african-women-loc-updo", name: "Loc Updo", serviceId: 'african-hairstyles', audience: 'women', imageSrc: "/styles/coupes/black-women-loc-updo.webp", imageAlt: "Loc Updo hairstyle on a Black woman", description: '' },
  { id: "african-women-lace-front-wig", name: "Lace Front Wig", serviceId: 'african-hairstyles', audience: 'women', imageSrc: "/styles/coupes/black-women-lace-front-wig.webp", imageAlt: "Lace Front Wig hairstyle on a Black woman", description: '' },
  { id: "african-women-closure-wig", name: "Closure Wig", serviceId: 'african-hairstyles', audience: 'women', imageSrc: "/styles/coupes/black-women-closure-wig.webp", imageAlt: "Closure Wig hairstyle on a Black woman", description: '' },
  { id: "african-women-v-part-wig", name: "V Part Wig", serviceId: 'african-hairstyles', audience: 'women', imageSrc: "/styles/coupes/black-women-v-part-wig.webp", imageAlt: "V Part Wig hairstyle on a Black woman", description: '' },
  { id: "african-women-headband-wig", name: "Headband Wig", serviceId: 'african-hairstyles', audience: 'women', imageSrc: "/styles/coupes/black-women-headband-wig.webp", imageAlt: "Headband Wig hairstyle on a Black woman", description: '' },
  { id: "african-women-half-wig", name: "Half Wig", serviceId: 'african-hairstyles', audience: 'women', imageSrc: "/styles/coupes/black-women-half-wig.webp", imageAlt: "Half Wig hairstyle on a Black woman", description: '' },
  { id: "african-women-weave-sew-in", name: "Weave Sew In", serviceId: 'african-hairstyles', audience: 'women', imageSrc: "/styles/coupes/black-women-weave-sew-in.webp", imageAlt: "Weave Sew In hairstyle on a Black woman", description: '' },
  { id: "african-women-quick-weave", name: "Quick Weave", serviceId: 'african-hairstyles', audience: 'women', imageSrc: "/styles/coupes/black-women-quick-weave.webp", imageAlt: "Quick Weave hairstyle on a Black woman", description: '' },
  { id: "african-women-deep-wave", name: "Deep Wave", serviceId: 'african-hairstyles', audience: 'women', imageSrc: "/styles/coupes/black-women-deep-wave.webp", imageAlt: "Deep Wave hairstyle on a Black woman", description: '' },
  { id: "african-women-water-wave", name: "Water Wave", serviceId: 'african-hairstyles', audience: 'women', imageSrc: "/styles/coupes/black-women-water-wave.webp", imageAlt: "Water Wave hairstyle on a Black woman", description: '' },
  { id: "african-women-loose-curly", name: "Loose Curly", serviceId: 'african-hairstyles', audience: 'women', imageSrc: "/styles/coupes/black-women-loose-curly.webp", imageAlt: "Loose Curly hairstyle on a Black woman", description: '' },
  { id: "african-women-jerky-curly", name: "Jerky Curly", serviceId: 'african-hairstyles', audience: 'women', imageSrc: "/styles/coupes/black-women-jerky-curly.webp", imageAlt: "Jerky Curly hairstyle on a Black woman", description: '' },
  { id: "african-women-jerry-curl", name: "Jerry Curl", serviceId: 'african-hairstyles', audience: 'women', imageSrc: "/styles/coupes/black-women-jerry-curl.webp", imageAlt: "Jerry Curl hairstyle on a Black woman", description: '' },
  { id: "african-women-wet-look", name: "Wet Look", serviceId: 'african-hairstyles', audience: 'women', imageSrc: "/styles/coupes/black-women-wet-look.webp", imageAlt: "Wet Look hairstyle on a Black woman", description: '' },
  { id: "african-women-bow-curls", name: "Bow Curls", serviceId: 'african-hairstyles', audience: 'women', imageSrc: "/styles/coupes/black-women-bow-curls.webp", imageAlt: "Bow Curls hairstyle on a Black woman", description: '' },
  { id: "african-women-voluminous-curls", name: "Voluminous Curls", serviceId: 'african-hairstyles', audience: 'women', imageSrc: "/styles/coupes/black-women-voluminous-curls.webp", imageAlt: "Voluminous Curls hairstyle on a Black woman", description: '' },
  { id: "african-women-natural-black", name: "Natural Black", serviceId: 'african-hairstyles', audience: 'women', imageSrc: "/styles/coupes/black-women-natural-black.webp", imageAlt: "Natural Black hairstyle on a Black woman", description: '' },
  { id: "african-women-dark-brown", name: "Dark Brown", serviceId: 'african-hairstyles', audience: 'women', imageSrc: "/styles/coupes/black-women-dark-brown.webp", imageAlt: "Dark Brown hairstyle on a Black woman", description: '' },
  { id: "african-women-honey-blonde", name: "Honey Blonde", serviceId: 'african-hairstyles', audience: 'women', imageSrc: "/styles/coupes/black-women-honey-blonde.webp", imageAlt: "Honey Blonde hairstyle on a Black woman", description: '' },
  { id: "african-women-highlights", name: "Highlights", serviceId: 'african-hairstyles', audience: 'women', imageSrc: "/styles/coupes/black-women-highlights.webp", imageAlt: "Highlights hairstyle on a Black woman", description: '' },
  { id: "african-women-ombre", name: "Ombre", serviceId: 'african-hairstyles', audience: 'women', imageSrc: "/styles/coupes/black-women-ombre.webp", imageAlt: "Ombre hairstyle on a Black woman", description: '' },
  { id: "african-women-burgundy", name: "Burgundy", serviceId: 'african-hairstyles', audience: 'women', imageSrc: "/styles/coupes/black-women-burgundy.webp", imageAlt: "Burgundy hairstyle on a Black woman", description: '' },
  { id: "african-women-red-color", name: "Red Color", serviceId: 'african-hairstyles', audience: 'women', imageSrc: "/styles/coupes/black-women-red-color.webp", imageAlt: "Red Color hairstyle on a Black woman", description: '' },
  { id: "african-women-platinum-blonde", name: "Platinum Blonde", serviceId: 'african-hairstyles', audience: 'women', imageSrc: "/styles/coupes/black-women-platinum-blonde.webp", imageAlt: "Platinum Blonde hairstyle on a Black woman", description: '' },
  { id: "african-women-half-up-half-down", name: "Half Up Half Down", serviceId: 'african-hairstyles', audience: 'women', imageSrc: "/styles/coupes/black-women-half-up-half-down.webp", imageAlt: "Half Up Half Down hairstyle on a Black woman", description: '' },
  { id: "african-women-space-buns", name: "Space Buns", serviceId: 'african-hairstyles', audience: 'women', imageSrc: "/styles/coupes/black-women-space-buns.webp", imageAlt: "Space Buns hairstyle on a Black woman", description: '' },
  { id: "african-women-ponytail", name: "Ponytail", serviceId: 'african-hairstyles', audience: 'women', imageSrc: "/styles/coupes/black-women-ponytail.webp", imageAlt: "Ponytail hairstyle on a Black woman", description: '' },
  { id: "african-women-top-bun", name: "Top Bun", serviceId: 'african-hairstyles', audience: 'women', imageSrc: "/styles/coupes/black-women-top-bun.webp", imageAlt: "Top Bun hairstyle on a Black woman", description: '' },
  { id: "african-women-side-swept", name: "Side Swept", serviceId: 'african-hairstyles', audience: 'women', imageSrc: "/styles/coupes/black-women-side-swept.webp", imageAlt: "Side Swept hairstyle on a Black woman", description: '' },
  { id: "african-women-crimped-hair", name: "Crimped Hair", serviceId: 'african-hairstyles', audience: 'women', imageSrc: "/styles/coupes/black-women-crimped-hair.webp", imageAlt: "Crimped Hair hairstyle on a Black woman", description: '' },
  { id: "african-women-bubble-braid", name: "Bubble Braid", serviceId: 'african-hairstyles', audience: 'women', imageSrc: "/styles/coupes/black-women-bubble-braid.webp", imageAlt: "Bubble Braid hairstyle on a Black woman", description: '' },
  { id: "african-women-accessorized-style", name: "Accessorized Style", serviceId: 'african-hairstyles', audience: 'women', imageSrc: "/styles/coupes/black-women-accessorized-style.webp", imageAlt: "Accessorized Style hairstyle on a Black woman", description: '' },
  { id: "filipino-men-crew-cut", name: "Crew Cut", serviceId: 'filipino-asian-hairstyles', audience: 'men', imageSrc: "/styles/coupes/filipino-men-crew-cut.webp", imageAlt: "Crew Cut hairstyle on a Filipino man", description: '' },
  { id: "filipino-men-buzz-cut", name: "Buzz Cut", serviceId: 'filipino-asian-hairstyles', audience: 'men', imageSrc: "/styles/coupes/filipino-men-buzz-cut.webp", imageAlt: "Buzz Cut hairstyle on a Filipino man", description: '' },
  { id: "filipino-men-ivy-league", name: "Ivy League", serviceId: 'filipino-asian-hairstyles', audience: 'men', imageSrc: "/styles/coupes/filipino-men-ivy-league.webp", imageAlt: "Ivy League hairstyle on a Filipino man", description: '' },
  { id: "filipino-men-side-part", name: "Side Part", serviceId: 'filipino-asian-hairstyles', audience: 'men', imageSrc: "/styles/coupes/filipino-men-side-part.webp", imageAlt: "Side Part hairstyle on a Filipino man", description: '' },
  { id: "filipino-men-comb-over", name: "Comb Over", serviceId: 'filipino-asian-hairstyles', audience: 'men', imageSrc: "/styles/coupes/filipino-men-comb-over.webp", imageAlt: "Comb Over hairstyle on a Filipino man", description: '' },
  { id: "filipino-men-low-fade", name: "Low Fade", serviceId: 'filipino-asian-hairstyles', audience: 'men', imageSrc: "/styles/coupes/filipino-men-low-fade.webp", imageAlt: "Low Fade hairstyle on a Filipino man", description: '' },
  { id: "filipino-men-mid-fade", name: "Mid Fade", serviceId: 'filipino-asian-hairstyles', audience: 'men', imageSrc: "/styles/coupes/filipino-men-mid-fade.webp", imageAlt: "Mid Fade hairstyle on a Filipino man", description: '' },
  { id: "filipino-men-high-fade", name: "High Fade", serviceId: 'filipino-asian-hairstyles', audience: 'men', imageSrc: "/styles/coupes/filipino-men-high-fade.webp", imageAlt: "High Fade hairstyle on a Filipino man", description: '' },
  { id: "filipino-men-skin-fade", name: "Skin Fade", serviceId: 'filipino-asian-hairstyles', audience: 'men', imageSrc: "/styles/coupes/filipino-men-skin-fade.webp", imageAlt: "Skin Fade hairstyle on a Filipino man", description: '' },
  { id: "filipino-men-drop-fade", name: "Drop Fade", serviceId: 'filipino-asian-hairstyles', audience: 'men', imageSrc: "/styles/coupes/filipino-men-drop-fade.webp", imageAlt: "Drop Fade hairstyle on a Filipino man", description: '' },
  { id: "filipino-men-french-crop", name: "French Crop", serviceId: 'filipino-asian-hairstyles', audience: 'men', imageSrc: "/styles/coupes/filipino-men-french-crop.webp", imageAlt: "French Crop hairstyle on a Filipino man", description: '' },
  { id: "filipino-men-textured-crop", name: "Textured Crop", serviceId: 'filipino-asian-hairstyles', audience: 'men', imageSrc: "/styles/coupes/filipino-men-textured-crop.webp", imageAlt: "Textured Crop hairstyle on a Filipino man", description: '' },
  { id: "filipino-men-two-block", name: "Two Block", serviceId: 'filipino-asian-hairstyles', audience: 'men', imageSrc: "/styles/coupes/filipino-men-two-block.webp", imageAlt: "Two Block hairstyle on a Filipino man", description: '' },
  { id: "filipino-men-curtain-style", name: "Curtain Style", serviceId: 'filipino-asian-hairstyles', audience: 'men', imageSrc: "/styles/coupes/filipino-men-curtain-style.webp", imageAlt: "Curtain Style hairstyle on a Filipino man", description: '' },
  { id: "filipino-men-korean-style", name: "Korean Style", serviceId: 'filipino-asian-hairstyles', audience: 'men', imageSrc: "/styles/coupes/filipino-men-korean-style.webp", imageAlt: "Korean Style hairstyle on a Filipino man", description: '' },
  { id: "filipino-men-pompadour", name: "Pompadour", serviceId: 'filipino-asian-hairstyles', audience: 'men', imageSrc: "/styles/coupes/filipino-men-pompadour.webp", imageAlt: "Pompadour hairstyle on a Filipino man", description: '' },
  { id: "filipino-men-quiff", name: "Quiff", serviceId: 'filipino-asian-hairstyles', audience: 'men', imageSrc: "/styles/coupes/filipino-men-quiff.webp", imageAlt: "Quiff hairstyle on a Filipino man", description: '' },
  { id: "filipino-men-slick-back", name: "Slick Back", serviceId: 'filipino-asian-hairstyles', audience: 'men', imageSrc: "/styles/coupes/filipino-men-slick-back.webp", imageAlt: "Slick Back hairstyle on a Filipino man", description: '' },
  { id: "filipino-men-modern-mullet", name: "Modern Mullet", serviceId: 'filipino-asian-hairstyles', audience: 'men', imageSrc: "/styles/coupes/filipino-men-modern-mullet.webp", imageAlt: "Modern Mullet hairstyle on a Filipino man", description: '' },
  { id: "filipino-men-bro-flow", name: "Bro Flow", serviceId: 'filipino-asian-hairstyles', audience: 'men', imageSrc: "/styles/coupes/filipino-men-bro-flow.webp", imageAlt: "Bro Flow hairstyle on a Filipino man", description: '' },
  { id: "filipino-men-spiky", name: "Spiky", serviceId: 'filipino-asian-hairstyles', audience: 'men', imageSrc: "/styles/coupes/filipino-men-spiky.webp", imageAlt: "Spiky hairstyle on a Filipino man", description: '' },
  { id: "filipino-men-messy-texture", name: "Messy Texture", serviceId: 'filipino-asian-hairstyles', audience: 'men', imageSrc: "/styles/coupes/filipino-men-messy-texture.webp", imageAlt: "Messy Texture hairstyle on a Filipino man", description: '' },
  { id: "filipino-men-caesar-cut", name: "Caesar Cut", serviceId: 'filipino-asian-hairstyles', audience: 'men', imageSrc: "/styles/coupes/filipino-men-caesar-cut.webp", imageAlt: "Caesar Cut hairstyle on a Filipino man", description: '' },
  { id: "filipino-men-crop-fade", name: "Crop Fade", serviceId: 'filipino-asian-hairstyles', audience: 'men', imageSrc: "/styles/coupes/filipino-men-crop-fade.webp", imageAlt: "Crop Fade hairstyle on a Filipino man", description: '' },
  { id: "filipino-men-shaggy-cut", name: "Shaggy Cut", serviceId: 'filipino-asian-hairstyles', audience: 'men', imageSrc: "/styles/coupes/filipino-men-shaggy-cut.webp", imageAlt: "Shaggy Cut hairstyle on a Filipino man", description: '' },
  { id: "filipino-men-comma-hair", name: "Comma Hair", serviceId: 'filipino-asian-hairstyles', audience: 'men', imageSrc: "/styles/coupes/filipino-men-comma-hair.webp", imageAlt: "Comma Hair hairstyle on a Filipino man", description: '' },
  { id: "filipino-men-flow-hair", name: "Flow Hair", serviceId: 'filipino-asian-hairstyles', audience: 'men', imageSrc: "/styles/coupes/filipino-men-flow-hair.webp", imageAlt: "Flow Hair hairstyle on a Filipino man", description: '' },
  { id: "filipino-men-layered-cut", name: "Layered Cut", serviceId: 'filipino-asian-hairstyles', audience: 'men', imageSrc: "/styles/coupes/filipino-men-layered-cut.webp", imageAlt: "Layered Cut hairstyle on a Filipino man", description: '' },
  { id: "filipino-men-wolf-cut", name: "Wolf Cut", serviceId: 'filipino-asian-hairstyles', audience: 'men', imageSrc: "/styles/coupes/filipino-men-wolf-cut.webp", imageAlt: "Wolf Cut hairstyle on a Filipino man", description: '' },
  { id: "filipino-men-long-top-fade", name: "Long Top Fade", serviceId: 'filipino-asian-hairstyles', audience: 'men', imageSrc: "/styles/coupes/filipino-men-long-top-fade.webp", imageAlt: "Long Top Fade hairstyle on a Filipino man", description: '' },
  { id: "filipino-men-classic-undercut", name: "Classic Undercut", serviceId: 'filipino-asian-hairstyles', audience: 'men', imageSrc: "/styles/coupes/filipino-men-classic-undercut.webp", imageAlt: "Classic Undercut hairstyle on a Filipino man", description: '' },
  { id: "filipino-men-disconnected", name: "Disconnected", serviceId: 'filipino-asian-hairstyles', audience: 'men', imageSrc: "/styles/coupes/filipino-men-disconnected.webp", imageAlt: "Disconnected hairstyle on a Filipino man", description: '' },
  { id: "filipino-men-hard-part", name: "Hard Part", serviceId: 'filipino-asian-hairstyles', audience: 'men', imageSrc: "/styles/coupes/filipino-men-hard-part.webp", imageAlt: "Hard Part hairstyle on a Filipino man", description: '' },
  { id: "filipino-men-side-swept", name: "Side Swept", serviceId: 'filipino-asian-hairstyles', audience: 'men', imageSrc: "/styles/coupes/filipino-men-side-swept.webp", imageAlt: "Side Swept hairstyle on a Filipino man", description: '' },
  { id: "filipino-men-faux-hawk", name: "Faux Hawk", serviceId: 'filipino-asian-hairstyles', audience: 'men', imageSrc: "/styles/coupes/filipino-men-faux-hawk.webp", imageAlt: "Faux Hawk hairstyle on a Filipino man", description: '' },
  { id: "filipino-men-line-design", name: "Line Design", serviceId: 'filipino-asian-hairstyles', audience: 'men', imageSrc: "/styles/coupes/filipino-men-line-design.webp", imageAlt: "Line Design hairstyle on a Filipino man", description: '' },
  { id: "filipino-men-hair-tattoo", name: "Hair Tattoo", serviceId: 'filipino-asian-hairstyles', audience: 'men', imageSrc: "/styles/coupes/filipino-men-hair-tattoo.webp", imageAlt: "Hair Tattoo hairstyle on a Filipino man", description: '' },
  { id: "filipino-men-geometric-design", name: "Geometric Design", serviceId: 'filipino-asian-hairstyles', audience: 'men', imageSrc: "/styles/coupes/filipino-men-geometric-design.webp", imageAlt: "Geometric Design hairstyle on a Filipino man", description: '' },
  { id: "filipino-men-cross-design", name: "Cross Design", serviceId: 'filipino-asian-hairstyles', audience: 'men', imageSrc: "/styles/coupes/filipino-men-cross-design.webp", imageAlt: "Cross Design hairstyle on a Filipino man", description: '' },
  { id: "filipino-men-curved-design", name: "Curved Design", serviceId: 'filipino-asian-hairstyles', audience: 'men', imageSrc: "/styles/coupes/filipino-men-curved-design.webp", imageAlt: "Curved Design hairstyle on a Filipino man", description: '' },
  { id: "filipino-men-natural-black", name: "Natural Black", serviceId: 'filipino-asian-hairstyles', audience: 'men', imageSrc: "/styles/coupes/filipino-men-natural-black.webp", imageAlt: "Natural Black hairstyle on a Filipino man", description: '' },
  { id: "filipino-men-brown-color", name: "Brown Color", serviceId: 'filipino-asian-hairstyles', audience: 'men', imageSrc: "/styles/coupes/filipino-men-brown-color.webp", imageAlt: "Brown Color hairstyle on a Filipino man", description: '' },
  { id: "filipino-men-ash-gray", name: "Ash Gray", serviceId: 'filipino-asian-hairstyles', audience: 'men', imageSrc: "/styles/coupes/filipino-men-ash-gray.webp", imageAlt: "Ash Gray hairstyle on a Filipino man", description: '' },
  { id: "filipino-men-highlights", name: "Highlights", serviceId: 'filipino-asian-hairstyles', audience: 'men', imageSrc: "/styles/coupes/filipino-men-highlights.webp", imageAlt: "Highlights hairstyle on a Filipino man", description: '' },
  { id: "filipino-men-blonde", name: "Blonde", serviceId: 'filipino-asian-hairstyles', audience: 'men', imageSrc: "/styles/coupes/filipino-men-blonde.webp", imageAlt: "Blonde hairstyle on a Filipino man", description: '' },
  { id: "filipino-men-soft-perm", name: "Soft Perm", serviceId: 'filipino-asian-hairstyles', audience: 'men', imageSrc: "/styles/coupes/filipino-men-soft-perm.webp", imageAlt: "Soft Perm hairstyle on a Filipino man", description: '' },
  { id: "filipino-men-wavy-perm", name: "Wavy Perm", serviceId: 'filipino-asian-hairstyles', audience: 'men', imageSrc: "/styles/coupes/filipino-men-wavy-perm.webp", imageAlt: "Wavy Perm hairstyle on a Filipino man", description: '' },
  { id: "filipino-men-curly-perm", name: "Curly Perm", serviceId: 'filipino-asian-hairstyles', audience: 'men', imageSrc: "/styles/coupes/filipino-men-curly-perm.webp", imageAlt: "Curly Perm hairstyle on a Filipino man", description: '' },
  { id: "filipino-men-texture-perm", name: "Texture Perm", serviceId: 'filipino-asian-hairstyles', audience: 'men', imageSrc: "/styles/coupes/filipino-men-texture-perm.webp", imageAlt: "Texture Perm hairstyle on a Filipino man", description: '' },
  { id: "filipino-men-volume-perm", name: "Volume Perm", serviceId: 'filipino-asian-hairstyles', audience: 'men', imageSrc: "/styles/coupes/filipino-men-volume-perm.webp", imageAlt: "Volume Perm hairstyle on a Filipino man", description: '' },
  { id: "filipino-women-long-straight", name: "Long Straight", serviceId: 'filipino-asian-hairstyles', audience: 'women', imageSrc: "/styles/coupes/filipina-women-long-straight.webp", imageAlt: "Long Straight hairstyle on a Filipina woman", description: '' },
  { id: "filipino-women-soft-waves", name: "Soft Waves", serviceId: 'filipino-asian-hairstyles', audience: 'women', imageSrc: "/styles/coupes/filipina-women-soft-waves.webp", imageAlt: "Soft Waves hairstyle on a Filipina woman", description: '' },
  { id: "filipino-women-beach-waves", name: "Beach Waves", serviceId: 'filipino-asian-hairstyles', audience: 'women', imageSrc: "/styles/coupes/filipina-women-beach-waves.webp", imageAlt: "Beach Waves hairstyle on a Filipina woman", description: '' },
  { id: "filipino-women-layered-long", name: "Layered Long", serviceId: 'filipino-asian-hairstyles', audience: 'women', imageSrc: "/styles/coupes/filipina-women-layered-long.webp", imageAlt: "Layered Long hairstyle on a Filipina woman", description: '' },
  { id: "filipino-women-curly-long", name: "Curly Long", serviceId: 'filipino-asian-hairstyles', audience: 'women', imageSrc: "/styles/coupes/filipina-women-curly-long.webp", imageAlt: "Curly Long hairstyle on a Filipina woman", description: '' },
  { id: "filipino-women-butterfly-cut", name: "Butterfly Cut", serviceId: 'filipino-asian-hairstyles', audience: 'women', imageSrc: "/styles/coupes/filipina-women-butterfly-cut.webp", imageAlt: "Butterfly Cut hairstyle on a Filipina woman", description: '' },
  { id: "filipino-women-lob-cut", name: "Lob Cut", serviceId: 'filipino-asian-hairstyles', audience: 'women', imageSrc: "/styles/coupes/filipina-women-lob-cut.webp", imageAlt: "Lob Cut hairstyle on a Filipina woman", description: '' },
  { id: "filipino-women-layered-medium", name: "Layered Medium", serviceId: 'filipino-asian-hairstyles', audience: 'women', imageSrc: "/styles/coupes/filipina-women-layered-medium.webp", imageAlt: "Layered Medium hairstyle on a Filipina woman", description: '' },
  { id: "filipino-women-curly-bob", name: "Curly Bob", serviceId: 'filipino-asian-hairstyles', audience: 'women', imageSrc: "/styles/coupes/filipina-women-curly-bob.webp", imageAlt: "Curly Bob hairstyle on a Filipina woman", description: '' },
  { id: "filipino-women-beachy-lob", name: "Beachy Lob", serviceId: 'filipino-asian-hairstyles', audience: 'women', imageSrc: "/styles/coupes/filipina-women-beachy-lob.webp", imageAlt: "Beachy Lob hairstyle on a Filipina woman", description: '' },
  { id: "filipino-women-textured-lob", name: "Textured Lob", serviceId: 'filipino-asian-hairstyles', audience: 'women', imageSrc: "/styles/coupes/filipina-women-textured-lob.webp", imageAlt: "Textured Lob hairstyle on a Filipina woman", description: '' },
  { id: "filipino-women-voluminous-blowout", name: "Voluminous Blowout", serviceId: 'filipino-asian-hairstyles', audience: 'women', imageSrc: "/styles/coupes/filipina-women-voluminous-blowout.webp", imageAlt: "Voluminous Blowout hairstyle on a Filipina woman", description: '' },
  { id: "filipino-women-pixie-cut", name: "Pixie Cut", serviceId: 'filipino-asian-hairstyles', audience: 'women', imageSrc: "/styles/coupes/filipina-women-pixie-cut.webp", imageAlt: "Pixie Cut hairstyle on a Filipina woman", description: '' },
  { id: "filipino-women-boyish-cut", name: "Boyish Cut", serviceId: 'filipino-asian-hairstyles', audience: 'women', imageSrc: "/styles/coupes/filipina-women-boyish-cut.webp", imageAlt: "Boyish Cut hairstyle on a Filipina woman", description: '' },
  { id: "filipino-women-bob-cut", name: "Bob Cut", serviceId: 'filipino-asian-hairstyles', audience: 'women', imageSrc: "/styles/coupes/filipina-women-bob-cut.webp", imageAlt: "Bob Cut hairstyle on a Filipina woman", description: '' },
  { id: "filipino-women-a-line-bob", name: "A-Line Bob", serviceId: 'filipino-asian-hairstyles', audience: 'women', imageSrc: "/styles/coupes/filipina-women-a-line-bob.webp", imageAlt: "A-Line Bob hairstyle on a Filipina woman", description: '' },
  { id: "filipino-women-shag-cut", name: "Shag Cut", serviceId: 'filipino-asian-hairstyles', audience: 'women', imageSrc: "/styles/coupes/filipina-women-shag-cut.webp", imageAlt: "Shag Cut hairstyle on a Filipina woman", description: '' },
  { id: "filipino-women-wolf-cut", name: "Wolf Cut", serviceId: 'filipino-asian-hairstyles', audience: 'women', imageSrc: "/styles/coupes/filipina-women-wolf-cut.webp", imageAlt: "Wolf Cut hairstyle on a Filipina woman", description: '' },
  { id: "filipino-women-side-bangs", name: "Side Bangs", serviceId: 'filipino-asian-hairstyles', audience: 'women', imageSrc: "/styles/coupes/filipina-women-side-bangs.webp", imageAlt: "Side Bangs hairstyle on a Filipina woman", description: '' },
  { id: "filipino-women-curtain-bangs", name: "Curtain Bangs", serviceId: 'filipino-asian-hairstyles', audience: 'women', imageSrc: "/styles/coupes/filipina-women-curtain-bangs.webp", imageAlt: "Curtain Bangs hairstyle on a Filipina woman", description: '' },
  { id: "filipino-women-see-through-bangs", name: "See-Through Bangs", serviceId: 'filipino-asian-hairstyles', audience: 'women', imageSrc: "/styles/coupes/filipina-women-see-through-bangs.webp", imageAlt: "See-Through Bangs hairstyle on a Filipina woman", description: '' },
  { id: "filipino-women-full-bangs", name: "Full Bangs", serviceId: 'filipino-asian-hairstyles', audience: 'women', imageSrc: "/styles/coupes/filipina-women-full-bangs.webp", imageAlt: "Full Bangs hairstyle on a Filipina woman", description: '' },
  { id: "filipino-women-wispy-bangs", name: "Wispy Bangs", serviceId: 'filipino-asian-hairstyles', audience: 'women', imageSrc: "/styles/coupes/filipina-women-wispy-bangs.webp", imageAlt: "Wispy Bangs hairstyle on a Filipina woman", description: '' },
  { id: "filipino-women-long-bangs", name: "Long Bangs", serviceId: 'filipino-asian-hairstyles', audience: 'women', imageSrc: "/styles/coupes/filipina-women-long-bangs.webp", imageAlt: "Long Bangs hairstyle on a Filipina woman", description: '' },
  { id: "filipino-women-classic-bun", name: "Classic Bun", serviceId: 'filipino-asian-hairstyles', audience: 'women', imageSrc: "/styles/coupes/filipina-women-classic-bun.webp", imageAlt: "Classic Bun hairstyle on a Filipina woman", description: '' },
  { id: "filipino-women-messy-bun", name: "Messy Bun", serviceId: 'filipino-asian-hairstyles', audience: 'women', imageSrc: "/styles/coupes/filipina-women-messy-bun.webp", imageAlt: "Messy Bun hairstyle on a Filipina woman", description: '' },
  { id: "filipino-women-low-bun", name: "Low Bun", serviceId: 'filipino-asian-hairstyles', audience: 'women', imageSrc: "/styles/coupes/filipina-women-low-bun.webp", imageAlt: "Low Bun hairstyle on a Filipina woman", description: '' },
  { id: "filipino-women-braided-updo", name: "Braided Updo", serviceId: 'filipino-asian-hairstyles', audience: 'women', imageSrc: "/styles/coupes/filipina-women-braided-updo.webp", imageAlt: "Braided Updo hairstyle on a Filipina woman", description: '' },
  { id: "filipino-women-twisted-updo", name: "Twisted Updo", serviceId: 'filipino-asian-hairstyles', audience: 'women', imageSrc: "/styles/coupes/filipina-women-twisted-updo.webp", imageAlt: "Twisted Updo hairstyle on a Filipina woman", description: '' },
  { id: "filipino-women-half-up-half-down", name: "Half Up Half Down", serviceId: 'filipino-asian-hairstyles', audience: 'women', imageSrc: "/styles/coupes/filipina-women-half-up-half-down.webp", imageAlt: "Half Up Half Down hairstyle on a Filipina woman", description: '' },
  { id: "filipino-women-side-braid", name: "Side Braid", serviceId: 'filipino-asian-hairstyles', audience: 'women', imageSrc: "/styles/coupes/filipina-women-side-braid.webp", imageAlt: "Side Braid hairstyle on a Filipina woman", description: '' },
  { id: "filipino-women-french-braid", name: "French Braid", serviceId: 'filipino-asian-hairstyles', audience: 'women', imageSrc: "/styles/coupes/filipina-women-french-braid.webp", imageAlt: "French Braid hairstyle on a Filipina woman", description: '' },
  { id: "filipino-women-fishtail-braid", name: "Fishtail Braid", serviceId: 'filipino-asian-hairstyles', audience: 'women', imageSrc: "/styles/coupes/filipina-women-fishtail-braid.webp", imageAlt: "Fishtail Braid hairstyle on a Filipina woman", description: '' },
  { id: "filipino-women-double-braids", name: "Double Braids", serviceId: 'filipino-asian-hairstyles', audience: 'women', imageSrc: "/styles/coupes/filipina-women-double-braids.webp", imageAlt: "Double Braids hairstyle on a Filipina woman", description: '' },
  { id: "filipino-women-crown-braid", name: "Crown Braid", serviceId: 'filipino-asian-hairstyles', audience: 'women', imageSrc: "/styles/coupes/filipina-women-crown-braid.webp", imageAlt: "Crown Braid hairstyle on a Filipina woman", description: '' },
  { id: "filipino-women-hair-clips-and-accessories", name: "Hair Clips & Accessories", serviceId: 'filipino-asian-hairstyles', audience: 'women', imageSrc: "/styles/coupes/filipina-women-hair-clips-and-accessories.webp", imageAlt: "Hair Clips & Accessories hairstyle on a Filipina woman", description: '' },
  { id: "filipino-women-natural-black", name: "Natural Black", serviceId: 'filipino-asian-hairstyles', audience: 'women', imageSrc: "/styles/coupes/filipina-women-natural-black.webp", imageAlt: "Natural Black hairstyle on a Filipina woman", description: '' },
  { id: "filipino-women-dark-brown", name: "Dark Brown", serviceId: 'filipino-asian-hairstyles', audience: 'women', imageSrc: "/styles/coupes/filipina-women-dark-brown.webp", imageAlt: "Dark Brown hairstyle on a Filipina woman", description: '' },
  { id: "filipino-women-light-brown", name: "Light Brown", serviceId: 'filipino-asian-hairstyles', audience: 'women', imageSrc: "/styles/coupes/filipina-women-light-brown.webp", imageAlt: "Light Brown hairstyle on a Filipina woman", description: '' },
  { id: "filipino-women-ash-brown", name: "Ash Brown", serviceId: 'filipino-asian-hairstyles', audience: 'women', imageSrc: "/styles/coupes/filipina-women-ash-brown.webp", imageAlt: "Ash Brown hairstyle on a Filipina woman", description: '' },
  { id: "filipino-women-highlights", name: "Highlights", serviceId: 'filipino-asian-hairstyles', audience: 'women', imageSrc: "/styles/coupes/filipina-women-highlights.webp", imageAlt: "Highlights hairstyle on a Filipina woman", description: '' },
  { id: "filipino-women-balayage", name: "Balayage", serviceId: 'filipino-asian-hairstyles', audience: 'women', imageSrc: "/styles/coupes/filipina-women-balayage.webp", imageAlt: "Balayage hairstyle on a Filipina woman", description: '' },
  { id: "filipino-women-ombre", name: "Ombre", serviceId: 'filipino-asian-hairstyles', audience: 'women', imageSrc: "/styles/coupes/filipina-women-ombre.webp", imageAlt: "Ombre hairstyle on a Filipina woman", description: '' },
  { id: "filipino-women-fashion-color", name: "Fashion Color", serviceId: 'filipino-asian-hairstyles', audience: 'women', imageSrc: "/styles/coupes/filipina-women-fashion-color.webp", imageAlt: "Fashion Color hairstyle on a Filipina woman", description: '' },
  { id: "filipino-women-natural-straight", name: "Natural Straight", serviceId: 'filipino-asian-hairstyles', audience: 'women', imageSrc: "/styles/coupes/filipina-women-natural-straight.webp", imageAlt: "Natural Straight hairstyle on a Filipina woman", description: '' },
  { id: "filipino-women-soft-perm", name: "Soft Perm", serviceId: 'filipino-asian-hairstyles', audience: 'women', imageSrc: "/styles/coupes/filipina-women-soft-perm.webp", imageAlt: "Soft Perm hairstyle on a Filipina woman", description: '' },
  { id: "filipino-women-digital-perm", name: "Digital Perm", serviceId: 'filipino-asian-hairstyles', audience: 'women', imageSrc: "/styles/coupes/filipina-women-digital-perm.webp", imageAlt: "Digital Perm hairstyle on a Filipina woman", description: '' },
  { id: "filipino-women-volume-perm", name: "Volume Perm", serviceId: 'filipino-asian-hairstyles', audience: 'women', imageSrc: "/styles/coupes/filipina-women-volume-perm.webp", imageAlt: "Volume Perm hairstyle on a Filipina woman", description: '' },
  { id: "filipino-women-curly-perm", name: "Curly Perm", serviceId: 'filipino-asian-hairstyles', audience: 'women', imageSrc: "/styles/coupes/filipina-women-curly-perm.webp", imageAlt: "Curly Perm hairstyle on a Filipina woman", description: '' },
  { id: "filipino-women-wavy-perm", name: "Wavy Perm", serviceId: 'filipino-asian-hairstyles', audience: 'women', imageSrc: "/styles/coupes/filipina-women-wavy-perm.webp", imageAlt: "Wavy Perm hairstyle on a Filipina woman", description: '' },
  { id: "african-women-treatment", name: "Deep Conditioning & Scalp Care", serviceId: 'african-hairstyles', audience: 'women', imageSrc: PLACEHOLDER_STYLE_IMAGE, imageAlt: "Deep Conditioning & Scalp Care: photo coming soon", description: "Moisture and protein masks with a soothing scalp treatment." },
  { id: "african-men-beard-care", name: "Hot-Towel Beard Care", serviceId: 'african-hairstyles', audience: 'men', imageSrc: PLACEHOLDER_STYLE_IMAGE, imageAlt: "Hot-Towel Beard Care: photo coming soon", description: "Hot towel, oil and balm to soften and care for the beard." },
  { id: "african-men-treatment", name: "Scalp & Hair Treatment", serviceId: 'african-hairstyles', audience: 'men', imageSrc: PLACEHOLDER_STYLE_IMAGE, imageAlt: "Scalp & Hair Treatment: photo coming soon", description: "Cleansing and moisture care for the scalp and hair." },
  { id: "hair-rebond", name: "Hair Rebond", serviceId: 'filipino-asian-hairstyles', audience: 'women', imageSrc: PLACEHOLDER_STYLE_IMAGE, imageAlt: "Hair Rebond: photo coming soon", description: "Straightening treatment for sleek, smooth hair that lasts for months." },
  { id: "keratin-treatment", name: "Keratin Treatment", serviceId: 'filipino-asian-hairstyles', audience: 'women', imageSrc: PLACEHOLDER_STYLE_IMAGE, imageAlt: "Keratin Treatment: photo coming soon", description: "Smooths frizz and adds shine while keeping natural movement." },
  { id: "brazilian-blowout", name: "Brazilian Blowout", serviceId: 'filipino-asian-hairstyles', audience: 'women', imageSrc: PLACEHOLDER_STYLE_IMAGE, imageAlt: "Brazilian Blowout: photo coming soon", description: "Smoothing treatment for softer, easier-to-style hair." },
  { id: "filipino-women-hair-spa", name: "Hair Spa & Treatment", serviceId: 'filipino-asian-hairstyles', audience: 'women', imageSrc: PLACEHOLDER_STYLE_IMAGE, imageAlt: "Hair Spa & Treatment: photo coming soon", description: "Nourishing hair spa and repair care for soft, healthy hair." },
  { id: "filipino-men-beard", name: "Beard Trim & Shaping", serviceId: 'filipino-asian-hairstyles', audience: 'men', imageSrc: PLACEHOLDER_STYLE_IMAGE, imageAlt: "Beard Trim & Shaping: photo coming soon", description: "Beard and moustache trimmed and shaped to suit your face." },
  { id: "filipino-men-beard-care", name: "Hot-Towel Beard Care", serviceId: 'filipino-asian-hairstyles', audience: 'men', imageSrc: PLACEHOLDER_STYLE_IMAGE, imageAlt: "Hot-Towel Beard Care: photo coming soon", description: "Hot towel, oil and balm to soften and care for the beard." },
  { id: "filipino-men-treatment", name: "Hair Color & Scalp Care", serviceId: 'filipino-asian-hairstyles', audience: 'men', imageSrc: PLACEHOLDER_STYLE_IMAGE, imageAlt: "Hair Color & Scalp Care: photo coming soon", description: "Men’s color, grey coverage and scalp treatment." },
  // Nails & makeup: pictures cut from the salon's Nails and Make up chart.
  { id: "nails-classic-manicure", name: "Classic Manicure", serviceId: 'nails', audience: '', imageSrc: "/styles/beaute/classic-manicure.webp", imageAlt: "Classic Manicure nails by AFROPINAS", description: '' },
  { id: "nails-french-tip", name: "French Tip", serviceId: 'nails', audience: '', imageSrc: "/styles/beaute/french-tip.webp", imageAlt: "French Tip nails by AFROPINAS", description: '' },
  { id: "nails-short-nails", name: "Short Nails", serviceId: 'nails', audience: '', imageSrc: "/styles/beaute/short-nails.webp", imageAlt: "Short Nails by AFROPINAS", description: '' },
  { id: "gel-polish-gel-polish", name: "Gel Polish", serviceId: 'gel-polish', audience: '', imageSrc: "/styles/beaute/gel-polish.webp", imageAlt: "Gel Polish nails by AFROPINAS", description: '' },
  { id: "gel-polish-ombre-nails", name: "Ombre Nails", serviceId: 'gel-polish', audience: '', imageSrc: "/styles/beaute/ombre-nails.webp", imageAlt: "Ombre Nails by AFROPINAS", description: '' },
  { id: "gel-polish-chrome-nails", name: "Chrome Nails", serviceId: 'gel-polish', audience: '', imageSrc: "/styles/beaute/chrome-nails.webp", imageAlt: "Chrome Nails by AFROPINAS", description: '' },
  { id: "gel-polish-glitter-nails", name: "Glitter Nails", serviceId: 'gel-polish', audience: '', imageSrc: "/styles/beaute/glitter-nails.webp", imageAlt: "Glitter Nails by AFROPINAS", description: '' },
  { id: "gel-polish-matte-nails", name: "Matte Nails", serviceId: 'gel-polish', audience: '', imageSrc: "/styles/beaute/matte-nails.webp", imageAlt: "Matte Nails by AFROPINAS", description: '' },
  { id: "gel-extensions-almond-shape", name: "Almond Shape", serviceId: 'gel-extensions', audience: '', imageSrc: "/styles/beaute/almond-shape.webp", imageAlt: "Almond Shape nails by AFROPINAS", description: '' },
  { id: "gel-extensions-coffin-shape", name: "Coffin Shape", serviceId: 'gel-extensions', audience: '', imageSrc: "/styles/beaute/coffin-shape.webp", imageAlt: "Coffin Shape nails by AFROPINAS", description: '' },
  { id: "gel-extensions-square-shape", name: "Square Shape", serviceId: 'gel-extensions', audience: '', imageSrc: "/styles/beaute/square-shape.webp", imageAlt: "Square Shape nails by AFROPINAS", description: '' },
  { id: "gel-extensions-stiletto-shape", name: "Stiletto Shape", serviceId: 'gel-extensions', audience: '', imageSrc: "/styles/beaute/stiletto-shape.webp", imageAlt: "Stiletto Shape nails by AFROPINAS", description: '' },
  { id: "acrylic-nails-coffin-shape", name: "Coffin Shape", serviceId: 'acrylic-nails', audience: '', imageSrc: "/styles/beaute/coffin-shape.webp", imageAlt: "Coffin Shape nails by AFROPINAS", description: '' },
  { id: "acrylic-nails-stiletto-shape", name: "Stiletto Shape", serviceId: 'acrylic-nails', audience: '', imageSrc: "/styles/beaute/stiletto-shape.webp", imageAlt: "Stiletto Shape nails by AFROPINAS", description: '' },
  { id: "acrylic-nails-almond-shape", name: "Almond Shape", serviceId: 'acrylic-nails', audience: '', imageSrc: "/styles/beaute/almond-shape.webp", imageAlt: "Almond Shape nails by AFROPINAS", description: '' },
  { id: "acrylic-nails-square-shape", name: "Square Shape", serviceId: 'acrylic-nails', audience: '', imageSrc: "/styles/beaute/square-shape.webp", imageAlt: "Square Shape nails by AFROPINAS", description: '' },
  { id: "nail-art-nail-art-design", name: "Nail Art Design", serviceId: 'nail-art', audience: '', imageSrc: "/styles/beaute/nail-art-design.webp", imageAlt: "Nail Art Design nails by AFROPINAS", description: '' },
  { id: "nail-art-3d-nail-art", name: "3D Nail Art", serviceId: 'nail-art', audience: '', imageSrc: "/styles/beaute/3d-nail-art.webp", imageAlt: "3D Nail Art nails by AFROPINAS", description: '' },
  { id: "nail-art-marble-nails", name: "Marble Nails", serviceId: 'nail-art', audience: '', imageSrc: "/styles/beaute/marble-nails.webp", imageAlt: "Marble Nails by AFROPINAS", description: '' },
  { id: "nail-art-glitter-nails", name: "Glitter Nails", serviceId: 'nail-art', audience: '', imageSrc: "/styles/beaute/glitter-nails.webp", imageAlt: "Glitter Nails by AFROPINAS", description: '' },
  { id: "pedicure-classic-pedicure", name: "Classic Pedicure", serviceId: 'pedicure', audience: '', imageSrc: "/styles/beaute/classic-pedicure.webp", imageAlt: "Classic Pedicure by AFROPINAS", description: '' },
  { id: "pedicure-gel-pedicure", name: "Gel Pedicure", serviceId: 'pedicure', audience: '', imageSrc: "/styles/beaute/gel-pedicure.webp", imageAlt: "Gel Pedicure by AFROPINAS", description: '' },
  { id: "pedicure-french-pedicure", name: "French Pedicure", serviceId: 'pedicure', audience: '', imageSrc: "/styles/beaute/french-pedicure.webp", imageAlt: "French Pedicure by AFROPINAS", description: '' },
  { id: "pedicure-glitter-pedicure", name: "Glitter Pedicure", serviceId: 'pedicure', audience: '', imageSrc: "/styles/beaute/glitter-pedicure.webp", imageAlt: "Glitter Pedicure by AFROPINAS", description: '' },
  { id: "pedicure-nail-art-pedicure", name: "Nail Art Pedicure", serviceId: 'pedicure', audience: '', imageSrc: "/styles/beaute/nail-art-pedicure.webp", imageAlt: "Nail Art Pedicure by AFROPINAS", description: '' },
  { id: "makeup-beauty-natural-look", name: "Natural Look", serviceId: 'makeup-beauty', audience: '', imageSrc: "/styles/beaute/natural-look.webp", imageAlt: "Natural Look by AFROPINAS", description: '' },
  { id: "makeup-beauty-everyday-look", name: "Everyday Look", serviceId: 'makeup-beauty', audience: '', imageSrc: "/styles/beaute/everyday-look.webp", imageAlt: "Everyday Look by AFROPINAS", description: '' },
  { id: "makeup-beauty-natural", name: "Natural", serviceId: 'makeup-beauty', audience: '', imageSrc: "/styles/beaute/natural.webp", imageAlt: "Natural makeup by AFROPINAS", description: '' },
  { id: "makeup-beauty-soft-glam", name: "Soft Glam", serviceId: 'makeup-beauty', audience: '', imageSrc: "/styles/beaute/soft-glam.webp", imageAlt: "Soft Glam by AFROPINAS", description: '' },
  { id: "makeup-beauty-foundation", name: "Foundation", serviceId: 'makeup-beauty', audience: '', imageSrc: "/styles/beaute/foundation.webp", imageAlt: "Foundation makeup by AFROPINAS", description: '' },
  { id: "makeup-beauty-contour-and-highlight", name: "Contour & Highlight", serviceId: 'makeup-beauty', audience: '', imageSrc: "/styles/beaute/contour-and-highlight.webp", imageAlt: "Contour & Highlight makeup by AFROPINAS", description: '' },
  { id: "makeup-beauty-eyeshadow", name: "Eyeshadow", serviceId: 'makeup-beauty', audience: '', imageSrc: "/styles/beaute/eyeshadow.webp", imageAlt: "Eyeshadow makeup by AFROPINAS", description: '' },
  { id: "makeup-beauty-eyeliner", name: "Eyeliner", serviceId: 'makeup-beauty', audience: '', imageSrc: "/styles/beaute/eyeliner.webp", imageAlt: "Eyeliner makeup by AFROPINAS", description: '' },
  { id: "makeup-beauty-lipstick", name: "Lipstick", serviceId: 'makeup-beauty', audience: '', imageSrc: "/styles/beaute/lipstick.webp", imageAlt: "Lipstick makeup by AFROPINAS", description: '' },
  { id: "makeup-beauty-lip-gloss", name: "Lip Gloss", serviceId: 'makeup-beauty', audience: '', imageSrc: "/styles/beaute/lip-gloss.webp", imageAlt: "Lip Gloss makeup by AFROPINAS", description: '' },
  { id: "makeup-beauty-blush", name: "Blush", serviceId: 'makeup-beauty', audience: '', imageSrc: "/styles/beaute/blush.webp", imageAlt: "Blush makeup by AFROPINAS", description: '' },
  { id: "makeup-beauty-setting-powder", name: "Setting Powder", serviceId: 'makeup-beauty', audience: '', imageSrc: "/styles/beaute/setting-powder.webp", imageAlt: "Setting Powder makeup by AFROPINAS", description: '' },
  { id: "evening-glam-makeup-full-glam", name: "Full Glam", serviceId: 'evening-glam-makeup', audience: '', imageSrc: "/styles/beaute/full-glam.webp", imageAlt: "Full Glam by AFROPINAS", description: '' },
  { id: "evening-glam-makeup-glam", name: "Glam", serviceId: 'evening-glam-makeup', audience: '', imageSrc: "/styles/beaute/glam.webp", imageAlt: "Glam by AFROPINAS", description: '' },
  { id: "evening-glam-makeup-dramatic", name: "Dramatic", serviceId: 'evening-glam-makeup', audience: '', imageSrc: "/styles/beaute/dramatic.webp", imageAlt: "Dramatic makeup by AFROPINAS", description: '' },
  { id: "evening-glam-makeup-make-up-for-events", name: "Make Up For Events", serviceId: 'evening-glam-makeup', audience: '', imageSrc: "/styles/beaute/make-up-for-events.webp", imageAlt: "Make Up For Events makeup by AFROPINAS", description: '' },
  { id: "evening-glam-makeup-photoshoot-make-up", name: "Photoshoot Make Up", serviceId: 'evening-glam-makeup', audience: '', imageSrc: "/styles/beaute/photoshoot-make-up.webp", imageAlt: "Photoshoot Make Up by AFROPINAS", description: '' },
  { id: "evening-glam-makeup-editorial", name: "Editorial", serviceId: 'evening-glam-makeup', audience: '', imageSrc: "/styles/beaute/editorial.webp", imageAlt: "Editorial makeup by AFROPINAS", description: '' },
  { id: "evening-glam-makeup-creative", name: "Creative", serviceId: 'evening-glam-makeup', audience: '', imageSrc: "/styles/beaute/creative.webp", imageAlt: "Creative makeup by AFROPINAS", description: '' },
  { id: "bridal-makeup-bridal-make-up", name: "Bridal Make Up", serviceId: 'bridal-makeup', audience: '', imageSrc: "/styles/beaute/bridal-make-up.webp", imageAlt: "Bridal Make Up by AFROPINAS", description: '' },
  { id: "bridal-makeup-bridal", name: "Bridal", serviceId: 'bridal-makeup', audience: '', imageSrc: "/styles/beaute/bridal.webp", imageAlt: "Bridal makeup by AFROPINAS", description: '' },
  { id: "bridal-makeup-bridal-look", name: "Bridal Look", serviceId: 'bridal-makeup', audience: '', imageSrc: "/styles/beaute/bridal-look.webp", imageAlt: "Bridal Look by AFROPINAS", description: '' },
  { id: "brow-threading-sculpting-eyebrows", name: "Eyebrows", serviceId: 'brow-threading-sculpting', audience: '', imageSrc: "/styles/beaute/eyebrows.webp", imageAlt: "Eyebrows makeup by AFROPINAS", description: '' },
  { id: "lash-extensions-false-lashes", name: "False Lashes", serviceId: 'lash-extensions', audience: '', imageSrc: "/styles/beaute/false-lashes.webp", imageAlt: "False Lashes makeup by AFROPINAS", description: '' },
  { id: "lash-lift-tint-eyeliner", name: "Eyeliner", serviceId: 'lash-lift-tint', audience: '', imageSrc: "/styles/beaute/eyeliner.webp", imageAlt: "Eyeliner makeup by AFROPINAS", description: '' },
];
