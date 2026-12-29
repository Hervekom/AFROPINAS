import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/layout/Footer';
import { MobileActionBar } from './components/layout/MobileActionBar';
import { Navbar, type AppPage } from './components/layout/Navbar';
import { AboutBranchesSplitSection } from './components/sections/AboutBranchesSplitSection';
import { AccountDrawerModal } from './components/sections/AccountDrawerModal';
import { BookingDrawerModal, type InquiryMode } from './components/sections/BookingDrawerModal';
import { ClientTestimonialsSection } from './components/sections/ClientTestimonialsSection';
import { ConversionBannerSection } from './components/sections/ConversionBannerSection';
import { HeroSection } from './components/sections/HeroSection';
import { MetricsStripSection } from './components/sections/MetricsStripSection';
import { ServicesShowcaseSection } from './components/sections/ServicesShowcaseSection';
import { ShopTeaserSection } from './components/sections/ShopTeaserSection';
import { VideoReelsSection } from './components/sections/VideoReelsSection';
import { StudioMapSection } from './components/sections/StudioMapSection';
import { BEAUTY_PRODUCTS, BRANCH_LOCATIONS, DETAILED_SERVICE_CATALOG } from './data/brand';
import { applyPageSeo, applyStructuredData } from './lib/seo';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { GalleryPage } from './pages/GalleryPage';
import { ServicesPage } from './pages/ServicesPage';
import { ShopPage } from './pages/shop/ShopPage';
import { navigateTo } from './lib/shopRouter';

function getPageFromLocation(): AppPage {
  if (typeof window === 'undefined') return 'home';
  const path = window.location.pathname;
  if (path.startsWith('/about') || path.startsWith('/locations')) return 'about';
  if (path.startsWith('/services')) return 'services';
  if (path.startsWith('/shop') || path.startsWith('/products')) return 'products';
  if (path.startsWith('/gallery')) return 'gallery';
  if (path.startsWith('/contact')) return 'contact';
  return 'home';
}

const ROUTE_PATHS: Record<AppPage, string> = {
  home: '/',
  about: '/about',
  services: '/services',
  products: '/shop',
  gallery: '/gallery',
  contact: '/contact',
};

export default function App() {
  const [currentPage, setCurrentPage] = useState<AppPage>(getPageFromLocation);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [inquiryMode, setInquiryMode] = useState<InquiryMode>('appointment');
  const [selectedBranchId, setSelectedBranchId] = useState(BRANCH_LOCATIONS[0].id);
  const [selectedServiceTitle, setSelectedServiceTitle] = useState(DETAILED_SERVICE_CATALOG[0].title);
  const [selectedServiceOption, setSelectedServiceOption] = useState('');
  const [selectedProductName, setSelectedProductName] = useState(BEAUTY_PRODUCTS[0]?.name ?? '');

  useEffect(() => {
    // The shop and the services have many pages, which set their own title and description.
    if (currentPage !== 'products' && currentPage !== 'services') applyPageSeo(currentPage);
  }, [currentPage]);

  useEffect(() => {
    applyStructuredData();
  }, []);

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

    if (window.location.pathname + window.location.search + window.location.hash !== targetUrl) {
      window.history.pushState({}, '', targetUrl);
      // The pages with several addresses, such as the shop, follow this event.
      window.dispatchEvent(new PopStateEvent('popstate'));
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
    serviceOption = '',
  ) => {
    setInquiryMode('appointment');
    setSelectedBranchId(branchId);
    setSelectedServiceTitle(serviceTitle);
    setSelectedServiceOption(serviceOption);
    setBookingOpen(true);
  };

  const handleInquireProduct = (productName: string, branchId = BRANCH_LOCATIONS[0].id) => {
    setInquiryMode('product');
    setSelectedBranchId(branchId);
    setSelectedProductName(productName);
    setBookingOpen(true);
  };

  const openBag = () => navigateTo('/shop/bag');

  return (
    <div id="top" className="min-h-screen bg-[#050403] text-[#FAF6EE] max-lg:pb-[calc(5rem+env(safe-area-inset-bottom))]">
      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenBooking={() => handleOpenBooking()}
        onOpenCart={openBag}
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
          <ShopPage
            onReserveProduct={handleInquireProduct}
            onOpenBooking={() => handleOpenBooking()}
            onOpenAccount={() => setAccountOpen(true)}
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
            <ShopTeaserSection />
            <ServicesShowcaseSection onViewAllServices={() => handleNavigate('services')} />
            <VideoReelsSection />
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
        {/* The contact page shows the studios and the map together already. */}
        {currentPage !== 'contact' ? <StudioMapSection /> : null}
      </main>

      <Footer onNavigate={handleNavigate} />

      <MobileActionBar onOpenBooking={() => handleOpenBooking()} />

      <BookingDrawerModal
        open={bookingOpen}
        mode={inquiryMode}
        initialBranchId={selectedBranchId}
        initialServiceTitle={selectedServiceTitle}
        initialServiceOption={selectedServiceOption}
        initialProductName={selectedProductName}
        onClose={() => setBookingOpen(false)}
      />

      <AccountDrawerModal
        open={accountOpen}
        onClose={() => setAccountOpen(false)}
        onOpenCart={openBag}
      />
    </div>
  );
}
