import { Calendar, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BrandLogo } from '../components/brand/BrandLogo';
import { LuxuryButton } from '../components/brand/LuxuryButton';
import { AboutBranchesSplitSection } from '../components/sections/AboutBranchesSplitSection';
import { ConversionBannerSection } from '../components/sections/ConversionBannerSection';
import { MetricsStripSection } from '../components/sections/MetricsStripSection';
import { TeamSection } from '../components/sections/TeamSection';
import { BranchHours } from '../components/brand/BranchHours';
import { BRANCH_LOCATIONS } from '../data/brand';
import { CONTACT, t } from '../data/siteTexts';
import { tr } from '../lib/i18n';

interface AboutPageProps {
  onOpenBooking: (branchId?: string, serviceTitle?: string) => void;
  onExploreServices: () => void;
}

export function AboutPage({ onOpenBooking, onExploreServices }: AboutPageProps) {
  return (
    <div className="bg-[#050403] text-[#FAF6EE]">
      {/* Page Hero */}
      <section className="relative overflow-hidden bg-[#050403]">
        <div className="hero-ambient-glow pointer-events-none absolute inset-0" aria-hidden="true" />

        <div className="relative mx-auto max-w-6xl px-6 pt-14 pb-12 text-center lg:px-8 lg:pt-20 lg:pb-16">
          <p className="text-[11px] font-medium tracking-[0.26em] text-[#D4AA56] uppercase">
            {t('about.eyebrow')}
          </p>

          <h1 className="mt-3 font-display text-4xl font-medium uppercase tracking-[0.06em] leading-[1.06] sm:text-5xl lg:text-[58px]">
            <span className="text-champagne-gradient">{t('about.title')}</span>
          </h1>

          <div className="mx-auto mt-5 flex max-w-md items-center gap-2.5 sm:gap-3">
            <span aria-hidden="true" className="h-px flex-1 bg-[#D4AA56]/45" />
            <span className="text-[10px] font-medium tracking-[0.1em] text-[#D4AA56] uppercase whitespace-nowrap sm:text-[11px] sm:tracking-[0.2em]">
              {t('about.subtitle')}
            </span>
            <span aria-hidden="true" className="h-px flex-1 bg-[#D4AA56]/45" />
          </div>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-[#E5DDD0]">
            {t('about.text')}
          </p>

          <div className="mt-7 flex justify-center">
            <BrandLogo variant="footer" />
          </div>
        </div>
      </section>

      <MetricsStripSection />

      <div className="pt-12 sm:pt-16">
        <AboutBranchesSplitSection
          onOpenBooking={(branchId) => onOpenBooking(branchId)}
          onExploreServices={onExploreServices}
        />
      </div>

      {/* Dedicated Pasig & Taguig Locations Grid */}
      <TeamSection />

      <section id="locations" aria-label={tr('AFROPINAS locations')} className="bg-[#050403] pb-14 sm:pb-18">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="text-[11px] font-medium tracking-[0.24em] text-[#D4AA56] uppercase">
              {t('about.locations.eyebrow')}
            </span>
            <h2 className="mt-2 font-display text-3xl font-medium text-[#FFFFFF] sm:text-4xl">
              {t('about.locations.title')}
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 sm:gap-6 md:grid-cols-2">
            {BRANCH_LOCATIONS.map((branch) => (
              <article
                key={branch.id}
                className="flex flex-col justify-between rounded-[2px] border border-[#D4AA56]/38 bg-[#0A0806] p-6 sm:p-7"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#FAF6EE]/10 pb-3">
                    <span className="text-[11px] font-medium tracking-[0.2em] text-[#D4AA56] uppercase">
                      {branch.city}
                    </span>
                    <span className="text-[11px] text-[#9A9082]">{branch.availabilityNote}</span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-medium text-[#FFFFFF]">
                    {branch.name}
                  </h3>

                  <p className="mt-3 flex items-start gap-2.5 text-sm text-[#FAF6EE]">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AA56]" aria-hidden="true" />
                    <span>{branch.address}</span>
                  </p>

                  <p className="mt-3 text-xs leading-relaxed text-[#D0C8BC]">{branch.specialty}</p>
                  <BranchHours hours={branch.hours} className="mt-4" />
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#FAF6EE]/10 pt-5">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#D0C8BC]">
                    <a
                      href={CONTACT.phoneHref}
                      className="inline-flex items-center gap-1.5 hover:text-[#E8C97E]"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#D4AA56]" aria-hidden="true" />
                      <span className="tabular-nums">{CONTACT.phone}</span>
                    </a>
                    <a
                      href={CONTACT.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 hover:text-[#E8C97E]"
                    >
                      <MessageCircle className="h-3.5 w-3.5 text-[#D4AA56]" aria-hidden="true" />
                      <span>WhatsApp</span>
                    </a>
                    <a
                      href={CONTACT.emailHref}
                      className="inline-flex items-center gap-1.5 hover:text-[#E8C97E]"
                    >
                      <Mail className="h-3.5 w-3.5 text-[#D4AA56]" aria-hidden="true" />
                      <span>{tr('Email')}</span>
                    </a>
                  </div>

                  <LuxuryButton
                    variant="primary"
                    size="md"
                    onClick={() => onOpenBooking(branch.id)}
                  >
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    Book {branch.city.replace(' City', '')}
                  </LuxuryButton>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ConversionBannerSection onOpenBooking={() => onOpenBooking()} />
    </div>
  );
}
