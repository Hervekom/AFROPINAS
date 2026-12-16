import { X } from 'lucide-react';
import { useState } from 'react';
import { DETAILED_SERVICE_CATALOG, getServiceGroup, getServiceTitle, SERVICE_SHOWCASE_CARDS } from '../../data/brand';
import { t } from '../../data/siteTexts';
import { tr } from '../../lib/i18n';
import { LuxuryButton } from '../brand/LuxuryButton';
import { SectionHeading } from '../brand/SectionHeading';
import { SiteIcon } from '../brand/SiteIcon';

interface ServicesShowcaseSectionProps {
  onSelectServiceForBooking: (serviceTitle: string) => void;
  onViewAllServices?: () => void;
}

export function ServicesShowcaseSection({
  onSelectServiceForBooking,
  onViewAllServices,
}: ServicesShowcaseSectionProps) {
  const [openTileId, setOpenTileId] = useState<string | null>(null);

  // A group of services, such as Hairstyles, gets one tile: the first one,
  // titled with the group name. Its other tiles are left out.
  const seenGroups = new Set<string>();
  const tiles = SERVICE_SHOWCASE_CARDS.flatMap((card) => {
    const service = DETAILED_SERVICE_CATALOG.find((item) => item.id === card.serviceId);
    const choices = service ? getServiceGroup(service) : [];
    if (choices.length < 2) return [{ card, title: `${card.shortTitleTop} ${card.shortTitleBottom}`, choices: [] }];
    const group = choices[0].group?.trim() ?? '';
    if (seenGroups.has(group)) return [];
    seenGroups.add(group);
    return [{ card, title: group, choices }];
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
          {tiles.map(({ card, title, choices }) => (
            <div key={card.id} className={`relative basis-[calc((100%-0.75rem)/2)] sm:basis-[calc((100%-0.875rem)/2)] lg:basis-[calc((100%-1.75rem)/3)] ${xlBasis}`}>
            <button
              type="button"
              aria-expanded={choices.length > 0 ? openTileId === card.id : undefined}
              onClick={() =>
                choices.length > 0
                  ? setOpenTileId(card.id)
                  : onSelectServiceForBooking(getServiceTitle(card.serviceId))
              }
              className="group relative aspect-[3/4] cursor-pointer overflow-hidden rounded-[8px] border border-[#D4AA56]/30 bg-[#120E0A] text-left transition-colors duration-200 hover:border-[#E8C97E] block w-full"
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
              <span className={`absolute inset-x-0 bottom-0 p-3 sm:p-4 ${openTileId === card.id ? 'invisible' : ''}`}>
                <SiteIcon iconKey={card.iconKey} className="mb-2 h-5 w-5 text-[#D4AA56] stroke-[1.4]" />
                <span className="block font-display text-xl uppercase leading-tight text-[#FFFFFF] sm:text-2xl">
                  {title}
                </span>
                <span className="mt-1.5 block text-xs font-semibold text-[#E8C97E]">
                  {t('mobileBar.book')} <span aria-hidden="true">→</span>
                </span>
              </span>
            </button>
            {choices.length > 0 && openTileId === card.id ? (
              <div className="absolute inset-0 z-10 flex flex-col justify-end gap-2 rounded-[8px] border border-[#E8C97E] bg-[linear-gradient(180deg,rgba(5,4,3,0.55)_0%,rgba(5,4,3,0.92)_45%,rgba(5,4,3,0.98)_100%)] p-3 sm:p-4">
                <button
                  type="button"
                  onClick={() => setOpenTileId(null)}
                  aria-label={tr('Close')}
                  className="absolute top-2 right-2 inline-flex h-10 w-10 cursor-pointer items-center justify-center text-[#D0C8BC] hover:text-[#FFFFFF]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
                <p className="font-display text-xl uppercase leading-tight text-[#FFFFFF] sm:text-2xl">{title}</p>
                <p className="-mt-1 mb-0.5 text-[11px] text-[#D0C8BC]">{tr('Choose your hair type')}</p>
                {choices.map((choice) => (
                  <button
                    key={choice.id}
                    type="button"
                    onClick={() => {
                      setOpenTileId(null);
                      onSelectServiceForBooking(choice.title);
                    }}
                    className="flex min-h-11 cursor-pointer items-center justify-between gap-2 rounded-[6px] border border-[#D4AA56]/70 bg-[#050403]/60 px-3 text-left text-xs font-semibold text-[#F5DFAC] transition-colors hover:border-[#E8C97E] hover:bg-[#E8C97E] hover:text-[#1A1206]"
                  >
                    {choice.variantLabel || choice.title}
                    <span aria-hidden="true">→</span>
                  </button>
                ))}
              </div>
            ) : null}
            </div>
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
