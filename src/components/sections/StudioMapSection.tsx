import { MapPin, Navigation } from 'lucide-react';
import { useState } from 'react';
import { BRANCH_LOCATIONS, type BranchLocation } from '../../data/brand';
import { branchLabel } from '../../lib/booking';
import { getLang, tr } from '../../lib/i18n';
import { t } from '../../data/siteTexts';
import { OpenNowBadge } from '../brand/BranchHours';
import { LuxuryButton } from '../brand/LuxuryButton';
import { SectionHeading } from '../brand/SectionHeading';

/** What Google Maps searches for: the exact place if one was given, else the address. */
export function placeOf(branch: BranchLocation): string {
  return branch.mapPlace.trim() || [branch.address, branch.city, 'Philippines'].filter(Boolean).join(', ');
}

export function StudioMapSection() {
  const [branchId, setBranchId] = useState(BRANCH_LOCATIONS[0].id);
  const branch = BRANCH_LOCATIONS.find((item) => item.id === branchId) ?? BRANCH_LOCATIONS[0];
  const place = encodeURIComponent(placeOf(branch));

  return (
    <section id="map" className="border-t border-[#D4AA56]/25 bg-[#050403] py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={t('map.eyebrow')} title={t('map.title')} align="center" />

        <div className="mt-8 grid gap-4 lg:grid-cols-12">
          <div className="flex flex-col gap-3 lg:col-span-4">
            {BRANCH_LOCATIONS.map((item) => {
              const active = item.id === branch.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setBranchId(item.id)}
                  className={`cursor-pointer rounded-[2px] border p-4 text-left transition-colors ${
                    active
                      ? 'border-[#D4AA56] bg-[#14100B]'
                      : 'border-[#D4AA56]/30 bg-[#0A0806] hover:border-[#D4AA56]/70'
                  }`}
                >
                  <span className="block text-[11px] font-medium tracking-[0.18em] text-[#D4AA56] uppercase">
                    {item.city}
                  </span>
                  <span className="mt-1 block font-display text-xl text-[#FFFFFF]">{item.name}</span>
                  <span className="mt-1.5 flex items-start gap-2 text-sm text-[#E5DDD0]">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AA56]" aria-hidden="true" />
                    {item.address}
                  </span>
                  <OpenNowBadge hours={item.hours} className="mt-2" />
                </button>
              );
            })}
            <LuxuryButton
              variant="primary"
              size="md"
              href={`https://www.google.com/maps/dir/?api=1&destination=${place}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Navigation className="h-4 w-4" aria-hidden="true" />
              {t('map.button')}
            </LuxuryButton>
          </div>

          <iframe
            key={branch.id}
            title={tr('Map of {0}', branchLabel(branch))}
            src={`https://www.google.com/maps?q=${place}&z=16&hl=${getLang()}&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="h-80 w-full rounded-[2px] border border-[#D4AA56]/38 bg-[#14100B] sm:h-96 lg:col-span-8 lg:h-full lg:min-h-96"
          />
        </div>
      </div>
    </section>
  );
}
