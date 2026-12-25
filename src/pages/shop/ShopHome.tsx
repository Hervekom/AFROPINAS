import { MapPin, MessageCircle, Share2, ShoppingBag } from 'lucide-react';
import { PageHeroBackdrop } from '../../components/brand/PageHeroBackdrop';
import { ConversionBannerSection } from '../../components/sections/ConversionBannerSection';
import { ProductImage, ProductRow } from '../../components/shop/ProductCard';
import { BRANCH_LOCATIONS } from '../../data/brand';
import { t } from '../../data/siteTexts';
import { getCatalog, hasCleanPhoto, type ShopProduct } from '../../lib/catalog';
import { tr } from '../../lib/i18n';
import { recentlyViewed } from '../../lib/shopLists';
import { SiteLink } from '../../lib/shopRouter';

const ROW_SIZE = 12;

/** The first products with a photo, no more than two of the same brand, so that a row is varied. */
function pickVaried(products: ShopProduct[]): ShopProduct[] {
  const perBrand = new Map<string, number>();
  const picked: ShopProduct[] = [];
  for (const product of products) {
    if (picked.length === ROW_SIZE) break;
    if (!hasCleanPhoto(product) || product.soldOut) continue;
    const count = perBrand.get(product.brandSlug) ?? 0;
    if (product.brandSlug && count >= 2) continue;
    perBrand.set(product.brandSlug, count + 1);
    picked.push(product);
  }
  return picked.length >= 4 ? picked : products.slice(0, ROW_SIZE);
}

export function ShopHome({ onOpenBooking }: { onOpenBooking: () => void }) {
  const { categories, brands, products, byId } = getCatalog();
  const recent = recentlyViewed.use().flatMap((id) => byId.get(id) ?? []);
  const featured = products.filter((product) => product.featured);
  const offers = products.filter((product) => product.oldPriceValue !== null);
  const cities = BRANCH_LOCATIONS.map((branch) => branch.city.replace(/\s*City$/i, '')).join(' · ');

  return (
    <>
      <section className="relative overflow-hidden border-b border-[#D4AA56]/25">
        <PageHeroBackdrop />
        <div className="relative mx-auto max-w-6xl px-6 py-10 text-center lg:px-8 lg:py-14">
          <h1 className="font-display text-4xl leading-tight font-medium sm:text-5xl">
            <span className="text-champagne-gradient">{t('products.title')}</span>
          </h1>
          <p className="mt-2 text-sm font-medium text-[#E8C97E]">{t('products.subtitle')}</p>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#E5DDD0]">{t('products.text')}</p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-10 lg:px-8 lg:py-14">
        <section>
          <h2 className="mb-4 font-display text-2xl font-medium sm:text-3xl">{tr('Shop by department')}</h2>
          <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {categories.map((category) => (
              <li key={category.slug}>
                <SiteLink
                  href={`/shop/c/${category.slug}`}
                  className="group block h-full overflow-hidden rounded-[8px] border border-[#D4AA56]/35 bg-[#0A0806] transition-colors hover:border-[#E8C97E]"
                >
                  <span className="block overflow-hidden">
                    <ProductImage
                      product={category.cover}
                      eager
                      className="aspect-[4/3] w-full transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </span>
                  <span className="block px-4 py-3">
                    <span className="block font-display text-xl leading-tight text-[#FFFFFF]">{category.name}</span>
                    <span className="mt-0.5 block text-xs text-[#D0C8BC] tabular-nums">
                      {category.count.toLocaleString('en-PH')} {tr('products')}
                    </span>
                  </span>
                </SiteLink>
              </li>
            ))}
          </ul>
        </section>

        <ul className="mt-6 grid gap-x-6 gap-y-3 border-y border-[#D4AA56]/25 py-5 text-xs text-[#D0C8BC] sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: ShoppingBag, text: tr('Fill your bag and reserve online') },
            { icon: MapPin, text: tr('Pick up at the studio: {0}', cities) },
            { icon: MessageCircle, text: tr('Ask us about a product on WhatsApp') },
            { icon: Share2, text: tr('Share a product with your friends') },
          ].map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-center gap-3">
              <Icon className="h-5 w-5 shrink-0 text-[#D4AA56]" aria-hidden="true" />
              {text}
            </li>
          ))}
        </ul>

        <ProductRow title={tr('Our selection')} products={featured.slice(0, ROW_SIZE)} />
        <ProductRow title={tr('Offers')} products={offers.slice(0, ROW_SIZE)} href="/shop/offers" />
        {categories.map((category) => (
          <ProductRow
            key={category.slug}
            title={category.name}
            products={pickVaried(category.products)}
            href={`/shop/c/${category.slug}`}
          />
        ))}

        {brands.length > 0 ? (
          <section className="mt-12">
            <div className="mb-4 flex items-end justify-between gap-4">
              <h2 className="font-display text-2xl font-medium sm:text-3xl">{tr('Shop by brand')}</h2>
              <SiteLink href="/shop/brands" className="inline-flex min-h-10 items-center text-xs font-semibold text-[#E8C97E] hover:text-[#FFFFFF]">
                {tr('All {0} brands', brands.length)}
              </SiteLink>
            </div>
            <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
              {brands.slice(0, 18).map((brand) => (
                <li key={brand.slug}>
                  <SiteLink
                    href={`/shop/brand/${brand.slug}`}
                    className="flex min-h-14 items-center justify-center rounded-[6px] border border-[#D4AA56]/30 bg-[#0A0806] px-3 text-center font-display text-lg leading-tight text-[#FAF6EE] hover:border-[#E8C97E] hover:text-[#E8C97E]"
                  >
                    {brand.name}
                  </SiteLink>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <ProductRow title={tr('Recently viewed')} products={recent} />
      </div>
      <ConversionBannerSection onOpenBooking={onOpenBooking} />
    </>
  );
}
