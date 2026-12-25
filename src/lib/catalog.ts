import { BEAUTY_PRODUCTS, type ProductItem } from '../data/brand';
import promoPhotoNames from '../data/promoPhotos.json';
import { englishItems, getContentVersion } from '../data/siteContent';
import { plainText, slugify } from './slug';

// The products of the shop, sorted by department, type and brand. Addresses are
// built from the English names, so that a shared link works in both languages.

export interface ShopProduct extends ProductItem {
  brandName: string;
  brandSlug: string;
  categorySlug: string;
  typeSlug: string;
  /** Null when the price is empty or is not a single amount. */
  priceValue: number | null;
  /** Former price, only when it is higher than the current one. */
  oldPriceValue: number | null;
  url: string;
  searchText: string;
}

export interface ShopGroup {
  name: string;
  slug: string;
  count: number;
}

export interface ShopCategory extends ShopGroup {
  types: ShopGroup[];
  products: ShopProduct[];
  /** Illustrates the department: its first featured product, else the first good photo. */
  cover: ShopProduct;
}

export interface Catalog {
  products: ShopProduct[];
  byId: Map<string, ShopProduct>;
  categories: ShopCategory[];
  brands: ShopGroup[];
}

/** "₱1,250.50" gives 1250.5. A range or a text such as "On request" gives null. */
export function parsePrice(price: string | undefined): number | null {
  const amounts = (price ?? '').match(/\d[\d,]*(?:\.\d+)?/g);
  if (amounts?.length !== 1) return null;
  const value = Number(amounts[0].replace(/,/g, ''));
  return Number.isFinite(value) && value > 0 ? value : null;
}

export function formatPrice(value: number): string {
  const cents = Math.round(value * 100) % 100 !== 0;
  return `₱${value.toLocaleString('en-PH', {
    minimumFractionDigits: cents ? 2 : 0,
    maximumFractionDigits: 2,
  })}`;
}

/** Percentage off, or 0 when the product has no former price. */
export function discountOf(product: ShopProduct): number {
  if (product.priceValue === null || product.oldPriceValue === null) return 0;
  return Math.round((1 - product.priceValue / product.oldPriceValue) * 100);
}

const promoPhotos = new Set(promoPhotoNames);

/** A real photo without another shop's sale banner, fit for the front of the shop. */
export function hasCleanPhoto(product: ProductItem): boolean {
  return hasPhoto(product) && !promoPhotos.has(/\/([^/]+)\.webp$/.exec(product.imageSrc)?.[1] ?? '');
}

export function hasPhoto(product: ProductItem): boolean {
  return product.imageSrc !== '' && !product.imageSrc.endsWith('.svg');
}

/** The brand typed in the admin area, else the first key point when the name starts with it. */
function brandOf(item: ProductItem): string {
  if (item.brand?.trim()) return item.brand.trim();
  const first = item.keyNotes[0]?.trim() ?? '';
  const key = slugify(first).replace(/-/g, '');
  return key && slugify(item.name).replace(/-/g, '').startsWith(key) ? first : '';
}

function countBy(products: ShopProduct[], slugOf: (p: ShopProduct) => string, nameOf: (p: ShopProduct) => string): ShopGroup[] {
  const groups = new Map<string, ShopGroup>();
  for (const product of products) {
    const slug = slugOf(product);
    if (!slug) continue;
    const group = groups.get(slug);
    if (group) group.count += 1;
    else groups.set(slug, { slug, name: nameOf(product), count: 1 });
  }
  return [...groups.values()].sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}

function buildCatalog(): Catalog {
  const english = new Map(englishItems('products').map((item) => [String(item.id), item]));
  const products = BEAUTY_PRODUCTS.map((item): ShopProduct => {
    const original = english.get(item.id) as unknown as ProductItem | undefined;
    const category = original?.category || item.category;
    const type = original?.subtitle || item.subtitle;
    const brandName = brandOf(item);
    const priceValue = parsePrice(item.price);
    const oldPrice = parsePrice(item.oldPrice);
    return {
      ...item,
      brandName,
      brandSlug: slugify(brandName),
      categorySlug: slugify(category),
      typeSlug: slugify(type),
      priceValue,
      oldPriceValue: priceValue !== null && oldPrice !== null && oldPrice > priceValue ? oldPrice : null,
      url: `/shop/p/${encodeURIComponent(item.id)}/${slugify(original?.name || item.name)}`,
      searchText: plainText(
        [item.name, original?.name, brandName, item.category, category, item.subtitle, type, ...item.keyNotes].join(' '),
      ),
    };
  });

  const categories = countBy(products, (p) => p.categorySlug, (p) => p.category).map((group): ShopCategory => {
    const own = products.filter((p) => p.categorySlug === group.slug);
    return {
      ...group,
      products: own,
      // A type with a single product, such as the details of a wig, is not worth a page.
      types: countBy(own, (p) => p.typeSlug, (p) => p.subtitle).filter((type) => type.count > 1),
      cover: own.find((p) => p.featured && hasPhoto(p)) ?? own.find(hasCleanPhoto) ?? own[0],
    };
  });

  return {
    products,
    byId: new Map(products.map((p) => [p.id, p])),
    categories,
    brands: countBy(products, (p) => p.brandSlug, (p) => p.brandName),
  };
}

let built: { version: number; catalog: Catalog } | null = null;

/** The current catalog, built again only when the content or the language changed. */
export function getCatalog(): Catalog {
  const version = getContentVersion();
  if (built?.version !== version) built = { version, catalog: buildCatalog() };
  return built.catalog;
}

/** Products that contain every word, those with all of them in their name first. */
export function searchProducts(products: ShopProduct[], query: string): ShopProduct[] {
  const words = plainText(query).split(/\s+/).filter(Boolean);
  if (words.length === 0) return products;
  const inName: ShopProduct[] = [];
  const elsewhere: ShopProduct[] = [];
  for (const product of products) {
    if (!words.every((word) => product.searchText.includes(word))) continue;
    const name = plainText(product.name);
    (words.every((word) => name.includes(word)) ? inName : elsewhere).push(product);
  }
  return [...inName, ...elsewhere];
}

/** Products of the same type, the closest prices first. */
export function similarProducts(product: ShopProduct, limit: number): ShopProduct[] {
  const others = getCatalog().products.filter((p) => p.id !== product.id && p.categorySlug === product.categorySlug);
  const sameType = others.filter((p) => p.typeSlug === product.typeSlug);
  const price = product.priceValue ?? 0;
  return (sameType.length >= 4 ? sameType : others)
    .map((p) => ({ p, gap: Math.abs((p.priceValue ?? price) - price) + (hasPhoto(p) ? 0 : 1e6) }))
    .sort((a, b) => a.gap - b.gap)
    .slice(0, limit)
    .map(({ p }) => p);
}
