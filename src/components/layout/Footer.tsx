import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import type { MouseEvent } from 'react';
import { BRANCH_LOCATIONS, BRAND_IDENTITY } from '../../data/brand';
import { BrandLogo } from '../brand/BrandLogo';
import type { AppPage } from './Navbar';

interface FooterProps {
  onNavigate: (page: AppPage, sectionId?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const handleNav = (
    event: MouseEvent<HTMLAnchorElement>,
    page: AppPage,
    sectionId?: string,
  ) => {
    event.preventDefault();
    onNavigate(page, sectionId);
  };

  return (
    <footer className="border-t border-[#D4AA56]/25 bg-[#050403] text-[#D0C8BC]">
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-6 sm:py-12 lg:px-8">
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-12">
          <div className="col-span-2 md:col-span-3">
            <BrandLogo variant="footer" onClick={() => onNavigate('home')} />
            <div className="mt-4 flex items-center gap-2.5">
              <a
                href={BRAND_IDENTITY.contact.phoneHref}
                aria-label="Call AFROPINAS"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#D4AA56]/55 text-[#D4AA56] transition-colors hover:border-[#E8C97E] hover:bg-[#D4AA56]/10"
              >
                <Phone className="h-3.5 w-3.5" />
              </a>
              <a
                href={BRAND_IDENTITY.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp AFROPINAS"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#D4AA56]/55 text-[#D4AA56] transition-colors hover:border-[#E8C97E] hover:bg-[#D4AA56]/10"
              >
                <MessageCircle className="h-3.5 w-3.5" />
              </a>
              <a
                href={BRAND_IDENTITY.contact.emailHref}
                aria-label="Email AFROPINAS"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#D4AA56]/55 text-[#D4AA56] transition-colors hover:border-[#E8C97E] hover:bg-[#D4AA56]/10"
              >
                <Mail className="h-3.5 w-3.5" />
              </a>
              <a
                href="/about#locations"
                onClick={(e) => handleNav(e, 'about', 'locations')}
                aria-label="AFROPINAS Locations"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#D4AA56]/55 text-[#D4AA56] transition-colors hover:border-[#E8C97E] hover:bg-[#D4AA56]/10"
              >
                <MapPin className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="col-span-1 md:col-span-2">
            <h3 className="font-sans text-[11px] font-semibold tracking-[0.16em] text-[#E8C97E] uppercase">
              Quick Links
            </h3>
            <ul className="mt-3.5 space-y-2 text-xs">
              <li>
                <a
                  href="/"
                  onClick={(e) => handleNav(e, 'home')}
                  className="transition-colors hover:text-[#FFFFFF]"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/about"
                  onClick={(e) => handleNav(e, 'about')}
                  className="transition-colors hover:text-[#FFFFFF]"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="/services"
                  onClick={(e) => handleNav(e, 'services')}
                  className="transition-colors hover:text-[#FFFFFF]"
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  href="/products"
                  onClick={(e) => handleNav(e, 'products')}
                  className="transition-colors hover:text-[#FFFFFF]"
                >
                  Products
                </a>
              </li>
              <li>
                <a
                  href="/gallery"
                  onClick={(e) => handleNav(e, 'gallery')}
                  className="transition-colors hover:text-[#FFFFFF]"
                >
                  Gallery
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  onClick={(e) => handleNav(e, 'contact')}
                  className="transition-colors hover:text-[#FFFFFF]"
                >
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          <div className="col-span-1 md:col-span-2">
            <h3 className="font-sans text-[11px] font-semibold tracking-[0.16em] text-[#E8C97E] uppercase">
              Services
            </h3>
            <ul className="mt-3.5 space-y-2 text-xs">
              <li>
                <a
                  href="/services#haircuts-hairstyling"
                  onClick={(e) => handleNav(e, 'services', 'haircuts-hairstyling')}
                  className="transition-colors hover:text-[#FFFFFF]"
                >
                  Hair &amp; Barber
                </a>
              </li>
              <li>
                <a
                  href="/services#african-hairstyles"
                  onClick={(e) => handleNav(e, 'services', 'african-hairstyles')}
                  className="transition-colors hover:text-[#FFFFFF]"
                >
                  African Hairstyles
                </a>
              </li>
              <li>
                <a
                  href="/services#nails"
                  onClick={(e) => handleNav(e, 'services', 'nails')}
                  className="transition-colors hover:text-[#FFFFFF]"
                >
                  Nails &amp; Makeup
                </a>
              </li>
              <li>
                <a
                  href="/services#photography-studio"
                  onClick={(e) => handleNav(e, 'services', 'photography-studio')}
                  className="transition-colors hover:text-[#FFFFFF]"
                >
                  Spa &amp; Photo Studio
                </a>
              </li>
            </ul>
          </div>

          <div className="col-span-2 md:col-span-3">
            <h3 className="font-sans text-[11px] font-semibold tracking-[0.16em] text-[#E8C97E] uppercase">
              Contact Info
            </h3>
            <ul className="mt-3.5 space-y-2.5 text-xs">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D4AA56]" aria-hidden="true" />
                <a
                  href="/about#locations"
                  onClick={(e) => handleNav(e, 'about', 'locations')}
                  className="transition-colors hover:text-[#FFFFFF]"
                >
                  {BRANCH_LOCATIONS[0].address}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D4AA56]" aria-hidden="true" />
                <a
                  href="/about#locations"
                  onClick={(e) => handleNav(e, 'about', 'locations')}
                  className="transition-colors hover:text-[#FFFFFF]"
                >
                  {BRANCH_LOCATIONS[1].address}
                </a>
              </li>
              <li className="flex items-center gap-2 tabular-nums">
                <Phone className="h-3.5 w-3.5 shrink-0 text-[#D4AA56]" aria-hidden="true" />
                <a href={BRAND_IDENTITY.contact.phoneHref} className="hover:text-[#FFFFFF]">
                  {BRAND_IDENTITY.contact.phone}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 shrink-0 text-[#D4AA56]" aria-hidden="true" />
                <a href={BRAND_IDENTITY.contact.emailHref} className="hover:text-[#FFFFFF]">
                  {BRAND_IDENTITY.contact.email}
                </a>
              </li>
            </ul>
          </div>

          <div className="col-span-2 md:col-span-2">
            <h3 className="font-sans text-[11px] font-semibold tracking-[0.16em] text-[#E8C97E] uppercase">
              Concierge
            </h3>
            <ul className="mt-3.5 space-y-2 text-xs">
              <li>
                <span className="block text-[#9A9082]">Call</span>
                <a
                  href={BRAND_IDENTITY.contact.phoneHref}
                  className="tabular-nums text-[#FAF6EE] hover:text-[#E8C97E]"
                >
                  {BRAND_IDENTITY.contact.phone}
                </a>
              </li>
              <li>
                <span className="block text-[#9A9082]">WhatsApp</span>
                <a
                  href={BRAND_IDENTITY.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tabular-nums text-[#FAF6EE] hover:text-[#E8C97E]"
                >
                  {BRAND_IDENTITY.contact.whatsapp}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[#FAF6EE]/10 pt-6 text-[11px] text-[#9A9082] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} AFROPINAS. All rights reserved.</p>
          <p>Pasig City · Taguig City · Philippines</p>
        </div>
      </div>
    </footer>
  );
}
