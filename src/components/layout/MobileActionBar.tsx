import { Calendar, MessageCircle, Navigation, Phone } from 'lucide-react';
import { CONTACT, t } from '../../data/siteTexts';
import { tr } from '../../lib/i18n';

const linkClass =
  'flex min-h-14 flex-col items-center justify-center gap-1 rounded-[10px] text-[11px] font-medium text-[#E5DDD0] transition-colors active:bg-[#D4AA56]/10';

/** The four actions that bring clients, under the thumb on phones and tablets. */
export function MobileActionBar({ onOpenBooking }: { onOpenBooking: () => void }) {
  return (
    <nav
      aria-label={tr('Quick actions')}
      className="mobile-action-bar fixed inset-x-0 bottom-0 z-30 border-t border-[#D4AA56]/30 bg-[#0A0806]/95 px-2 pt-2 backdrop-blur-md lg:hidden"
      style={{ paddingBottom: 'max(0.5rem, env(safe-area-inset-bottom))' }}
    >
      <div className="mx-auto grid max-w-md grid-cols-[1.35fr_1fr_1fr_1fr] gap-1.5">
        <button
          type="button"
          onClick={onOpenBooking}
          className="btn-gold-metallic flex min-h-14 cursor-pointer flex-col items-center justify-center gap-1 rounded-[10px] text-[11px] font-semibold"
        >
          <Calendar className="h-5 w-5" aria-hidden="true" />
          {t('mobileBar.book')}
        </button>
        <a href={CONTACT.whatsappHref} target="_blank" rel="noopener noreferrer" className={linkClass}>
          <MessageCircle className="h-5 w-5 text-[#D4AA56]" aria-hidden="true" />
          WhatsApp
        </a>
        <a href={CONTACT.phoneHref} className={linkClass}>
          <Phone className="h-5 w-5 text-[#D4AA56]" aria-hidden="true" />
          {t('mobileBar.call')}
        </a>
        {/* The map section, on every page, lets the client pick a studio first. */}
        <a
          href="#map"
          onClick={(event) => {
            event.preventDefault();
            document.getElementById('map')?.scrollIntoView({ behavior: 'smooth' });
          }}
          className={linkClass}
        >
          <Navigation className="h-5 w-5 text-[#D4AA56]" aria-hidden="true" />
          {t('mobileBar.directions')}
        </a>
      </div>
    </nav>
  );
}
