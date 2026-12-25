import { LuxuryButton } from '../../components/brand/LuxuryButton';
import { tr } from '../../lib/i18n';
import { navigateTo } from '../../lib/shopRouter';

/** Empty page with a way back to the products. */
export function NotFound({ title, text }: { title: string; text?: string }) {
  return (
    <div className="py-16 text-center">
      <h1 className="font-display text-3xl">{title}</h1>
      {text ? <p className="mx-auto mt-3 max-w-md text-sm text-[#D0C8BC]">{text}</p> : null}
      <LuxuryButton className="mt-6" onClick={() => navigateTo('/shop')}>
        {tr('Browse Products')}
      </LuxuryButton>
    </div>
  );
}
