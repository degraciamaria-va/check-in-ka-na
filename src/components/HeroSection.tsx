import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { BRAND_ASSETS } from '../data/hotelData';

interface HeroSectionProps {
  onBookNow: () => void;
  onDiscover: () => void;
}

export function HeroSection({ onBookNow, onDiscover }: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="home"
      className="scroll-mt-16 relative flex min-h-[calc(100vh-4rem)] items-center overflow-hidden bg-[#183A28]"
    >
      {/* Background Architectural Photo with Fallback */}
      {!imgError ? (
        <img
          src={BRAND_ASSETS.heroTerrace}
          alt="CHECK-IN KA NA tropical-modern boutique hotel terrace overlooking the city skyline at golden hour"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-[#183A28] via-[#1E4731] to-[#0E2318]"
        />
      )}

      {/* Measured Scrim for WCAG AA Contrast */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#0D2116]/90 via-[#183A28]/60 to-[#0D2116]/45"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#0D2116]/75 via-[#0D2116]/35 to-transparent"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.26em] text-[#E6C987] uppercase">
            URBAN NATURE SANCTUARY
          </p>

          <h1
            className="font-editorial mt-5 font-semibold tracking-tight text-[#FEF9F0] [text-wrap:balance]"
            style={{ fontSize: 'clamp(2.5rem, 4.8vw, 4.25rem)', lineHeight: 1.06 }}
          >
            An Urban Escape. A Little Unexpected.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#FEF9F0]/90 sm:text-lg">
            Step away from the ordinary and into a sanctuary where nature,
            comfort, and a little mischief come together. Your room is ready.
            The city can wait.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onBookNow}
              className="inline-flex min-h-[48px] shrink-0 items-center justify-center whitespace-nowrap rounded-sm bg-[#C5A059] px-7 py-3 text-xs font-semibold tracking-[0.18em] text-[#183A28] uppercase transition-colors duration-150 hover:bg-[#D5B26E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FEF9F0]"
            >
              BOOK A ROOM
            </button>
            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                onDiscover();
              }}
              className="inline-flex min-h-[48px] shrink-0 items-center justify-center whitespace-nowrap rounded-sm border border-[#FEF9F0]/65 bg-[#0D2116]/30 px-7 py-3 text-xs font-semibold tracking-[0.18em] text-[#FEF9F0] uppercase backdrop-blur-xs transition-colors duration-150 hover:border-[#FEF9F0] hover:bg-[#FEF9F0]/12 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A059]"
            >
              DISCOVER THE SANCTUARY
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <a
        href="#about"
        onClick={(e) => {
          e.preventDefault();
          onDiscover();
        }}
        aria-label="Scroll to The Sanctuary section"
        className="group absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1.5 text-[11px] font-medium tracking-[0.22em] text-[#FEF9F0]/80 uppercase transition-colors hover:text-[#E6C987] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A059]"
      >
        <span>Scroll</span>
        <ChevronDown
          className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
          aria-hidden="true"
        />
      </a>
    </section>
  );
}
