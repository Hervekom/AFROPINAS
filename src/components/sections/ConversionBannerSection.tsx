import { Calendar, MessageCircle, PhoneCall } from 'lucide-react';
import { CONTACT, t } from '../../data/siteTexts';

interface ConversionBannerSectionProps {
  onOpenBooking: () => void;
}

export function ConversionBannerSection({ onOpenBooking }: ConversionBannerSectionProps) {
  return (
    <section id="contact" className="bg-[#050403] pb-12 sm:pb-14">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-0 divide-y divide-[#D4AA56]/20 rounded-[2px] border border-[#D4AA56]/40 bg-[#080605] px-5 py-3 sm:px-8 lg:grid-cols-12 lg:divide-x lg:divide-y-0 lg:py-7">
          <div className="py-4 lg:col-span-4 lg:py-0 lg:pr-6">
            <h2 className="font-display text-2xl font-medium uppercase tracking-[0.03em] text-[#E8C97E] leading-tight">
              {t('banner.title1')}
              <span className="block text-[#FFFFFF]">{t('banner.title2')}</span>
            </h2>
            <p className="mt-1.5 text-xs text-[#D0C8BC]">
              {t('banner.text')}
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenBooking}
            className="flex min-h-[52px] items-center gap-3.5 py-4 text-left transition-colors hover:text-[#E8C97E] lg:col-span-3 lg:px-6 lg:py-0 cursor-pointer"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[2px] border border-[#D4AA56]/55 text-[#D4AA56]">
              <Calendar className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-semibold tracking-[0.12em] text-[#FFFFFF] uppercase">
                {t('button.book')}
              </p>
              <p className="mt-0.5 text-[11px] text-[#D0C8BC]">{t('banner.booking')}</p>
            </div>
          </button>

          <a
            href={CONTACT.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[52px] items-center gap-3.5 py-4 transition-colors hover:text-[#E8C97E] lg:col-span-2 lg:px-6 lg:py-0"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D4AA56]/55 text-[#D4AA56]">
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-semibold tracking-[0.12em] text-[#FFFFFF] uppercase">
                {t('banner.whatsapp.title')}
              </p>
              <p className="mt-0.5 text-[11px] text-[#D0C8BC]">{t('banner.whatsapp.text')}</p>
            </div>
          </a>

          <a
            href={CONTACT.phoneHref}
            className="flex min-h-[52px] items-center gap-3.5 py-4 transition-opacity hover:opacity-90 lg:col-span-3 lg:py-0 lg:pl-6"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D4AA56]/55 text-[#D4AA56]">
              <PhoneCall className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-[10px] font-medium tracking-[0.14em] text-[#D0C8BC] uppercase">
                {t('banner.call')}
              </p>
              <p className="mt-0.5 font-display text-xl font-semibold text-[#E8C97E] tabular-nums">
                {CONTACT.phone}
              </p>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
