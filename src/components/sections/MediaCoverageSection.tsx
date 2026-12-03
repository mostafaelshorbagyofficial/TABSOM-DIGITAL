'use client';

import { useState } from 'react';
import { X, Newspaper, Eye } from 'lucide-react';
import { MEDIA_COVERAGE_ITEMS, type MediaCoverageItem } from '@/data/media-coverage';
import { MediaCoverageCard } from '@/components/MediaCoverageCard';
import { useLanguage } from '@/context/LanguageContext';

interface MediaCoverageSectionProps {
  mode: 'website' | 'presentation';
}

export function MediaCoverageSection({ mode }: MediaCoverageSectionProps) {
  const { lang } = useLanguage();
  const isAr = lang === 'ar';
  const [activeShot, setActiveShot] = useState<MediaCoverageItem | null>(null);
  const isPres = mode === 'presentation';

  return (
    <div
      className={`relative overflow-hidden ${
        isPres ? 'p-5 sm:p-8 lg:p-10 bg-[#4580A8] text-white' : 'py-16 sm:py-24 bg-[#EDF2F7]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div
              className={`inline-flex items-center gap-2 text-xs font-extrabold px-3.5 py-1.5 rounded-full mb-3 ${
                isPres ? 'bg-[#FFCC2A] text-[#152430]' : 'bg-[#4580A8]/15 text-[#244F6E]'
              }`}
            >
              <Newspaper className="w-3.5 h-3.5" />
              <span>
                {isAr
                  ? 'القسم 08 · الصفحات ٥٩–٦٦ من العرض الأصلي'
                  : 'Section 08 · Original PDF Pages 59–66'}
              </span>
            </div>
            <h2
              className={`text-3xl sm:text-5xl font-black ${
                isPres ? 'text-white' : 'text-[#152430]'
              }`}
            >
              {isAr ? '"قالو عن تبسم" — التغطية الإعلامية' : 'Media Coverage — "What They Said About TABSOM"'}
            </h2>
          </div>

          <p className={`text-sm max-w-md ${isPres ? 'text-white/80' : 'text-[#486073]'}`}>
            {isAr
              ? 'التغطيات الصحفية والتلفزيونية الموثقة لنجاح حلقات تبسم عبر كبرى القنوات والمنصات العربية والدولية.'
              : 'Documented TV, press, and social features highlighting TABSOM episodes across leading Arab and international outlets.'}
          </p>
        </div>

        {/* Media Coverage Grid */}
        <div
          className={`grid gap-4 sm:gap-5 ${
            isPres
              ? 'grid-cols-1 min-[520px]:grid-cols-2 lg:grid-cols-4'
              : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {MEDIA_COVERAGE_ITEMS.map((item) => (
            <MediaCoverageCard
              key={item.id}
              item={item}
              onInspect={(it) => setActiveShot(it)}
            />
          ))}
        </div>
      </div>

      {/* Screenshot Inspection Lightbox */}
      {activeShot && (
        <div
          className="fixed inset-0 z-50 bg-[#0D1A25]/90 backdrop-blur-md flex items-center justify-center p-2 sm:p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveShot(null);
          }}
          role="dialog"
          aria-modal="true"
          aria-label={isAr ? activeShot.outletAr : activeShot.outletEn}
        >
          <div className="bg-white rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl border border-[#4580A8]/20">
            <div className="px-5 py-4 bg-[#244F6E] text-white flex items-center justify-between gap-3">
              <div>
                <h3 className="text-lg font-black">
                  {isAr ? activeShot.outletAr : activeShot.outletEn}
                </h3>
                <p dir="ltr" className="font-latin text-xs text-[#FFCC2A]">
                  {isAr ? activeShot.outletEn : activeShot.outletAr} · PDF Page {activeShot.pdfPage}
                </p>
              </div>
              <div className="flex items-center gap-3">
                {activeShot.viewsDisplay && (
                  <span
                    dir="ltr"
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFCC2A] text-[#152430] font-mono-num text-xs font-black"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    {activeShot.viewsDisplay}
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => setActiveShot(null)}
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                  aria-label={isAr ? 'إغلاق' : 'Close'}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="p-4 sm:p-6 bg-[#132533] flex justify-center max-h-[75dvh] overflow-auto">
              <img
                src={activeShot.screenshotUrl}
                alt={isAr ? activeShot.outletAr : activeShot.outletEn}
                className="max-h-[65dvh] w-auto object-contain rounded-xl shadow-xl"
              />
            </div>

            {(isAr ? activeShot.engagementNoteAr : activeShot.engagementNoteEn) && (
              <div className="px-5 py-3.5 bg-[#FAF8F4] text-sm font-bold text-[#152430] border-t border-[#4580A8]/15">
                {isAr ? activeShot.engagementNoteAr : activeShot.engagementNoteEn}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
