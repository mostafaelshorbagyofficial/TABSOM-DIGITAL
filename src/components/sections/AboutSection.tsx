'use client';

import { motion } from 'framer-motion';
import { HeartHandshake, Quote } from 'lucide-react';
import { PROGRAMME_DATA } from '@/data/programme';
import { useLanguage } from '@/context/LanguageContext';

interface AboutSectionProps {
  mode: 'website' | 'presentation';
}

export function AboutSection({ mode }: AboutSectionProps) {
  const { lang, isRtl } = useLanguage();
  const isAr = lang === 'ar';
  const isPres = mode === 'presentation';
  const { about, brand } = PROGRAMME_DATA;

  return (
    <div
      className={`relative overflow-hidden bg-[#FAF8F4] text-[#152430] ${
        isPres ? 'p-6 sm:p-10 lg:p-14' : 'py-16 sm:py-24'
      }`}
    >
      {/* Yellow accent split referencing Page 3 */}
      <div
        className={`pointer-events-none hidden lg:block absolute inset-y-0 ${
          isRtl ? 'left-0' : 'right-0'
        } w-1/4 bg-[#FFCC2A]`}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Programme Description */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2 text-xs font-extrabold text-[#244F6E] bg-[#4580A8]/12 px-3.5 py-1.5 rounded-full">
              <HeartHandshake className="w-4 h-4 text-[#F58633]" />
              <span>
                {isAr
                  ? `القسم 03 · صفحة ${about.sourcePage} من العرض الأصلي`
                  : `Section 03 · Original PDF Page ${about.sourcePage}`}
              </span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-black text-[#4580A8] leading-tight">
              {isAr ? about.sectionTitleAr : about.sectionTitleEn}
            </h2>

            <div className="relative bg-white rounded-3xl border border-[#4580A8]/18 p-6 sm:p-8 shadow-[0_12px_36px_rgba(21,36,48,0.06)] space-y-4">
              <Quote className="w-8 h-8 text-[#FFCC2A]" />
              <p className="text-lg sm:text-2xl font-bold text-[#152430] leading-loose">
                {isAr ? about.descriptionAr : about.descriptionEn}
              </p>
              {!isAr && (
                <p
                  dir="rtl"
                  className="text-sm sm:text-base font-semibold text-[#486073] leading-relaxed bg-[#FAF8F4] rounded-2xl p-4 border border-[#4580A8]/10"
                >
                  {about.descriptionAr}
                </p>
              )}
              <div className="pt-4 border-t border-[#4580A8]/12 flex flex-wrap items-center justify-between gap-3">
                <img
                  src={brand.pillLogoUrl}
                  alt="TABSOM | تبسم"
                  className="h-8 w-auto object-contain"
                />
                <span className="text-xs font-bold text-[#486073]">
                  {isAr
                    ? 'النص الأصلي الموثق بدون تعديل من شريحة ٣'
                    : 'Original Arabic text preserved verbatim from Slide 3'}
                </span>
              </div>
            </div>
          </motion.div>

          {/* Original Unity / Hands Photograph */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative w-full max-w-md aspect-[3/4] rounded-[2.25rem] overflow-hidden border-[6px] border-white shadow-[0_24px_54px_rgba(21,36,48,0.18)]">
              <img
                src={about.photoUrl}
                alt={isAr ? 'روح التكافل والأمل في برنامج تبسم' : 'TABSOM mission and solidarity'}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#244F6E]/65 via-transparent to-transparent" />
              <div className="absolute bottom-5 inset-x-5 text-white">
                <div className="text-sm font-extrabold text-[#FFCC2A]">
                  {isAr ? 'رسالة تبسم' : 'TABSOM Mission'}
                </div>
                <div className="text-xs text-white/90 mt-0.5">
                  {isAr
                    ? 'رسم البسمة على وجوه أبطال البرنامج وكل مشاهد'
                    : 'Drawing a smile on the faces of our heroes and every viewer'}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
