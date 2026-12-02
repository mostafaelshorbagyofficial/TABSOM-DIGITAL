'use client';

import { useState } from 'react';
import { X, Newspaper, Eye } from 'lucide-react';
import { MEDIA_COVERAGE_ITEMS, type MediaCoverageItem } from '@/data/media-coverage';
import { MediaCoverageCard } from '@/components/MediaCoverageCard';

interface MediaCoverageSectionProps {
  mode: 'website' | 'presentation';
}

export function MediaCoverageSection({ mode }: MediaCoverageSectionProps) {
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
                isPres
                  ? 'bg-[#FFCC2A] text-[#152430]'
                  : 'bg-[#4580A8]/15 text-[#244F6E]'
              }`}
            >
              <Newspaper className="w-3.5 h-3.5" />
              <span>القسم 08 · الصفحات ٥٩–٦٦ من العرض الأصلي</span>
            </div>
            <h2
              className={`text-3xl sm:text-5xl font-black ${
                isPres ? 'text-white' : 'text-[#152430]'
              }`}
            >
              &quot;قالو عن تبسم&quot; — التغطية الإعلامية
            </h2>
          </div>

          <p
            className={`text-sm max-w-md ${
              isPres ? 'text-white/80' : 'text-[#486073]'
            }`}
          >
            التغطيات الصحفية والتلفزيونية الموثقة لنجاح حلقات تبسم عبر كبرى القنوات والمنصات العربية والدولية.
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
          className="fixed inset-0 z-50 bg-[#0D1A25]/90 backdrop-blur-md flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveShot(null);
          }}
          role="dialog"
          aria-modal="true"
          aria-label={activeShot.outletAr}
        >
          <div className="bg-white rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl border border-[#4580A8]/20">
            <div className="px-5 py-4 bg-[#244F6E] text-white flex items-center justify-between gap-3">
              <div>
                <h3 className="text-lg font-black">{activeShot.outletAr}</h3>
                <p dir="ltr" className="font-latin text-xs text-[#FFCC2A]">
                  {activeShot.outletEn} · PDF Page {activeShot.pdfPage}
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
                  aria-label="إغلاق"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="p-4 sm:p-6 bg-[#132533] flex justify-center max-h-[75vh] overflow-auto">
              <img
                src={activeShot.screenshotUrl}
                alt={activeShot.outletAr}
                className="max-h-[65vh] w-auto object-contain rounded-xl shadow-xl"
              />
            </div>

            {activeShot.engagementNoteAr && (
              <div className="px-5 py-3.5 bg-[#FAF8F4] text-sm font-bold text-[#152430] border-t border-[#4580A8]/15">
                {activeShot.engagementNoteAr}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
