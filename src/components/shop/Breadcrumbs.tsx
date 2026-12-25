import { ChevronRight } from 'lucide-react';
import { tr } from '../../lib/i18n';
import { SiteLink } from '../../lib/shopRouter';

export interface Crumb {
  name: string;
  href?: string;
}

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label={tr('You are here')} className="text-xs text-[#9A9082]">
      <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
        {[{ name: tr('Shop'), href: '/shop' }, ...items].map((item, index) => (
          <li
            key={`${index}-${item.name}`}
            // The title right below repeats a long last step on phones.
            className={`min-w-0 items-center gap-1.5 ${index > 1 && !item.href ? 'hidden sm:flex' : 'flex'}`}
          >
            {index > 0 ? <ChevronRight className="h-3 w-3 shrink-0" aria-hidden="true" /> : null}
            {item.href ? (
              <SiteLink href={item.href} className="py-1 text-[#D0C8BC] hover:text-[#E8C97E]">
                {item.name}
              </SiteLink>
            ) : (
              <span aria-current="page" className="line-clamp-1">{item.name}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
