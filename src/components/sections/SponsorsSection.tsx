'use client';

import { motion } from 'framer-motion';
import { Award } from 'lucide-react';
import { SPONSORS } from '@/data/sponsors';
import { useLanguage } from '@/context/LanguageContext';

interface SponsorsSectionProps {
  mode: 'website' | 'presentation';
}

export function SponsorsSection({ mode }: SponsorsSectionProps) {
  const { lang } = useLanguage();
  const isAr = lang === 'ar';
  const isPres = mode === 'presentation';

  return (
    <div
      className={`relative overflow-hidden bg-[#FAF8F4] text-[#152430] ${
        isPres ? 'p-5 sm:p-8 lg:p-10' : 'py-16 sm:py-24'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#4580A8]/15 pb-5">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-extrabold text-[#244F6E] bg-[#FFCC2A]/35 px-3.5 py-1.5 rounded-full mb-3">
              <Award className="w-3.5 h-3.5 text-[#244F6E]" />
              <span>
                {isAr
                  ? 'القسم 09 · شركاء النجاح والعطاء'
                  : 'Section 09 · Official Programme Partners'}
              </span>
            </div>
            <h2
              className={`${
                isPres ? 'text-2xl sm:text-4xl' : 'text-3xl sm:text-4xl'
              } font-black text-[#152430]`}
            >
              {isAr ? 'رعاة البرنامج — Our Sponsors' : 'Our Sponsors'}
            </h2>
          </div>

          <p className="text-sm text-[#486073] max-w-md leading-relaxed">
            {isAr
              ? 'نعتز بشراكتنا مع المؤسسات والعلامات التجارية التي ساهمت في دعم رسالة تبسم ورسم البسمة على وجوه الأسر المصرية.'
              : 'Proudly supported by leading institutions and brands that partnered with TABSOM to spread hope and support families across Egypt.'}
          </p>
        </div>

        {/* Consistent 3x3 / 5-col Balanced Logo Grid */}
        <div
          className={`grid gap-4 sm:gap-5 ${
            isPres
              ? 'grid-cols-3 sm:grid-cols-3 lg:grid-cols-5'
              : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5'
          }`}
        >
          {SPONSORS.map((sponsor, idx) => (
            <motion.div
              key={sponsor.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              className="group bg-white rounded-2xl border border-[#4580A8]/15 hover:border-[#4580A8]/45 shadow-[0_4px_20px_rgba(21,36,48,0.04)] hover:shadow-[0_12px_30px_rgba(36,79,110,0.12)] p-4 sm:p-5 flex flex-col items-center justify-between transition-all duration-200 hover:-translate-y-0.5"
            >
              <div className="w-full aspect-[8/5] flex items-center justify-center overflow-hidden">
                <img
                  src={sponsor.logoUrl}
                  alt={isAr ? sponsor.nameAr : sponsor.nameEn}
                  loading="lazy"
                  className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="mt-3 pt-2.5 border-t border-[#4580A8]/10 w-full text-center">
                <span className="text-xs font-bold text-[#244F6E] line-clamp-1">
                  {isAr ? sponsor.nameAr : sponsor.nameEn}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
