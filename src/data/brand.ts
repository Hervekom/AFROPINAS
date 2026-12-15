export interface ServiceShowcaseCard {
  id: string;
  shortTitleTop: string;
  shortTitleBottom: string;
  iconKey: 'hair' | 'braids' | 'barber' | 'nails' | 'spa' | 'studio';
  imageSrc: string;
  imageAlt: string;
  serviceTitle: string;
}

export interface ServicePillar {
  number: string;
  title: string;
  category: 'Hair & Barber' | 'Beauty & Nails' | 'Wellness & Studio';
  subtitle: string;
  highlights: string[];
}

export interface BranchLocation {
  id: string;
  city: string;
  name: string;
  address: string;
  specialty: string;
  availabilityNote: string;
}

export interface ClientTestimonial {
  id: string;
  quote: string;
  author: string;
  service: string;
  avatarSrc: string;
}

export interface DetailedServiceItem {
  number: string;
  id: string;
  title: string;
  category: 'Hair & Barber' | 'Beauty & Nails' | 'Wellness & Studio';
  eyebrow: string;
  description: string;
  craftFocus: string[];
  branchNote: string;
  imageSrc: string;
  imageAlt: string;
}

export interface ProductItem {
  id: string;
  name: string;
  category: 'Hair & Scalp' | 'Braids & Styling' | 'Beard & Grooming' | 'Skin & Body';
  subtitle: string;
  description: string;
  keyNotes: string[];
  branchAvailability: string;
  imageSrc: string;
  imageAlt: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Hair & Braids' | 'Barber & Fades' | 'Nails & Makeup' | 'Wellness & Studio';
  caption: string;
  serviceTitle: string;
  branchId: 'pasig' | 'taguig';
  imageSrc: string;
  imageAlt: string;
  isPortrait?: boolean;
}

export const BRAND_IMAGES = {
  officialLogo: '/assets/aistudio/43526adda7791b6593575ea523ff2bc_893d1659.jpg',
  heroPortrait: '/src/assets/images/hero_afropinas_portrait_1797300365775.jpg',
  braids: '/src/assets/images/service_african_braids_1797300366508.jpg',
  barber: '/src/assets/images/service_barber_grooming_1797300367675.jpg',
  hairColor: '/src/assets/images/service_hair_color_1797300638250.jpg',
  nails: '/src/assets/images/service_nail_artistry_1797300367434.jpg',
  makeup: '/src/assets/images/service_makeup_glam_1797300637786.jpg',
  bodyMassage: '/src/assets/images/service_body_massage_1797300638703.jpg',
  spa: '/src/assets/images/service_spa_wellness_1797300365154.jpg',
  photoStudio: '/src/assets/images/service_photo_studio_1797300641103.jpg',
  interior: '/src/assets/images/salon_luxury_interior_1797300368049.jpg',
  productHairElixir: '/src/assets/images/product_hair_elixir_1797301595735.jpg',
  productBraidCare: '/src/assets/images/product_braid_care_1797301597161.jpg',
  productBeardKit: '/src/assets/images/product_beard_kit_1797301596665.jpg',
  productBodyRitual: '/src/assets/images/product_body_ritual_1797301598562.jpg',
} as const;

export const BRAND_IDENTITY = {
  name: 'AFROPINAS',
  tagline: 'BARBERSHOP · FASHION · WELLNESS · PHOTOGRAPHY',
  officialLogoSrc: BRAND_IMAGES.officialLogo,
  officialLogoAlt:
    'Official AFROPINAS gold emblem featuring camera, feminine and masculine silhouettes, scissors, and Barbershop, Fashion, Wellness, Photography tagline',
  contact: {
    phone: '+63 947 928 5946',
    phoneHref: 'tel:+639479285946',
    whatsapp: '+63 956 127 0625',
    whatsappHref: 'https://wa.me/639561270625',
    email: 'afropinas@gmail.com',
    emailHref: 'mailto:afropinas@gmail.com',
  },
} as const;

export const TRUST_PILLARS = [
  {
    id: 'products',
    iconKey: 'gem' as const,
    topLabel: 'PREMIUM',
    bottomLabel: 'QUALITY PRODUCTS',
  },
  {
    id: 'stylists',
    iconKey: 'scissors' as const,
    topLabel: 'EXPERT',
    bottomLabel: 'PROFESSIONALS',
  },
  {
    id: 'hygiene',
    iconKey: 'shield' as const,
    topLabel: 'HYGIENE',
    bottomLabel: '& SAFETY',
  },
  {
    id: 'craft',
    iconKey: 'sparkles' as const,
    topLabel: 'AFRICAN &',
    bottomLabel: 'FILIPINO CRAFT',
  },
  {
    id: 'clients',
    iconKey: 'heart' as const,
    topLabel: '1000+',
    bottomLabel: 'HAPPY CLIENTS',
  },
] as const;

export const SERVICE_SHOWCASE_CARDS: ServiceShowcaseCard[] = [
  {
    id: 'hair-styling',
    shortTitleTop: 'HAIR CARE',
    shortTitleBottom: '& STYLING',
    iconKey: 'hair',
    imageSrc: BRAND_IMAGES.hairColor,
    imageAlt: 'Hair coloring, glossing, and restorative salon care at AFROPINAS',
    serviceTitle: 'Hair Color & Treatments',
  },
  {
    id: 'african-braids',
    shortTitleTop: 'AFRICAN',
    shortTitleBottom: 'HAIRSTYLES',
    iconKey: 'braids',
    imageSrc: BRAND_IMAGES.braids,
    imageAlt: 'Intricate neat knotless braids styled at AFROPINAS',
    serviceTitle: 'African Hairstyles',
  },
  {
    id: 'makeup-beauty',
    shortTitleTop: 'MAKEUP',
    shortTitleBottom: '& BEAUTY',
    iconKey: 'studio',
    imageSrc: BRAND_IMAGES.makeup,
    imageAlt: 'Editorial luxury makeup and complexion artistry at AFROPINAS',
    serviceTitle: 'Makeup & Beauty',
  },
  {
    id: 'nail-art',
    shortTitleTop: 'NAIL ART',
    shortTitleBottom: '& EXTENSIONS',
    iconKey: 'nails',
    imageSrc: BRAND_IMAGES.nails,
    imageAlt: 'Sculpted burgundy and champagne-gold chrome nails',
    serviceTitle: 'Nails',
  },
  {
    id: 'body-spa',
    shortTitleTop: 'BODY SPA',
    shortTitleBottom: '& FACIALS',
    iconKey: 'spa',
    imageSrc: BRAND_IMAGES.bodyMassage,
    imageAlt: 'Candlelit restorative spa massage and botanical body scrub',
    serviceTitle: 'Body Scrub & Massage',
  },
  {
    id: 'barber-studio',
    shortTitleTop: 'BARBER &',
    shortTitleBottom: 'PHOTO STUDIO',
    iconKey: 'barber',
    imageSrc: BRAND_IMAGES.barber,
    imageAlt: 'Precision fades and studio grooming at AFROPINAS Barbershop',
    serviceTitle: 'Haircuts & Hairstyling',
  },
];

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    number: '01',
    title: 'Haircuts & Hairstyling',
    category: 'Hair & Barber',
    subtitle: 'Tailored precision cuts, fades, beard sculpting, and signature blowouts',
    highlights: ['Executive Fades & Taper Cuts', 'Beard Line-Ups & Hot Towel', 'Bespoke Styling'],
  },
  {
    number: '02',
    title: 'African Hairstyles',
    category: 'Hair & Barber',
    subtitle: 'Protective artistry honoring texture, symmetry, and long-wear comfort',
    highlights: ['Knotless & Box Braids', 'Cornrows & Stitch Braids', 'Locs & Hair Extensions'],
  },
  {
    number: '03',
    title: 'Hair Color & Treatments',
    category: 'Hair & Barber',
    subtitle: 'Rich dimensional toning paired with restorative moisture rituals',
    highlights: ['Custom Color & Glossing', 'Deep Protein & Hydration Masks', 'Scalp Therapy'],
  },
  {
    number: '04',
    title: 'Nails',
    category: 'Beauty & Nails',
    subtitle: 'Sculpted extensions, mirror-finish gel color, and clean cuticle care',
    highlights: ['Gel Extensions & Nail Art', 'Luxury Manicure & Pedicure', 'Velvet & Chrome Finishes'],
  },
  {
    number: '05',
    title: 'Makeup & Beauty',
    category: 'Beauty & Nails',
    subtitle: 'Radiant complexion artistry crafted across every skin tone and undertone',
    highlights: ['Editorial & Event Glam', 'Bridal Complexion Artistry', 'Lash & Brow Definition'],
  },
  {
    number: '06',
    title: 'Body Scrub & Massage',
    category: 'Wellness & Studio',
    subtitle: 'Restorative spa rituals for circulation, relaxation, and luminous skin',
    highlights: ['Aromatherapy Full-Body Massage', 'Botanical Exfoliating Scrubs', 'Tension Release'],
  },
  {
    number: '07',
    title: 'Facial Treatment',
    category: 'Wellness & Studio',
    subtitle: 'Targeted dermal care for clarity, hydration, and balanced radiance',
    highlights: ['Deep Pore Cleansing', 'Brightening & Hydration Rituals', 'Soothing Aftercare'],
  },
  {
    number: '08',
    title: 'Photography & Studio',
    category: 'Wellness & Studio',
    subtitle: 'In-house editorial portrait sessions immediately following your styling',
    highlights: ['Beauty & Fashion Portraits', 'Studio Lighting Direction', 'Lookbook Sessions'],
  },
];

export const BRANCH_LOCATIONS: BranchLocation[] = [
  {
    id: 'pasig',
    city: 'Pasig City',
    name: 'AFROPINAS Flagship Lounge',
    address: 'ACM Building, Ground Floor, De Castro, Pasig',
    specialty: 'Full Salon, African Hairstyles, Nails, Makeup, Spa & Photography Studio',
    availabilityNote: 'Appointments & Walk-In Inquiries',
  },
  {
    id: 'taguig',
    city: 'Taguig City',
    name: 'AFROPINAS Barbershop',
    address: 'Lakeview Building, Taguig',
    specialty: 'Precision Fades, Beard Grooming, Braids & Men’s Styling',
    availabilityNote: 'Appointments & Walk-In Inquiries',
  },
];

export const STUDIO_METRICS = [
  { id: 'clients', value: '1000+', label: 'Happy Clients', iconKey: 'users' as const },
  { id: 'disciplines', value: '8', label: 'House Disciplines', iconKey: 'award' as const },
  { id: 'pillars', value: '4', label: 'Lifestyle Pillars', iconKey: 'sparkles' as const },
  { id: 'branches', value: '2', label: 'Metro Studios', iconKey: 'map' as const },
  { id: 'satisfaction', value: '100%', label: 'Tailored Care', iconKey: 'heart' as const },
] as const;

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
    number: '01',
    id: 'haircuts-hairstyling',
    title: 'Haircuts & Hairstyling',
    category: 'Hair & Barber',
    eyebrow: 'Precision Barbering & Salon Cuts',
    description:
      'Tailored cuts, crisp skin fades, beard sculpting, and polished blowouts calibrated to your hair texture, crown geometry, and daily styling rhythm.',
    craftFocus: [
      'Executive skin fades, tapers, and razor line-ups',
      'Beard shaping, detailing, and hot-towel grooming',
      'Layered women’s cuts, silk presses, and signature blowouts',
    ],
    branchNote: 'Pasig Lounge & Taguig Barbershop',
    imageSrc: BRAND_IMAGES.barber,
    imageAlt: 'Tailored fade and beard grooming at AFROPINAS Barbershop',
  },
  {
    number: '02',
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
    ],
    branchNote: 'Pasig Lounge & Taguig Barbershop',
    imageSrc: BRAND_IMAGES.braids,
    imageAlt: 'Master stylist parting and braiding neat knotless braids at AFROPINAS',
  },
  {
    number: '03',
    id: 'hair-color-treatments',
    title: 'Hair Color & Treatments',
    category: 'Hair & Barber',
    eyebrow: 'Dimensional Tone & Restorative Care',
    description:
      'Custom color formulation paired with deep conditioning and scalp-balancing rituals designed to preserve luster, elasticity, and strength across textured and straight hair.',
    craftFocus: [
      'Rich tonal coloring, glossing, and dimensional highlights',
      'Deep protein reconstruction and moisture infusion masks',
      'Soothing scalp detoxification and curl-defining therapy',
    ],
    branchNote: 'Pasig Flagship Lounge',
    imageSrc: BRAND_IMAGES.hairColor,
    imageAlt: 'Stylist applying warm honey-bronze color gloss and treatment at AFROPINAS',
  },
  {
    number: '04',
    id: 'nails',
    title: 'Nails',
    category: 'Beauty & Nails',
    eyebrow: 'Sculpted Extensions & Gel Artistry',
    description:
      'Meticulous cuticle care, structural nail enhancements, and high-gloss finishes spanning timeless neutrals, deep velvet tones, and champagne-gold chrome details.',
    craftFocus: [
      'Soft-gel extensions, acrylic sculpting, and natural overlays',
      'Custom nail artistry, velvet cat-eye, and chrome accents',
      'Restorative spa manicure and pedicure grooming',
    ],
    branchNote: 'Pasig Flagship Lounge',
    imageSrc: BRAND_IMAGES.nails,
    imageAlt: 'Sculpted burgundy and champagne-gold almond nails at AFROPINAS',
  },
  {
    number: '05',
    id: 'makeup-beauty',
    title: 'Makeup & Beauty',
    category: 'Beauty & Nails',
    eyebrow: 'Complexion Artistry & Event Glam',
    description:
      'Editorial, bridal, and evening makeup artistry tailored to celebrate every skin tone and undertone with luminous, camera-ready balance.',
    craftFocus: [
      'Soft-matte and radiant complexion matching across all tones',
      'Bridal, red-carpet, and editorial beauty transformations',
      'Precision brow sculpting and custom lash placement',
    ],
    branchNote: 'Pasig Flagship Lounge',
    imageSrc: BRAND_IMAGES.makeup,
    imageAlt: 'Editorial luxury makeup artistry featuring golden shimmer and sculpted glow',
  },
  {
    number: '06',
    id: 'body-scrub-massage',
    title: 'Body Scrub & Massage',
    category: 'Wellness & Studio',
    eyebrow: 'Botanical Exfoliation & Bodywork',
    description:
      'Unhurried spa rituals combining aromatic botanical exfoliation with soothing full-body massage techniques to ease tension and leave skin supple.',
    craftFocus: [
      'Full-body relaxation and targeted deep-tissue bodywork',
      'Botanical exfoliating body scrubs for renewed radiance',
      'Warm aromatic oil rituals in tranquil treatment suites',
    ],
    branchNote: 'Pasig Flagship Lounge',
    imageSrc: BRAND_IMAGES.bodyMassage,
    imageAlt: 'Candlelit aromatherapy back massage and botanical body scrub ritual',
  },
  {
    number: '07',
    id: 'facial-treatment',
    title: 'Facial Treatment',
    category: 'Wellness & Studio',
    eyebrow: 'Dermal Clarity & Hydration Rituals',
    description:
      'Customized facial therapies focused on gentle purification, barrier nourishment, and calm lymphatic sculpting for balanced, refreshed skin.',
    craftFocus: [
      'Deep pore cleansing and gentle exfoliating resurfacing',
      'Calming hydration masks and barrier-restoring serums',
      'Relaxing facial massage to support natural luminosity',
    ],
    branchNote: 'Pasig Flagship Lounge',
    imageSrc: BRAND_IMAGES.spa,
    imageAlt: 'Calm candlelit facial treatment ritual at AFROPINAS wellness lounge',
  },
  {
    number: '08',
    id: 'photography-studio',
    title: 'Photography & Studio',
    category: 'Wellness & Studio',
    eyebrow: 'In-House Editorial Portrait Sessions',
    description:
      'Step directly from the styling chair into our dedicated lighting studio for high-contrast beauty portraits, personal branding sessions, and fashion lookbooks.',
    craftFocus: [
      'Beauty, fashion, and lifestyle portrait sessions',
      'Guided posing and sculpted champagne-gold studio lighting',
      'Seamless post-styling shoots for events and milestones',
    ],
    branchNote: 'Pasig Flagship Lounge',
    imageSrc: BRAND_IMAGES.photoStudio,
    imageAlt: 'AFROPINAS in-house photography studio with warm studio lighting',
  },
];

export const BEAUTY_PRODUCTS: ProductItem[] = [
  {
    id: 'revitalize-hair-serum',
    name: 'Hair & Scalp Conditioning Elixir',
    category: 'Hair & Scalp',
    subtitle: 'Salon Hair Serum & Deep Moisture Mask',
    description:
      'Salon-curated hair elixir and moisture treatment mask designed to keep textured and styled hair soft, manageable, and conditioned between appointments.',
    keyNotes: ['Scalp Care', 'Daily Moisture', 'Natural & Styled Hair'],
    branchAvailability: 'Pasig & Taguig Inquiries',
    imageSrc: BRAND_IMAGES.productHairElixir,
    imageAlt: 'Matte-black and champagne-gold hair serum dropper and moisture mask jar',
  },
  {
    id: 'braid-sheen-edge-kit',
    name: 'Braid Sheen Mist & Edge Control',
    category: 'Braids & Styling',
    subtitle: 'Protective Style Care & Satin Hair Wrap',
    description:
      'Lightweight edge styling pomade paired with a finishing braid mist and satin wrap to support neat protective hairstyles at home.',
    keyNotes: ['Edge Styling', 'Protective Care', 'Satin Wrap Set'],
    branchAvailability: 'Pasig & Taguig Inquiries',
    imageSrc: BRAND_IMAGES.productBraidCare,
    imageAlt: 'Braid sheen spray, edge control jar, and black satin wrap on dark marble',
  },
  {
    id: 'gentleman-beard-ritual',
    name: 'Signature Beard Oil & Sculpting Balm',
    category: 'Beard & Grooming',
    subtitle: 'Conditioning Oil, Balm & Grooming Brush',
    description:
      'Barbershop grooming trio featuring beard conditioning oil, sculpting balm, and a firm bristle brush for neat daily beard maintenance.',
    keyNotes: ['Beard Conditioning', 'Clean Shaping', 'Daily Grooming'],
    branchAvailability: 'Taguig & Pasig Inquiries',
    imageSrc: BRAND_IMAGES.productBeardKit,
    imageAlt: 'Matte-black and gold beard oil bottle, sculpting balm tin, and wooden grooming brush',
  },
  {
    id: 'botanical-body-scrub-serum',
    name: 'Body Scrub & Facial Glow Ritual',
    category: 'Skin & Body',
    subtitle: 'Exfoliating Body Scrub, Facial Serum & Body Butter',
    description:
      'At-home spa care set inspired by AFROPINAS body scrub and facial sessions, combining gentle exfoliation with rich skin hydration.',
    keyNotes: ['Body Exfoliation', 'Facial Care', 'Rich Hydration'],
    branchAvailability: 'Pasig Lounge Inquiries',
    imageSrc: BRAND_IMAGES.productBodyRitual,
    imageAlt: 'Black and gold exfoliating body scrub jar, facial serum, and whipped body butter',
  },
  {
    id: 'color-lock-gloss-care',
    name: 'Color-Care Gloss & Silk Mist',
    category: 'Hair & Scalp',
    subtitle: 'Post-Color Conditioning & Styling Care',
    description:
      'Designed to complement salon coloring and blowout sessions, helping maintain smooth texture and polished shine in daily styling.',
    keyNotes: ['Color Care', 'Smooth Finish', 'Salon Styling Support'],
    branchAvailability: 'Pasig Lounge Inquiries',
    imageSrc: BRAND_IMAGES.hairColor,
    imageAlt: 'Salon color gloss treatment and protective care ritual',
  },
  {
    id: 'cuticle-velvet-nail-care',
    name: 'Cuticle & Hand Conditioning Elixir',
    category: 'Skin & Body',
    subtitle: 'Cuticle Nourishment & Nail Care Routine',
    description:
      'Lightweight conditioning oil and hand care treatment crafted to support neat cuticles and polished manicure or nail extension upkeep.',
    keyNotes: ['Cuticle Care', 'Manicure Upkeep', 'Smooth Finish'],
    branchAvailability: 'Pasig Lounge Inquiries',
    imageSrc: BRAND_IMAGES.nails,
    imageAlt: 'Glossy manicured almond nails cared for with cuticle conditioning elixir',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gallery-waves',
    title: 'Voluminous Salon Blowout',
    category: 'Hair & Braids',
    caption: 'Luminous waves and warm champagne highlights styled at our Pasig flagship lounge.',
    serviceTitle: 'Haircuts & Hairstyling',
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
    serviceTitle: 'African Hairstyles',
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
    serviceTitle: 'Hair Color & Treatments',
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
    serviceTitle: 'Haircuts & Hairstyling',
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
    serviceTitle: 'Makeup & Beauty',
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
    serviceTitle: 'Nails',
    branchId: 'pasig',
    imageSrc: BRAND_IMAGES.nails,
    imageAlt: 'Sculpted burgundy and champagne-gold almond nails',
  },
  {
    id: 'gallery-massage',
    title: 'Candlelit Body Scrub & Massage',
    category: 'Wellness & Studio',
    caption: 'Unhurried botanical exfoliation and restorative bodywork in serene suites.',
    serviceTitle: 'Body Scrub & Massage',
    branchId: 'pasig',
    imageSrc: BRAND_IMAGES.bodyMassage,
    imageAlt: 'Candlelit restorative massage and botanical body scrub session',
  },
  {
    id: 'gallery-facial',
    title: 'Purifying Facial Ritual',
    category: 'Wellness & Studio',
    caption: 'Gentle dermal cleansing and hydration therapy for calm, balanced radiance.',
    serviceTitle: 'Facial Treatment',
    branchId: 'pasig',
    imageSrc: BRAND_IMAGES.spa,
    imageAlt: 'Serene candlelit facial treatment session at AFROPINAS',
  },
  {
    id: 'gallery-studio',
    title: 'In-House Photography Studio',
    category: 'Wellness & Studio',
    caption: 'Sculpted studio lighting and portrait direction immediately following styling.',
    serviceTitle: 'Photography & Studio',
    branchId: 'pasig',
    imageSrc: BRAND_IMAGES.photoStudio,
    imageAlt: 'AFROPINAS photography studio portrait session',
  },
  {
    id: 'gallery-lounge',
    title: 'Pasig Flagship Sanctuary',
    category: 'Wellness & Studio',
    caption: 'Arched backlit mirrors and obsidian marble finishes inside our De Castro lounge.',
    serviceTitle: 'Haircuts & Hairstyling',
    branchId: 'pasig',
    imageSrc: BRAND_IMAGES.interior,
    imageAlt: 'AFROPINAS luxury black-and-gold salon interior',
  },
];
