import { Loader2, MapPin, MessageCircle, Minus, Plus, ShoppingBag, X, ZoomIn } from 'lucide-react';
import { useEffect, useState } from 'react';
import { LuxuryButton } from '../../components/brand/LuxuryButton';
import { Breadcrumbs } from '../../components/shop/Breadcrumbs';
import { FavoriteButton, ProductBadge, ProductImage, ProductPrice, ProductRow } from '../../components/shop/ProductCard';
import { ShareButtons } from '../../components/shop/ShareProduct';
import { useShopActions } from '../../components/shop/ShopActions';
import { BRANCH_LOCATIONS } from '../../data/brand';
import { loadMissingProduct } from '../../data/siteContent';
import { CONTACT, t } from '../../data/siteTexts';
import { getCatalog, hasPhoto, similarProducts, type ShopProduct } from '../../lib/catalog';
import { tr } from '../../lib/i18n';
import { applySeo, productStructuredData, setPageStructuredData } from '../../lib/seo';
import { recentlyViewed } from '../../lib/shopLists';
import { SiteLink } from '../../lib/shopRouter';
import { NotFound } from './NotFound';

const MAX_QUANTITY = 10;

/** Full-size view of the picture, so that a catalogue's references can be read. */
function Lightbox({ product, onClose }: { product: ShopProduct; onClose: () => void }) {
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
        autoFocus
        onClick={onClose}
        aria-label={tr('Close')}
        className="fixed top-3 right-3 z-10 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#D4AA56]/60 bg-[#0A0806] text-[#E8C97E] hover:text-[#FFFFFF]"
      >
        <X className="h-5 w-5" aria-hidden="true" />
      </button>
      <img
        src={product.imageSrc}
        alt={product.imageAlt || product.name}
        referrerPolicy="no-referrer"
        onClick={(event) => event.stopPropagation()}
        className="mx-auto h-auto w-full max-w-4xl rounded-[4px] border border-[#D4AA56]/40"
      />
    </div>
  );
}

function ProductDetails({ product, onReserve }: { product: ShopProduct; onReserve: (name: string, branchId?: string) => void }) {
  const { addToBag } = useShopActions();
  const [quantity, setQuantity] = useState(1);
  const [zoomed, setZoomed] = useState(false);
  const { categories, products, byId } = getCatalog();
  const category = categories.find((item) => item.slug === product.categorySlug);
  const type = category?.types.find((item) => item.slug === product.typeSlug);
  const recent = recentlyViewed.use().flatMap((id) => (id === product.id ? [] : (byId.get(id) ?? [])));
  const sameBrand = product.brandSlug
    ? products.filter((item) => item.brandSlug === product.brandSlug && item.id !== product.id)
    : [];
  const question = tr('Hello AFROPINAS, I have a question about this product: {0}', product.name);

  useEffect(() => {
    recentlyViewed.addFirst(product.id);
    applySeo({
      title: `${product.name} | AFROPINAS`,
      description: [product.price, product.description].filter(Boolean).join(' · '),
      path: product.url,
      image: hasPhoto(product) ? product.imageSrc : undefined,
    });
    setPageStructuredData(productStructuredData(product));
  }, [product]);

  const stepClass =
    'inline-flex h-12 w-12 cursor-pointer items-center justify-center text-[#E8C97E] hover:text-[#FFFFFF] disabled:cursor-not-allowed disabled:opacity-35';

  return (
    <>
      <Breadcrumbs
        items={[
          { name: product.category, href: `/shop/c/${product.categorySlug}` },
          ...(type ? [{ name: type.name, href: `/shop/c/${product.categorySlug}/${type.slug}` }] : []),
          { name: product.name },
        ]}
      />

      <div className="mt-4 grid gap-6 md:grid-cols-2 lg:gap-12">
        <div className="relative self-start overflow-hidden rounded-[8px] border border-[#D4AA56]/35 md:sticky md:top-24">
          <button
            type="button"
            onClick={() => setZoomed(true)}
            aria-label={`${tr('Enlarge picture')}: ${product.name}`}
            className="block w-full cursor-zoom-in"
          >
            <ProductImage product={product} eager className="aspect-square w-full" />
          </button>
          <div className="pointer-events-none absolute top-3 left-3">
            <ProductBadge product={product} />
          </div>
          <FavoriteButton product={product} className="absolute top-3 right-3 h-11 w-11" />
          <span className="pointer-events-none absolute right-3 bottom-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#050403]/85 text-[#E8C97E]">
            <ZoomIn className="h-4 w-4" aria-hidden="true" />
          </span>
        </div>

        <div className="min-w-0">
          {product.brandSlug ? (
            <SiteLink href={`/shop/brand/${product.brandSlug}`} className="text-sm font-semibold text-[#D4AA56] hover:text-[#E8C97E]">
              {product.brandName}
            </SiteLink>
          ) : null}
          <h1 className="mt-1.5 font-display text-3xl leading-tight font-medium sm:text-4xl">{product.name}</h1>
          <p className="mt-1.5 text-sm text-[#D0C8BC]">{product.subtitle}</p>
          <div className="mt-4">
            <ProductPrice product={product} large />
          </div>
          {product.description ? (
            <p className="mt-4 text-sm leading-relaxed whitespace-pre-line text-[#E5DDD0]">{product.description}</p>
          ) : null}
          {product.keyNotes.length > 0 ? (
            <ul className="mt-4 flex flex-wrap gap-2">
              {product.keyNotes.map((note) => (
                <li key={note} className="rounded-full border border-[#D4AA56]/35 px-3 py-1 text-xs text-[#D0C8BC]">
                  {note}
                </li>
              ))}
            </ul>
          ) : null}

          {product.soldOut ? (
            <p className="mt-6 rounded-[4px] border border-[#D4AA56]/45 bg-[#14100B] px-4 py-3 text-sm text-[#E8C97E]">
              {tr('Out of stock for now. Message us to know when it comes back.')}
            </p>
          ) : (
            <div className="mt-6 flex flex-wrap gap-3">
              <div role="group" aria-label={tr('Quantity')} className="flex items-center rounded-[4px] border border-[#D4AA56]/45">
                <button
                  type="button"
                  aria-label={tr('Decrease quantity for {0}', product.name)}
                  disabled={quantity <= 1}
                  onClick={() => setQuantity((value) => value - 1)}
                  className={stepClass}
                >
                  <Minus className="h-4 w-4" aria-hidden="true" />
                </button>
                <span aria-live="polite" className="w-7 text-center text-sm font-semibold tabular-nums">{quantity}</span>
                <button
                  type="button"
                  aria-label={tr('Increase quantity for {0}', product.name)}
                  disabled={quantity >= MAX_QUANTITY}
                  onClick={() => setQuantity((value) => value + 1)}
                  className={stepClass}
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <LuxuryButton size="lg" onClick={() => addToBag(product, quantity)} className="h-12 min-w-44 flex-1">
                <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                {tr('Add to bag')}
              </LuxuryButton>
              <LuxuryButton
                variant="secondary"
                size="lg"
                onClick={() => onReserve(product.name, product.branchId || undefined)}
                className="h-12 w-full"
              >
                {t('button.reserve')}
              </LuxuryButton>
            </div>
          )}

          <a
            href={`${CONTACT.whatsappHref}?text=${encodeURIComponent(`${question}\n${window.location.origin}${product.url}`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#E8C97E] hover:text-[#FFFFFF]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            {tr('Ask a question on WhatsApp')}
          </a>

          <section className="mt-5 border-t border-[#D4AA56]/25 pt-5">
            <h2 className="mb-3 font-sans text-sm font-semibold">{tr('Share this product')}</h2>
            <ShareButtons product={product} />
          </section>

          <section className="mt-6 border-t border-[#D4AA56]/25 pt-5">
            <h2 className="font-sans text-sm font-semibold">{tr('Studio Pickup')}</h2>
            <p className="mt-1.5 text-xs leading-relaxed text-[#D0C8BC]">
              {product.branchAvailability || tr('Reserve online. Our team confirms availability before you come.')}
            </p>
            <ul className="mt-3 space-y-2">
              {BRANCH_LOCATIONS.map((branch) => (
                <li key={branch.id} className="flex gap-2.5 text-xs leading-relaxed text-[#D0C8BC]">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AA56]" aria-hidden="true" />
                  <span>
                    <span className="block font-semibold text-[#FFFFFF]">{branch.city}</span>
                    {branch.address}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      <div className="mt-14">
        <ProductRow
          title={tr('Similar products')}
          products={similarProducts(product, 10)}
          href={`/shop/c/${product.categorySlug}${type ? `/${type.slug}` : ''}`}
        />
        <ProductRow
          title={tr('More from {0}', product.brandName)}
          products={sameBrand.slice(0, 10)}
          href={`/shop/brand/${product.brandSlug}`}
        />
        <ProductRow title={tr('Recently viewed')} products={recent} />
      </div>

      {zoomed && product.imageSrc ? <Lightbox product={product} onClose={() => setZoomed(false)} /> : null}
    </>
  );
}

export function ProductPage({ id, onReserve }: { id: string; onReserve: (name: string, branchId?: string) => void }) {
  const product = getCatalog().byId.get(id);
  const [missing, setMissing] = useState(false);
  const [, setLoaded] = useState(false);

  useEffect(() => {
    if (product) return;
    let cancelled = false;
    loadMissingProduct(id)
      .catch(() => false)
      .then((found) => {
        if (cancelled) return;
        if (found) setLoaded(true);
        else {
          setMissing(true);
          applySeo({ title: `${tr('Product not found')} | AFROPINAS`, description: t('seo.products.description'), path: '/shop' });
          setPageStructuredData(null);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [id, product]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-5 lg:px-8 lg:py-8">
      {product ? (
        <ProductDetails product={product} onReserve={onReserve} />
      ) : missing ? (
        <NotFound title={tr('Product not found')} text={tr('It may have been removed from the shop.')} />
      ) : (
        <p role="status" className="flex items-center justify-center gap-3 py-24 text-sm text-[#D0C8BC]">
          <Loader2 className="h-5 w-5 animate-spin text-[#D4AA56]" aria-hidden="true" />
          {tr('Loading...')}
        </p>
      )}
    </div>
  );
}
