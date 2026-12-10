import { useState } from 'react';
import { EXPERIENCES } from '../data/hotelData';
import { BrandCrest } from './BrandCrest';

export function ExperiencesSection() {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section
      id="experiences"
      className="scroll-mt-16 border-b border-[#183A28]/10 bg-[#F8F3EA] py-20 dark:border-[#FEF9F0]/10 dark:bg-[#151F19] lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.24em] text-[#7A5230] uppercase dark:text-[#C5A059]">
            SIGNATURE EXPERIENCES
          </p>
          <h2 className="font-editorial mt-3 text-3xl font-semibold tracking-tight text-[#183A28] [text-wrap:balance] sm:text-4xl lg:text-5xl dark:text-[#FEF9F0]">
            Hospitality, With a Twist.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#1B1C18]/80 dark:text-[#FEF9F0]/80">
            Four deliberate rituals that replace stiff hotel formalities with
            warmth, quiet discretion, and unmistakable character.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {EXPERIENCES.map((exp) => (
            <article
              key={exp.id}
              className="group flex flex-col overflow-hidden rounded-sm border border-[#183A28]/12 bg-[#FFFFFF] transition-colors duration-200 dark:border-[#FEF9F0]/12 dark:bg-[#1B2820]"
            >
              {/* Visual Frame: 4:3 */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#183A28]">
                {exp.visualType === 'photo' &&
                exp.image &&
                !failedImages[exp.id] ? (
                  <div className="h-full w-full transition-transform duration-300 group-hover:scale-[1.03]">
                    <img
                      src={exp.image}
                      alt={exp.imageAlt ?? exp.title}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [exp.id]: true }))
                      }
                      className={`h-full w-full object-cover ${
                        exp.imagePosition ?? 'object-center'
                      }`}
                    />
                  </div>
                ) : exp.plateTone === 'forest' ? (
                  <PrivacyConciergePlate />
                ) : (
                  <QuietHoursPlate />
                )}
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.18em] text-[#7A5230] uppercase dark:text-[#C5A059]">
                    {exp.eyebrow}
                  </p>
                  <h3 className="font-editorial mt-1.5 text-lg font-semibold leading-snug text-[#183A28] xl:text-xl dark:text-[#FEF9F0]">
                    {exp.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#1B1C18]/80 sm:text-[13px] dark:text-[#FEF9F0]/80">
                    {exp.summary}
                  </p>
                </div>

                <p className="mt-4 border-t border-[#183A28]/10 pt-3 text-[11px] leading-snug tracking-[0.04em] text-[#56544D] dark:border-[#FEF9F0]/10 dark:text-[#CFC9BC]">
                  {exp.detail}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function PrivacyConciergePlate() {
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#183A28] via-[#132E20] to-[#0D2016] p-8 text-[#FEF9F0]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-sm border border-[#C5A059]/30"
      />
      <svg
        viewBox="0 0 180 180"
        className="h-36 w-36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect
          x="52"
          y="22"
          width="76"
          height="136"
          rx="38"
          fill="#11291C"
          stroke="#C5A059"
          strokeWidth="1.5"
        />
        <circle
          cx="90"
          cy="52"
          r="13"
          stroke="#C5A059"
          strokeWidth="1.5"
        />
        <line
          x1="68"
          y1="82"
          x2="112"
          y2="82"
          stroke="#C5A059"
          strokeOpacity="0.55"
          strokeWidth="1"
        />
        <text
          x="90"
          y="102"
          textAnchor="middle"
          fill="#E6C987"
          fontSize="8.5"
          letterSpacing="2.4"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          QUIET REST
        </text>
        <text
          x="90"
          y="117"
          textAnchor="middle"
          fill="#FEF9F0"
          fillOpacity="0.8"
          fontSize="7"
          letterSpacing="1.5"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          PASS-THROUGH
        </text>
      </svg>
      <div className="mt-2 flex items-center gap-2 text-[11px] tracking-[0.22em] text-[#E6C987] uppercase">
        <BrandCrest className="h-4 w-4" />
        <span>Brushed Brass Crest</span>
      </div>
    </div>
  );
}

function QuietHoursPlate() {
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#2B2118] via-[#412E1E] to-[#1D150F] p-8 text-[#FEF9F0]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-sm border border-[#C5A059]/35"
      />
      <svg
        viewBox="0 0 220 140"
        className="h-36 w-52"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Architectural teak desk silhouette */}
        <line
          x1="28"
          y1="96"
          x2="192"
          y2="96"
          stroke="#C5A059"
          strokeWidth="2"
        />
        <line
          x1="48"
          y1="96"
          x2="48"
          y2="124"
          stroke="#C5A059"
          strokeOpacity="0.7"
          strokeWidth="1.5"
        />
        <line
          x1="172"
          y1="96"
          x2="172"
          y2="124"
          stroke="#C5A059"
          strokeOpacity="0.7"
          strokeWidth="1.5"
        />
        {/* Brass desk lamp */}
        <path
          d="M68 96V64C68 52 76 46 88 46"
          stroke="#E6C987"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M84 46H104L98 56H82L84 46Z"
          fill="#C5A059"
          fillOpacity="0.85"
        />
        {/* Pour-over carafe */}
        <path
          d="M142 74H158L162 96H138L142 74Z"
          stroke="#FEF9F0"
          strokeOpacity="0.85"
          strokeWidth="1.4"
        />
        <path
          d="M140 66L150 74L160 66H140Z"
          stroke="#C5A059"
          strokeWidth="1.3"
        />
        {/* Window arch */}
        <path
          d="M98 96V38C98 24 122 24 122 38V96"
          stroke="#FEF9F0"
          strokeOpacity="0.22"
          strokeWidth="1.2"
        />
      </svg>
      <p className="mt-2 text-[11px] tracking-[0.22em] text-[#E6C987] uppercase">
        07:00 – 11:00 · Acoustic Conservatory
      </p>
    </div>
  );
}
