import { Breadcrumbs } from '../../components/shop/Breadcrumbs';
import { ProductGrid } from '../../components/shop/ProductCard';
import { getCatalog } from '../../lib/catalog';
import { tr } from '../../lib/i18n';
import { favorites } from '../../lib/shopLists';
import { NotFound } from './NotFound';

export function FavoritesPage() {
  const { byId } = getCatalog();
  const products = favorites.use().flatMap((id) => byId.get(id) ?? []);
  return (
    <div className="mx-auto max-w-6xl px-4 py-5 lg:px-8 lg:py-8">
      <Breadcrumbs items={[{ name: tr('My favorites') }]} />
      {products.length > 0 ? (
        <>
          <h1 className="mt-3 mb-6 font-display text-3xl font-medium sm:text-4xl">{tr('My favorites')}</h1>
          <ProductGrid products={products} />
        </>
      ) : (
        <NotFound
          title={tr('No favorites yet')}
          text={tr('Tap the heart on a product to find it here. Your favorites are kept on this device.')}
        />
      )}
    </div>
  );
}
