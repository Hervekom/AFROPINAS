import { BRANCH_LOCATIONS, BRAND_IDENTITY } from '../data/brand';
import { CONTACT, t, type SiteTextKey } from '../data/siteTexts';
import type { ShopProduct } from './catalog';
import { schemaOpeningHours } from './hours';

const SITE_URL = 'https://afropinas.vercel.app';

type Page = 'home' | 'about' | 'services' | 'products' | 'gallery' | 'contact';

const PATHS: Record<Page, string> = {
  home: '/',
  about: '/about',
  services: '/services',
  products: '/shop',
  gallery: '/gallery',
  contact: '/contact',
};

function setMeta(selector: string, attribute: string, value: string, create: () => HTMLElement): void {
  let element = document.head.querySelector<HTMLElement>(selector);
  if (!element) {
    element = create();
    document.head.appendChild(element);
  }
  element.setAttribute(attribute, value);
}

/** Title, description and address of the page, as Google and link previews show them. */
export function applyPageSeo(page: Page): void {
  const title = page === 'home' ? t('seo.title') : t(`seo.${page}.title` as SiteTextKey) || t('seo.title');
  const description =
    page === 'home' ? t('seo.description') : t(`seo.${page}.description` as SiteTextKey) || t('seo.description');
  applySeo({ title, description, path: PATHS[page] });
}

export interface PageSeo {
  title: string;
  description: string;
  path: string;
  /** Address of the picture shown when the page is shared. */
  image?: string;
}

/** Same, for pages such as a product, whose texts come from the catalog. */
export function applySeo({ title, description, path, image = '/og-image.jpg' }: PageSeo): void {
  const url = `${SITE_URL}${path}`;

  document.title = title;
  setMeta('meta[name="description"]', 'content', description, () => {
    const meta = document.createElement('meta');
    meta.setAttribute('name', 'description');
    return meta;
  });
  setMeta('link[rel="canonical"]', 'href', url, () => {
    const link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    return link;
  });
  for (const [property, value] of [
    ['og:title', title],
    ['og:description', description],
    ['og:url', url],
    ['og:image', new URL(image, SITE_URL).href],
  ]) {
    setMeta(`meta[property="${property}"]`, 'content', value, () => {
      const meta = document.createElement('meta');
      meta.setAttribute('property', property);
      return meta;
    });
  }
}

/** Structured data of the page on screen. Null removes it. */
export function setPageStructuredData(data: object | null): void {
  const id = 'afropinas-page-data';
  document.getElementById(id)?.remove();
  if (!data) return;
  const script = document.createElement('script');
  script.id = id;
  script.type = 'application/ld+json';
  script.textContent = JSON.stringify(data);
  document.head.appendChild(script);
}

/** Describes a product to Google: price, brand and picture. */
export function productStructuredData(product: ShopProduct): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    image: new URL(product.imageSrc, SITE_URL).href,
    sku: product.id,
    category: product.category,
    ...(product.brandName ? { brand: { '@type': 'Brand', name: product.brandName } } : {}),
    ...(product.priceValue !== null
      ? {
          offers: {
            '@type': 'Offer',
            url: `${SITE_URL}${product.url}`,
            price: product.priceValue,
            priceCurrency: 'PHP',
            ...(product.soldOut ? { availability: 'https://schema.org/OutOfStock' } : {}),
          },
        }
      : {}),
  };
}

/**
 * Describes each studio to Google (address, phone, hours), so that the site can
 * be linked to its Google Maps listing. Built from what is saved in the admin area.
 */
export function applyStructuredData(): void {
  const businesses = BRANCH_LOCATIONS.map((branch) => {
    const openingHours = schemaOpeningHours(branch.hours ?? []);
    const isBarbershop = /barber/i.test(`${branch.name} ${branch.specialty}`);
    return {
      '@type': isBarbershop ? 'BarberShop' : 'HairSalon',
      '@id': `${SITE_URL}/#${branch.id}`,
      name: branch.name,
      url: `${SITE_URL}/`,
      image: `${SITE_URL}/og-image.jpg`,
      logo: `${SITE_URL}/favicon-192.png`,
      telephone: CONTACT.phone,
      email: CONTACT.email,
      description: branch.specialty,
      address: {
        '@type': 'PostalAddress',
        streetAddress: branch.address,
        addressLocality: branch.city.replace(/\s*City$/i, ''),
        addressRegion: 'Metro Manila',
        addressCountry: 'PH',
      },
      parentOrganization: { '@id': `${SITE_URL}/#organization` },
      ...(openingHours.length ? { openingHoursSpecification: openingHours } : {}),
    };
  });

  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: BRAND_IDENTITY.name,
        url: `${SITE_URL}/`,
        logo: `${SITE_URL}/favicon-192.png`,
        telephone: CONTACT.phone,
        email: CONTACT.email,
      },
      ...businesses,
    ],
  };

  let script = document.getElementById('afropinas-structured-data');
  if (!script) {
    script = document.createElement('script');
    script.id = 'afropinas-structured-data';
    script.setAttribute('type', 'application/ld+json');
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(data);
}
