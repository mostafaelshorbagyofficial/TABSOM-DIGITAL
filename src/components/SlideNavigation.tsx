'use client';

import { ChevronLeft, ChevronRight, LogOut } from 'lucide-react';
import { PRESENTATION_SECTIONS } from '@/data/sections';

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
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === totalSlides - 1;
  const prevSec = !isFirst ? PRESENTATION_SECTIONS[currentIndex - 1] : null;
  const nextSec = !isLast ? PRESENTATION_SECTIONS[currentIndex + 1] : null;

  if (mode === 'website') {
    return (
      <div
        className="fixed z-30 flex items-center gap-1 bg-white/95 backdrop-blur-md border border-[#4580A8]/20 rounded-full px-1.5 py-1 shadow-lg"
        style={{
          bottom: 'max(0.75rem, env(safe-area-inset-bottom, 0px))',
          left: 'max(0.75rem, env(safe-area-inset-left, 0px))',
        }}
      >
        <button
          type="button"
          onClick={onPrev}
          disabled={isFirst}
          title={prevSec ? `القسم السابق: ${prevSec.titleAr}` : 'القسم السابق'}
          aria-label="القسم السابق"
          className="min-w-[44px] min-h-[44px] sm:min-w-[36px] sm:min-h-[36px] flex items-center justify-center rounded-full text-[#244F6E] hover:bg-[#EBF2F7] disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
        >
          <ChevronRight className="w-5 h-5 sm:w-4 sm:h-4" />
        </button>
        <span dir="ltr" className="font-mono-num text-[11px] font-bold text-[#244F6E] px-1">
          {String(currentIndex + 1).padStart(2, '0')}/{String(totalSlides).padStart(2, '0')}
        </span>
        <button
          type="button"
          onClick={onNext}
          disabled={isLast}
          title={nextSec ? `القسم التالي: ${nextSec.titleAr}` : 'القسم التالي'}
          aria-label="القسم التالي"
          className="min-w-[44px] min-h-[44px] sm:min-w-[36px] sm:min-h-[36px] flex items-center justify-center rounded-full text-[#244F6E] hover:bg-[#EBF2F7] disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5 sm:w-4 sm:h-4" />
        </button>
      </div>
    );
  }

  return (
    <div className="fixed bottom-0 inset-x-0 z-40 pb-safe bg-[#1B3A52]/95 border-t border-white/15 backdrop-blur-md text-white">
      <div className="max-w-7xl mx-auto px-safe sm:px-6 h-14 flex items-center justify-between gap-2">
        {/* Previous (Right in RTL) */}
        <button
          type="button"
          onClick={onPrev}
          disabled={isFirst}
          className="inline-flex items-center justify-center gap-1.5 min-h-[44px] min-w-[44px] px-3 rounded-xl bg-white/10 hover:bg-white/20 disabled:opacity-35 disabled:pointer-events-none text-xs font-bold transition-colors cursor-pointer"
        >
          <ChevronRight className="w-4 h-4" />
          <span>السابق</span>
          {prevSec && <span className="hidden md:inline text-white/70">· {prevSec.titleAr}</span>}
        </button>

        {/* Slide quick dots + swipe/keyboard hint */}
        <div className="flex items-center gap-3">
          <div className="hidden md:flex items-center gap-1">
            {PRESENTATION_SECTIONS.map((sec) => (
              <button
                key={sec.id}
                type="button"
                onClick={() => onSelectSlide(sec.index)}
                className={`min-w-[32px] min-h-[32px] px-2 py-1 rounded text-[11px] font-bold transition-colors cursor-pointer ${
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
            اسحب للتنقل ↔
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
            {nextSec && <span className="hidden md:inline">{nextSec.titleAr} ·</span>}
            <span>التالي</span>
            <ChevronLeft className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onExitPresentation}
            className="inline-flex items-center justify-center gap-1 min-h-[44px] min-w-[44px] px-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold text-white/90 transition-colors cursor-pointer"
            title="الخروج من وضع العرض"
            aria-label="إنهاء العرض"
          >
            <LogOut className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
            <span className="hidden sm:inline">إنهاء العرض</span>
          </button>
        </div>
      </div>
    </div>
  );
}
