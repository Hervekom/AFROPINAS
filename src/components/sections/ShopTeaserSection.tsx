import { ArrowRight, MapPin, ShoppingBag } from 'lucide-react';
import { ProductImage } from '../shop/ProductCard';
import { BRANCH_LOCATIONS } from '../../data/brand';
import { t } from '../../data/siteTexts';
import { getCatalog } from '../../lib/catalog';
import { tr } from '../../lib/i18n';
import { navigateTo, SiteLink } from '../../lib/shopRouter';
import { LuxuryButton } from '../brand/LuxuryButton';
import { SectionHeading } from '../brand/SectionHeading';

/**
 * Shows visitors of the home page, right under the first section, that the
 * salon also has a shop: its departments with a photo, and a link to the shop.
 */
export function ShopTeaserSection() {
  const { categories, products } = getCatalog();
  if (products.length === 0) return null;
  // Four departments fill one row on a computer.
  const departments = categories.filter((category) => category.cover).slice(0, 4);
  const cities = BRANCH_LOCATIONS.map((branch) => branch.city.replace(/\s*City$/i, '')).join(' · ');

  return (
    <section id="shop" className="border-b border-[#D4AA56]/20 bg-[#0A0806] py-14 sm:py-18">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={tr('Our shop')}
          title={tr('Beauty products to take home')}
          description={t('products.subtitle')}
          align="center"
        />
        <p className="mx-auto mt-3 flex max-w-2xl flex-wrap items-center justify-center gap-x-5 gap-y-1.5 text-xs text-[#D0C8BC]">
          <span className="inline-flex items-center gap-2">
            <ShoppingBag className="h-4 w-4 shrink-0 text-[#D4AA56]" aria-hidden="true" />
            {tr('{0} products to reserve online', products.length)}
          </span>
          <span className="inline-flex items-center gap-2">
            <MapPin className="h-4 w-4 shrink-0 text-[#D4AA56]" aria-hidden="true" />
            {tr(t('booking.delivery.label') ? 'Pickup in {0}, or delivery' : 'Pick up at the studio: {0}', cities)}
          </span>
        </p>

        <ul className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-4 lg:grid-cols-4">
          {departments.map((category) => (
            <li key={category.slug}>
              <SiteLink
                href={`/shop/c/${category.slug}`}
                className="group block h-full overflow-hidden rounded-[8px] border border-[#D4AA56]/35 bg-[#050403] transition-colors hover:border-[#E8C97E]"
              >
                <span className="block overflow-hidden">
                  <ProductImage
                    product={category.cover}
                    className="aspect-[4/3] w-full transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </span>
                <span className="block px-3 py-3 sm:px-4">
                  <span className="block font-display text-lg leading-tight text-[#FFFFFF] sm:text-xl">
                    {category.name}
                  </span>
                  <span className="mt-1 flex items-center gap-1.5 text-xs font-semibold text-[#E8C97E]">
                    {tr('{0} products', category.count)}
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </span>
              </SiteLink>
            </li>
          ))}
        </ul>

        <div className="mt-9 flex justify-center">
          <LuxuryButton variant="primary" size="lg" onClick={() => navigateTo('/shop')}>
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            {tr('Visit the shop')}
          </LuxuryButton>
        </div>
      </div>
    </section>
  );
}
