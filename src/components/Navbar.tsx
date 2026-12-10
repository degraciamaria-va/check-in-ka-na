import { MouseEvent, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { BRAND_ASSETS } from '../data/hotelData';
import { HEADER_NAV_LINKS, NavSectionId } from '../utils/navigation';

interface NavbarProps {
  isDark: boolean;
  activeSection: NavSectionId;
  onNavigate: (sectionId: NavSectionId) => void;
  onToggleTheme: () => void;
  onBookNow: () => void;
}

export function Navbar({
  isDark,
  activeSection,
  onNavigate,
  onToggleTheme,
  onBookNow,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (
    e: MouseEvent<HTMLAnchorElement>,
    sectionId: NavSectionId
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(sectionId);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#183A28]/12 bg-[#FEF9F0]/95 backdrop-blur-md transition-colors duration-200 dark:border-[#FEF9F0]/12 dark:bg-[#111814]/95">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 xl:gap-8">
        {/* Zone 1: Brand mark & single-line wordmark */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, 'home')}
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A059]"
        >
          <img
            src={BRAND_ASSETS.crestNoBg}
            alt="CHECK-IN KA NA logo"
            referrerPolicy="no-referrer"
            className="h-9 w-9 shrink-0 object-contain"
          />
          <span className="font-editorial text-lg font-semibold tracking-[0.06em] text-[#183A28] dark:text-[#FEF9F0] sm:text-xl">
            CHECK-IN KA NA
          </span>
        </a>

        {/* Zone 2: Primary navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-3 lg:flex xl:gap-5"
        >
          {HEADER_NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'location' : undefined}
                onClick={(e) => handleNavClick(e, link.id)}
                className={`shrink-0 whitespace-nowrap border-b py-1 text-xs font-medium tracking-[0.14em] uppercase transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A059] ${
                  isActive
                    ? 'border-[#C5A059] text-[#183A28] dark:text-[#FEF9F0]'
                    : 'border-transparent text-[#1B1C18]/80 hover:border-[#C5A059] hover:text-[#183A28] dark:text-[#FEF9F0]/80 dark:hover:text-[#FEF9F0]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Theme toggle + Primary CTA + Mobile trigger */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-[#183A28]/15 text-[#183A28] transition-colors duration-150 hover:border-[#C5A059] hover:bg-[#183A28]/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A059] dark:border-[#FEF9F0]/20 dark:text-[#FEF9F0] dark:hover:bg-[#FEF9F0]/10"
          >
            {isDark ? (
              <Sun className="h-4 w-4 text-[#C5A059]" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4 text-[#183A28]" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={onBookNow}
            className="hidden h-10 shrink-0 items-center justify-center whitespace-nowrap rounded-sm bg-[#183A28] px-4 text-xs font-semibold tracking-[0.16em] text-[#FEF9F0] uppercase transition-colors duration-150 hover:bg-[#224F37] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A059] sm:inline-flex xl:px-5 dark:bg-[#C5A059] dark:text-[#183A28] dark:hover:bg-[#D5B26E]"
          >
            BOOK A ROOM
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-[#183A28]/15 text-[#183A28] transition-colors hover:bg-[#183A28]/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A059] lg:hidden dark:border-[#FEF9F0]/20 dark:text-[#FEF9F0] dark:hover:bg-[#FEF9F0]/10"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="border-t border-[#183A28]/10 bg-[#FEF9F0] px-4 py-5 lg:hidden dark:border-[#FEF9F0]/10 dark:bg-[#111814]"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {HEADER_NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={(e) => handleNavClick(e, link.id)}
                  className={`flex min-h-[44px] items-center rounded-sm px-3 text-sm font-medium tracking-[0.12em] uppercase transition-colors ${
                    isActive
                      ? 'bg-[#183A28]/10 text-[#183A28] dark:bg-[#FEF9F0]/12 dark:text-[#E6C987]'
                      : 'text-[#1B1C18] hover:bg-[#183A28]/5 hover:text-[#183A28] dark:text-[#FEF9F0] dark:hover:bg-[#FEF9F0]/10'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onBookNow();
              }}
              className="mt-3 flex min-h-[44px] w-full items-center justify-center rounded-sm bg-[#183A28] px-5 text-xs font-semibold tracking-[0.16em] text-[#FEF9F0] uppercase transition-colors hover:bg-[#224F37] dark:bg-[#C5A059] dark:text-[#183A28]"
            >
              BOOK A ROOM
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
