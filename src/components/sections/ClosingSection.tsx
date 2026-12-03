'use client';

import { motion } from 'framer-motion';
import { Mail, Phone, Globe, Share2, ExternalLink } from 'lucide-react';
import { PROGRAMME_DATA } from '@/data/programme';
import { useLanguage } from '@/context/LanguageContext';

interface ClosingSectionProps {
  mode: 'website' | 'presentation';
}

export function ClosingSection({ mode }: ClosingSectionProps) {
  const { lang } = useLanguage();
  const isAr = lang === 'ar';
  const isPres = mode === 'presentation';
  const { brand, closing } = PROGRAMME_DATA;

  return (
    <footer
      className={`relative overflow-hidden bg-[#244F6E] text-white border-t border-white/15 pb-safe ${
        isPres ? 'p-5 sm:p-10 lg:p-14' : 'py-14 sm:py-24'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="rounded-3xl border-2 border-[#FFCC2A]/75 bg-[#4580A8]/35 p-6 sm:p-10 lg:p-12 shadow-2xl space-y-8"
        >
          {/* Top THANKS FOR WATCHING + Dual Brand Logos */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 border-b border-white/15 pb-8">
            <div className={`text-center ${isAr ? 'md:text-right' : 'md:text-left'} space-y-2`}>
              <div
                className={`flex items-center justify-center ${
                  isAr ? 'md:justify-start' : 'md:justify-start'
                } gap-2 mb-2`}
              >
                <span className="w-3 h-3 rounded-full bg-[#FFCC2A]" />
                <span className="w-3 h-3 rounded-full bg-[#FFCC2A]" />
                <span className="w-3 h-3 rounded-full bg-[#FFCC2A]" />
              </div>
              <h2 dir="ltr" className="font-latin text-3xl sm:text-5xl font-black tracking-tight">
                THANKS <span className="text-[#FFCC2A]">FOR WATCHING</span>
              </h2>
              <p className="text-base sm:text-lg font-bold text-white/90">
                {isAr ? (
                  <>
                    {closing.headingAr} · برنامج تبسم — <span dir="ltr" className="font-latin">ProMedia</span>
                  </>
                ) : (
                  'TABSOM Programme Presentation · Produced by ProMedia'
                )}
              </p>
            </div>

            <div className="flex items-center gap-4 bg-white rounded-2xl px-5 py-3.5 shadow-xl">
              <img
                src={brand.pillLogoUrl}
                alt="TABSOM | تبسم"
                className="h-10 w-auto object-contain"
              />
              <span className="h-8 w-px bg-[#4580A8]/20" />
              <img
                src={brand.promediaLogoUrl}
                alt="ProMedia"
                className="h-10 w-auto object-contain"
              />
            </div>
          </div>

          {/* Contact & Social Media Grid */}
          <div className="space-y-4">
            <div className="text-xs font-extrabold text-[#FFCC2A]">
              {isAr
                ? 'بيانات التواصل والقنوات الرسمية الموثقة في العرض (صفحة ٥٨)'
                : 'Official Contact & Social Channels (Documented on PDF Page 58)'}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {closing.contacts.map((c) => (
                <a
                  key={c.id}
                  href={c.href}
                  target={c.type === 'email' || c.type === 'phone' ? undefined : '_blank'}
                  rel={c.type === 'email' || c.type === 'phone' ? undefined : 'noopener noreferrer'}
                  className="group flex items-center justify-between gap-3 rounded-2xl bg-white/10 hover:bg-white/18 border border-white/15 px-4 py-3.5 transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-9 h-9 rounded-xl bg-[#FFCC2A] text-[#152430] flex items-center justify-center shrink-0">
                      {c.type === 'email' ? (
                        <Mail className="w-4 h-4" />
                      ) : c.type === 'phone' ? (
                        <Phone className="w-4 h-4" />
                      ) : c.type === 'facebook' || c.type === 'youtube' || c.type === 'twitter' ? (
                        <Share2 className="w-4 h-4" />
                      ) : (
                        <Globe className="w-4 h-4" />
                      )}
                    </span>
                    <div className="min-w-0">
                      <div className="text-[11px] font-bold text-[#FFCC2A]">
                        {isAr ? c.labelAr : c.platform}
                      </div>
                      <div
                        dir="ltr"
                        className="font-latin text-xs sm:text-sm font-semibold text-white truncate"
                      >
                        {c.value}
                      </div>
                    </div>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-white/50 group-hover:text-white shrink-0" />
                </a>
              ))}
            </div>
          </div>

          {/* Bottom Provenance */}
          <div className="pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-3 text-xs text-white/70">
            <span>
              {isAr ? (
                <>
                  التوثيق الكامل من المرجع الأصلي (
                  <span dir="ltr" className="font-latin">تبسم 100....pdf</span>) وملف الإكسل المحدث (
                  <span dir="ltr" className="font-latin">150</span> فيديو)
                </>
              ) : (
                'Complete source preservation from the original PDF presentation (67 slides) & updated Excel dataset (150 videos)'
              )}
            </span>
            <span dir="ltr" className="font-latin font-bold text-[#FFCC2A]">
              {brand.pdfWebsite} · {brand.promediaWebsite}
            </span>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
