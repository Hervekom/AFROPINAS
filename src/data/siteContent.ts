import type { SupabaseClient } from '@supabase/supabase-js';
import { supabase } from '../lib/supabase';
import {
  BEAUTY_PRODUCTS,
  BRANCH_LOCATIONS,
  CLIENT_TESTIMONIALS,
  DETAILED_SERVICE_CATALOG,
  GALLERY_ITEMS,
  SERVICE_SHOWCASE_CARDS,
  STUDIO_METRICS,
  TEAM_MEMBERS,
  TRUST_PILLARS,
  type BranchLocation,
  type ClientTestimonial,
  type DetailedServiceItem,
  type GalleryItem,
  type ProductItem,
  type ServiceShowcaseCard,
  type StudioMetric,
  type TeamMember,
  type TrustPillar,
} from './brand';
import { preferWebp } from '../lib/images';
import { applySiteTexts } from './siteTexts';

export interface CollectionItems {
  products: ProductItem;
  services: DetailedServiceItem;
  gallery: GalleryItem;
  testimonials: ClientTestimonial;
  branches: BranchLocation;
  showcase: ServiceShowcaseCard;
  trust: TrustPillar;
  metrics: StudioMetric;
  team: TeamMember;
}

export type CollectionName = keyof CollectionItems;

/** Lists shown by the website. Their content is replaced at start-up. */
export const COLLECTIONS: { [K in CollectionName]: CollectionItems[K][] } = {
  products: BEAUTY_PRODUCTS,
  services: DETAILED_SERVICE_CATALOG,
  gallery: GALLERY_ITEMS,
  testimonials: CLIENT_TESTIMONIALS,
  branches: BRANCH_LOCATIONS,
  showcase: SERVICE_SHOWCASE_CARDS,
  trust: TRUST_PILLARS,
  metrics: STUDIO_METRICS,
  team: TEAM_MEMBERS,
};

/** The booking forms need at least one entry in these lists. */
export const REQUIRED_COLLECTIONS: readonly CollectionName[] = ['services', 'branches'];

/** Empty entries. They also fill in any field missing from a stored entry. */
export const BLANK_ITEMS: { [K in CollectionName]: Omit<CollectionItems[K], 'id'> } = {
  products: {
    name: '',
    category: '',
    price: '',
    subtitle: '',
    description: '',
    keyNotes: [],
    branchAvailability: '',
    branchId: '',
    imageSrc: '',
    imageAlt: '',
  },
  services: {
    title: '',
    category: '',
    eyebrow: '',
    description: '',
    craftFocus: [],
    branchNote: '',
    branchId: '',
    imageSrc: '',
    imageAlt: '',
    isPortrait: false,
    priceFrom: '',
    duration: '',
  },
  gallery: {
    title: '',
    category: '',
    caption: '',
    serviceId: '',
    branchId: '',
    imageSrc: '',
    imageAlt: '',
    isPortrait: false,
  },
  testimonials: { quote: '', author: '', service: '', avatarSrc: '' },
  branches: { city: '', name: '', address: '', mapPlace: '', specialty: '', availabilityNote: '', hours: [] },
  showcase: {
    shortTitleTop: '',
    shortTitleBottom: '',
    iconKey: 'sparkles',
    serviceId: '',
    imageSrc: '',
    imageAlt: '',
    isPortrait: false,
  },
  trust: { topLabel: '', bottomLabel: '', iconKey: 'sparkles' },
  metrics: { value: '', label: '', iconKey: 'sparkles' },
  team: { name: '', role: '', branchId: '', bio: '', photoSrc: '' },
};

interface SiteContent {
  items: Array<{ collection: string; id: string; data: Record<string, unknown> }>;
  texts: Array<{ key: string; value: string }>;
}

const CACHE_KEY = 'afropinas_site_content_v1';
const LOAD_TIMEOUT_MS = 4000;

function readCache(): SiteContent | null {
  try {
    const raw = window.localStorage.getItem(CACHE_KEY);
    return raw ? (JSON.parse(raw) as SiteContent) : null;
  } catch {
    return null;
  }
}

function writeCache(content: SiteContent): void {
  try {
    window.localStorage.setItem(CACHE_KEY, JSON.stringify(content));
  } catch {
    // Storage can be full or disabled. The website works without this copy.
  }
}

// Built-in entries, for the fields that a stored entry does not have yet.
const DEFAULT_ITEMS = new Map(
  (Object.keys(COLLECTIONS) as CollectionName[]).flatMap((name) =>
    COLLECTIONS[name].map((item) => [`${name}/${item.id}`, item] as const),
  ),
);

function applySiteContent(content: SiteContent): void {
  for (const name of Object.keys(COLLECTIONS) as CollectionName[]) {
    const items = content.items
      .filter((row) => row.collection === name)
      .map((row) => ({ ...BLANK_ITEMS[name], ...DEFAULT_ITEMS.get(`${name}/${row.id}`), ...preferWebp(row.data), id: row.id }));
    if (items.length === 0 && REQUIRED_COLLECTIONS.includes(name)) continue;
    const target = COLLECTIONS[name] as unknown[];
    target.splice(0, target.length, ...items);
  }
  applySiteTexts(content.texts);
}

async function fetchSiteContent(client: SupabaseClient): Promise<SiteContent> {
  const signal = AbortSignal.timeout(LOAD_TIMEOUT_MS);
  const [items, texts] = await Promise.all([
    client
      .from('content_items')
      .select('collection, id, data')
      .eq('visible', true)
      .order('position')
      .order('id')
      .abortSignal(signal),
    client.from('site_texts').select('key, value').order('key').abortSignal(signal),
  ]);
  if (items.error) throw items.error;
  if (texts.error) throw texts.error;
  return { items: items.data, texts: texts.data };
}

/** Content on screen, to notice later changes. */
let shown = '';

/**
 * Loads what was saved in the admin area, before the first render. Without an
 * answer from the database, the last known content is used, then the defaults.
 */
export async function loadSiteContent(): Promise<void> {
  if (!supabase) return;
  try {
    const content = await fetchSiteContent(supabase);
    applySiteContent(content);
    writeCache(content);
    shown = JSON.stringify(content);
  } catch (error) {
    console.warn('Saved site content is unavailable:', error);
    const cached = readCache();
    if (cached) applySiteContent(cached);
  }
}

/** Looks for changes made since the page was loaded. Returns true if any was applied. */
export async function refreshSiteContent(canApply: () => boolean): Promise<boolean> {
  if (!supabase) return false;
  try {
    const content = await fetchSiteContent(supabase);
    const next = JSON.stringify(content);
    if (next === shown || !canApply()) return false;
    applySiteContent(content);
    writeCache(content);
    shown = next;
    return true;
  } catch {
    return false;
  }
}
