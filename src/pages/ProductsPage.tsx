import { Check, MapPin, Plus, ShoppingBag } from 'lucide-react';
import { useState } from 'react';
import { LuxuryButton } from '../components/brand/LuxuryButton';
import { PageHeroBackdrop } from '../components/brand/PageHeroBackdrop';
import { ConversionBannerSection } from '../components/sections/ConversionBannerSection';
import { useClientStore } from '../context/ClientStoreContext';
import { BEAUTY_PRODUCTS, type ProductItem } from '../data/brand';

interface ProductsPageProps {
  onInquireProduct: (productName: string, defaultBranchId?: string) => void;
  onOpenBooking: () => void;
  onOpenCart: () => void;
}

type ProductFilter = 'All' | ProductItem['category'];

const PRODUCT_CATEGORIES: ProductFilter[] = [
  'All',
  'Hair & Scalp',
  'Braids & Styling',
  'Beard & Grooming',
  'Skin & Body',
];

function ProductMediaFrame({ src, alt, name }: { src: string; alt: string; name: string }) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#120E0A]">
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
        />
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

export function ProductsPage({
  onInquireProduct,
  onOpenBooking,
  onOpenCart,
}: ProductsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProductFilter>('All');
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);
  const { cartItems, cartCount, addToCart } = useClientStore();

  const visibleProducts =
    selectedCategory === 'All'
      ? BEAUTY_PRODUCTS
      : BEAUTY_PRODUCTS.filter((item) => item.category === selectedCategory);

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
            AFROPINAS Beauty Collection
          </p>

          <h1 className="mt-3 font-display text-4xl font-medium uppercase tracking-[0.06em] leading-[1.06] sm:text-5xl lg:text-[58px]">
            <span className="text-champagne-gradient">Our Products</span>
          </h1>

          <div className="mx-auto mt-5 flex max-w-md items-center gap-2.5 sm:gap-3">
            <span aria-hidden="true" className="h-px flex-1 bg-[#D4AA56]/45" />
            <span className="text-[10px] font-medium tracking-[0.1em] text-[#D4AA56] uppercase whitespace-nowrap sm:text-[11px] sm:tracking-[0.2em]">
              Salon-Grade Hair, Beard &amp; Skin Care
            </span>
            <span aria-hidden="true" className="h-px flex-1 bg-[#D4AA56]/45" />
          </div>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-[#E5DDD0]">
            Extend the AFROPINAS salon ritual at home with curated hair elixirs, braid and edge
            care, beard grooming essentials, and botanical skin treatments—available for studio
            pickup in Pasig and Taguig.
          </p>
        </div>

        {/* Category Filter Bar */}
        <div className="luxury-veined-band border-y border-[#D4AA56]/30">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-4 sm:flex-row sm:px-6 lg:px-8">
            <div
              role="tablist"
              aria-label="Filter beauty products"
              className="flex flex-wrap items-center justify-center gap-2"
            >
              {PRODUCT_CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`rounded-[2px] border px-3.5 py-2.5 text-[11px] font-medium tracking-[0.12em] uppercase transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer sm:px-4 sm:tracking-[0.14em] ${
                      active
                        ? 'btn-gold-metallic font-semibold'
                        : 'border-[#D4AA56]/35 bg-[#0A0806] text-[#D0C8BC] hover:border-[#E8C97E] hover:text-[#FFFFFF]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-3">
              <span className="text-[11px] tracking-[0.14em] text-[#9A9082] uppercase tabular-nums">
                {visibleProducts.length} Curated Essentials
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
      <section aria-label="AFROPINAS beauty products" className="bg-[#050403] py-14 lg:py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visibleProducts.map((product) => {
              const defaultBranch =
                product.category === 'Beard & Grooming' ? 'taguig' : 'pasig';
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
                    />

                    <div className="p-6">
                      <p className="text-[11px] font-medium tracking-[0.18em] text-[#D4AA56] uppercase">
                        {product.category}
                      </p>

                      <h2 className="mt-2 font-display text-2xl font-medium leading-snug text-[#FFFFFF]">
                        {product.name}
                      </h2>

                      <p className="mt-1 text-xs font-medium text-[#E8C97E]">{product.subtitle}</p>

                      <p className="mt-3 text-xs leading-relaxed text-[#D0C8BC]">
                        {product.description}
                      </p>

                      <p className="mt-4 text-[11px] text-[#9A9082]">
                        {product.keyNotes.join(' · ')}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3 border-t border-[#FAF6EE]/10 px-6 py-4">
                    <p className="flex items-center gap-1.5 text-[11px] text-[#D0C8BC]">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-[#D4AA56]" aria-hidden="true" />
                      <span>{product.branchAvailability}</span>
                    </p>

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
                            Added
                          </>
                        ) : bagQuantity > 0 ? (
                          <>
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                            In Bag ({bagQuantity})
                          </>
                        ) : (
                          <>
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                            Add to Bag
                          </>
                        )}
                      </LuxuryButton>

                      <LuxuryButton
                        variant="primary"
                        size="md"
                        onClick={() => onInquireProduct(product.name, defaultBranch)}
                        className="w-full px-3 text-[11px]"
                      >
                        <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                        Reserve
                      </LuxuryButton>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Conversion Banner */}
      <ConversionBannerSection onOpenBooking={onOpenBooking} />
    </div>
  );
}
