interface BrandCrestProps {
  className?: string;
}

export function BrandCrest({ className = 'w-8 h-8' }: BrandCrestProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="crestGold" x1="12" y1="8" x2="52" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E6C987" />
          <stop offset="50%" stopColor="#C5A059" />
          <stop offset="100%" stopColor="#8E6728" />
        </linearGradient>
        <linearGradient id="crestWood" x1="18" y1="20" x2="46" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#A97C46" />
          <stop offset="100%" stopColor="#6D4626" />
        </linearGradient>
      </defs>
      {/* Core peeled fruit body */}
      <path
        d="M35.5 8.5C38.2 13.8 39.2 21.2 36.2 29.8C34.2 35.6 30.8 40.2 26.2 44.5C24.2 46.4 20.8 45.2 21.8 42.5C24.8 34.8 26.8 27.6 26.8 18.8C26.8 14.2 29.5 9.2 33.4 7.6C34.3 7.2 35.1 7.7 35.5 8.5Z"
        fill="url(#crestGold)"
      />
      {/* Left curl peel */}
      <path
        d="M27.4 24.8C21.2 24.5 14.5 29.2 12.6 35.8C12 37.8 14.6 38.6 16.4 36.9C19.2 34.3 22.8 32.5 26.5 32.8"
        stroke="url(#crestWood)"
        strokeWidth="3.2"
        strokeLinecap="round"
        fill="url(#crestGold)"
        fillOpacity="0.35"
      />
      {/* Right curl peel */}
      <path
        d="M37.4 25.4C43.8 25.8 49.4 31.2 50.2 38.4C50.4 40.5 47.6 41.2 46.1 39.4C43.4 36.1 40.2 34.2 36.3 33.9"
        stroke="url(#crestWood)"
        strokeWidth="3.2"
        strokeLinecap="round"
        fill="url(#crestGold)"
        fillOpacity="0.35"
      />
      {/* Lower sweeping base */}
      <path
        d="M27.5 34.2C23.5 41.8 19.6 49.2 22.8 54.4C24.4 57 29.5 56.2 33.4 51.8C37.2 47.5 38.6 40.8 36.2 34.5"
        fill="url(#crestWood)"
        stroke="url(#crestGold)"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Subtle architectural highlight */}
      <path
        d="M32.8 11.8C34.2 15.8 34.4 21.4 32.4 28.4"
        stroke="#FEF9F0"
        strokeOpacity="0.55"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}
