import { ChevronDown, Heart, Search } from 'lucide-react';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { formatPrice, getCatalog, searchProducts } from '../../lib/catalog';
import { tr } from '../../lib/i18n';
import { favorites } from '../../lib/shopLists';
import { navigateTo, SiteLink } from '../../lib/shopRouter';
import { plainText } from '../../lib/slug';
import { ProductImage } from './ProductCard';

const SUGGESTIONS = 6;

function SearchBox({ initialQuery }: { initialQuery: string }) {
  const [text, setText] = useState(initialQuery);
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLFormElement>(null);

  useEffect(() => setText(initialQuery), [initialQuery]);

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => {
      if (!box.current?.contains(event.target as Node)) setOpen(false);
    };
    window.addEventListener('pointerdown', onPointer);
    return () => window.removeEventListener('pointerdown', onPointer);
  }, [open]);

  const query = text.trim();
  const active = open && query.length >= 2;
  const catalog = getCatalog();
  const results = active ? searchProducts(catalog.products, query) : [];
  const brands = active
    ? catalog.brands.filter((brand) => plainText(brand.name).includes(plainText(query))).slice(0, 3)
    : [];

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!query) return;
    setOpen(false);
    box.current?.querySelector('input')?.blur();
    navigateTo(`/shop/search?q=${encodeURIComponent(query)}`);
  };

  return (
    <form
      ref={box}
      role="search"
      onSubmit={submit}
      onKeyDown={(event) => {
        if (event.key === 'Escape') setOpen(false);
      }}
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      className="relative min-w-0 flex-1"
    >
      <input
        type="search"
        value={text}
        onChange={(event) => {
          setText(event.target.value);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        enterKeyHint="search"
        autoComplete="off"
        aria-label={tr('Search a product or a brand')}
        placeholder={tr('Search a product or a brand')}
        className="h-12 w-full rounded-[6px] border border-[#D4AA56]/55 bg-[#14100B] pr-14 pl-4 text-base text-ellipsis text-[#FFFFFF] placeholder:text-[#9A9082] focus:border-[#E8C97E] focus:ring-1 focus:ring-[#E8C97E] focus:outline-none"
      />
      <button
        type="submit"
        aria-label={tr('Search')}
        className="btn-gold-metallic absolute top-1 right-1 inline-flex h-10 w-11 cursor-pointer items-center justify-center rounded-[4px]"
      >
        <Search className="h-4 w-4" aria-hidden="true" />
      </button>
      {active ? (
        <div className="absolute inset-x-0 top-full z-30 mt-1.5 max-h-[60dvh] overflow-y-auto rounded-[6px] border border-[#D4AA56]/45 bg-[#0A0806] py-2 shadow-2xl">
          {brands.map((brand) => (
            <SiteLink
              key={brand.slug}
              href={`/shop/brand/${brand.slug}`}
              onClick={() => setOpen(false)}
              className="flex min-h-11 items-center justify-between gap-3 px-4 text-sm text-[#FFFFFF] hover:bg-[#D4AA56]/10"
            >
              <span>{tr('Brand: {0}', brand.name)}</span>
              <span className="text-xs text-[#9A9082]">{brand.count}</span>
            </SiteLink>
          ))}
          {results.slice(0, SUGGESTIONS).map((product) => (
            <SiteLink
              key={product.id}
              href={product.url}
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 px-4 py-1.5 hover:bg-[#D4AA56]/10"
            >
              <ProductImage product={product} className="h-12 w-12 shrink-0 rounded-[4px]" />
              <span className="line-clamp-2 min-w-0 flex-1 text-xs text-[#FFFFFF]">{product.name}</span>
              <span className="shrink-0 text-xs font-semibold text-[#E8C97E] tabular-nums">
                {product.priceValue !== null ? formatPrice(product.priceValue) : product.price}
              </span>
            </SiteLink>
          ))}
          {results.length > SUGGESTIONS ? (
            <button
              type="submit"
              className="mt-1 min-h-11 w-full cursor-pointer border-t border-[#D4AA56]/20 px-4 text-left text-xs font-semibold text-[#E8C97E] hover:text-[#FFFFFF]"
            >
              {tr('See the {0} results', results.length)}
            </button>
          ) : null}
          {results.length === 0 && brands.length === 0 ? (
            <p className="px-4 py-3 text-sm text-[#D0C8BC]">{tr('No product matches this search.')}</p>
          ) : null}
        </div>
      ) : null}
    </form>
  );
}

/** Search and departments, at the top of every page of the shop. */
export function ShopHeader({ path, query }: { path: string; query: string }) {
  const { categories, products } = getCatalog();
  const saved = favorites.use();
  const hasOffers = products.some((product) => product.oldPriceValue !== null);
  const linkClass = (active: boolean) =>
    `inline-flex h-11 items-center gap-1 border-b-2 text-[13px] font-medium whitespace-nowrap transition-colors hover:text-[#E8C97E] ${
      active ? 'border-[#D4AA56] text-[#E8C97E]' : 'border-transparent text-[#E5DDD0]'
    }`;

  return (
    <div className="relative z-20 border-b border-[#D4AA56]/25 bg-[#0A0806]">
      <div className="mx-auto max-w-6xl px-4 pt-3 lg:px-8">
        <div className="flex items-center gap-2.5">
          <SearchBox initialQuery={query} />
          <SiteLink
            href="/shop/favorites"
            aria-label={tr('My favorites ({0})', saved.length)}
            className="relative inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-[6px] border border-[#D4AA56]/45 text-[#E8C97E] hover:border-[#E8C97E] hover:text-[#FFFFFF]"
          >
            <Heart className="h-5 w-5" aria-hidden="true" />
            {saved.length > 0 ? (
              <span className="absolute -top-1.5 -right-1.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#D4AA56] px-1 text-[10px] font-bold text-[#050403] tabular-nums">
                {saved.length}
              </span>
            ) : null}
          </SiteLink>
        </div>
        {/* Scrolls sideways on phones. On large screens, each department opens its types. */}
        <nav
          aria-label={tr('Shop departments')}
          className="-mx-4 flex gap-6 overflow-x-auto px-4 [scrollbar-width:none] lg:mx-0 lg:overflow-visible lg:px-0"
        >
          <SiteLink href="/shop" className={linkClass(path === '/shop')}>
            {tr('Shop home')}
          </SiteLink>
          {categories.map((category) => (
            <div key={category.slug} className="group/menu relative shrink-0">
              <SiteLink
                href={`/shop/c/${category.slug}`}
                className={linkClass(path.split('/')[3] === category.slug && path.startsWith('/shop/c/'))}
              >
                {category.name}
                {category.types.length > 1 ? <ChevronDown className="hidden h-3.5 w-3.5 lg:block" aria-hidden="true" /> : null}
              </SiteLink>
              {category.types.length > 1 ? (
                <ul className="invisible absolute top-full left-0 hidden w-[28rem] grid-cols-2 gap-x-4 rounded-b-[6px] border border-[#D4AA56]/35 bg-[#0A0806] p-4 opacity-0 shadow-2xl transition-opacity group-focus-within/menu:visible group-focus-within/menu:opacity-100 group-hover/menu:visible group-hover/menu:opacity-100 lg:grid">
                  {category.types.map((type) => (
                    <li key={type.slug}>
                      <SiteLink
                        href={`/shop/c/${category.slug}/${type.slug}`}
                        // Without focus, the menu closes once the page has changed.
                        onClick={(event) => event.currentTarget.blur()}
                        className="flex min-h-9 items-center justify-between gap-2 text-xs text-[#E5DDD0] hover:text-[#E8C97E]"
                      >
                        {type.name}
                        <span className="text-[#9A9082] tabular-nums">{type.count}</span>
                      </SiteLink>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          ))}
          <SiteLink href="/shop/brands" className={linkClass(path === '/shop/brands' || path.startsWith('/shop/brand/'))}>
            {tr('Brands')}
          </SiteLink>
          {hasOffers ? (
            <SiteLink href="/shop/offers" className={linkClass(path === '/shop/offers')}>
              {tr('Offers')}
            </SiteLink>
          ) : null}
        </nav>
      </div>
    </div>
  );
}
