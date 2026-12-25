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
  VIDEO_CLIPS,
  STYLE_ITEMS,
  type BranchLocation,
  type ClientTestimonial,
  type DetailedServiceItem,
  type GalleryItem,
  type ProductItem,
  type ServiceShowcaseCard,
  type StudioMetric,
  type TeamMember,
  type TrustPillar,
  type VideoClip,
  type StyleItem,
} from './brand';
import { getLang } from '../lib/i18n';
import { preferWebp } from '../lib/images';
import { BRAND_FR } from './brandFr';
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
  videos: VideoClip;
  styles: StyleItem;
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
  videos: VIDEO_CLIPS,
  styles: STYLE_ITEMS,
};

/**
 * Fields that can be written in French in the admin area. The French version
 * of an entry is stored in its `fr` field, as in { fr: { title: '…' } }.
 */
export const TRANSLATABLE_FIELDS: { [K in CollectionName]: ReadonlyArray<keyof CollectionItems[K] & string> } = {
  products: ['name', 'category', 'subtitle', 'description', 'keyNotes', 'branchAvailability', 'imageAlt'],
  services: ['title', 'category', 'eyebrow', 'description', 'craftFocus', 'branchNote', 'duration', 'group', 'variantLabel', 'section', 'menIntro', 'womenIntro', 'imageAlt'],
  gallery: ['title', 'category', 'caption', 'imageAlt'],
  testimonials: ['quote', 'service'],
  branches: ['name', 'address', 'specialty', 'availabilityNote'],
  showcase: ['shortTitleTop', 'shortTitleBottom', 'imageAlt'],
  trust: ['topLabel', 'bottomLabel'],
  metrics: ['label'],
  team: ['role', 'bio'],
  videos: ['title'],
  styles: ['name', 'description', 'imageAlt'],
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
    oldPrice: '',
    featured: false,
    soldOut: false,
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
    group: '',
    variantLabel: '',
    section: '',
    menImageSrc: '',
    menIntro: '',
    womenImageSrc: '',
    womenIntro: '',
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
  videos: { title: '', videoSrc: '', posterSrc: '' },
  styles: { name: '', serviceId: '', audience: '', imageSrc: '', imageAlt: '', description: '' },
};

interface SiteContent {
  items: Array<{ collection: string; id: string; data: Record<string, unknown> }>;
  texts: Array<{ key: string; value: string }>;
}

const CACHE_KEY = 'afropinas_site_content_v1';
/** The first page does not wait longer than this: it then shows what is known. */
const FIRST_RENDER_MS = 4000;
/** The whole catalog can take a while on a phone. */
const LOAD_TIMEOUT_MS = 30000;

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
    // Storage can be full or disabled. The website works without this copy,
    // but an older one must not stay and hide what changed since.
    try {
      window.localStorage.removeItem(CACHE_KEY);
    } catch {
      // Nothing was stored.
    }
  }
}

// Built-in entries, for the fields that a stored entry does not have yet.
const DEFAULT_ITEMS = new Map(
  (Object.keys(COLLECTIONS) as CollectionName[]).flatMap((name) =>
    COLLECTIONS[name].map((item) => [`${name}/${item.id}`, item] as const),
  ),
);

/**
 * Built-in fields of an entry, without its id, so that the admin form shows and
 * keeps them when a stored entry does not have them yet: saving the form must
 * not blank a field that the site was showing from these defaults.
 */
export function defaultItemData(name: CollectionName, id: string): Record<string, unknown> {
  const item = DEFAULT_ITEMS.get(`${name}/${id}`) as Record<string, unknown> | undefined;
  if (!item) return {};
  const { id: _id, ...data } = item;
  void _id;
  return data;
}

// English lists, before translation: the built-in ones until content is loaded.
const englishLists = new Map<CollectionName, Array<Record<string, unknown>>>(
  (Object.keys(COLLECTIONS) as CollectionName[]).map((name) => [
    name,
    COLLECTIONS[name].map((item) => ({ ...item }) as Record<string, unknown>),
  ]),
);

function sameValue(a: unknown, b: unknown): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

function isFilled(value: unknown): boolean {
  return Array.isArray(value) ? value.some((line) => typeof line === 'string' && line.trim()) : typeof value === 'string' && value.trim() !== '';
}

/**
 * French value of a field: the one typed in the admin area, else the built-in
 * translation while the English text is still the original one, else English.
 */
export function frenchField(name: CollectionName, item: Record<string, unknown>, field: string): unknown {
  const typed = (item.fr as Record<string, unknown> | undefined)?.[field];
  if (isFilled(typed)) return typed;
  const builtIn = BRAND_FR[name]?.[String(item.id)]?.[field];
  const original = (DEFAULT_ITEMS.get(`${name}/${String(item.id)}`) as Record<string, unknown> | undefined)?.[field];
  return builtIn !== undefined && sameValue(item[field], original) ? builtIn : item[field];
}

/** English value of a field of an entry, whatever the visitor's language. */
export function englishField(name: CollectionName, id: string, field: string): unknown {
  return englishLists.get(name)?.find((item) => item.id === id)?.[field];
}

/** English entries of a list, whatever the visitor's language. */
export function englishItems(name: CollectionName): ReadonlyArray<Record<string, unknown>> {
  return englishLists.get(name) ?? [];
}

let contentVersion = 0;

/** Changes each time the lists are filled again. */
export function getContentVersion(): number {
  return contentVersion;
}

/** Fills the lists shown by the website, in the visitor's language. */
export function localizeContent(): void {
  contentVersion += 1;
  const french = getLang() === 'fr';
  for (const name of Object.keys(COLLECTIONS) as CollectionName[]) {
    const items = (englishLists.get(name) ?? []).map((item) => {
      if (!french) return item;
      const copy = { ...item };
      for (const field of TRANSLATABLE_FIELDS[name] as readonly string[]) copy[field] = frenchField(name, item, field);
      return copy;
    });
    const target = COLLECTIONS[name] as unknown[];
    target.splice(0, target.length, ...items);
  }
}

function applySiteContent(content: SiteContent): void {
  for (const name of Object.keys(COLLECTIONS) as CollectionName[]) {
    const items = content.items
      .filter((row) => row.collection === name)
      .map((row) => ({ ...BLANK_ITEMS[name], ...DEFAULT_ITEMS.get(`${name}/${row.id}`), ...preferWebp(row.data), id: row.id }));
    if (items.length === 0 && REQUIRED_COLLECTIONS.includes(name)) continue;
    englishLists.set(name, items);
  }
  applySiteTexts(content.texts);
  localizeContent();
}

/** The database returns at most 1000 rows per request: longer lists are read in pages. */
const PAGE_ROWS = 1000;

async function fetchAllItems(client: SupabaseClient, signal: AbortSignal): Promise<SiteContent['items']> {
  const all: SiteContent['items'] = [];
  for (let from = 0; ; from += PAGE_ROWS) {
    const { data, error } = await client
      .from('content_items')
      .select('collection, id, data')
      .eq('visible', true)
      .order('position')
      .order('collection')
      .order('id')
      .range(from, from + PAGE_ROWS - 1)
      .abortSignal(signal);
    if (error) throw error;
    all.push(...data);
    if (data.length < PAGE_ROWS) return all;
  }
}

/** Runs a request that stops after a delay. AbortSignal.timeout() does not exist on older phones. */
async function withTimeout<T>(run: (signal: AbortSignal) => Promise<T>): Promise<T> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), LOAD_TIMEOUT_MS);
  try {
    return await run(controller.signal);
  } finally {
    window.clearTimeout(timer);
  }
}

/** The copy served with the site: one small request, see api/site-content.ts. */
async function fetchFromSite(signal: AbortSignal): Promise<SiteContent> {
  const response = await fetch('/api/site-content', { signal });
  if (!response.ok) throw new Error(`Site content: ${response.status}`);
  const content = (await response.json()) as SiteContent;
  if (!Array.isArray(content.items) || !Array.isArray(content.texts)) throw new Error('Site content: unexpected answer');
  return content;
}

async function fetchFromDatabase(client: SupabaseClient, signal: AbortSignal): Promise<SiteContent> {
  const [items, texts] = await Promise.all([
    fetchAllItems(client, signal),
    client.from('site_texts').select('key, value').order('key').abortSignal(signal),
  ]);
  if (texts.error) throw texts.error;
  return { items, texts: texts.data };
}

async function fetchSiteContent(client: SupabaseClient): Promise<SiteContent> {
  try {
    return await withTimeout(fetchFromSite);
  } catch (error) {
    console.warn('Reading the database directly:', error);
    return withTimeout((signal) => fetchFromDatabase(client, signal));
  }
}

/** Whether the saved content is on screen, still on its way, or out of reach. */
export type ContentStatus = 'loading' | 'ready' | 'failed';
let status: ContentStatus = 'loading';

export function getContentStatus(): ContentStatus {
  return status;
}

/** Content on screen, to notice later changes. */
let shown = '';

/**
 * Loads what was saved in the admin area, before the first render. When the
 * answer is slow, the last known content is shown first, or else the defaults,
 * and `onLate` is called once the page has to be drawn again.
 */
export async function loadSiteContent(onLate: () => void): Promise<void> {
  localizeContent();
  if (!supabase) {
    // Without a database, the care products come from this file, loaded apart to keep the site light.
    const { default: careProducts } = await import('./careProducts.json');
    englishLists.set('products', [...(englishLists.get('products') ?? []), ...careProducts]);
    status = 'ready';
    localizeContent();
    return;
  }
  let late = false;
  const loading = fetchSiteContent(supabase)
    .then((content) => {
      applySiteContent(content);
      writeCache(content);
      shown = JSON.stringify(content);
      status = 'ready';
    })
    .catch((error: unknown) => {
      console.warn('Saved site content is unavailable:', error);
      status = 'failed';
    })
    .then(() => {
      if (late) onLate();
    });
  await Promise.race([loading, new Promise((resolve) => window.setTimeout(resolve, FIRST_RENDER_MS))]);
  if (getContentStatus() === 'ready') return;
  late = true;
  const cached = readCache();
  if (cached) applySiteContent(cached);
}

/**
 * Loads one product that is not in the lists, for a shared link opened on a
 * connection too slow for the whole catalog. Returns true if it was found.
 */
export async function loadMissingProduct(id: string): Promise<boolean> {
  if (!supabase) return false;
  const { data, error } = await supabase
    .from('content_items')
    .select('id, data')
    .eq('collection', 'products')
    .eq('id', id)
    .eq('visible', true)
    .maybeSingle();
  if (error || !data) return false;
  const products = englishLists.get('products') ?? [];
  if (!products.some((item) => item.id === id)) {
    englishLists.set('products', [
      ...products,
      { ...BLANK_ITEMS.products, ...DEFAULT_ITEMS.get(`products/${id}`), ...preferWebp(data.data), id },
    ]);
    localizeContent();
  }
  return true;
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
    status = 'ready';
    return true;
  } catch {
    return false;
  }
}
