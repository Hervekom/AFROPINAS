import { SlidersHorizontal, X } from 'lucide-react';
import { useRef, useState } from 'react';
import { Breadcrumbs, type Crumb } from '../../components/shop/Breadcrumbs';
import { ProductGrid } from '../../components/shop/ProductCard';
import type { ShopCategory, ShopGroup, ShopProduct } from '../../lib/catalog';
import { tr } from '../../lib/i18n';
import { navigateTo, SiteLink, useLocationParts } from '../../lib/shopRouter';

const PAGE_SIZE = 24;
const SHORT_LIST = 8;

const PRICE_BANDS = [
  { id: '0-100', min: 0, max: 100, label: () => tr('Under {0}', '₱100') },
  { id: '100-300', min: 100, max: 300, label: () => '₱100 – ₱300' },
  { id: '300-500', min: 300, max: 500, label: () => '₱300 – ₱500' },
  { id: '500-1000', min: 500, max: 1000, label: () => '₱500 – ₱1,000' },
  { id: '1000-', min: 1000, max: Infinity, label: () => tr('{0} and over', '₱1,000') },
];

const SORTS: Record<string, { label: string; compare?: (a: ShopProduct, b: ShopProduct) => number }> = {
  '': { label: 'Suggested order' },
  'price-up': { label: 'Price: low to high', compare: (a, b) => (a.priceValue ?? Infinity) - (b.priceValue ?? Infinity) || 0 },
  'price-down': { label: 'Price: high to low', compare: (a, b) => (b.priceValue ?? -1) - (a.priceValue ?? -1) },
  name: { label: 'Name: A to Z', compare: (a, b) => a.name.localeCompare(b.name) },
};

interface ListingPageProps {
  title: string;
  crumbs: Crumb[];
  products: ShopProduct[];
  /** Department on screen, whose types are listed. */
  category?: ShopCategory;
  activeType?: string;
  hideBrands?: boolean;
}

function groupsOf(products: ShopProduct[], slug: 'brandSlug' | 'categorySlug', name: 'brandName' | 'category'): ShopGroup[] {
  const groups = new Map<string, ShopGroup>();
  for (const product of products) {
    if (!product[slug]) continue;
    const group = groups.get(product[slug]);
    if (group) group.count += 1;
    else groups.set(product[slug], { slug: product[slug], name: product[name], count: 1 });
  }
  return [...groups.values()].sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}

/** Numbers around the current page, with 0 where some are skipped. */
function pageNumbers(current: number, last: number): number[] {
  const shown = [...new Set([1, current - 1, current, current + 1, last])].filter((n) => n >= 1 && n <= last).sort((a, b) => a - b);
  return shown.flatMap((n, index) => (index > 0 && n - shown[index - 1] > 1 ? [0, n] : [n]));
}

function CheckList({ title, options, selected, onToggle }: {
  title: string;
  options: ShopGroup[];
  selected: string[];
  onToggle: (slug: string) => void;
}) {
  const [showAll, setShowAll] = useState(false);
  // What is ticked stays visible, even far down the list.
  const visible = showAll ? options : options.filter((option, index) => index < SHORT_LIST || selected.includes(option.slug));
  return (
    <fieldset className="border-t border-[#D4AA56]/20 py-4">
      <legend className="float-left mb-2 w-full text-sm font-semibold text-[#FFFFFF]">{title}</legend>
      <ul className={`clear-both ${showAll ? 'max-h-80 overflow-y-auto pr-2' : ''}`}>
        {visible.map((option) => (
          <li key={option.slug}>
            <label className="flex min-h-9 cursor-pointer items-center gap-2.5 text-[13px] text-[#E5DDD0] hover:text-[#FFFFFF]">
              <input
                type="checkbox"
                checked={selected.includes(option.slug)}
                onChange={() => onToggle(option.slug)}
                className="h-4 w-4 shrink-0 accent-[#D4AA56]"
              />
              <span className="min-w-0 flex-1">{option.name}</span>
              <span className="text-xs text-[#9A9082] tabular-nums">{option.count}</span>
            </label>
          </li>
        ))}
      </ul>
      {options.length > SHORT_LIST ? (
        <button
          type="button"
          onClick={() => setShowAll((all) => !all)}
          className="mt-1 min-h-9 cursor-pointer text-xs font-semibold text-[#E8C97E] hover:text-[#FFFFFF]"
        >
          {showAll ? tr('Show less') : tr('Show all ({0})', options.length)}
        </button>
      ) : null}
    </fieldset>
  );
}

/** Products of a department, a brand or a search, with filters kept in the address. */
export function ListingPage({ title, crumbs, products, category, activeType, hideBrands = false }: ListingPageProps) {
  const { query } = useLocationParts();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const top = useRef<HTMLDivElement>(null);

  const list = (key: string) => (query.get(key) ?? '').split(',').filter(Boolean);
  const chosenBrands = list('brand');
  const chosenCategories = list('category');
  const band = PRICE_BANDS.find((item) => item.id === query.get('price'));
  const sortKey = query.get('sort') ?? '';
  const sort = Object.hasOwn(SORTS, sortKey) ? sortKey : '';

  const addressWith = (changes: Record<string, string>) => {
    const next = new URLSearchParams(window.location.search);
    // Another filter or order starts again at the first page.
    if (!('page' in changes)) next.delete('page');
    for (const [key, value] of Object.entries(changes)) {
      if (value) next.set(key, value);
      else next.delete(key);
    }
    const search = next.toString().replace(/%2C/g, ',');
    return window.location.pathname + (search ? `?${search}` : '');
  };
  const change = (changes: Record<string, string>) => navigateTo(addressWith(changes), { replace: true, keepScroll: true });
  const toggle = (key: string, chosen: string[], slug: string) =>
    change({ [key]: (chosen.includes(slug) ? chosen.filter((item) => item !== slug) : [...chosen, slug]).join(',') });

  const inBrands = (p: ShopProduct) => chosenBrands.length === 0 || chosenBrands.includes(p.brandSlug);
  const inCategories = (p: ShopProduct) => chosenCategories.length === 0 || chosenCategories.includes(p.categorySlug);
  const inBand = (p: ShopProduct, limits = band) =>
    !limits || (p.priceValue !== null && p.priceValue >= limits.min && p.priceValue < limits.max);

  const found = products.filter((p) => inBrands(p) && inCategories(p) && inBand(p));
  const compare = SORTS[sort].compare;
  if (compare) found.sort(compare);

  // Each filter counts what the other ones leave.
  const brandOptions = hideBrands ? [] : groupsOf(products.filter((p) => inCategories(p) && inBand(p)), 'brandSlug', 'brandName');
  const categoryOptions = category ? [] : groupsOf(products.filter((p) => inBrands(p) && inBand(p)), 'categorySlug', 'category');
  const forBands = products.filter((p) => inBrands(p) && inCategories(p));
  const bandOptions = PRICE_BANDS.map((item) => ({ ...item, count: forBands.filter((p) => inBand(p, item)).length }));

  const lastPage = Math.max(1, Math.ceil(found.length / PAGE_SIZE));
  const page = Math.min(lastPage, Math.max(1, Math.floor(Number(query.get('page'))) || 1));
  const visible = found.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const activeCount = chosenBrands.length + chosenCategories.length + (band ? 1 : 0);
  const clearAll = () => change({ brand: '', category: '', price: '' });

  const nameOf = (slug: string, key: 'brandSlug' | 'categorySlug', name: 'brandName' | 'category') =>
    products.find((p) => p[key] === slug)?.[name] ?? slug;
  const chips = [
    ...chosenCategories.map((slug) => ({
      id: `c-${slug}`,
      label: nameOf(slug, 'categorySlug', 'category'),
      remove: () => toggle('category', chosenCategories, slug),
    })),
    ...chosenBrands.map((slug) => ({
      id: `b-${slug}`,
      label: nameOf(slug, 'brandSlug', 'brandName'),
      remove: () => toggle('brand', chosenBrands, slug),
    })),
    ...(band ? [{ id: 'price', label: band.label(), remove: () => change({ price: '' }) }] : []),
  ];

  const goToPage = (target: number) => {
    navigateTo(addressWith({ page: target > 1 ? String(target) : '' }), { keepScroll: true });
    top.current?.scrollIntoView({ behavior: 'instant' });
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-5 lg:px-8 lg:py-8">
      <Breadcrumbs items={crumbs} />
      <div ref={top} className="mt-3 flex scroll-mt-24 flex-wrap items-baseline gap-x-4 gap-y-1">
        <h1 className="font-display text-3xl font-medium sm:text-4xl">{title}</h1>
        <p role="status" className="text-xs text-[#D0C8BC] tabular-nums">
          {found.length.toLocaleString('en-PH')} {found.length === 1 ? tr('product') : tr('products')}
        </p>
      </div>

      {category && category.types.length > 1 ? (
        <nav
          aria-label={tr('Product type')}
          className="-mx-4 mt-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] lg:mx-0 lg:flex-wrap lg:px-0"
        >
          {[{ slug: '', name: tr('All'), count: category.count }, ...category.types].map((type) => {
            const active = (activeType ?? '') === type.slug;
            return (
              <SiteLink
                key={type.slug || 'all'}
                href={`/shop/c/${category.slug}${type.slug ? `/${type.slug}` : ''}`}
                aria-current={active ? 'page' : undefined}
                className={`inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-full border px-4 text-xs font-medium whitespace-nowrap ${
                  active
                    ? 'btn-gold-metallic font-semibold'
                    : 'border-[#D4AA56]/35 bg-[#0A0806] text-[#E5DDD0] hover:border-[#E8C97E] hover:text-[#FFFFFF]'
                }`}
              >
                {type.name}
                <span className={active ? '' : 'text-[#9A9082]'}>{type.count}</span>
              </SiteLink>
            );
          })}
        </nav>
      ) : null}

      <div className="mt-6 lg:grid lg:grid-cols-[14rem_1fr] lg:gap-8">
        <aside>
          <div id="shop-filters" className={`${filtersOpen ? 'mb-5' : 'hidden'} lg:mb-0 lg:block`}>
            <div className="flex min-h-11 items-center justify-between gap-3">
              <h2 className="font-sans text-sm font-semibold">{tr('Filters')}</h2>
              {activeCount > 0 ? (
                <button type="button" onClick={clearAll} className="min-h-9 cursor-pointer text-xs font-semibold text-[#E8C97E] hover:text-[#FFFFFF]">
                  {tr('Clear all')}
                </button>
              ) : null}
            </div>
            {categoryOptions.length > 1 || chosenCategories.length > 0 ? (
              <CheckList
                title={tr('Department')}
                options={categoryOptions}
                selected={chosenCategories}
                onToggle={(slug) => toggle('category', chosenCategories, slug)}
              />
            ) : null}
            <fieldset className="border-t border-[#D4AA56]/20 py-4">
              <legend className="float-left mb-2 w-full text-sm font-semibold text-[#FFFFFF]">{tr('Price')}</legend>
              <ul className="clear-both">
                {[{ id: '', label: () => tr('All prices'), count: forBands.length }, ...bandOptions].map((option) => (
                  <li key={option.id || 'all'}>
                    <label className="flex min-h-9 cursor-pointer items-center gap-2.5 text-[13px] text-[#E5DDD0] hover:text-[#FFFFFF]">
                      <input
                        type="radio"
                        name="price-band"
                        checked={(band?.id ?? '') === option.id}
                        onChange={() => change({ price: option.id })}
                        className="h-4 w-4 shrink-0 accent-[#D4AA56]"
                      />
                      <span className="flex-1">{option.label()}</span>
                      <span className="text-xs text-[#9A9082] tabular-nums">{option.count}</span>
                    </label>
                  </li>
                ))}
              </ul>
            </fieldset>
            {brandOptions.length > 1 || chosenBrands.length > 0 ? (
              <CheckList
                title={tr('Brand')}
                options={brandOptions}
                selected={chosenBrands}
                onToggle={(slug) => toggle('brand', chosenBrands, slug)}
              />
            ) : null}
            <button
              type="button"
              onClick={() => {
                setFiltersOpen(false);
                top.current?.scrollIntoView({ behavior: 'instant' });
              }}
              className="btn-gold-metallic min-h-11 w-full cursor-pointer rounded-[4px] text-xs font-semibold lg:hidden"
            >
              {tr('See the {0} results', found.length)}
            </button>
          </div>
        </aside>

        <div className="min-w-0">
          <div className="mb-4 flex items-center gap-3">
            <button
              type="button"
              aria-expanded={filtersOpen}
              aria-controls="shop-filters"
              onClick={() => setFiltersOpen((open) => !open)}
              className="inline-flex h-11 flex-1 cursor-pointer items-center justify-center gap-2 rounded-[4px] border border-[#D4AA56]/45 text-xs font-semibold text-[#E8C97E] lg:hidden"
            >
              <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
              {tr('Filters')} {activeCount > 0 ? `(${activeCount})` : ''}
            </button>
            <select
              aria-label={tr('Sort by')}
              value={sort}
              onChange={(event) => change({ sort: event.target.value })}
              className="h-11 min-w-0 flex-1 rounded-[4px] border border-[#D4AA56]/45 bg-[#14100B] px-3 text-base text-[#FFFFFF] focus:border-[#E8C97E] focus:outline-none lg:ml-auto lg:max-w-60 lg:text-sm"
            >
              {Object.entries(SORTS).map(([key, { label }]) => (
                <option key={key} value={key}>
                  {tr(label)}
                </option>
              ))}
            </select>
          </div>

          {chips.length > 0 ? (
            <ul className="mb-4 flex flex-wrap gap-2">
              {chips.map((chip) => (
                <li key={chip.id}>
                  <button
                    type="button"
                    onClick={chip.remove}
                    aria-label={tr('Remove the filter {0}', chip.label)}
                    className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-full border border-[#D4AA56]/55 bg-[#14100B] px-3 text-xs text-[#E8C97E] hover:text-[#FFFFFF]"
                  >
                    {chip.label}
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          ) : null}

          {visible.length > 0 ? (
            <ProductGrid products={visible} />
          ) : (
            <div className="rounded-[8px] border border-[#D4AA56]/25 px-5 py-14 text-center">
              <p className="text-sm text-[#D0C8BC]">{tr('No product matches this search.')}</p>
              {activeCount > 0 ? (
                <button type="button" onClick={clearAll} className="mt-3 min-h-11 cursor-pointer text-sm font-semibold text-[#E8C97E] hover:text-[#FFFFFF]">
                  {tr('Clear the filters')}
                </button>
              ) : null}
            </div>
          )}

          {lastPage > 1 ? (
            <nav aria-label={tr('Pages')} className="mt-8 flex flex-wrap items-center justify-center gap-1.5">
              {pageNumbers(page, lastPage).map((number, index) =>
                number === 0 ? (
                  <span key={`gap-${index}`} className="px-1 text-[#9A9082]">…</span>
                ) : (
                  <a
                    key={number}
                    href={addressWith({ page: number > 1 ? String(number) : '' })}
                    aria-label={tr('Page {0}', number)}
                    aria-current={number === page ? 'page' : undefined}
                    onClick={(event) => {
                      if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
                      event.preventDefault();
                      goToPage(number);
                    }}
                    className={`inline-flex h-11 min-w-11 items-center justify-center rounded-[4px] border px-2 text-sm tabular-nums ${
                      number === page
                        ? 'btn-gold-metallic font-semibold'
                        : 'border-[#D4AA56]/35 text-[#E5DDD0] hover:border-[#E8C97E] hover:text-[#FFFFFF]'
                    }`}
                  >
                    {number}
                  </a>
                ),
              )}
            </nav>
          ) : null}
        </div>
      </div>
    </div>
  );
}
