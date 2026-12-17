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
  tagline: 'BARBERSHOP · FASHION · WELLNESS · PHOTOGRAPHY',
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
    imageSrc: BRAND_IMAGES.nails,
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
    imageSrc: BRAND_IMAGES.nails,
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
    imageSrc: BRAND_IMAGES.nails,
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
    imageSrc: BRAND_IMAGES.nails,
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
    imageSrc: BRAND_IMAGES.nails,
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
    imageSrc: BRAND_IMAGES.nails,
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
    imageSrc: BRAND_IMAGES.makeup,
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
    imageSrc: BRAND_IMAGES.makeup,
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
    imageSrc: BRAND_IMAGES.makeup,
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
    imageSrc: BRAND_IMAGES.makeup,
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
    imageSrc: BRAND_IMAGES.makeup,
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
    imageSrc: BRAND_IMAGES.makeup,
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
// The hairstyles below are a template, for men and for women: each one shows
// the same provisional picture until the salon replaces it with a real photo
// in the admin area. The SQL script 20261217090000_hairstyle_templates.sql
// copies them there.
export const PLACEHOLDER_STYLE_IMAGE = '/styles/placeholder.svg';

export const STYLE_ITEMS: StyleItem[] = [
  { id: "knotless-box-braids", name: "Knotless Box Braids", serviceId: 'african-hairstyles', audience: 'women', imageSrc: PLACEHOLDER_STYLE_IMAGE, imageAlt: "Knotless Box Braids: photo coming soon", description: "Lightweight box braids started without a knot at the root, gentle on the scalp." },
  { id: "bohemian-braids", name: "Bohemian Braids", serviceId: 'african-hairstyles', audience: 'women', imageSrc: PLACEHOLDER_STYLE_IMAGE, imageAlt: "Bohemian Braids: photo coming soon", description: "Box braids with loose curly strands left out for a soft, boho look." },
  { id: "goddess-braids", name: "Goddess Braids", serviceId: 'african-hairstyles', audience: 'women', imageSrc: PLACEHOLDER_STYLE_IMAGE, imageAlt: "Goddess Braids: photo coming soon", description: "Thick, raised braids with curly ends, styled up or down." },
  { id: "cornrows-stitch-braids", name: "Cornrows & Stitch Braids", serviceId: 'african-hairstyles', audience: 'women', imageSrc: PLACEHOLDER_STYLE_IMAGE, imageAlt: "Cornrows & Stitch Braids: photo coming soon", description: "Neat braids close to the scalp in straight lines or custom patterns." },
  { id: "feed-in-braids", name: "Feed-in Braids", serviceId: 'african-hairstyles', audience: 'women', imageSrc: PLACEHOLDER_STYLE_IMAGE, imageAlt: "Feed-in Braids: photo coming soon", description: "Braids that start small and get fuller, for a natural look." },
  { id: "locs-retwist", name: "Locs & Retwist", serviceId: 'african-hairstyles', audience: 'women', imageSrc: PLACEHOLDER_STYLE_IMAGE, imageAlt: "Locs & Retwist: photo coming soon", description: "New locs, retwist and styling for healthy, neat locs." },
  { id: "twists", name: "Twists", serviceId: 'african-hairstyles', audience: 'women', imageSrc: PLACEHOLDER_STYLE_IMAGE, imageAlt: "Twists: photo coming soon", description: "Senegalese, passion or Marley twists in every length." },
  { id: "weave-extensions", name: "Weave & Extensions", serviceId: 'african-hairstyles', audience: 'women', imageSrc: PLACEHOLDER_STYLE_IMAGE, imageAlt: "Weave & Extensions: photo coming soon", description: "Sew-in weaves and extensions for length and volume." },
  { id: "african-women-silk-press", name: "Silk Press & Blowout", serviceId: 'african-hairstyles', audience: 'women', imageSrc: PLACEHOLDER_STYLE_IMAGE, imageAlt: "Silk Press & Blowout: photo coming soon", description: "Smooth, shiny straight hair without chemicals, for natural hair." },
  { id: "african-women-color", name: "Hair Color & Highlights", serviceId: 'african-hairstyles', audience: 'women', imageSrc: PLACEHOLDER_STYLE_IMAGE, imageAlt: "Hair Color & Highlights: photo coming soon", description: "Rich color, gloss and highlights made for textured hair." },
  { id: "african-women-treatment", name: "Deep Conditioning & Scalp Care", serviceId: 'african-hairstyles', audience: 'women', imageSrc: PLACEHOLDER_STYLE_IMAGE, imageAlt: "Deep Conditioning & Scalp Care: photo coming soon", description: "Moisture and protein masks with a soothing scalp treatment." },
  { id: "african-men-fade", name: "Skin Fade & Taper", serviceId: 'african-hairstyles', audience: 'men', imageSrc: PLACEHOLDER_STYLE_IMAGE, imageAlt: "Skin Fade & Taper: photo coming soon", description: "Clean fades and tapers cut to your hair texture and head shape." },
  { id: "african-men-line-up", name: "Razor Line-Up", serviceId: 'african-hairstyles', audience: 'men', imageSrc: PLACEHOLDER_STYLE_IMAGE, imageAlt: "Razor Line-Up: photo coming soon", description: "Sharp hairline and edges finished with the razor." },
  { id: "african-men-classic-cut", name: "Classic & Kids’ Cuts", serviceId: 'african-hairstyles', audience: 'men', imageSrc: PLACEHOLDER_STYLE_IMAGE, imageAlt: "Classic & Kids’ Cuts: photo coming soon", description: "Classic men’s cuts, kids’ cuts and scissor finishes." },
  { id: "african-men-waves-twists", name: "Waves, Twists & Braids", serviceId: 'african-hairstyles', audience: 'men', imageSrc: PLACEHOLDER_STYLE_IMAGE, imageAlt: "Waves, Twists & Braids: photo coming soon", description: "Waves, short twists, cornrows and braids for men." },
  { id: "african-men-beard-shaping", name: "Beard Shaping & Trim", serviceId: 'african-hairstyles', audience: 'men', imageSrc: PLACEHOLDER_STYLE_IMAGE, imageAlt: "Beard Shaping & Trim: photo coming soon", description: "Beard trim, shape and detail to suit your face." },
  { id: "african-men-beard-care", name: "Hot-Towel Beard Care", serviceId: 'african-hairstyles', audience: 'men', imageSrc: PLACEHOLDER_STYLE_IMAGE, imageAlt: "Hot-Towel Beard Care: photo coming soon", description: "Hot towel, oil and balm to soften and care for the beard." },
  { id: "african-men-treatment", name: "Scalp & Hair Treatment", serviceId: 'african-hairstyles', audience: 'men', imageSrc: PLACEHOLDER_STYLE_IMAGE, imageAlt: "Scalp & Hair Treatment: photo coming soon", description: "Cleansing and moisture care for the scalp and hair." },
  { id: "hair-rebond", name: "Hair Rebond", serviceId: 'filipino-asian-hairstyles', audience: 'women', imageSrc: PLACEHOLDER_STYLE_IMAGE, imageAlt: "Hair Rebond: photo coming soon", description: "Straightening treatment for sleek, smooth hair that lasts for months." },
  { id: "keratin-treatment", name: "Keratin Treatment", serviceId: 'filipino-asian-hairstyles', audience: 'women', imageSrc: PLACEHOLDER_STYLE_IMAGE, imageAlt: "Keratin Treatment: photo coming soon", description: "Smooths frizz and adds shine while keeping natural movement." },
  { id: "brazilian-blowout", name: "Brazilian Blowout", serviceId: 'filipino-asian-hairstyles', audience: 'women', imageSrc: PLACEHOLDER_STYLE_IMAGE, imageAlt: "Brazilian Blowout: photo coming soon", description: "Smoothing treatment for softer, easier-to-style hair." },
  { id: "digital-perm", name: "Digital Perm", serviceId: 'filipino-asian-hairstyles', audience: 'women', imageSrc: PLACEHOLDER_STYLE_IMAGE, imageAlt: "Digital Perm: photo coming soon", description: "Soft, bouncy curls and waves that look natural." },
  { id: "volume-perm", name: "Volume Perm", serviceId: 'filipino-asian-hairstyles', audience: 'women', imageSrc: PLACEHOLDER_STYLE_IMAGE, imageAlt: "Volume Perm: photo coming soon", description: "Lifts flat hair at the root for lasting volume." },
  { id: "korean-layered-cut", name: "Korean Layered Cut", serviceId: 'filipino-asian-hairstyles', audience: 'women', imageSrc: PLACEHOLDER_STYLE_IMAGE, imageAlt: "Korean Layered Cut: photo coming soon", description: "Soft layers that frame the face, in the Korean style." },
  { id: "curtain-bangs", name: "Curtain Bangs", serviceId: 'filipino-asian-hairstyles', audience: 'women', imageSrc: PLACEHOLDER_STYLE_IMAGE, imageAlt: "Curtain Bangs: photo coming soon", description: "Bangs parted in the middle that frame the face." },
  { id: "filipino-women-color", name: "Hair Color & Balayage", serviceId: 'filipino-asian-hairstyles', audience: 'women', imageSrc: PLACEHOLDER_STYLE_IMAGE, imageAlt: "Hair Color & Balayage: photo coming soon", description: "Full color, balayage and highlights with a glossy finish." },
  { id: "filipino-women-hair-spa", name: "Hair Spa & Treatment", serviceId: 'filipino-asian-hairstyles', audience: 'women', imageSrc: PLACEHOLDER_STYLE_IMAGE, imageAlt: "Hair Spa & Treatment: photo coming soon", description: "Nourishing hair spa and repair care for soft, healthy hair." },
  { id: "mens-two-block-cut", name: "Men’s Two-Block Cut", serviceId: 'filipino-asian-hairstyles', audience: 'men', imageSrc: PLACEHOLDER_STYLE_IMAGE, imageAlt: "Men’s Two-Block Cut: photo coming soon", description: "Short sides with longer hair on top, the classic K-style cut." },
  { id: "filipino-men-fade", name: "Fade & Taper", serviceId: 'filipino-asian-hairstyles', audience: 'men', imageSrc: PLACEHOLDER_STYLE_IMAGE, imageAlt: "Fade & Taper: photo coming soon", description: "Clean fades and tapers, short or blended." },
  { id: "filipino-men-textured-crop", name: "Textured Crop", serviceId: 'filipino-asian-hairstyles', audience: 'men', imageSrc: PLACEHOLDER_STYLE_IMAGE, imageAlt: "Textured Crop: photo coming soon", description: "Short textured top with a natural, easy finish." },
  { id: "filipino-men-classic-cut", name: "Classic & Kids’ Cuts", serviceId: 'filipino-asian-hairstyles', audience: 'men', imageSrc: PLACEHOLDER_STYLE_IMAGE, imageAlt: "Classic & Kids’ Cuts: photo coming soon", description: "Classic men’s cuts, kids’ cuts and scissor finishes." },
  { id: "filipino-men-perm", name: "Men’s Perm", serviceId: 'filipino-asian-hairstyles', audience: 'men', imageSrc: PLACEHOLDER_STYLE_IMAGE, imageAlt: "Men’s Perm: photo coming soon", description: "Soft waves or curls for more volume and texture." },
  { id: "filipino-men-beard", name: "Beard Trim & Shaping", serviceId: 'filipino-asian-hairstyles', audience: 'men', imageSrc: PLACEHOLDER_STYLE_IMAGE, imageAlt: "Beard Trim & Shaping: photo coming soon", description: "Beard and moustache trimmed and shaped to suit your face." },
  { id: "filipino-men-beard-care", name: "Hot-Towel Beard Care", serviceId: 'filipino-asian-hairstyles', audience: 'men', imageSrc: PLACEHOLDER_STYLE_IMAGE, imageAlt: "Hot-Towel Beard Care: photo coming soon", description: "Hot towel, oil and balm to soften and care for the beard." },
  { id: "filipino-men-treatment", name: "Hair Color & Scalp Care", serviceId: 'filipino-asian-hairstyles', audience: 'men', imageSrc: PLACEHOLDER_STYLE_IMAGE, imageAlt: "Hair Color & Scalp Care: photo coming soon", description: "Men’s color, grey coverage and scalp treatment." },
];
