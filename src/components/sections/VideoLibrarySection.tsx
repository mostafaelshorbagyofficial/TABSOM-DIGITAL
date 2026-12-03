'use client';

import { useMemo, useState } from 'react';
import { Film, ChevronDown, ChevronUp, PlayCircle } from 'lucide-react';
import { EXCEL_VIDEOS, type VideoRecord, type VideoCategory } from '@/data/videos';
import { useLanguage } from '@/context/LanguageContext';
import { SearchBar } from '@/components/SearchBar';
import { FilterControls, type FormatFilter, type SortMode } from '@/components/FilterControls';
import { VideoCard } from '@/components/VideoCard';

interface VideoLibrarySectionProps {
  mode: 'website' | 'presentation';
  onPlayVideo: (video: VideoRecord, list: VideoRecord[]) => void;
}

export function VideoLibrarySection({ mode, onPlayVideo }: VideoLibrarySectionProps) {
  const { lang } = useLanguage();
  const isAr = lang === 'ar';

  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<VideoCategory | 'all'>('all');
  const [format, setFormat] = useState<FormatFilter>('all');
  const [sortMode, setSortMode] = useState<SortMode>('rank-asc');
  const [showAll, setShowAll] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = EXCEL_VIDEOS.filter((v) => {
      if (category !== 'all' && v.category !== category) return false;
      if (format === 'video' && v.isReel) return false;
      if (format === 'reel' && !v.isReel) return false;
      if (format === 'embeddable' && !v.embeddable) return false;
      if (q) {
        return (
          v.title.toLowerCase().includes(q) ||
          String(v.rank) === q ||
          v.viewsDisplay.toLowerCase().includes(q)
        );
      }
      return true;
    });

    const sorted = [...list];
    if (sortMode === 'rank-asc') sorted.sort((a, b) => a.rank - b.rank);
    else if (sortMode === 'rank-desc') sorted.sort((a, b) => b.rank - a.rank);
    else if (sortMode === 'views-desc')
      sorted.sort((a, b) => (b.viewsNumeric ?? -1) - (a.viewsNumeric ?? -1) || a.rank - b.rank);
    else if (sortMode === 'views-asc')
      sorted.sort((a, b) => (a.viewsNumeric ?? 0) - (b.viewsNumeric ?? 0) || a.rank - b.rank);
    else if (sortMode === 'title-asc')
      sorted.sort((a, b) => a.title.localeCompare(b.title, 'ar'));
    return sorted;
  }, [query, category, format, sortMode]);

  if (mode === 'presentation') {
    const showcase = filtered.slice(0, 6);
    return (
      <div className="p-5 sm:p-8 lg:p-10 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#244F6E] bg-[#4580A8]/12 px-3 py-1 rounded-full mb-2">
              <Film className="w-3.5 h-3.5 text-[#F58633]" />
              <span>
                {isAr
                  ? `القسم 07 · مكتبة الفيديوهات الكاملة (${EXCEL_VIDEOS.length} سجل)`
                  : `Section 07 · Complete Video Library (${EXCEL_VIDEOS.length} Records)`}
              </span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#152430]">
              {isAr ? 'مكتبة تبسم المرئية الموحدة' : 'TABSOM Searchable Video Library'}
            </h2>
          </div>

          <div className="w-full sm:w-72">
            <SearchBar
              value={query}
              onChange={setQuery}
              placeholder={isAr ? 'بحث سريع في 150 فيديو...' : 'Quick search 150 videos...'}
              resultsCount={filtered.length}
              totalCount={EXCEL_VIDEOS.length}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {showcase.map((video) => (
            <VideoCard
              key={video.id}
              video={video}
              compact
              onPlay={(v) => onPlayVideo(v, filtered)}
            />
          ))}
        </div>
      </div>
    );
  }

  const visible =
    showAll || query || category !== 'all' || format !== 'all'
      ? filtered
      : filtered.slice(0, 24);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-extrabold text-[#244F6E] bg-[#FFCC2A]/35 px-3.5 py-1.5 rounded-full mb-3">
            <PlayCircle className="w-4 h-4 text-[#244F6E]" />
            <span>
              {isAr
                ? 'القسم 07 · الأرشيف الكامل القابل للبحث والتشغيل'
                : 'Section 07 · Full Searchable & Playable Archive'}
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-[#152430] mb-3">
            {isAr
              ? `مكتبة الفيديوهات (${EXCEL_VIDEOS.length} فيديو)`
              : `Video Library (${EXCEL_VIDEOS.length} Videos)`}
          </h2>
          <p className="text-base text-[#486073] leading-relaxed">
            {isAr
              ? `تصفح جميع سجلات الفيديو الـ ${EXCEL_VIDEOS.length} المستوردة من جدول الإكسل بصورها الحقيقية، مع إمكانية تشغيل كل فيديو في المشغل المدمج داخل المنصة أو الرجوع للرابط الأصلي.`
              : `Browse all ${EXCEL_VIDEOS.length} imported spreadsheet records with real platform thumbnails, embedded in-app playback, and verified original source links.`}
          </p>
        </div>

        <div className="flex items-center gap-3 text-xs font-bold bg-white border border-[#4580A8]/15 rounded-2xl px-4 py-3 shadow-sm shrink-0">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
          <span>
            {isAr
              ? '148 فيديو متاح للتشغيل المدمج · 2 رابط خارجي فقط'
              : '148 Embeddable Videos · 2 External Fallback Only'}
          </span>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="bg-white rounded-2xl border border-[#4580A8]/15 p-4 sm:p-5 shadow-sm space-y-4">
        <SearchBar
          value={query}
          onChange={setQuery}
          placeholder={
            isAr
              ? 'ابحث في مكتبة الفيديوهات (150 سجل)...'
              : 'Search across the full 150-video library...'
          }
          resultsCount={filtered.length}
          totalCount={EXCEL_VIDEOS.length}
        />

        <FilterControls
          category={category}
          onCategoryChange={setCategory}
          format={format}
          onFormatChange={setFormat}
          sortMode={sortMode}
          onSortChange={setSortMode}
        />
      </div>

      {/* Video Cards Grid */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-[#4580A8]/15 p-10 text-center">
          <p className="text-base font-bold text-[#152430]">
            {isAr ? 'لم يتم العثور على فيديوهات مطابقة' : 'No videos found'}
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setCategory('all');
              setFormat('all');
            }}
            className="mt-3 min-h-[44px] px-4 py-2 rounded-xl bg-[#4580A8] text-white text-xs font-bold cursor-pointer"
          >
            {isAr ? 'إظهار المكتبة كاملة' : 'Show Full Library'}
          </button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {visible.map((video) => (
              <VideoCard
                key={video.id}
                video={video}
                onPlay={(v) => onPlayVideo(v, filtered)}
              />
            ))}
          </div>

          {!query && category === 'all' && format === 'all' && filtered.length > 24 && (
            <div className="flex justify-center pt-2">
              <button
                type="button"
                onClick={() => setShowAll((s) => !s)}
                className="inline-flex items-center gap-2 min-h-[44px] px-6 py-3 rounded-2xl bg-[#4580A8] hover:bg-[#244F6E] text-white font-extrabold text-sm shadow-md transition-colors cursor-pointer"
              >
                {showAll ? (
                  <>
                    <ChevronUp className="w-4 h-4" />
                    <span>{isAr ? 'عرض أول 24 فيديو فقط' : 'Show First 24 Videos Only'}</span>
                  </>
                ) : (
                  <>
                    <ChevronDown className="w-4 h-4" />
                    <span>
                      {isAr
                        ? `تحميل وعرض باقي المكتبة (${filtered.length - 24} فيديو إضافي)`
                        : `Load & Show All Remaining (${filtered.length - 24} more videos)`}
                    </span>
                  </>
                )}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
