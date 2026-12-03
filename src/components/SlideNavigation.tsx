'use client';

import { ChevronLeft, ChevronRight, LogOut } from 'lucide-react';
import { PRESENTATION_SECTIONS } from '@/data/sections';
import { useLanguage } from '@/context/LanguageContext';

interface SlideNavigationProps {
  currentIndex: number;
  totalSlides: number;
  mode: 'website' | 'presentation';
  isFullscreen: boolean;
  onPrev: () => void;
  onNext: () => void;
  onSelectSlide: (index: number) => void;
  onExitPresentation: () => void;
}

export function SlideNavigation({
  currentIndex,
  totalSlides,
  mode,
  isFullscreen,
  onPrev,
  onNext,
  onSelectSlide,
  onExitPresentation,
}: SlideNavigationProps) {
  const { lang, isRtl } = useLanguage();
  const isAr = lang === 'ar';

  const isFirst = currentIndex === 0;
  const isLast = currentIndex === totalSlides - 1;
  const prevSec = !isFirst ? PRESENTATION_SECTIONS[currentIndex - 1] : null;
  const nextSec = !isLast ? PRESENTATION_SECTIONS[currentIndex + 1] : null;

  const PrevIcon = isRtl ? ChevronRight : ChevronLeft;
  const NextIcon = isRtl ? ChevronLeft : ChevronRight;

  if (mode === 'website') {
    return (
      <div
        className="fixed z-30 flex items-center gap-1 bg-white/95 backdrop-blur-md border border-[#4580A8]/20 rounded-full px-1.5 py-1 shadow-lg"
        style={{
          bottom: 'max(0.75rem, env(safe-area-inset-bottom, 0px))',
          left: isRtl ? 'max(0.75rem, env(safe-area-inset-left, 0px))' : undefined,
          right: !isRtl ? 'max(0.75rem, env(safe-area-inset-right, 0px))' : undefined,
        }}
      >
        <button
          type="button"
          onClick={onPrev}
          disabled={isFirst}
          title={
            prevSec
              ? `${isAr ? 'القسم السابق' : 'Previous'}: ${isAr ? prevSec.titleAr : prevSec.titleEn}`
              : isAr
              ? 'القسم السابق'
              : 'Previous'
          }
          aria-label={isAr ? 'القسم السابق' : 'Previous section'}
          className="min-w-[44px] min-h-[44px] sm:min-w-[36px] sm:min-h-[36px] flex items-center justify-center rounded-full text-[#244F6E] hover:bg-[#EBF2F7] disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
        >
          <PrevIcon className="w-5 h-5 sm:w-4 sm:h-4" />
        </button>
        <span dir="ltr" className="font-mono-num text-[11px] font-bold text-[#244F6E] px-1">
          {String(currentIndex + 1).padStart(2, '0')}/{String(totalSlides).padStart(2, '0')}
        </span>
        <button
          type="button"
          onClick={onNext}
          disabled={isLast}
          title={
            nextSec
              ? `${isAr ? 'القسم التالي' : 'Next'}: ${isAr ? nextSec.titleAr : nextSec.titleEn}`
              : isAr
              ? 'القسم التالي'
              : 'Next'
          }
          aria-label={isAr ? 'القسم التالي' : 'Next section'}
          className="min-w-[44px] min-h-[44px] sm:min-w-[36px] sm:min-h-[36px] flex items-center justify-center rounded-full text-[#244F6E] hover:bg-[#EBF2F7] disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
        >
          <NextIcon className="w-5 h-5 sm:w-4 sm:h-4" />
        </button>
      </div>
    );
  }

  return (
    <div className="fixed bottom-0 inset-x-0 z-40 pb-safe bg-[#1B3A52]/95 border-t border-white/15 backdrop-blur-md text-white">
      <div className="max-w-7xl mx-auto px-safe sm:px-6 h-14 flex items-center justify-between gap-2">
        {/* Previous */}
        <button
          type="button"
          onClick={onPrev}
          disabled={isFirst}
          className="inline-flex items-center justify-center gap-1.5 min-h-[44px] min-w-[44px] px-3 rounded-xl bg-white/10 hover:bg-white/20 disabled:opacity-35 disabled:pointer-events-none text-xs font-bold transition-colors cursor-pointer"
        >
          <PrevIcon className="w-4 h-4" />
          <span>{isAr ? 'السابق' : 'Prev'}</span>
          {prevSec && (
            <span className="hidden md:inline text-white/70">
              · {isAr ? prevSec.titleAr : prevSec.titleEn}
            </span>
          )}
        </button>

        {/* Slide quick dots */}
        <div className="flex items-center gap-3">
          <div className="hidden md:flex items-center gap-1">
            {PRESENTATION_SECTIONS.map((sec) => (
              <button
                key={sec.id}
                type="button"
                onClick={() => onSelectSlide(sec.index)}
                className={`min-w-[30px] min-h-[30px] px-1.5 py-1 rounded text-[11px] font-bold transition-colors cursor-pointer ${
                  sec.index === currentIndex
                    ? 'bg-[#FFCC2A] text-[#152430]'
                    : 'text-white/70 hover:text-white hover:bg-white/10'
                }`}
              >
                {sec.code}
              </button>
            ))}
          </div>
          <span className="hidden min-[375px]:inline md:hidden text-[11px] font-bold text-white/70 whitespace-nowrap">
            {isAr ? 'اسحب للتنقل ↔' : 'Swipe ↔'}
          </span>
          <span className="hidden xl:inline text-[11px] text-white/55 font-latin">
            ← → / Space · Esc {isFullscreen ? 'Exit Fullscreen' : 'Website Mode'}
          </span>
        </div>

        {/* Next + Exit Presentation */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={onNext}
            disabled={isLast}
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] min-w-[44px] px-3 rounded-xl bg-[#FFCC2A] text-[#152430] hover:bg-[#ffd654] disabled:opacity-35 disabled:pointer-events-none text-xs font-extrabold transition-colors cursor-pointer"
          >
            {nextSec && (
              <span className="hidden md:inline">
                {isAr ? nextSec.titleAr : nextSec.titleEn} ·
              </span>
            )}
            <span>{isAr ? 'التالي' : 'Next'}</span>
            <NextIcon className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onExitPresentation}
            className="inline-flex items-center justify-center gap-1 min-h-[44px] min-w-[44px] px-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold text-white/90 transition-colors cursor-pointer"
            title={isAr ? 'الخروج من وضع العرض' : 'Exit Presentation'}
            aria-label={isAr ? 'إنهاء العرض' : 'Exit Presentation'}
          >
            <LogOut className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
            <span className="hidden sm:inline">{isAr ? 'إنهاء العرض' : 'Exit'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
