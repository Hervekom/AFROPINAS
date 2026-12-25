import { CheckCircle2, X } from 'lucide-react';
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { useClientStore } from '../../context/ClientStoreContext';
import type { ShopProduct } from '../../lib/catalog';
import { tr } from '../../lib/i18n';
import { SiteLink } from '../../lib/shopRouter';
import { ShareDialog } from './ShareProduct';

interface ShopActions {
  /** Adds to the bag and confirms it at the bottom of the screen. */
  addToBag: (product: ShopProduct, quantity?: number) => void;
  share: (product: ShopProduct) => void;
}

const ShopActionsContext = createContext<ShopActions | null>(null);

export function ShopActionsProvider({ children }: { children: ReactNode }) {
  const { addToCart } = useClientStore();
  const [added, setAdded] = useState<{ name: string; at: number } | null>(null);
  const [shared, setShared] = useState<ShopProduct | null>(null);

  useEffect(() => {
    if (!added) return;
    const timer = window.setTimeout(() => setAdded(null), 4000);
    return () => window.clearTimeout(timer);
  }, [added]);

  const closeShare = useCallback(() => setShared(null), []);
  const actions = useMemo<ShopActions>(
    () => ({
      addToBag: (product, quantity = 1) => {
        addToCart(product, quantity);
        setAdded({ name: product.name, at: Date.now() });
      },
      share: setShared,
    }),
    [addToCart],
  );

  return (
    <ShopActionsContext.Provider value={actions}>
      {children}
      <div
        aria-live="polite"
        className="pointer-events-none fixed inset-x-0 bottom-[calc(5.5rem+env(safe-area-inset-bottom))] z-40 flex justify-center px-3 lg:bottom-6"
      >
        {added ? (
          <div className="pointer-events-auto flex w-full max-w-md items-center gap-3 rounded-[8px] border border-[#D4AA56]/60 bg-[#14100B] py-2 pr-2 pl-4 shadow-2xl">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-[#D4AA56]" aria-hidden="true" />
            <p className="min-w-0 flex-1 text-xs text-[#D0C8BC]">
              <span className="block font-semibold text-[#FFFFFF]">{tr('Added to your bag')}</span>
              <span className="block truncate">{added.name}</span>
            </p>
            <SiteLink
              href="/shop/bag"
              onClick={() => setAdded(null)}
              className="btn-gold-metallic shrink-0 rounded-[4px] px-3 py-2.5 text-xs font-semibold"
            >
              {tr('View bag')}
            </SiteLink>
            <button
              type="button"
              onClick={() => setAdded(null)}
              aria-label={tr('Close')}
              className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center text-[#9A9082] hover:text-[#FFFFFF]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        ) : null}
      </div>
      {shared ? <ShareDialog product={shared} onClose={closeShare} /> : null}
    </ShopActionsContext.Provider>
  );
}

export function useShopActions(): ShopActions {
  const actions = useContext(ShopActionsContext);
  if (!actions) throw new Error('useShopActions must be used inside ShopActionsProvider');
  return actions;
}
