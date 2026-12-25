import { Check, MapPin, Plus, Search, ShoppingBag, X, ZoomIn } from 'lucide-react';
import { useEffect, useState } from 'react';
import { LuxuryButton } from '../components/brand/LuxuryButton';
import { PageHeroBackdrop } from '../components/brand/PageHeroBackdrop';
import { ConversionBannerSection } from '../components/sections/ConversionBannerSection';
import { useClientStore } from '../context/ClientStoreContext';
import { BEAUTY_PRODUCTS, type ProductItem } from '../data/brand';
import { t } from '../data/siteTexts';
import { tr } from '../lib/i18n';

/** Products shown at first, and added by each "Show more". */
const PAGE_SIZE = 24;

/** Lower case without accents, so that a search ignores both. */
const plain = (text: string) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

interface ProductsPageProps {
  onInquireProduct: (productName: string, defaultBranchId?: string) => void;
  onOpenBooking: () => void;
  onOpenCart: () => void;
}

function ProductMediaFrame({
  src,
  alt,
  name,
  onOpen,
}: {
  src: string;
  alt: string;
  name: string;
  onOpen: () => void;
}) {
  const [hasError, setHasError] = useState(false);
  // Tall pictures (such as a wig catalogue) are shown from the top so the first models stay visible.
  const [isPortrait, setIsPortrait] = useState(false);

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#120E0A]">
      {!hasError ? (
        <button
          type="button"
          onClick={onOpen}
          aria-label={`${tr('Enlarge picture')}: ${name}`}
          className="block h-full w-full cursor-zoom-in"
        >
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            onLoad={(event) =>
              setIsPortrait(event.currentTarget.naturalHeight > event.currentTarget.naturalWidth * 1.15)
            }
            className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-105 ${
              isPortrait ? 'object-top' : 'object-center'
            }`}
          />
          <span className="pointer-events-none absolute right-3 bottom-3 z-10 inline-flex items-center gap-1 rounded-[2px] border border-[#D4AA56]/50 bg-[#050403]/80 px-2 py-1 text-[10px] font-medium tracking-[0.12em] text-[#E8C97E] uppercase">
            <ZoomIn className="h-3 w-3" aria-hidden="true" />
            {tr('View')}
          </span>
        </button>
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-[#120E0A] p-6 text-center">
          <span className="font-display text-xl text-[#E8C97E]">{name}</span>
        </div>
      )}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-[#0A0806] to-transparent"
      />
    </div>
  );
}

/** Full-size view of a product picture, so a catalogue's references can be read. */
function ProductLightbox({ product, onClose }: { product: ProductItem; onClose: () => void }) {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
      onClick={onClose}
      className="fixed inset-0 z-[80] overflow-y-auto bg-[#050403]/95 px-3 py-14 sm:px-6"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label={tr('Close')}
        className="fixed top-3 right-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AA56]/60 bg-[#0A0806] text-[#E8C97E] hover:text-[#FFFFFF] cursor-pointer"
      >
        <X className="h-5 w-5" aria-hidden="true" />
      </button>
      <figure className="mx-auto max-w-4xl" onClick={(event) => event.stopPropagation()}>
        <img
          src={product.imageSrc}
          alt={product.imageAlt}
          referrerPolicy="no-referrer"
          className="mx-auto h-auto w-full rounded-[2px] border border-[#D4AA56]/40"
        />
        <figcaption className="mt-4 text-center">
          <span className="block font-display text-2xl text-[#FFFFFF]">{product.name}</span>
          {product.subtitle ? (
            <span className="mt-1 block text-xs text-[#E8C97E]">{product.subtitle}</span>
          ) : null}
        </figcaption>
      </figure>
    </div>
  );
}

export function ProductsPage({
  onInquireProduct,
  onOpenBooking,
  onOpenCart,
}: ProductsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const categories = ['All', ...new Set(BEAUTY_PRODUCTS.map((item) => item.category))];
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);
  const [zoomedProduct, setZoomedProduct] = useState<ProductItem | null>(null);
  const { cartItems, cartCount, addToCart } = useClientStore();

  const [search, setSearch] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [shownCount, setShownCount] = useState(PAGE_SIZE);

  // Large categories are also sorted by type, such as Shampoo, read from the subtitles.
  const typeCounts = new Map<string, number>();
  for (const item of BEAUTY_PRODUCTS) {
    if (item.category === selectedCategory && item.subtitle) {
      typeCounts.set(item.subtitle, (typeCounts.get(item.subtitle) ?? 0) + 1);
    }
  }
  const types = [...typeCounts].filter(([, count]) => count > 1).sort((a, b) => b[1] - a[1]);
  const showTypes = types.length > 1;

  const words = plain(search).split(/\s+/).filter(Boolean);
  const matchingProducts = BEAUTY_PRODUCTS.filter((item) => {
    if (selectedCategory !== 'All' && item.category !== selectedCategory) return false;
    if (showTypes && selectedType && item.subtitle !== selectedType) return false;
    if (words.length === 0) return true;
    const text = plain([item.name, item.category, item.subtitle, ...item.keyNotes].join(' '));
    return words.every((word) => text.includes(word));
  });
  const visibleProducts = matchingProducts.slice(0, shownCount);

  const handleAddToBag = (product: ProductItem) => {
    addToCart(product, 1);
    setRecentlyAddedId(product.id);
    window.setTimeout(() => {
      setRecentlyAddedId((prev) => (prev === product.id ? null : prev));
    }, 1500);
  };

  return (
    <div className="bg-[#050403] text-[#FAF6EE]">
      {/* Page Hero */}
      <section className="relative overflow-hidden bg-[#050403]">
        <PageHeroBackdrop />

        <div className="relative mx-auto max-w-6xl px-6 pt-14 pb-12 text-center lg:px-8 lg:pt-20 lg:pb-16">
          <p className="text-[11px] font-medium tracking-[0.26em] text-[#D4AA56] uppercase">
            {t('products.eyebrow')}
          </p>

          <h1 className="mt-3 font-display text-4xl font-medium uppercase tracking-[0.06em] leading-[1.06] sm:text-5xl lg:text-[58px]">
            <span className="text-champagne-gradient">{t('products.title')}</span>
          </h1>

          <div className="mx-auto mt-5 flex max-w-md items-center gap-2.5 sm:gap-3">
            <span aria-hidden="true" className="h-px flex-1 bg-[#D4AA56]/45" />
            <span className="text-[10px] font-medium tracking-[0.1em] text-[#D4AA56] uppercase whitespace-nowrap sm:text-[11px] sm:tracking-[0.2em]">
              {t('products.subtitle')}
            </span>
            <span aria-hidden="true" className="h-px flex-1 bg-[#D4AA56]/45" />
          </div>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-[#E5DDD0]">
            {t('products.text')}
          </p>
        </div>

        {/* Category Filter Bar */}
        <div className="luxury-veined-band relative border-y border-[#D4AA56]/30">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-4 sm:flex-row sm:px-6 lg:px-8">
            <div
              role="tablist"
              aria-label={tr('Filter beauty products')}
              className="flex flex-wrap items-center justify-center gap-2"
            >
              {categories.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setSelectedCategory(category);
                      setSelectedType('');
                      setShownCount(PAGE_SIZE);
                    }}
                    className={`rounded-[2px] border px-3.5 py-2.5 text-[11px] font-medium tracking-[0.12em] uppercase transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer sm:px-4 sm:tracking-[0.14em] ${
                      active
                        ? 'btn-gold-metallic font-semibold'
                        : 'border-[#D4AA56]/35 bg-[#0A0806] text-[#D0C8BC] hover:border-[#E8C97E] hover:text-[#FFFFFF]'
                    }`}
                  >
                    {category === 'All' ? tr('All') : category}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-3">
              <span className="text-[11px] tracking-[0.14em] text-[#9A9082] uppercase tabular-nums">
                {matchingProducts.length} {tr('products')}
              </span>
              {cartCount > 0 ? (
                <button
                  type="button"
                  onClick={onOpenCart}
                  className="inline-flex items-center gap-1.5 rounded-[2px] border border-[#D4AA56] bg-[#14100B] px-3 py-1.5 text-[11px] font-semibold tracking-[0.12em] text-[#E8C97E] uppercase transition-colors hover:bg-[#1E1810] hover:text-[#FFFFFF] cursor-pointer"
                >
                  <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                  Bag ({cartCount})
                </button>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      {/* 3-Column Luxury Product Grid */}
      <section aria-label={tr('AFROPINAS beauty products')} className="bg-[#050403] py-14 lg:py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="mx-auto mb-8 flex max-w-2xl flex-col gap-3 sm:flex-row">
          <label className="relative block flex-1">
            <span className="sr-only">{tr('Search a product or a brand')}</span>
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#D4AA56]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setShownCount(PAGE_SIZE);
              }}
              placeholder={tr('Search a product or a brand')}
              className="w-full rounded-[2px] border border-[#D4AA56]/45 bg-[#14100B] py-3 pr-3.5 pl-10 text-base text-[#FFFFFF] placeholder:text-[#9A9082] focus:border-[#D4AA56] focus:ring-1 focus:ring-[#D4AA56] focus:outline-none"
            />
          </label>
          {showTypes ? (
            <select
              aria-label={tr('Product type')}
              value={selectedType}
              onChange={(event) => {
                setSelectedType(event.target.value);
                setShownCount(PAGE_SIZE);
              }}
              className="rounded-[2px] border border-[#D4AA56]/45 bg-[#14100B] px-3.5 py-3 text-base text-[#FFFFFF] focus:border-[#D4AA56] focus:ring-1 focus:ring-[#D4AA56] focus:outline-none"
            >
              <option value="">{tr('All types')}</option>
              {types.map(([type, count]) => (
                <option key={type} value={type}>
                  {type} ({count})
                </option>
              ))}
            </select>
          ) : null}
          </div>
          {matchingProducts.length === 0 ? (
            <p className="text-center text-sm text-[#D0C8BC]">{tr('No product matches this search.')}</p>
          ) : null}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visibleProducts.map((product) => {
              const bagQuantity =
                cartItems.find((item) => item.productId === product.id)?.quantity ?? 0;
              const justAdded = recentlyAddedId === product.id;

              return (
                <article
                  key={product.id}
                  id={product.id}
                  className="group flex flex-col justify-between overflow-hidden rounded-[2px] border border-[#D4AA56]/38 bg-[#0A0806] transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#E8C97E]"
                >
                  <div>
                    <ProductMediaFrame
                      src={product.imageSrc}
                      alt={product.imageAlt}
                      name={product.name}
                      onOpen={() => setZoomedProduct(product)}
                    />

                    <div className="p-6">
                      <p className="text-[11px] font-medium tracking-[0.18em] text-[#D4AA56] uppercase">
                        {product.category}
                      </p>

                      <h2 className="mt-2 font-display text-2xl font-medium leading-snug text-[#FFFFFF]">
                        {product.name}
                      </h2>

                      <p className="mt-1 text-xs font-medium text-[#E8C97E]">{product.subtitle}</p>

                      {product.price ? (
                        <p className="mt-3 font-display text-2xl font-semibold text-[#E8C97E] tabular-nums">
                          {product.price}
                        </p>
                      ) : null}

                      <p className="mt-3 text-xs leading-relaxed text-[#D0C8BC]">
                        {product.description}
                      </p>

                      <p className="mt-4 text-[11px] text-[#9A9082]">
                        {product.keyNotes.join(' · ')}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3 border-t border-[#FAF6EE]/10 px-6 py-4">
                    {product.branchAvailability ? (
                      <p className="flex items-center gap-1.5 text-[11px] text-[#D0C8BC]">
                        <MapPin className="h-3.5 w-3.5 shrink-0 text-[#D4AA56]" aria-hidden="true" />
                        <span>{product.branchAvailability}</span>
                      </p>
                    ) : null}

                    <div className="grid grid-cols-2 gap-2.5">
                      <LuxuryButton
                        variant="secondary"
                        size="md"
                        onClick={() => handleAddToBag(product)}
                        className="w-full px-3 text-[11px]"
                      >
                        {justAdded ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#E8C97E]" aria-hidden="true" />
                            {tr('Added')}
                          </>
                        ) : bagQuantity > 0 ? (
                          <>
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                            In Bag ({bagQuantity})
                          </>
                        ) : (
                          <>
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                            {t('button.addToBag')}
                          </>
                        )}
                      </LuxuryButton>

                      <LuxuryButton
                        variant="primary"
                        size="md"
                        onClick={() => onInquireProduct(product.name, product.branchId)}
                        className="w-full px-3 text-[11px]"
                      >
                        <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                        {t('button.reserve')}
                      </LuxuryButton>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
          {matchingProducts.length > shownCount ? (
            <div className="mt-10 text-center">
              <LuxuryButton
                variant="secondary"
                size="md"
                onClick={() => setShownCount((count) => count + PAGE_SIZE)}
              >
                {tr('Show more')} ({matchingProducts.length - shownCount})
              </LuxuryButton>
            </div>
          ) : null}
        </div>
      </section>

      {zoomedProduct ? (
        <ProductLightbox product={zoomedProduct} onClose={() => setZoomedProduct(null)} />
      ) : null}

      {/* Conversion Banner */}
      <ConversionBannerSection onOpenBooking={onOpenBooking} />
    </div>
  );
}
