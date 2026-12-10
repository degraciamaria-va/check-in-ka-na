import { MouseEvent } from 'react';
import { ArrowUp } from 'lucide-react';
import { BRAND_ASSETS } from '../data/hotelData';
import { PolicyKey } from '../types/hotel';
import { FOOTER_NAV_LINKS, NavSectionId } from '../utils/navigation';

interface FooterProps {
  onOpenPolicy: (key: PolicyKey) => void;
  onNavigate: (sectionId: NavSectionId) => void;
}

export function Footer({ onOpenPolicy, onNavigate }: FooterProps) {
  const scrollToTop = () => {
    onNavigate('home');
  };

  const handleLinkClick = (
    e: MouseEvent<HTMLAnchorElement>,
    sectionId: NavSectionId
  ) => {
    e.preventDefault();
    onNavigate(sectionId);
  };

  return (
    <footer className="bg-[#183A28] text-[#FEF9F0]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-col justify-between gap-10 border-b border-[#FEF9F0]/15 pb-12 lg:flex-row lg:items-end">
          {/* Logo & Tagline */}
          <div className="max-w-sm">
            <div className="flex items-center gap-3.5">
              <img
                src={BRAND_ASSETS.crestNoBg}
                alt="CHECK-IN KA NA Urban Nature Sanctuary emblem"
                referrerPolicy="no-referrer"
                className="h-11 w-11 shrink-0 object-contain"
              />
              <div>
                <p className="font-editorial text-2xl font-semibold tracking-[0.06em] text-[#E6C987]">
                  CHECK-IN KA NA
                </p>
                <p className="text-[11px] font-medium tracking-[0.22em] text-[#FEF9F0]/75 uppercase">
                  Urban Nature Sanctuary
                </p>
              </div>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-[#FEF9F0]/75">
              A tropical-modern boutique sanctuary crafted for unhurried nights,
              warm conversation, and quiet mornings above the city.
            </p>
          </div>

          {/* Navigation Links */}
          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap gap-x-7 gap-y-3"
          >
            {FOOTER_NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.id)}
                className="whitespace-nowrap text-[10px] font-medium tracking-[0.14em] text-[#FEF9F0]/80 uppercase transition-colors hover:text-[#E6C987] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A059]"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Bottom Copyright & Policies */}
        <div className="mt-8 flex flex-col items-start justify-between gap-6 text-xs text-[#FEF9F0]/70 sm:flex-row sm:items-center">
          <p>
            &copy; 2025 CHECK-IN KA NA — Urban Nature Sanctuary. All rights
            reserved.
          </p>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <button
              type="button"
              onClick={() => onOpenPolicy('privacy')}
              className="transition-colors hover:text-[#E6C987] focus-visible:outline-2 focus-visible:outline-[#C5A059]"
            >
              Privacy Notice
            </button>
            <button
              type="button"
              onClick={() => onOpenPolicy('booking')}
              className="transition-colors hover:text-[#E6C987] focus-visible:outline-2 focus-visible:outline-[#C5A059]"
            >
              Booking Information
            </button>
            <button
              type="button"
              onClick={() => onOpenPolicy('terms')}
              className="transition-colors hover:text-[#E6C987] focus-visible:outline-2 focus-visible:outline-[#C5A059]"
            >
              Terms &amp; Conditions
            </button>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 font-semibold tracking-[0.14em] text-[#E6C987] uppercase transition-colors hover:text-[#FEF9F0] focus-visible:outline-2 focus-visible:outline-[#C5A059]"
            >
              <span>BACK TO TOP</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
