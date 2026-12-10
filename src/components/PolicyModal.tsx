import { useEffect } from 'react';
import { X } from 'lucide-react';
import { POLICIES } from '../data/hotelData';
import { PolicyKey } from '../types/hotel';

interface PolicyModalProps {
  policyKey: PolicyKey | null;
  onClose: () => void;
}

export function PolicyModal({ policyKey, onClose }: PolicyModalProps) {
  useEffect(() => {
    if (!policyKey) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [policyKey, onClose]);

  if (!policyKey) return null;

  const content = POLICIES[policyKey];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="policy-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1710]/75 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-sm border border-[#183A28]/20 bg-[#FEF9F0] p-6 text-[#1B1C18] shadow-2xl sm:p-8 dark:border-[#FEF9F0]/20 dark:bg-[#17221C] dark:text-[#FEF9F0]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={`Close ${content.title}`}
          className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-sm text-[#56544D] hover:bg-[#183A28]/5 hover:text-[#183A28] focus-visible:outline-2 focus-visible:outline-[#C5A059] dark:text-[#CFC9BC] dark:hover:bg-[#FEF9F0]/10 dark:hover:text-[#FEF9F0]"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <p className="text-xs font-semibold tracking-[0.2em] text-[#7A5230] uppercase dark:text-[#C5A059]">
          {content.eyebrow}
        </p>
        <h3
          id="policy-modal-title"
          className="font-editorial mt-2 text-3xl font-semibold text-[#183A28] dark:text-[#FEF9F0]"
        >
          {content.title}
        </h3>

        <div className="mt-6 space-y-5 border-t border-[#183A28]/12 pt-5 dark:border-[#FEF9F0]/12">
          {content.sections.map((section) => (
            <div key={section.heading}>
              <h4 className="text-sm font-semibold text-[#183A28] dark:text-[#E6C987]">
                {section.heading}
              </h4>
              <p className="mt-1.5 text-sm leading-relaxed text-[#1B1C18]/80 dark:text-[#FEF9F0]/80">
                {section.body}
              </p>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={onClose}
          className="mt-7 inline-flex min-h-[44px] w-full items-center justify-center rounded-sm bg-[#183A28] px-6 text-xs font-semibold tracking-[0.16em] text-[#FEF9F0] uppercase hover:bg-[#224F37] dark:bg-[#C5A059] dark:text-[#183A28] dark:hover:bg-[#D5B26E]"
        >
          Close
        </button>
      </div>
    </div>
  );
}
