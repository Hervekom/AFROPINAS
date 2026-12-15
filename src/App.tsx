import { House } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/layout/Footer';
import { Navbar, type AppPage } from './components/layout/Navbar';
import { AboutBranchesSplitSection } from './components/sections/AboutBranchesSplitSection';
import { AccountDrawerModal } from './components/sections/AccountDrawerModal';
import { BookingDrawerModal, type InquiryMode } from './components/sections/BookingDrawerModal';
import { CartDrawerModal } from './components/sections/CartDrawerModal';
import { ClientTestimonialsSection } from './components/sections/ClientTestimonialsSection';
import { ConversionBannerSection } from './components/sections/ConversionBannerSection';
import { HeroSection } from './components/sections/HeroSection';
import { MetricsStripSection } from './components/sections/MetricsStripSection';
import { ServicesShowcaseSection } from './components/sections/ServicesShowcaseSection';
import { StudioMapSection } from './components/sections/StudioMapSection';
import { BEAUTY_PRODUCTS, BRANCH_LOCATIONS, DETAILED_SERVICE_CATALOG } from './data/brand';
import { t } from './data/siteTexts';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { GalleryPage } from './pages/GalleryPage';
import { ProductsPage } from './pages/ProductsPage';
import { ServicesPage } from './pages/ServicesPage';

function getPageFromLocation(): AppPage {
  if (typeof window === 'undefined') return 'home';
  const path = window.location.pathname;
  if (path.startsWith('/about') || path.startsWith('/locations')) return 'about';
  if (path.startsWith('/services')) return 'services';
  if (path.startsWith('/products')) return 'products';
  if (path.startsWith('/gallery')) return 'gallery';
  if (path.startsWith('/contact')) return 'contact';
  return 'home';
}

const ROUTE_PATHS: Record<AppPage, string> = {
  home: '/',
  about: '/about',
  services: '/services',
  products: '/products',
  gallery: '/gallery',
  contact: '/contact',
};

export default function App() {
  const [currentPage, setCurrentPage] = useState<AppPage>(getPageFromLocation);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [inquiryMode, setInquiryMode] = useState<InquiryMode>('appointment');
  const [selectedBranchId, setSelectedBranchId] = useState(BRANCH_LOCATIONS[0].id);
  const [selectedServiceTitle, setSelectedServiceTitle] = useState(DETAILED_SERVICE_CATALOG[0].title);
  const [selectedProductName, setSelectedProductName] = useState(BEAUTY_PRODUCTS[0]?.name ?? '');

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPage(getPageFromLocation());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const hashId = window.location.hash.replace(/^#/, '');
    const initialSection =
      hashId || (window.location.pathname.startsWith('/locations') ? 'locations' : '');
    if (!initialSection) return;

    const timer = window.setTimeout(() => {
      const el = document.getElementById(initialSection);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 60);

    return () => window.clearTimeout(timer);
  }, []);

  const handleNavigate = useCallback((page: AppPage, sectionId?: string) => {
    const targetPath = ROUTE_PATHS[page] ?? '/';
    const targetUrl = sectionId ? `${targetPath}#${sectionId}` : targetPath;

    if (window.location.pathname + window.location.hash !== targetUrl) {
      window.history.pushState({}, '', targetUrl);
    }

    setCurrentPage(page);

    window.requestAnimationFrame(() => {
      if (sectionId) {
        window.setTimeout(() => {
          const el = document.getElementById(sectionId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
            return;
          }
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }, 40);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  }, []);

  const handleOpenBooking = (
    branchId = BRANCH_LOCATIONS[0].id,
    serviceTitle = DETAILED_SERVICE_CATALOG[0].title,
  ) => {
    setInquiryMode('appointment');
    setSelectedBranchId(branchId);
    setSelectedServiceTitle(serviceTitle);
    setBookingOpen(true);
  };

  const handleInquireProduct = (productName: string, branchId = BRANCH_LOCATIONS[0].id) => {
    setInquiryMode('product');
    setSelectedBranchId(branchId);
    setSelectedProductName(productName);
    setBookingOpen(true);
  };

  return (
    <div id="top" className={`min-h-screen bg-[#050403] text-[#FAF6EE] ${currentPage !== 'home' ? 'max-lg:pb-20' : ''}`}>
      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenBooking={() => handleOpenBooking()}
        onOpenCart={() => setCartOpen(true)}
        onOpenAccount={() => setAccountOpen(true)}
      />

      <main>
        {currentPage === 'about' ? (
          <AboutPage
            onOpenBooking={handleOpenBooking}
            onExploreServices={() => handleNavigate('services')}
          />
        ) : currentPage === 'services' ? (
          <ServicesPage onOpenBooking={handleOpenBooking} />
        ) : currentPage === 'products' ? (
          <ProductsPage
            onInquireProduct={handleInquireProduct}
            onOpenBooking={() => handleOpenBooking()}
            onOpenCart={() => setCartOpen(true)}
          />
        ) : currentPage === 'gallery' ? (
          <GalleryPage onOpenBooking={handleOpenBooking} />
        ) : currentPage === 'contact' ? (
          <ContactPage onOpenBooking={handleOpenBooking} />
        ) : (
          <>
            <HeroSection
              onOpenBooking={() => handleOpenBooking()}
              onExploreServices={() => handleNavigate('services')}
            />
            <ServicesShowcaseSection
              onSelectServiceForBooking={(serviceTitle) => handleOpenBooking(undefined, serviceTitle)}
              onViewAllServices={() => handleNavigate('services')}
            />
            <AboutBranchesSplitSection
              onOpenBooking={(branchId) => handleOpenBooking(branchId)}
              onExploreServices={() => handleNavigate('services')}
              onExploreAbout={() => handleNavigate('about')}
            />
            <MetricsStripSection />
            <ClientTestimonialsSection onOpenAccount={() => setAccountOpen(true)} />
            <ConversionBannerSection onOpenBooking={() => handleOpenBooking()} />
          </>
        )}
        <StudioMapSection />
      </main>

      <Footer onNavigate={handleNavigate} />

      {currentPage !== 'home' ? (
        <a
          href="/"
          onClick={(event) => {
            event.preventDefault();
            handleNavigate('home');
          }}
          className="home-button btn-gold-metallic fixed bottom-4 left-4 z-30 inline-flex min-h-12 items-center gap-2 rounded-full px-5 text-sm font-semibold shadow-[0_4px_18px_rgba(0,0,0,0.6)] lg:hidden"
        >
          <House className="h-5 w-5" aria-hidden="true" />
          {t('nav.home')}
        </a>
      ) : null}

      <BookingDrawerModal
        open={bookingOpen}
        mode={inquiryMode}
        initialBranchId={selectedBranchId}
        initialServiceTitle={selectedServiceTitle}
        initialProductName={selectedProductName}
        onClose={() => setBookingOpen(false)}
      />

      <CartDrawerModal
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        onBrowseProducts={() => handleNavigate('products')}
        onOpenAccount={() => setAccountOpen(true)}
      />

      <AccountDrawerModal
        open={accountOpen}
        onClose={() => setAccountOpen(false)}
        onOpenCart={() => setCartOpen(true)}
      />
    </div>
  );
}
