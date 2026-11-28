import { useEffect } from 'react';
import { X } from 'lucide-react';

interface InfoModalProps {
  title: string;
  subtitle?: string;
  paragraphs: string[];
  keyFacts?: { label: string; value: string }[];
  onClose: () => void;
  ctaLabel?: string;
  onCtaClick?: () => void;
}

export function InfoModal({
  title,
  subtitle,
  paragraphs,
  keyFacts,
  onClose,
  ctaLabel,
  onCtaClick,
}: InfoModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="info-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-white rounded-lg shadow-xl overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 border-b border-neutral-200 flex items-start justify-between gap-4">
          <div>
            {subtitle && (
              <p className="text-xs font-semibold tracking-wider uppercase text-[#49B675] mb-1">
                {subtitle}
              </p>
            )}
            <h3
              id="info-modal-title"
              className="font-display text-xl font-bold text-[#333333]"
            >
              {title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-9 h-9 rounded-md flex items-center justify-center text-neutral-500 hover:bg-[#F7F7F7] hover:text-[#333333] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="px-6 py-5 overflow-y-auto space-y-4 text-[15px] leading-relaxed text-[#444444]">
          {paragraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}

          {keyFacts && keyFacts.length > 0 && (
            <dl className="mt-5 pt-5 border-t border-neutral-200 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {keyFacts.map((fact) => (
                <div key={fact.label} className="bg-[#F7F7F7] rounded-md px-4 py-3">
                  <dt className="text-xs font-medium text-neutral-500">{fact.label}</dt>
                  <dd className="text-sm font-semibold text-[#333333] mt-0.5 tabular-nums">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          )}
        </div>

        <div className="px-6 py-4 bg-[#F7F7F7] border-t border-neutral-200 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-[#333333] hover:text-black transition-colors cursor-pointer"
          >
            Close
          </button>
          {ctaLabel && onCtaClick && (
            <button
              type="button"
              onClick={onCtaClick}
              className="px-5 py-2 rounded-md bg-[#EA6A54] hover:bg-[#D55540] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              {ctaLabel}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
