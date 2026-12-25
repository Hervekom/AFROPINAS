import { ChevronRight, Heart, Share2, ShoppingBag } from 'lucide-react';
import { useState } from 'react';
import { discountOf, type ShopProduct } from '../../lib/catalog';
import { tr } from '../../lib/i18n';
import { favorites } from '../../lib/shopLists';
import { SiteLink } from '../../lib/shopRouter';
import { useShopActions } from './ShopActions';

/** The picture of a product, or its name when the picture is missing. */
export function ProductImage({ product, className = '', eager = false }: { product: ShopProduct; className?: string; eager?: boolean }) {
  const [failed, setFailed] = useState(false);
  // Pack shots have wide white margins, which are cut so that the product is larger.
  const isPackShot = product.imageSrc.startsWith('/shop/care/photos/');
  if (failed || !product.imageSrc) {
    return (
      <span className={`flex items-center justify-center bg-[#120E0A] p-3 text-center font-display text-lg text-[#E8C97E] ${className}`}>
        <span className="line-clamp-4">{product.name}</span>
      </span>
    );
  }
  return (
    <span className={`block overflow-hidden ${isPackShot ? 'bg-white' : 'bg-[#120E0A]'} ${className}`}>
      <img
        src={product.imageSrc}
        alt={product.imageAlt || product.name}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`h-full w-full object-cover ${isPackShot ? 'scale-125' : 'object-top'}`}
      />
    </span>
  );
}

export function ProductPrice({ product, large = false }: { product: ShopProduct; large?: boolean }) {
  if (!product.price) {
    return <p className={`${large ? 'text-lg' : 'text-xs'} font-medium text-[#D0C8BC]`}>{tr('Price on request')}</p>;
  }
  return (
    <p className={`flex flex-wrap items-baseline gap-x-2 font-semibold text-[#E8C97E] tabular-nums ${large ? 'text-3xl' : 'text-base sm:text-lg'}`}>
      {product.price}
      {product.oldPriceValue !== null ? (
        <s className={`font-normal text-[#9A9082] ${large ? 'text-lg' : 'text-xs'}`}>
          <span className="sr-only">{tr('Former price')} </span>
          {product.oldPrice}
        </s>
      ) : null}
    </p>
  );
}

export function FavoriteButton({ product, className = '' }: { product: ShopProduct; className?: string }) {
  const saved = favorites.use().includes(product.id);
  return (
    <button
      type="button"
      onClick={() => favorites.toggle(product.id)}
      aria-pressed={saved}
      aria-label={tr('Favorite: {0}', product.name)}
      className={`inline-flex cursor-pointer items-center justify-center rounded-full border border-[#D4AA56]/50 bg-[#050403]/85 text-[#E8C97E] transition-colors hover:border-[#E8C97E] hover:text-[#FFFFFF] ${className}`}
    >
      <Heart className="h-4 w-4" fill={saved ? 'currentColor' : 'none'} aria-hidden="true" />
    </button>
  );
}

export function ProductBadge({ product }: { product: ShopProduct }) {
  const discount = discountOf(product);
  const text = product.soldOut ? tr('Out of stock') : discount > 0 ? `-${discount}%` : '';
  return text ? (
    <span className="rounded-[4px] bg-[#050403]/90 px-2 py-1 text-[11px] font-semibold text-[#E8C97E]">{text}</span>
  ) : null;
}

export function ProductCard({ product }: { product: ShopProduct }) {
  const { addToBag, share } = useShopActions();
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[8px] border border-[#D4AA56]/30 bg-[#0A0806] transition-colors hover:border-[#E8C97E]">
      <SiteLink href={product.url} tabIndex={-1} aria-hidden="true" className="block overflow-hidden">
        <ProductImage
          product={product}
          className="aspect-square w-full transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </SiteLink>
      <div className="pointer-events-none absolute top-2 left-2">
        <ProductBadge product={product} />
      </div>
      <FavoriteButton product={product} className="absolute top-2 right-2 h-10 w-10" />
      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <p className="truncate text-[11px] font-medium text-[#D4AA56]">{product.brandName || product.category}</p>
        <h3 className="mt-1 font-sans text-[13px] leading-snug font-medium text-[#FFFFFF] sm:text-sm">
          <SiteLink href={product.url} className="line-clamp-3 hover:text-[#E8C97E] sm:line-clamp-2">
            {product.name}
          </SiteLink>
        </h3>
        <div className="mt-auto pt-3">
          <ProductPrice product={product} />
          <div className="mt-2.5 flex gap-2">
            <button
              type="button"
              disabled={product.soldOut}
              onClick={() => addToBag(product)}
              className="inline-flex h-11 min-w-0 flex-1 cursor-pointer items-center justify-center gap-2 rounded-[4px] border border-[#D4AA56]/65 text-xs font-semibold text-[#FAF6EE] transition-colors hover:border-[#E8C97E] hover:bg-[#D4AA56]/15 disabled:cursor-not-allowed disabled:opacity-45"
            >
              <ShoppingBag className="h-3.5 w-3.5 max-sm:hidden" aria-hidden="true" />
              {product.soldOut ? tr('Out of stock') : tr('Add to bag')}
            </button>
            <button
              type="button"
              onClick={() => share(product)}
              aria-label={tr('Share: {0}', product.name)}
              className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-[4px] border border-[#D4AA56]/35 text-[#E8C97E] transition-colors hover:border-[#E8C97E] hover:text-[#FFFFFF]"
            >
              <Share2 className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

export function ProductGrid({ products }: { products: ShopProduct[] }) {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4">
      {products.map((product) => (
        <li key={product.id}>
          <ProductCard product={product} />
        </li>
      ))}
    </ul>
  );
}

/** One line of products that scrolls sideways. */
export function ProductRow({ title, products, href }: { title: string; products: ShopProduct[]; href?: string }) {
  if (products.length === 0) return null;
  return (
    <section className="mt-12 first:mt-0">
      <div className="mb-4 flex items-end justify-between gap-4">
        <h2 className="font-display text-2xl font-medium sm:text-3xl">{title}</h2>
        {href ? (
          <SiteLink href={href} className="inline-flex min-h-10 shrink-0 items-center gap-1 text-xs font-semibold text-[#E8C97E] hover:text-[#FFFFFF]">
            {tr('See all')}
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </SiteLink>
        ) : null}
      </div>
      <ul className="-mx-4 flex snap-x scroll-px-4 gap-3 overflow-x-auto px-4 pb-3 [scrollbar-color:#D4AA5660_transparent] [scrollbar-width:thin] sm:mx-0 sm:scroll-px-0 sm:gap-4 sm:px-0">
        {products.map((product) => (
          <li key={product.id} className="w-[44%] shrink-0 snap-start sm:w-[30%] lg:w-[calc((100%-4rem)/5)]">
            <ProductCard product={product} />
          </li>
        ))}
      </ul>
    </section>
  );
}
