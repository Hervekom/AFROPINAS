import type { MouseEvent } from 'react';
import { DETAILED_SERVICE_CATALOG, getServiceGroup, SERVICE_SHOWCASE_CARDS } from '../../data/brand';
import { t } from '../../data/siteTexts';
import { tr } from '../../lib/i18n';
import { navigateTo } from '../../lib/shopRouter';
import { servicePagePath } from '../../pages/ServicesPage';
import { LuxuryButton } from '../brand/LuxuryButton';
import { SectionHeading } from '../brand/SectionHeading';
import { SiteIcon } from '../brand/SiteIcon';

interface ServicesShowcaseSectionProps {
  onViewAllServices?: () => void;
}

/** Opens the page inside the site, as the menu does. A new tab still works. */
function openPage(event: MouseEvent<HTMLAnchorElement>, href: string) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
  event.preventDefault();
  const [path, sectionId] = href.split('#');
  navigateTo(path);
  if (!sectionId) return;
  // The services page shows after this click: then go down to the service's heading.
  window.setTimeout(() => document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' }), 80);
}

export function ServicesShowcaseSection({ onViewAllServices }: ServicesShowcaseSectionProps) {
  // A group of services, such as Hairstyles, gets one tile: the first one,
  // titled with the group name. Its other tiles are left out. Each tile opens
  // the page of its service; a group's tile opens its first service, whose
  // page links to the others.
  const seenGroups = new Set<string>();
  const tiles = SERVICE_SHOWCASE_CARDS.flatMap((card) => {
    const service = DETAILED_SERVICE_CATALOG.find((item) => item.id === card.serviceId);
    const choices = service ? getServiceGroup(service) : [];
    if (choices.length < 2) {
      return [{ card, title: `${card.shortTitleTop} ${card.shortTitleBottom}`, href: servicePagePath(card.serviceId) }];
    }
    const group = choices[0].group?.trim() ?? '';
    if (seenGroups.has(group)) return [];
    seenGroups.add(group);
    return [{ card, title: group, href: servicePagePath(choices[0].id) }];
  });

  // Six or five tiles fit one row on a computer; more go four to a row.
  const xlBasis =
    tiles.length === 6
      ? 'xl:basis-[calc((100%-4.375rem)/6)]'
      : tiles.length === 5
        ? 'xl:basis-[calc((100%-3.5rem)/5)]'
        : 'xl:basis-[calc((100%-2.625rem)/4)]';

  return (
    <section id="services" className="bg-[#050403] py-14 sm:py-18">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t('home.services.eyebrow')}
          title={t('home.services.title')}
          align="center"
        />

        {/* Photo tiles: the picture fills the card, the title sits on a dark fade. */}
        <div className="mt-8 flex flex-wrap justify-center gap-3 sm:mt-10 sm:gap-3.5">
          {tiles.map(({ card, title, href }) => (
            <a
              key={card.id}
              href={href}
              onClick={(event) => openPage(event, href)}
              className={`group relative block aspect-[3/4] cursor-pointer overflow-hidden rounded-[8px] border border-[#D4AA56]/30 bg-[#120E0A] text-left transition-colors duration-200 hover:border-[#E8C97E] basis-[calc((100%-0.75rem)/2)] sm:basis-[calc((100%-0.875rem)/2)] lg:basis-[calc((100%-1.75rem)/3)] ${xlBasis}`}
            >
              <img
                loading="lazy"
                decoding="async"
                src={card.imageSrc}
                alt={card.imageAlt}
                referrerPolicy="no-referrer"
                className={`absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                  card.isPortrait ? 'object-top' : 'object-center'
                }`}
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,4,3,0)_40%,rgba(5,4,3,0.94)_100%)]"
              />
              <span className="absolute inset-x-0 bottom-0 p-3 sm:p-4">
                <SiteIcon iconKey={card.iconKey} className="mb-2 h-5 w-5 text-[#D4AA56] stroke-[1.4]" />
                <span className="block font-display text-xl uppercase leading-tight text-[#FFFFFF] sm:text-2xl">
                  {title}
                </span>
                <span className="mt-1.5 block text-xs font-semibold text-[#E8C97E]">
                  {tr('Discover')} <span aria-hidden="true">→</span>
                </span>
              </span>
            </a>
          ))}
        </div>

        <div className="mt-9 flex justify-center">
          {onViewAllServices ? (
            <LuxuryButton variant="primary" size="lg" onClick={onViewAllServices}>
              {t('button.allServices')}
            </LuxuryButton>
          ) : (
            <LuxuryButton variant="primary" size="lg" href="/services">
              {t('button.allServices')}
            </LuxuryButton>
          )}
        </div>
      </div>
    </section>
  );
}
