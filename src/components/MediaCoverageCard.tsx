'use client';

import { ZoomIn, Eye, Newspaper } from 'lucide-react';
import type { MediaCoverageItem } from '@/data/media-coverage';
import { useLanguage } from '@/context/LanguageContext';

interface MediaCoverageCardProps {
  item: MediaCoverageItem;
  onInspect: (item: MediaCoverageItem) => void;
}

export function MediaCoverageCard({ item, onInspect }: MediaCoverageCardProps) {
  const { lang } = useLanguage();
  const isAr = lang === 'ar';

  return (
    <article className="group bg-white rounded-2xl border border-[#4580A8]/18 overflow-hidden shadow-[0_6px_24px_rgba(21,36,48,0.05)] hover:shadow-[0_16px_36px_rgba(36,79,110,0.14)] hover:border-[#4580A8]/45 transition-all flex flex-col">
      <button
        type="button"
        onClick={() => onInspect(item)}
        className="relative w-full aspect-[16/9] bg-[#EAF2F7] overflow-hidden cursor-pointer focus-visible:outline-none"
        aria-label={`${isAr ? 'تكبير تغطية' : 'Inspect coverage'} ${isAr ? item.outletAr : item.outletEn}`}
      >
        <img
          src={item.screenshotUrl}
          alt={`${item.outletAr} - ${item.outletEn}`}
          loading="lazy"
          className={`w-full h-full ${
            item.aspectType === 'portrait-post'
              ? 'object-contain p-2 bg-[#1D3F58]'
              : 'object-cover object-top'
          } transition-transform duration-500 group-hover:scale-105`}
        />
        <div className="absolute inset-0 bg-[#152430]/0 group-hover:bg-[#152430]/25 transition-colors flex items-center justify-center">
          <span className="opacity-0 group-hover:opacity-100 transition-opacity px-3 py-1.5 rounded-full bg-white text-[#152430] text-xs font-extrabold inline-flex items-center gap-1.5 shadow-lg">
            <ZoomIn className="w-3.5 h-3.5" />
            <span>{isAr ? 'تكبير اللقطة الأصلية' : 'Zoom Original Capture'}</span>
          </span>
        </div>

        <span
          dir="ltr"
          className="absolute top-2.5 left-2.5 font-mono-num text-[10px] font-bold px-2 py-0.5 rounded bg-black/65 text-white"
        >
          PDF P.{item.pdfPage}
        </span>
      </button>

      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3">
        <div>
          <div className="flex items-start justify-between gap-2 mb-1.5">
            <div>
              <h3 className="text-base sm:text-lg font-black text-[#152430]">
                {isAr ? item.outletAr : item.outletEn}
              </h3>
              <p dir="ltr" className="font-latin text-xs font-semibold text-[#4580A8]">
                {isAr ? item.outletEn : item.outletAr}
              </p>
            </div>
            {item.viewsDisplay ? (
              <span
                dir="ltr"
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-[#FFCC2A]/35 text-[#152430] font-mono-num text-xs font-black shrink-0"
              >
                <Eye className="w-3.5 h-3.5 text-[#244F6E]" />
                {item.viewsDisplay}
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-[#F2F5F8] text-[#486073] text-[11px] font-semibold shrink-0">
                <Newspaper className="w-3 h-3" />
                {isAr ? 'تغطية موثقة' : 'Documented'}
              </span>
            )}
          </div>

          {(isAr ? item.engagementNoteAr : item.engagementNoteEn) && (
            <p className="text-xs sm:text-sm text-[#486073] leading-relaxed mt-2">
              {isAr ? item.engagementNoteAr : item.engagementNoteEn}
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={() => onInspect(item)}
          className="min-h-[40px] sm:min-h-[32px] text-xs font-extrabold text-[#4580A8] hover:text-[#244F6E] inline-flex items-center gap-1.5 pt-2 border-t border-[#4580A8]/10 cursor-pointer"
        >
          <ZoomIn className="w-3.5 h-3.5" />
          <span>{isAr ? 'عرض الوثيقة بالحجم الكامل' : 'View Full Screenshot'}</span>
        </button>
      </div>
    </article>
  );
}
