'use client';

import { Maximize2, Minimize2, Presentation, Globe, ChevronDown } from 'lucide-react';
import { PRESENTATION_SECTIONS } from '@/data/sections';
import { ProgressIndicator } from './ProgressIndicator';

interface PresentationTopBarProps {
  mode: 'website' | 'presentation';
  currentSectionIndex: number;
  scrollProgress?: number;
  isFullscreen: boolean;
  onSelectSection: (index: number) => void;
  onToggleMode: () => void;
  onToggleFullscreen: () => void;
}

export function PresentationTopBar({
  mode,
  currentSectionIndex,
  scrollProgress,
  isFullscreen,
  onSelectSection,
  onToggleMode,
  onToggleFullscreen,
}: PresentationTopBarProps) {
  const active = PRESENTATION_SECTIONS[currentSectionIndex] ?? PRESENTATION_SECTIONS[0];
  const isPres = mode === 'presentation';

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 pt-safe transition-colors duration-300 ${
        isPres
          ? 'bg-[#244F6E]/95 text-white border-b border-white/15 backdrop-blur-md'
          : 'bg-white/94 text-[#152430] border-b border-[#4580A8]/15 backdrop-blur-md shadow-[0_2px_16px_rgba(21,36,48,0.05)]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-safe sm:px-6 h-14 flex items-center justify-between gap-1.5 sm:gap-3">
        {/* Right (RTL start): Brand + Current Section */}
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={() => onSelectSection(0)}
            className="shrink-0 min-h-[44px] flex items-center rounded-full focus-visible:outline-none cursor-pointer"
            title="العودة إلى الغلاف"
          >
            <img
              src="/assets/brand/tabsom-pill.png"
              alt="شعار تبسم"
              className="h-6 sm:h-8 w-auto object-contain"
            />
          </button>

          <div
            className={`hidden lg:block h-5 w-px ${
              isPres ? 'bg-white/20' : 'bg-[#4580A8]/20'
            }`}
          />

          <div className="hidden lg:flex items-center gap-2 min-w-0">
            <span
              className={`font-mono-num text-[11px] font-bold px-2 py-0.5 rounded-full shrink-0 ${
                isPres
                  ? 'bg-[#FFCC2A] text-[#152430]'
                  : 'bg-[#4580A8]/12 text-[#244F6E]'
              }`}
            >
              {active.code}
            </span>
            <span className="text-xs font-bold whitespace-nowrap truncate max-w-[130px] xl:max-w-none">
              {active.titleAr}
            </span>
            <span
              className={`hidden 2xl:inline text-xs font-latin whitespace-nowrap ${
                isPres ? 'text-white/65' : 'text-[#486073]'
              }`}
            >
              · {active.titleEn}
            </span>
          </div>
        </div>

        {/* Center: Compact Section Navigation (Desktop Website Mode) */}
        {!isPres && (
          <nav
            aria-label="أقسام العرض"
            className="hidden lg:flex flex-1 items-center justify-center gap-0.5 min-w-0"
          >
            {PRESENTATION_SECTIONS.map((sec) => {
              const isActive = sec.index === currentSectionIndex;
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => onSelectSection(sec.index)}
                  className={`px-1.5 xl:px-2 py-1.5 rounded-lg text-[11px] xl:text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#4580A8] text-white shadow-sm'
                      : 'text-[#486073] hover:text-[#152430] hover:bg-[#4580A8]/8'
                  }`}
                >
                  {sec.titleAr}
                </button>
              );
            })}
          </nav>
        )}

        {/* Presentation Mode compact section selector */}
        {isPres && (
          <div className="hidden md:flex items-center gap-1.5">
            {PRESENTATION_SECTIONS.map((sec) => {
              const isActive = sec.index === currentSectionIndex;
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => onSelectSection(sec.index)}
                  title={`${sec.code} — ${sec.titleAr}`}
                  aria-label={`الانتقال إلى ${sec.titleAr}`}
                  className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'w-7 bg-[#FFCC2A]'
                      : 'w-2.5 bg-white/30 hover:bg-white/60'
                  }`}
                />
              );
            })}
          </div>
        )}

        {/* Left (RTL end): Mobile Select + Slide Counter + Mode & Fullscreen Controls */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          {/* Mobile & Tablet Section Select (16px font on mobile prevents iOS Safari auto-zoom) */}
          <div className="relative lg:hidden">
            <select
              aria-label="الانتقال إلى قسم"
              value={currentSectionIndex}
              onChange={(e) => onSelectSection(Number(e.target.value))}
              className={`appearance-none min-h-[44px] xl:min-h-[38px] text-base lg:text-xs font-bold rounded-xl pe-6 ps-2 border transition-colors cursor-pointer max-w-[116px] min-[375px]:max-w-[146px] sm:max-w-[180px] truncate ${
                isPres
                  ? 'bg-white/10 text-white border-white/20'
                  : 'bg-[#F2F5F8] text-[#152430] border-[#4580A8]/20'
              }`}
            >
              {PRESENTATION_SECTIONS.map((sec) => (
                <option key={sec.id} value={sec.index} className="text-[#152430] bg-white">
                  {sec.code} · {sec.titleAr}
                </option>
              ))}
            </select>
            <ChevronDown className="w-3.5 h-3.5 pointer-events-none absolute left-1.5 top-1/2 -translate-y-1/2 opacity-70" />
          </div>

          {/* Slide counter 01 / 09 */}
          <div
            dir="ltr"
            className={`hidden min-[380px]:inline-flex items-center justify-center font-mono-num text-[11px] sm:text-xs font-bold px-2 sm:px-2.5 min-h-[36px] rounded-xl border ${
              isPres
                ? 'bg-white/10 border-white/20 text-white'
                : 'bg-[#F2F5F8] border-[#4580A8]/15 text-[#244F6E]'
            }`}
          >
            {String(currentSectionIndex + 1).padStart(2, '0')}/
            {String(PRESENTATION_SECTIONS.length).padStart(2, '0')}
          </div>

          {/* Mode Toggle (min 44px touch target on mobile & tablet) */}
          <button
            type="button"
            onClick={onToggleMode}
            className={`inline-flex items-center justify-center gap-1.5 min-h-[44px] min-w-[44px] xl:min-h-[38px] px-2.5 sm:px-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              isPres
                ? 'bg-[#FFCC2A] text-[#152430] hover:bg-[#ffd654]'
                : 'bg-[#4580A8] text-white hover:bg-[#366a8d]'
            }`}
            title={isPres ? 'العودة لوضع الموقع التفاعلي' : 'تفعيل وضع العرض التقديمي'}
            aria-label={isPres ? 'العودة لوضع الموقع' : 'تفعيل وضع العرض التقديمي'}
          >
            {isPres ? (
              <>
                <Globe className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
                <span className="hidden sm:inline">وضع الموقع</span>
              </>
            ) : (
              <>
                <Presentation className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
                <span className="hidden sm:inline">وضع العرض</span>
              </>
            )}
          </button>

          {/* Fullscreen Toggle (min 44px touch target on mobile & tablet) */}
          <button
            type="button"
            onClick={onToggleFullscreen}
            className={`inline-flex items-center justify-center gap-1.5 min-h-[44px] min-w-[44px] xl:min-h-[38px] sm:px-2.5 rounded-xl border text-xs font-bold transition-colors cursor-pointer ${
              isPres
                ? 'border-white/25 bg-white/10 text-white hover:bg-white/20'
                : 'border-[#4580A8]/20 bg-white text-[#244F6E] hover:bg-[#EBF2F7]'
            }`}
            title={isFullscreen ? 'الخروج من ملء الشاشة (Esc)' : 'عرض بملء الشاشة (F)'}
            aria-label={isFullscreen ? 'الخروج من ملء الشاشة' : 'عرض بملء الشاشة'}
          >
            {isFullscreen ? (
              <>
                <Minimize2 className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
                <span className="hidden xl:inline">خروج</span>
              </>
            ) : (
              <>
                <Maximize2 className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
                <span className="hidden xl:inline">ملء الشاشة</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Consistent Top Progress Line */}
      <ProgressIndicator
        currentIndex={currentSectionIndex}
        totalSlides={PRESENTATION_SECTIONS.length}
        progressPercent={isPres ? undefined : scrollProgress}
        dark={isPres}
      />
    </header>
  );
}
