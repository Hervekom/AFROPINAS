import { useEffect } from 'react';
import { Breadcrumbs } from '../../components/shop/Breadcrumbs';
import { ShopActionsProvider } from '../../components/shop/ShopActions';
import { ShopHeader } from '../../components/shop/ShopHeader';
import { getContentStatus } from '../../data/siteContent';
import { t } from '../../data/siteTexts';
import { getCatalog, searchProducts } from '../../lib/catalog';
import { tr } from '../../lib/i18n';
import { applySeo, setPageStructuredData } from '../../lib/seo';
import { useLocationParts } from '../../lib/shopRouter';
import { BagPage } from './BagPage';
import { FavoritesPage } from './FavoritesPage';
import { ListingPage } from './ListingPage';
import { NotFound } from './NotFound';
import { ProductPage } from './ProductPage';
import { ShopHome } from './ShopHome';

interface ShopPageProps {
  onReserveProduct: (productName: string, branchId?: string) => void;
  onOpenBooking: () => void;
  onOpenAccount: () => void;
}

/** Texts for Google and link previews. The product page sets its own. */
function useShopSeo(path: string, name: string) {
  useEffect(() => {
    if (path.startsWith('/shop/p/')) return;
    setPageStructuredData(null);
    applySeo({
      title: name ? `${name} | ${tr('Shop')} AFROPINAS` : t('seo.products.title') || t('seo.title'),
      description: t('seo.products.description') || t('seo.description'),
      path,
    });
  }, [path, name]);
  // The rest of the site has no page data of its own.
  useEffect(() => () => setPageStructuredData(null), []);
}

/** Says that the products are still on their way, or offers to try again. */
function CatalogStatus() {
  const status = getContentStatus();
  if (status === 'ready') return null;
  return (
    <div role="status" className="flex min-h-14 flex-wrap items-center justify-center gap-x-4 gap-y-2 border-b border-[#D4AA56]/25 bg-[#14100B] px-4 py-2 text-center text-sm text-[#E8C97E]">
      {status === 'loading' ? (
        <>
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-[#D4AA56]/30 border-t-[#E8C97E]" aria-hidden="true" />
          {tr('Loading the products…')}
        </>
      ) : (
        <>
          {tr('Some products could not be loaded.')}
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="min-h-11 cursor-pointer font-semibold underline underline-offset-4 hover:text-[#FFFFFF]"
          >
            {tr('Try again')}
          </button>
        </>
      )}
    </div>
  );
}

export function ShopPage({ onReserveProduct, onOpenBooking, onOpenAccount }: ShopPageProps) {
  const location = useLocationParts();
  // "/products" is the former address of the shop.
  const path = location.path.replace(/^\/products/, '/shop');
  const [, , section = '', first = '', second = ''] = path.split('/').map((part) => {
    try {
      return decodeURIComponent(part);
    } catch {
      return part;
    }
  });
  const catalog = getCatalog();
  const query = section === 'search' ? (location.query.get('q') ?? '').trim() : '';

  let name = '';
  let content;
  if (section === '') {
    content = <ShopHome onOpenBooking={onOpenBooking} />;
  } else if (section === 'c') {
    const category = catalog.categories.find((item) => item.slug === first);
    const type = second ? category?.types.find((item) => item.slug === second) : undefined;
    if (category && (!second || type)) {
      name = type ? `${type.name} · ${category.name}` : category.name;
      content = (
        <ListingPage
          key={path}
          title={type?.name ?? category.name}
          crumbs={type ? [{ name: category.name, href: `/shop/c/${category.slug}` }, { name: type.name }] : [{ name: category.name }]}
          products={type ? category.products.filter((product) => product.typeSlug === type.slug) : category.products}
          category={category}
          activeType={type?.slug}
        />
      );
    }
  } else if (section === 'search') {
    name = tr('Search');
    content = (
      <ListingPage
        key={`${path}?${query}`}
        title={query ? tr('Results for “{0}”', query) : tr('All products')}
        crumbs={[{ name: tr('Search') }]}
        products={searchProducts(catalog.products, query)}
      />
    );
  } else if (section === 'offers') {
    name = tr('Offers');
    content = (
      <ListingPage
        key={path}
        title={tr('Offers')}
        crumbs={[{ name: tr('Offers') }]}
        products={catalog.products.filter((product) => product.oldPriceValue !== null)}
      />
    );
  } else if (section === 'favorites') {
    name = tr('My favorites');
    content = <FavoritesPage />;
  } else if (section === 'bag') {
    name = tr('My bag');
    content = <BagPage onOpenAccount={onOpenAccount} />;
  } else if (section === 'p' && first) {
    content = <ProductPage key={first} id={first} onReserve={onReserveProduct} />;
  }
  useShopSeo(path, name);

  return (
    <ShopActionsProvider>
      <div className="bg-[#050403] text-[#FAF6EE]">
        <ShopHeader path={path} query={query} />
        <CatalogStatus />
        {content ?? (getContentStatus() !== 'ready' ? <div className="min-h-[50dvh]" /> : (
          <div className="mx-auto max-w-6xl px-4 py-6 lg:px-8">
            <Breadcrumbs items={[{ name: tr('Page not found') }]} />
            <NotFound title={tr('This page of the shop does not exist.')} />
          </div>
        ))}
      </div>
    </ShopActionsProvider>
  );
}
