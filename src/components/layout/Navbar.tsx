import { Calendar, Menu, MessageCircle, Phone, ShoppingBag, User, X } from 'lucide-react';
import { useEffect, useState, type MouseEvent } from 'react';
import { useClientStore } from '../../context/ClientStoreContext';
import { BRANCH_LOCATIONS } from '../../data/brand';
import { CONTACT, t, type SiteTextKey } from '../../data/siteTexts';
import { BrandLogo } from '../brand/BrandLogo';
import { OpenNowBadge } from '../brand/BranchHours';
import { LanguageSwitch } from '../brand/LanguageSwitch';
import { LuxuryButton } from '../brand/LuxuryButton';
import { tr } from '../../lib/i18n';

export type AppPage = 'home' | 'about' | 'services' | 'products' | 'gallery' | 'contact';

interface NavbarProps {
  currentPage: AppPage;
  onNavigate: (page: AppPage, sectionId?: string) => void;
  onOpenBooking: () => void;
  onOpenCart: () => void;
  onOpenAccount: () => void;
}

const NAV_LINKS: Array<{
  labelKey: SiteTextKey;
  page: AppPage;
  href: string;
  sectionId?: string;
}> = [
  { labelKey: 'nav.home', page: 'home', href: '/' },
  { labelKey: 'nav.about', page: 'about', href: '/about' },
  { labelKey: 'nav.services', page: 'services', href: '/services' },
  { labelKey: 'nav.products', page: 'products', href: '/products' },
  { labelKey: 'nav.gallery', page: 'gallery', href: '/gallery' },
  { labelKey: 'nav.reviews', page: 'home', href: '/#reviews', sectionId: 'reviews' },
  { labelKey: 'nav.contact', page: 'contact', href: '/contact' },
];

export function Navbar({
  currentPage,
  onNavigate,
  onOpenBooking,
  onOpenCart,
  onOpenAccount,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { cartCount, currentUser } = useClientStore();

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = (
    event: MouseEvent<HTMLAnchorElement>,
    page: AppPage,
    sectionId?: string,
  ) => {
    event.preventDefault();
    setMobileOpen(false);
    onNavigate(page, sectionId);
  };

  const firstName = currentUser?.fullName.split(' ')[0];
  // Medium screens only have room for the first word of the button.
  const [bookFirstWord, ...bookOtherWords] = t('button.book').split(' ');

  const branchesWithHours = BRANCH_LOCATIONS.filter((branch) => branch.hours?.length);

  return (
    <>
    {/* Large screens: opening status of each studio and direct contacts, above the menu. */}
    <div className="hidden border-b border-[#D4AA56]/15 bg-[#0A0806] lg:block">
      <div className="mx-auto flex h-9 max-w-6xl items-center justify-between gap-6 px-8 text-xs text-[#D0C8BC]">
        <div className="flex items-center gap-6">
          {branchesWithHours.map((branch) => (
            <span key={branch.id} className="inline-flex items-center gap-2">
              <span className="text-[#9A9082]">{branch.city.replace(/\s*City$/i, '')}</span>
              <OpenNowBadge hours={branch.hours} className="text-xs! font-medium!" />
            </span>
          ))}
        </div>
        <div className="flex items-center gap-5">
          <LanguageSwitch className="h-7!" />
          <a href={CONTACT.phoneHref} className="inline-flex items-center gap-1.5 tabular-nums hover:text-[#E8C97E]">
            <Phone className="h-3.5 w-3.5 text-[#D4AA56]" aria-hidden="true" />
            {CONTACT.phone}
          </a>
          <a
            href={CONTACT.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[#E8C97E] hover:text-[#FFFFFF]"
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            WhatsApp
          </a>
        </div>
      </div>
    </div>
    <header className="sticky top-0 z-40 border-b border-[#D4AA56]/20 bg-[#050403]/95 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-2 px-4 lg:gap-4 lg:px-8">
        <BrandLogo
          variant="header"
          onClick={() => {
            setMobileOpen(false);
            onNavigate('home');
          }}
        />

        <nav
          aria-label={tr('Primary navigation')}
          className="hidden md:flex items-center gap-2.5 text-[10px] font-medium tracking-[0.06em] text-[#D0C8BC] uppercase lg:gap-4 lg:text-[11px] lg:tracking-[0.12em] xl:gap-6"
        >
          {NAV_LINKS.map((item) => {
            const isActive = item.page === currentPage && !item.sectionId;

            return (
              <a
                key={item.labelKey}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.page, item.sectionId)}
                className={`relative py-1.5 transition-colors duration-150 hover:text-[#E8C97E] whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'border-b border-[#D4AA56] text-[#E8C97E]'
                    : 'border-b border-transparent'
                }`}
              >
                {t(item.labelKey)}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          {/* Large screens have it in the bar above, where there is room. */}
          <LanguageSwitch compact className="lg:hidden" />
          <button
            type="button"
            aria-label={currentUser ? tr('Client account ({0})', currentUser.fullName) : tr('Sign in or create client account')}
            onClick={() => {
              setMobileOpen(false);
              onOpenAccount();
            }}
            className={`hidden h-10 items-center justify-center gap-1.5 rounded-[2px] border px-2.5 text-[11px] sm:inline-flex font-medium tracking-[0.08em] uppercase transition-colors cursor-pointer ${
              currentUser
                ? 'border-[#D4AA56]/60 bg-[#14100B] text-[#E8C97E] hover:border-[#E8C97E] hover:text-[#FFFFFF]'
                : 'border-[#D4AA56]/30 bg-[#0A0806] text-[#FAF6EE] hover:border-[#E8C97E] hover:text-[#E8C97E]'
            }`}
          >
            <User className="h-4 w-4 shrink-0" aria-hidden="true" />
            {firstName ? (
              <span className="hidden xl:inline max-w-[76px] truncate">{firstName}</span>
            ) : null}
          </button>

          <button
            type="button"
            aria-label={cartCount > 0 ? tr('Open beauty bag ({0} items)', cartCount) : tr('Open beauty bag')}
            onClick={() => {
              setMobileOpen(false);
              onOpenCart();
            }}
            className="relative inline-flex h-10 items-center justify-center gap-1.5 rounded-[2px] border border-[#D4AA56]/30 bg-[#0A0806] px-2.5 text-[11px] font-medium text-[#FAF6EE] transition-colors hover:border-[#E8C97E] hover:text-[#E8C97E] cursor-pointer"
          >
            <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
            {cartCount > 0 ? (
              <span className="inline-flex min-w-[18px] h-[18px] items-center justify-center rounded-[2px] bg-[#D4AA56] px-1 text-[10px] font-bold text-[#050403] tabular-nums">
                {cartCount}
              </span>
            ) : null}
          </button>

          {/* Phones book from the quick actions bar at the bottom, and from their menu. */}
          <div className="hidden sm:block">
            <LuxuryButton
              variant="primary"
              size="md"
              onClick={() => {
                setMobileOpen(false);
                onOpenBooking();
              }}
              className="max-sm:h-10 max-sm:max-w-20 max-sm:px-2.5! max-sm:tracking-[0.06em]! md:px-3 lg:px-4"
            >
              <Calendar className="h-3.5 w-3.5 max-sm:hidden" aria-hidden="true" />
              <span className="truncate">
                {bookFirstWord}
                <span className="hidden lg:inline"> {bookOtherWords.join(' ')}</span>
              </span>
            </LuxuryButton>
          </div>

          <button
            type="button"
            aria-label={mobileOpen ? tr('Close navigation menu') : tr('Open navigation menu')}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-[#D4AA56]/35 text-[#FAF6EE] transition-colors hover:border-[#E8C97E] hover:text-[#E8C97E] md:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div className="border-t border-[#D4AA56]/20 bg-[#050403] px-5 py-4 md:hidden">
          <nav aria-label={tr('Mobile navigation')} className="flex flex-col divide-y divide-[#FAF6EE]/8">
            {NAV_LINKS.map((item) => {
              const isActive = item.page === currentPage && !item.sectionId;
              return (
                <a
                  key={item.labelKey}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.page, item.sectionId)}
                  className={`flex min-h-[44px] items-center text-xs font-medium tracking-[0.16em] uppercase transition-colors hover:text-[#E8C97E] ${
                    isActive ? 'text-[#E8C97E]' : 'text-[#FAF6EE]'
                  }`}
                >
                  {t(item.labelKey)}
                </a>
              );
            })}

            <div className="grid grid-cols-2 gap-2.5 pt-4">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenAccount();
                }}
                className="flex min-h-[44px] items-center justify-center gap-2 rounded-[2px] border border-[#D4AA56]/35 bg-[#0A0806] px-3 text-[11px] font-medium tracking-[0.12em] text-[#FAF6EE] uppercase transition-colors hover:border-[#E8C97E] hover:text-[#E8C97E] cursor-pointer"
              >
                <User className="h-3.5 w-3.5 text-[#D4AA56]" aria-hidden="true" />
                {currentUser ? firstName : tr('Account')}
              </button>

              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenCart();
                }}
                className="flex min-h-[44px] items-center justify-center gap-2 rounded-[2px] border border-[#D4AA56]/35 bg-[#0A0806] px-3 text-[11px] font-medium tracking-[0.12em] text-[#FAF6EE] uppercase transition-colors hover:border-[#E8C97E] hover:text-[#E8C97E] cursor-pointer"
              >
                <ShoppingBag className="h-3.5 w-3.5 text-[#D4AA56]" aria-hidden="true" />
                {tr('Bag ({0})', cartCount)}
              </button>
            </div>

            <div className="pt-3 border-none">
              <LuxuryButton
                variant="primary"
                size="md"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenBooking();
                }}
                className="w-full"
              >
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                {t('button.book')}
              </LuxuryButton>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
    </>
  );
}
