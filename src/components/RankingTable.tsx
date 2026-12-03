'use client';

import { useMemo, useState } from 'react';
import { Play, ExternalLink, Eye, Film, Trophy, AlertCircle, CopyCheck } from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { EXCEL_VIDEOS, EXCEL_SUMMARY, type VideoRecord, type VideoCategory } from '@/data/videos';
import { useLanguage } from '@/context/LanguageContext';
import { SearchBar } from './SearchBar';
import { FilterControls, type FormatFilter, type SortMode } from './FilterControls';
import { VideoCard } from './VideoCard';

interface RankingTableProps {
  mode: 'website' | 'presentation';
  onPlayVideo: (video: VideoRecord, list: VideoRecord[]) => void;
}

export function RankingTable({ mode, onPlayVideo }: RankingTableProps) {
  const { lang, isRtl } = useLanguage();
  const isAr = lang === 'ar';

  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<VideoCategory | 'all'>('all');
  const [format, setFormat] = useState<FormatFilter>('all');
  const [sortMode, setSortMode] = useState<SortMode>('rank-asc');
  const [viewMode, setViewMode] = useState<'table' | 'grid'>('table');
  const [showAllRows, setShowAllRows] = useState(false);

  const filteredAndSorted = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = EXCEL_VIDEOS.filter((v) => {
      if (category !== 'all' && v.category !== category) return false;
      if (format === 'video' && v.isReel) return false;
      if (format === 'reel' && !v.isReel) return false;
      if (format === 'embeddable' && !v.embeddable) return false;
      if (q) {
        const matchTitle = v.title.toLowerCase().includes(q);
        const matchRank = String(v.rank) === q || `#${v.rank}` === q;
        const matchViews = v.viewsDisplay.toLowerCase().includes(q);
        if (!matchTitle && !matchRank && !matchViews) return false;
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

  const top10Chart = useMemo(
    () =>
      EXCEL_VIDEOS.slice(0, 10).map((v) => ({
        rank: `#${v.rank}`,
        title: v.title,
        viewsM: Number(((v.viewsNumeric ?? 0) / 1_000_000).toFixed(2)),
      })),
    []
  );

  // Presentation Mode
  if (mode === 'presentation') {
    const topEight = EXCEL_VIDEOS.slice(0, 8);
    return (
      <div className="p-5 sm:p-8 lg:p-10 space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#152430] bg-[#FFCC2A] px-3 py-1 rounded-full mb-2">
              <Trophy className="w-3.5 h-3.5" />
              <span>
                {isAr
                  ? `القسم 05 · ترتيب الحلقات من الأعلى مشاهدة (${EXCEL_VIDEOS.length} فيديو)`
                  : `Section 05 · Video Ranking (${EXCEL_VIDEOS.length} Excel Records)`}
              </span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#152430]">
              {isAr
                ? `تصنيف المشاهدات الموثق (${EXCEL_SUMMARY?.viewsDisplay})`
                : `Verified Views Ranking (${EXCEL_SUMMARY?.viewsDisplay})`}
            </h2>
          </div>
          <span className="text-xs font-semibold text-[#486073]">
            {isAr
              ? 'أعلى 8 فيديوهات في ملف الإكسل — اضغط للتشغيل'
              : 'Top 8 Excel Records — Click any row to watch'}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-7 bg-white rounded-2xl border border-[#4580A8]/15 overflow-hidden shadow-sm">
            <div className="divide-y divide-[#4580A8]/10">
              {topEight.map((v) => (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => onPlayVideo(v, EXCEL_VIDEOS)}
                  className={`w-full px-4 py-2.5 flex items-center justify-between gap-3 hover:bg-[#EBF2F7]/65 transition-colors ${
                    isRtl ? 'text-right' : 'text-left'
                  } cursor-pointer`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      dir="ltr"
                      className={`font-mono-num text-xs font-black w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                        v.rank <= 3
                          ? 'bg-[#FFCC2A] text-[#152430]'
                          : 'bg-[#4580A8]/12 text-[#244F6E]'
                      }`}
                    >
                      {v.rank}
                    </span>
                    {v.thumbnail && (
                      <img
                        src={v.thumbnail}
                        alt={v.title}
                        className="w-12 h-8 rounded-md object-cover shrink-0 border border-[#4580A8]/15"
                      />
                    )}
                    <span dir="rtl" className="text-sm font-bold text-[#152430] truncate">
                      {v.title}
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5 shrink-0">
                    <span
                      dir="ltr"
                      className="font-mono-num text-xs font-extrabold text-[#244F6E] bg-[#F2F5F8] px-2.5 py-1 rounded-md"
                    >
                      {v.viewsDisplay}
                    </span>
                    <Play className="w-4 h-4 text-[#4580A8]" />
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-white rounded-2xl border border-[#4580A8]/15 p-4 flex flex-col justify-between shadow-sm">
            <div>
              <h3 className="text-sm font-black text-[#244F6E] mb-1">
                {isAr
                  ? 'توزيع مشاهدات المراكز العشرة الأولى (بالمليون)'
                  : 'Top 10 Ranked Videos — Views Distribution (Millions)'}
              </h3>
              <p className="text-[11px] text-[#486073] mb-3">
                {isAr
                  ? 'المصدر: فيديوهات تبسم مرتبة حسب المشاهدات.xlsx'
                  : 'Source: Ranked Excel Spreadsheet (150 Records)'}
              </p>
            </div>
            <div className="h-60 w-full" dir="ltr">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={top10Chart} layout="vertical" margin={{ top: 4, right: 16, left: 4, bottom: 4 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(69,128,168,0.12)" />
                  <XAxis type="number" tick={{ fontSize: 10, fill: '#486073' }} unit="M" />
                  <YAxis type="category" dataKey="rank" tick={{ fontSize: 11, fill: '#152430' }} width={34} />
                  <Tooltip
                    formatter={(val: number) => [`${val}M Views`, isAr ? 'المشاهدات' : 'Views']}
                    labelFormatter={(lbl) => `${isAr ? 'المركز' : 'Rank'} ${lbl}`}
                  />
                  <Bar dataKey="viewsM" fill="#4580A8" radius={[0, 6, 6, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const visibleRows =
    showAllRows || query || category !== 'all' || format !== 'all'
      ? filteredAndSorted
      : filteredAndSorted.slice(0, 25);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 space-y-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-extrabold text-[#244F6E] bg-[#4580A8]/12 px-3.5 py-1.5 rounded-full mb-3">
            <Trophy className="w-3.5 h-3.5 text-[#F58633]" />
            <span>
              {isAr
                ? 'القسم 05 · الترتيب الكامل من ملف الإكسل المحدث'
                : 'Section 05 · Complete Updated Excel Ranking'}
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-[#152430] mb-3">
            {isAr ? 'ترتيب الفيديوهات من الأعلى مشاهدة' : 'Video Ranking by Recorded Views'}
          </h2>
          <p className="text-base text-[#486073] leading-relaxed">
            {isAr ? (
              <>
                استعراض كامل لجميع السجلات الـ{' '}
                <span className="font-bold text-[#152430]">{EXCEL_VIDEOS.length}</span> كما وردت في
                ملف الإكسل دون حذف أي سجل مكرر أو ناقص، بإجمالي موثق{' '}
                <span dir="ltr" className="font-mono-num font-extrabold text-[#244F6E]">
                  {EXCEL_SUMMARY?.viewsDisplay}
                </span>{' '}
                مشاهدة.
              </>
            ) : (
              <>
                Complete documentation of all{' '}
                <span className="font-bold text-[#152430]">{EXCEL_VIDEOS.length}</span> records
                exactly as ordered in the Excel spreadsheet, preserving duplicate titles and
                recording{' '}
                <span dir="ltr" className="font-mono-num font-extrabold text-[#244F6E]">
                  {EXCEL_SUMMARY?.viewsDisplay}
                </span>{' '}
                total views.
              </>
            )}
          </p>
        </div>

        {/* Summary pill */}
        <div className="bg-white rounded-2xl border border-[#4580A8]/20 px-5 py-3.5 shadow-sm flex items-center gap-5 shrink-0">
          <div>
            <div className="text-[11px] font-bold text-[#486073]">
              {isAr ? 'عدد السجلات' : 'Total Records'}
            </div>
            <div dir="ltr" className="font-mono-num text-2xl font-black text-[#244F6E]">
              {EXCEL_VIDEOS.length}
            </div>
          </div>
          <div className="h-9 w-px bg-[#4580A8]/15" />
          <div>
            <div className="text-[11px] font-bold text-[#486073]">
              {isAr ? EXCEL_SUMMARY?.label ?? 'اجمالي المشاهدات' : 'Excel Recorded Total'}
            </div>
            <div dir="ltr" className="font-mono-num text-2xl font-black text-[#F58633]">
              {EXCEL_SUMMARY?.viewsDisplay}
            </div>
          </div>
        </div>
      </div>

      {/* Controls Bar */}
      <div className="bg-[#F2F5F8] rounded-2xl border border-[#4580A8]/15 p-4 sm:p-5 space-y-4">
        <div className="flex flex-col md:flex-row gap-3">
          <SearchBar
            value={query}
            onChange={setQuery}
            placeholder={
              isAr
                ? 'ابحث باسم الحلقة، رقم الترتيب، أو المشاهدات...'
                : 'Search by title, rank #, or view count...'
            }
            resultsCount={filteredAndSorted.length}
            totalCount={EXCEL_VIDEOS.length}
          />
        </div>

        <FilterControls
          category={category}
          onCategoryChange={setCategory}
          format={format}
          onFormatChange={setFormat}
          sortMode={sortMode}
          onSortChange={setSortMode}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
        />
      </div>

      {/* Content View */}
      {filteredAndSorted.length === 0 ? (
        <div className="bg-white rounded-2xl border border-[#4580A8]/15 p-10 text-center">
          <p className="text-base font-bold text-[#152430]">
            {isAr ? 'لا توجد نتائج مطابقة للتصفية الحالية' : 'No videos match your current filter'}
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
            {isAr ? 'إعادة ضبط البحث والتصفية' : 'Reset Search & Filters'}
          </button>
        </div>
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {visibleRows.map((video) => (
            <VideoCard
              key={video.id}
              video={video}
              onPlay={(v) => onPlayVideo(v, filteredAndSorted)}
            />
          ))}
        </div>
      ) : (
        <>
          {/* Mobile Ranking List (<768px) */}
          <div className="md:hidden space-y-3">
            {visibleRows.map((v) => (
              <article
                key={v.id}
                className="bg-white rounded-2xl border border-[#4580A8]/15 p-3 shadow-sm flex items-center gap-3"
              >
                <button
                  type="button"
                  onClick={() => onPlayVideo(v, filteredAndSorted)}
                  className="relative w-24 shrink-0 aspect-[16/10] rounded-xl overflow-hidden bg-[#1C3548] border border-[#4580A8]/15 cursor-pointer"
                  aria-label={`${isAr ? 'تشغيل' : 'Play'} ${v.title}`}
                >
                  {v.thumbnail ? (
                    <img
                      src={v.thumbnail}
                      alt={v.title}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-[#FFCC2A]">
                      <AlertCircle className="w-4 h-4" />
                    </div>
                  )}
                  <span
                    dir="ltr"
                    className={`absolute top-1 right-1 font-mono-num text-[10px] font-black px-1.5 py-0.5 rounded ${
                      v.rank <= 3
                        ? 'bg-[#FFCC2A] text-[#152430]'
                        : 'bg-[#244F6E]/90 text-white'
                    }`}
                  >
                    #{v.rank}
                  </span>
                </button>

                <div className="flex-1 min-w-0 space-y-1.5">
                  <button
                    type="button"
                    onClick={() => onPlayVideo(v, filteredAndSorted)}
                    dir="rtl"
                    className={`${
                      isRtl ? 'text-right' : 'text-left'
                    } font-extrabold text-sm text-[#152430] line-clamp-2 leading-snug cursor-pointer`}
                  >
                    {v.title}
                  </button>

                  <div className="flex flex-wrap items-center gap-1.5">
                    <span
                      dir="ltr"
                      className="font-mono-num inline-flex items-center gap-1 font-extrabold text-[#244F6E] bg-[#F2F5F8] px-2 py-0.5 rounded text-[11px]"
                    >
                      <Eye className="w-3 h-3 text-[#4580A8]" />
                      {v.viewsDisplay}
                    </span>
                    {v.isReel && (
                      <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-[#F58633]/15 text-[#A84805]">
                        Reel
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-col items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => onPlayVideo(v, filteredAndSorted)}
                    className="min-w-[44px] min-h-[44px] rounded-xl bg-[#4580A8] hover:bg-[#244F6E] text-white flex items-center justify-center cursor-pointer"
                    aria-label={`${isAr ? 'تشغيل' : 'Play'} ${v.title}`}
                  >
                    <Play className="w-4 h-4 fill-current" />
                  </button>
                  <a
                    href={v.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-w-[44px] min-h-[36px] rounded-lg border border-[#4580A8]/20 text-[#486073] flex items-center justify-center"
                    aria-label={isAr ? 'فتح الرابط الأصلي' : 'Open original source'}
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </article>
            ))}
          </div>

          {/* Tablet & Desktop Table */}
          <div className="hidden md:block bg-white rounded-2xl border border-[#4580A8]/15 shadow-[0_6px_24px_rgba(21,36,48,0.04)] overflow-hidden">
            <div className="overflow-x-auto">
              <table className={`w-full ${isRtl ? 'text-right' : 'text-left'} border-collapse`}>
                <thead>
                  <tr className="bg-[#244F6E] text-white text-xs font-bold">
                    <th className="py-3.5 px-4 w-16">{isAr ? 'الترتيب' : 'Rank'}</th>
                    <th className="py-3.5 px-4 w-28">{isAr ? 'المعاينة' : 'Preview'}</th>
                    <th className="py-3.5 px-4">{isAr ? 'اسم الحلقة (الأصلي)' : 'Episode Title (Original)'}</th>
                    <th className="py-3.5 px-4 w-32">{isAr ? 'المشاهدات' : 'Views'}</th>
                    <th className="py-3.5 px-4 w-28">{isAr ? 'النوع' : 'Format'}</th>
                    <th className="py-3.5 px-4 w-44 text-center">{isAr ? 'التشغيل والرابط' : 'Watch & Source'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#4580A8]/10 text-sm">
                  {visibleRows.map((v) => (
                    <tr key={v.id} className="hover:bg-[#EBF2F7]/50 transition-colors group">
                      <td className="py-3 px-4">
                        <span
                          dir="ltr"
                          className={`font-mono-num text-xs font-black inline-flex items-center justify-center w-8 h-8 rounded-lg ${
                            v.rank <= 3
                              ? 'bg-[#FFCC2A] text-[#152430]'
                              : v.rank <= 10
                              ? 'bg-[#4580A8] text-white'
                              : 'bg-[#F2F5F8] text-[#244F6E]'
                          }`}
                        >
                          {v.rank}
                        </span>
                      </td>
                      <td className="py-2.5 px-4">
                        <button
                          type="button"
                          onClick={() => onPlayVideo(v, filteredAndSorted)}
                          className="relative w-24 aspect-[16/10] rounded-lg overflow-hidden bg-[#1C3548] border border-[#4580A8]/15 block cursor-pointer"
                          aria-label={`${isAr ? 'تشغيل' : 'Play'} ${v.title}`}
                        >
                          {v.thumbnail ? (
                            <img
                              src={v.thumbnail}
                              alt={v.title}
                              loading="lazy"
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-[#FFCC2A]">
                              <AlertCircle className="w-4 h-4" />
                            </div>
                          )}
                          <span className="absolute inset-0 bg-black/25 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                            <Play className="w-4 h-4 text-white fill-current" />
                          </span>
                        </button>
                      </td>
                      <td className="py-3 px-4">
                        <button
                          type="button"
                          onClick={() => onPlayVideo(v, filteredAndSorted)}
                          dir="rtl"
                          className={`${
                            isRtl ? 'text-right' : 'text-left'
                          } font-extrabold text-[#152430] hover:text-[#4580A8] transition-colors cursor-pointer`}
                        >
                          {v.title}
                        </button>
                        <div className="flex flex-wrap items-center gap-2 mt-1">
                          {v.episodeNumber !== null && (
                            <span className="text-[10px] font-bold text-[#4580A8] bg-[#4580A8]/10 px-2 py-0.5 rounded">
                              {isAr ? `الهدية #${v.episodeNumber}` : `Al-Hadeya #${v.episodeNumber}`}
                            </span>
                          )}
                          {v.hasDuplicateTitle && (
                            <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#486073] bg-[#F2F5F8] px-2 py-0.5 rounded">
                              <CopyCheck className="w-2.5 h-2.5" />
                              {isAr ? 'سجل مستقل بعنوان مكرر' : 'Distinct record · shared title'}
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <span
                          dir="ltr"
                          className="font-mono-num inline-flex items-center gap-1.5 font-extrabold text-[#244F6E] bg-[#F2F5F8] px-2.5 py-1 rounded-lg text-xs"
                        >
                          <Eye className="w-3.5 h-3.5 text-[#4580A8]" />
                          {v.viewsDisplay}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-xs font-bold">
                        {v.isReel ? (
                          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[#F58633]/15 text-[#A84805]">
                            <Film className="w-3 h-3" />
                            Reel
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[#4580A8]/10 text-[#244F6E]">
                            Video
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            type="button"
                            onClick={() => onPlayVideo(v, filteredAndSorted)}
                            className="inline-flex items-center gap-1 min-h-[38px] px-3 py-1.5 rounded-lg bg-[#4580A8] hover:bg-[#244F6E] text-white text-xs font-bold transition-colors cursor-pointer"
                          >
                            <Play className="w-3 h-3 fill-current" />
                            <span>
                              {v.embeddable
                                ? isAr
                                  ? 'تشغيل'
                                  : 'Watch'
                                : isAr
                                ? 'معاينة'
                                : 'Details'}
                            </span>
                          </button>
                          <a
                            href={v.sourceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="min-w-[38px] min-h-[38px] flex items-center justify-center rounded-lg border border-[#4580A8]/20 text-[#486073] hover:text-[#152430] hover:bg-[#F2F5F8]"
                            title={isAr ? 'فتح الرابط الأصلي على فيسبوك' : 'Open original Facebook link'}
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {/* Show All Toggle */}
      {!query && category === 'all' && format === 'all' && filteredAndSorted.length > 25 && (
        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => setShowAllRows((s) => !s)}
            className="min-h-[44px] px-6 py-3 rounded-2xl bg-[#244F6E] hover:bg-[#4580A8] text-white font-extrabold text-sm transition-colors shadow-md cursor-pointer"
          >
            {showAllRows
              ? isAr
                ? 'طي الجدول (عرض أول 25 مركز)'
                : 'Collapse (Show Top 25)'
              : isAr
              ? `عرض جميع السجلات الـ ${filteredAndSorted.length} في التصنيف`
              : `Show All ${filteredAndSorted.length} Ranked Videos`}
          </button>
        </div>
      )}
    </div>
  );
}
