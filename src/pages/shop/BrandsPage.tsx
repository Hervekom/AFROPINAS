import { Breadcrumbs } from '../../components/shop/Breadcrumbs';
import { getCatalog, type ShopGroup } from '../../lib/catalog';
import { tr } from '../../lib/i18n';
import { SiteLink } from '../../lib/shopRouter';

/** Every brand, in alphabetical order. */
export function BrandsPage() {
  const letters = new Map<string, ShopGroup[]>();
  for (const brand of [...getCatalog().brands].sort((a, b) => a.slug.localeCompare(b.slug))) {
    const first = brand.slug[0].toUpperCase();
    const letter = /[A-Z]/.test(first) ? first : '0-9';
    letters.set(letter, [...(letters.get(letter) ?? []), brand]);
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-5 lg:px-8 lg:py-8">
      <Breadcrumbs items={[{ name: tr('Brands') }]} />
      <h1 className="mt-3 font-display text-3xl font-medium sm:text-4xl">{tr('Brands')}</h1>
      <nav aria-label={tr('First letter')} className="mt-4 flex flex-wrap gap-1.5">
        {[...letters.keys()].map((letter) => (
          <a
            key={letter}
            href={`#brand-${letter}`}
            className="inline-flex h-10 min-w-10 items-center justify-center rounded-[4px] border border-[#D4AA56]/35 px-2 text-sm text-[#E8C97E] hover:border-[#E8C97E] hover:text-[#FFFFFF]"
          >
            {letter}
          </a>
        ))}
      </nav>
      {[...letters].map(([letter, brands]) => (
        <section key={letter} id={`brand-${letter}`} className="mt-7 scroll-mt-24 border-t border-[#D4AA56]/25 pt-4 sm:grid sm:grid-cols-[4rem_1fr]">
          <h2 className="font-display text-3xl text-[#E8C97E]">{letter}</h2>
          <ul className="mt-2 grid grid-cols-2 gap-x-6 sm:mt-0 md:grid-cols-3 lg:grid-cols-4">
            {brands.map((brand) => (
              <li key={brand.slug}>
                <SiteLink
                  href={`/shop/brand/${brand.slug}`}
                  className="flex min-h-10 items-center justify-between gap-2 text-sm text-[#E5DDD0] hover:text-[#E8C97E]"
                >
                  {brand.name}
                  <span className="text-xs text-[#9A9082] tabular-nums">{brand.count}</span>
                </SiteLink>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
