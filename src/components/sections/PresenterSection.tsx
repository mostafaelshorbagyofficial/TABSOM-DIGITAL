'use client';

import { motion } from 'framer-motion';
import { Award, Clapperboard } from 'lucide-react';
import { PROGRAMME_DATA } from '@/data/programme';
import { useLanguage } from '@/context/LanguageContext';

interface PresenterSectionProps {
  mode: 'website' | 'presentation';
}

export function PresenterSection({ mode }: PresenterSectionProps) {
  const { lang } = useLanguage();
  const isAr = lang === 'ar';
  const isPres = mode === 'presentation';
  const { presenter, brand } = PROGRAMME_DATA;

  return (
    <div
      className={`relative overflow-hidden bg-[#4580A8] text-white ${
        isPres ? 'p-6 sm:p-10 lg:p-14' : 'py-16 sm:py-24'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Text Column */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="flex items-center gap-2">
              <span className="w-3.5 h-3.5 rounded-full bg-[#FFCC2A]" />
              <span className="w-3.5 h-3.5 rounded-full bg-[#FFCC2A]" />
              <span className="w-3.5 h-3.5 rounded-full bg-[#FFCC2A]" />
              <span className="text-xs font-extrabold text-white/80 mx-2">
                {isAr
                  ? `القسم 02 · صفحة ${presenter.sourcePage} من العرض الأصلي`
                  : `Section 02 · Original PDF Page ${presenter.sourcePage}`}
              </span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-black text-[#FFCC2A] leading-tight">
              {isAr ? presenter.sectionTitleAr : `${presenter.sectionTitleEn}: "${presenter.nameEn}"`}
            </h2>

            <div className="space-y-4 pt-2">
              {presenter.rolesAr.map((roleAr, idx) => (
                <div
                  key={roleAr}
                  className="flex items-center gap-3.5 bg-white/12 border border-white/18 rounded-2xl px-5 py-4 backdrop-blur-sm"
                >
                  <span className="w-10 h-10 rounded-xl bg-[#FFCC2A] text-[#152430] flex items-center justify-center shrink-0">
                    {idx === 0 ? (
                      <Clapperboard className="w-5 h-5" />
                    ) : (
                      <Award className="w-5 h-5" />
                    )}
                  </span>
                  <div>
                    <div className="text-lg sm:text-xl font-extrabold text-white">
                      {isAr ? roleAr : presenter.rolesEn[idx]}
                    </div>
                    <div
                      dir={isAr ? 'ltr' : 'rtl'}
                      className="font-latin text-xs text-white/70 mt-0.5"
                    >
                      {isAr ? presenter.rolesEn[idx] : roleAr}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-3 pt-2">
              <img
                src={brand.pillLogoUrl}
                alt="TABSOM | تبسم"
                className="h-9 w-auto object-contain"
              />
              <span className="text-xs font-semibold text-white/80">
                {isAr
                  ? 'توثيق رسمي لشخصية مقدم البرنامج كما ورد في الملف المرجعي'
                  : 'Official presenter profile preserved from the primary PDF deck'}
              </span>
            </div>
          </motion.div>

          {/* Original Portrait Photograph */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-6 flex justify-center"
          >
            <div className="relative w-full max-w-md aspect-square rounded-[2rem] overflow-hidden border-4 border-[#FFCC2A]/85 shadow-[0_24px_60px_rgba(15,30,43,0.45)] bg-[#14171A]">
              <img
                src={presenter.photoUrl}
                alt={isAr ? presenter.nameAr : presenter.nameEn}
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent p-5">
                <div className="text-xl font-black text-white">
                  {isAr ? presenter.nameAr : presenter.nameEn}
                </div>
                <div dir="ltr" className="font-latin text-xs font-semibold text-[#FFCC2A]">
                  {isAr ? `${presenter.nameEn} · ProMedia` : `${presenter.nameAr} · ProMedia`}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
