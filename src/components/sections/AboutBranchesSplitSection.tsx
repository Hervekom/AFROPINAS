import { Check } from 'lucide-react';
import { t, tLines } from '../../data/siteTexts';
import { LuxuryButton } from '../brand/LuxuryButton';
import { tr } from '../../lib/i18n';

interface AboutBranchesSplitSectionProps {
  onOpenBooking: (branchId?: string) => void;
  onExploreServices?: () => void;
  onExploreAbout?: () => void;
}

export function AboutBranchesSplitSection({
  onOpenBooking,
  onExploreServices,
  onExploreAbout,
}: AboutBranchesSplitSectionProps) {
  return (
    <section id="about" className="bg-[#050403] pb-14 sm:pb-18">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-2">
          {/* Left Card: About Us with Vivid Right Salon Interior Photo */}
          <article className="relative flex min-h-[320px] flex-col justify-between overflow-hidden rounded-[2px] border border-[#D4AA56]/40 bg-[#080605] p-6 sm:min-h-[340px] sm:p-9">
            <img
                  loading="lazy"
                  decoding="async"
              src={t('image.about')}
              alt={tr('The AFROPINAS team in the Pasig salon')}
              referrerPolicy="no-referrer"
              className="pointer-events-none absolute inset-y-0 right-0 h-full w-3/4 object-contain object-bottom sm:object-cover sm:object-right"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#080605] from-50% via-[#080605]/92 via-72% to-[#080605]/45 sm:from-38% sm:via-[#080605]/85 sm:via-52% sm:to-transparent sm:to-72%"
            />

            <div className="relative z-10 max-w-xs">
              <span className="text-[11px] font-medium tracking-[0.22em] text-[#D4AA56] uppercase">
                {t('home.about.eyebrow')}
              </span>
              <h2 className="mt-2 font-display text-3xl font-medium leading-tight text-[#FFFFFF]">
                {t('home.about.title1')}
                <span className="block">{t('home.about.title2')}</span>
              </h2>
              <p className="mt-4 text-xs leading-relaxed text-[#E5DDD0]">
                {t('home.about.text')}
              </p>
            </div>

            <div className="relative z-10 mt-6">
              <p className="font-display text-3xl italic text-[#E8C97E]">
                {t('home.about.signature')}
              </p>
              <div className="mt-4">
                <LuxuryButton
                  variant="secondary"
                  size="md"
                  onClick={onExploreAbout ?? (() => onOpenBooking())}
                >
                  {t('button.about')}
                </LuxuryButton>
              </div>
            </div>
          </article>

          {/* Right Card: Pasig & Taguig Studios with Vivid Right Barber Studio Photo */}
          <article className="relative flex min-h-[320px] flex-col justify-between overflow-hidden rounded-[2px] border border-[#D4AA56]/40 bg-[#080605] p-6 sm:min-h-[340px] sm:p-9">
            <img
                  loading="lazy"
                  decoding="async"
              src={t('image.studios')}
              alt={tr('AFROPINAS Barbershop tailored fade and grooming craft')}
              referrerPolicy="no-referrer"
              className="pointer-events-none absolute inset-y-0 right-0 h-full w-3/4 object-cover object-top"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#080605] from-52% via-[#080605]/92 via-74% to-[#080605]/45 sm:from-40% sm:via-[#080605]/88 sm:via-54% sm:to-transparent sm:to-74%"
            />

            <div className="relative z-10 max-w-sm">
              <span className="text-[11px] font-medium tracking-[0.22em] text-[#D4AA56] uppercase">
                {t('home.studios.eyebrow')}
              </span>
              <h2 className="mt-2 font-display text-3xl font-medium leading-tight text-[#FFFFFF]">
                {t('home.studios.title1')}
                <span className="block">{t('home.studios.title2')}</span>
              </h2>
              <p className="mt-3 text-xs leading-relaxed text-[#E5DDD0]">
                {t('home.studios.text')}
              </p>

              <ul className="mt-4 space-y-2">
                {tLines('home.studios.points').map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs text-[#FAF6EE]">
                    <Check
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D4AA56]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative z-10 mt-6">
              {onExploreServices ? (
                <LuxuryButton variant="primary" size="md" onClick={onExploreServices}>
                  {t('button.services')}
                </LuxuryButton>
              ) : (
                <LuxuryButton variant="primary" size="md" href="/services">
                  {t('button.services')}
                </LuxuryButton>
              )}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
