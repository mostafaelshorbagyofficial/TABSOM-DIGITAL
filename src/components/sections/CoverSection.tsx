'use client';

import { motion } from 'framer-motion';
import { ArrowDown, Play, Presentation } from 'lucide-react';
import { PROGRAMME_DATA } from '@/data/programme';
import { useLanguage } from '@/context/LanguageContext';

interface CoverSectionProps {
  mode: 'website' | 'presentation';
  onStartPresentation: () => void;
  onExploreWebsite: () => void;
}

export function CoverSection({
  mode,
  onStartPresentation,
  onExploreWebsite,
}: CoverSectionProps) {
  const { lang } = useLanguage();
  const isAr = lang === 'ar';
  const isPres = mode === 'presentation';

  return (
    <div
      className={`relative overflow-hidden bg-[#4580A8] text-white ${
        isPres ? 'min-h-full flex items-center' : 'min-h-[88dvh] flex items-center pt-14'
      }`}
    >
      {/* Decorative PDF Cover Geometry */}
      <div className="pointer-events-none absolute -top-20 -right-20 w-64 h-64 rounded-full tabsom-stripes-white opacity-70" />
      <div className="pointer-events-none absolute -top-10 -right-6 w-52 h-52 rounded-full tabsom-stripes-orange opacity-85" />
      <div className="pointer-events-none absolute -top-20 -left-20 w-64 h-64 rounded-full tabsom-stripes-white opacity-70" />
      <div className="pointer-events-none absolute -top-10 -left-6 w-52 h-52 rounded-full tabsom-stripes-orange opacity-85" />

      <div className="pointer-events-none absolute -bottom-24 -right-16 w-60 h-60 rounded-full bg-[#F58633]" />
      <div className="pointer-events-none absolute -bottom-24 -left-16 w-60 h-60 rounded-full bg-[#F58633]" />

      {/* Subtle Plus/X Grids matching Page 1 */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden md:grid grid-cols-2 gap-4 absolute right-8 top-1/2 -translate-y-1/2 text-white/25 font-mono text-lg select-none"
      >
        {Array.from({ length: 8 }).map((_, i) => (
          <span key={i}>×</span>
        ))}
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none hidden md:grid grid-cols-2 gap-4 absolute left-8 top-1/2 -translate-y-1/2 text-white/25 font-mono text-lg select-none"
      >
        {Array.from({ length: 8 }).map((_, i) => (
          <span key={i}>×</span>
        ))}
      </div>

      {/* Main Hero Content */}
      <div
        className={`relative z-10 max-w-5xl mx-auto px-5 sm:px-8 text-center w-full ${
          isPres ? 'py-6 sm:py-10' : 'py-14 sm:py-20'
        }`}
      >
        {/* ProMedia Studio Attribution Pill */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className={`inline-flex items-center gap-3 bg-white/95 text-[#152430] px-4 py-1.5 sm:py-2 rounded-full shadow-lg ${
            isPres ? 'mb-4 sm:mb-6' : 'mb-7 sm:mb-8'
          }`}
        >
          <img
            src={PROGRAMME_DATA.brand.promediaLogoUrl}
            alt="ProMedia"
            className="h-5 sm:h-6 w-auto object-contain"
          />
          <span className="h-4 w-px bg-[#4580A8]/25" />
          <span className="text-[11px] sm:text-xs font-extrabold text-[#244F6E]">
            {isAr ? (
              <>
                إنتاج شركة بروميديا · <span dir="ltr" className="font-latin">ProMedia</span>
              </>
            ) : (
              'Produced by ProMedia Studio'
            )}
          </span>
        </motion.div>

        {/* Original TABSOM Logo Pill */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.35, delay: 0.05 }}
          className={`flex justify-center ${isPres ? 'mb-4 sm:mb-6' : 'mb-5 sm:mb-7'}`}
        >
          <img
            src={PROGRAMME_DATA.brand.logoUrl}
            alt="TABSOM | تبسم"
            className={`${
              isPres
                ? 'h-16 min-[380px]:h-20 sm:h-28'
                : 'h-20 min-[380px]:h-24 sm:h-32'
            } w-auto object-contain drop-shadow-[0_18px_40px_rgba(16,35,51,0.32)]`}
          />
        </motion.div>

        {/* Programme Presentation Title */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.1 }}
          className={`space-y-2 sm:space-y-3 ${isPres ? 'mb-5 sm:mb-6' : 'mb-7 sm:mb-8'}`}
        >
          <h1
            dir="ltr"
            className={`font-latin font-extrabold tracking-tight text-white ${
              isPres
                ? 'text-2xl min-[380px]:text-3xl sm:text-4xl lg:text-5xl'
                : 'text-2xl min-[380px]:text-3xl sm:text-5xl lg:text-6xl'
            }`}
          >
            {PROGRAMME_DATA.brand.subtitleEn}
          </h1>
          <p className="text-sm min-[380px]:text-base sm:text-2xl font-bold text-[#FFCC2A]">
            {isAr
              ? 'برنامج تبسم الاجتماعي الإنساني · تقديم محمد الهجان'
              : 'TABSOM Social & Humanitarian Programme · Hosted by Mohamed Elhagan'}
          </p>

          {/* PDF Divider Line: dot — www.promedia.com — dot */}
          <div className="flex items-center justify-center gap-4 pt-1 sm:pt-2">
            <span className="hidden sm:block w-14 h-px bg-white/60" />
            <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#FFCC2A]" />
            <span dir="ltr" className="font-latin text-xs sm:text-base font-semibold text-white/95">
              {PROGRAMME_DATA.brand.pdfWebsite}
            </span>
            <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#FFCC2A]" />
            <span className="hidden sm:block w-14 h-px bg-white/60" />
          </div>
        </motion.div>

        {/* Hero Dual-Experience CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.14 }}
          className="flex flex-wrap items-center justify-center gap-3 sm:gap-4"
        >
          {!isPres && (
            <>
              <button
                type="button"
                onClick={onStartPresentation}
                className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-5 sm:px-6 py-3.5 rounded-2xl bg-[#FFCC2A] hover:bg-[#ffd654] text-[#152430] font-black text-sm sm:text-base shadow-xl transition-transform hover:-translate-y-0.5 cursor-pointer"
              >
                <Presentation className="w-5 h-5" />
                <span>
                  {isAr
                    ? 'بدء وضع العرض التقديمي (Fullscreen)'
                    : 'Start Fullscreen Presentation'}
                </span>
              </button>

              <button
                type="button"
                onClick={onExploreWebsite}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 sm:px-6 py-3.5 rounded-2xl bg-white/14 hover:bg-white/22 border border-white/30 text-white font-extrabold text-sm sm:text-base backdrop-blur-sm transition-all cursor-pointer"
              >
                <span>{isAr ? 'تصفح المنصة التفاعلية' : 'Explore Interactive Platform'}</span>
                <ArrowDown className="w-4 h-4" />
              </button>
            </>
          )}

          {isPres && (
            <button
              type="button"
              onClick={onExploreWebsite}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 rounded-2xl bg-[#FFCC2A] text-[#152430] font-black text-sm shadow-lg cursor-pointer"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>{isAr ? 'ابدأ استعراض الشرائح' : 'Begin Slide Deck'}</span>
            </button>
          )}
        </motion.div>
      </div>
    </div>
  );
}
