'use client';

import { useMemo, useState } from 'react';
import { Play, ChevronDown, ChevronUp, Sparkles } from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { PDF_EPISODES, type PdfEpisode } from '@/data/episodes';
import { useLanguage } from '@/context/LanguageContext';
import { EpisodeCard } from './EpisodeCard';
import { SearchBar } from './SearchBar';

interface StorySectionProps {
  mode: 'website' | 'presentation';
  onPlayEpisode: (episode: PdfEpisode, list: PdfEpisode[]) => void;
}

export function StorySection({ mode, onPlayEpisode }: StorySectionProps) {
  const { lang, isRtl } = useLanguage();
  const isAr = lang === 'ar';

  const [query, setQuery] = useState('');
  const [showAll, setShowAll] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PDF_EPISODES;
    return PDF_EPISODES.filter(
      (ep) =>
        ep.title.toLowerCase().includes(q) ||
        ep.description.toLowerCase().includes(q) ||
        String(ep.episodeNumber ?? '').includes(q)
    );
  }, [query]);

  const topChartData = useMemo(
    () =>
      PDF_EPISODES.slice(0, 8).map((ep) => ({
        name: ep.title.replace('الهدية ', ''),
        reachM: Number(((ep.reachNumeric ?? 0) / 1_000_000).toFixed(2)),
        viewsM: Number(((ep.viewsNumeric ?? 0) / 1_000_000).toFixed(2)),
      })),
    []
  );

  if (mode === 'presentation') {
    const featured = PDF_EPISODES.slice(0, 6);
    return (
      <div className="p-5 sm:p-8 lg:p-10 space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#4580A8] bg-[#4580A8]/10 px-3 py-1 rounded-full mb-2">
              <Sparkles className="w-3.5 h-3.5 text-[#F58633]" />
              <span>
                {isAr
                  ? 'القسم 06 · 51 قصة إنسانية موثقة في العرض'
                  : 'Section 06 · 51 Documented Human Stories'}
              </span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#152430]">
              {isAr ? 'القصص الإنسانية والحلقات' : 'Human Stories & Episodes'}
            </h2>
          </div>
          <span className="text-xs font-bold text-[#486073]">
            {isAr ? 'اضغط على أي قصة لتشغيلها داخل العرض' : 'Click any story to play inside the deck'}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {featured.map((ep) => (
            <button
              key={ep.id}
              type="button"
              onClick={() => onPlayEpisode(ep, PDF_EPISODES)}
              className={`group ${
                isRtl ? 'text-right' : 'text-left'
              } bg-white rounded-2xl border border-[#4580A8]/15 overflow-hidden shadow-sm hover:shadow-lg hover:border-[#4580A8]/45 transition-all flex items-stretch cursor-pointer`}
            >
              <div className="relative w-28 sm:w-32 shrink-0 bg-[#1C3548]">
                <img
                  src={ep.pdfImage}
                  alt={ep.title}
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-black/25 flex items-center justify-center opacity-90 group-hover:opacity-100">
                  <span className="w-9 h-9 rounded-full bg-[#FFCC2A] text-[#152430] flex items-center justify-center shadow">
                    <Play className="w-4 h-4 fill-current -mr-0.5" />
                  </span>
                </div>
              </div>
              <div className="p-3.5 flex-1 flex flex-col justify-between min-w-0">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span dir="rtl" className="text-xs font-black text-[#244F6E] truncate">
                      {ep.title}
                    </span>
                    <span dir="ltr" className="font-mono-num text-[10px] font-bold text-[#4580A8]">
                      #{ep.pdfOrder}
                    </span>
                  </div>
                  <p dir="rtl" className="text-xs text-[#486073] line-clamp-2 leading-relaxed">
                    {ep.description}
                  </p>
                </div>
                <div
                  dir="ltr"
                  className="flex items-center gap-3 mt-2 pt-2 border-t border-[#4580A8]/10 text-[11px] font-mono-num font-bold text-[#152430]"
                >
                  <span>Reach: {ep.reachDisplay}</span>
                  <span className="text-[#4580A8]">Views: {ep.viewsDisplay}</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    );
  }

  const visibleEpisodes = showAll || query ? filtered : filtered.slice(0, 9);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 space-y-10">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-extrabold text-[#244F6E] bg-[#FFCC2A]/30 px-3.5 py-1.5 rounded-full mb-3">
            <span>
              {isAr
                ? 'القسم 06 · الأرشيف التحريري الكامل (51 حلقة)'
                : 'Section 06 · Full Editorial Archive (51 PDF Episodes)'}
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-[#152430] mb-3">
            {isAr ? 'القصص الإنسانية والحلقات الموثقة' : 'Human Stories & Documented Episodes'}
          </h2>
          <p className="text-base text-[#486073] leading-relaxed">
            {isAr ? (
              <>
                جميع القصص الإنسانية الـ 51 الموثقة في العرض الأصلي (
                <span dir="ltr" className="font-latin">تبسم 100....pdf</span>)، بصورها الأصلية ووصفها وأرقام الوصول والمشاهدات والتفاعلات والمشاركات، مع إمكانية التشغيل المباشر داخل المنصة.
              </>
            ) : (
              'All 51 human stories documented in the original PDF deck, featuring their authentic episode photographs, original Arabic descriptions, Reach/Views/Reactions/Shares metrics, and in-app playback.'
            )}
          </p>
        </div>

        <div className="w-full lg:w-96">
          <SearchBar
            value={query}
            onChange={setQuery}
            placeholder={
              isAr ? 'ابحث في الـ 51 قصة إنسانية...' : 'Search across 51 documented stories...'
            }
            resultsCount={filtered.length}
            totalCount={PDF_EPISODES.length}
          />
        </div>
      </div>

      {/* Editorial Reach vs Views Chart */}
      <div className="bg-white rounded-3xl border border-[#4580A8]/15 p-5 sm:p-7 shadow-[0_6px_24px_rgba(21,36,48,0.04)]">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
          <div>
            <h3 className="text-base sm:text-lg font-black text-[#152430]">
              {isAr
                ? 'مقارنة الوصول العضوي والمشاهدات لأعلى 8 قصص في ملف PDF'
                : 'Reach vs. Views Comparison — Top 8 PDF Episodes'}
            </h3>
            <p className="text-xs text-[#486073]">
              {isAr
                ? 'أرقام موثقة بالملايين كما وردت في شرائح العرض الأصلي (Pages 7–14)'
                : 'Documented figures in millions from original PDF slides (Pages 7–14)'}
            </p>
          </div>
          <div className="flex items-center gap-4 text-xs font-bold">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-sm bg-[#6BE4E7]" />
              <span>{isAr ? 'الوصول (Reach - M)' : 'Organic Reach (M)'}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-sm bg-[#4580A8]" />
              <span>{isAr ? 'المشاهدات (Views - M)' : 'Views (M)'}</span>
            </span>
          </div>
        </div>

        <div className="h-64 w-full" dir="ltr">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={topChartData} margin={{ top: 8, right: 16, left: 0, bottom: 8 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(69,128,168,0.12)" />
              <XAxis
                dataKey="name"
                tick={{ fontSize: 11, fill: '#486073' }}
                interval={0}
                angle={-12}
                textAnchor="end"
                height={48}
              />
              <YAxis tick={{ fontSize: 11, fill: '#486073' }} unit="M" />
              <Tooltip
                contentStyle={{
                  borderRadius: '12px',
                  border: '1px solid rgba(69,128,168,0.25)',
                  fontSize: '12px',
                }}
              />
              <Bar dataKey="reachM" name="Reach (M)" fill="#6BE4E7" radius={[6, 6, 0, 0]} />
              <Bar dataKey="viewsM" name="Views (M)" fill="#4580A8" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Episodes Grid */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-[#4580A8]/15 p-10 text-center">
          <p className="text-base font-bold text-[#152430]">
            {isAr ? 'لا توجد قصص مطابقة لبحثك' : 'No matching stories found'}
          </p>
          <button
            type="button"
            onClick={() => setQuery('')}
            className="mt-3 min-h-[44px] px-4 py-2 rounded-xl bg-[#4580A8] text-white text-xs font-bold cursor-pointer"
          >
            {isAr ? 'عرض جميع القصص (51)' : 'Show All 51 Stories'}
          </button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleEpisodes.map((ep) => (
              <EpisodeCard
                key={ep.id}
                episode={ep}
                onPlay={(episode) => onPlayEpisode(episode, filtered)}
              />
            ))}
          </div>

          {!query && filtered.length > 9 && (
            <div className="flex justify-center pt-2">
              <button
                type="button"
                onClick={() => setShowAll((s) => !s)}
                className="inline-flex items-center gap-2 min-h-[44px] px-6 py-3 rounded-2xl bg-white border-2 border-[#4580A8] text-[#244F6E] hover:bg-[#4580A8] hover:text-white font-extrabold text-sm transition-colors shadow-sm cursor-pointer"
              >
                {showAll ? (
                  <>
                    <ChevronUp className="w-4 h-4" />
                    <span>{isAr ? 'طي القائمة (عرض 9 قصص)' : 'Collapse (Show 9 Stories)'}</span>
                  </>
                ) : (
                  <>
                    <ChevronDown className="w-4 h-4" />
                    <span>
                      {isAr
                        ? `عرض جميع القصص الـ 51 الموثقة (${filtered.length - 9} قصة إضافية)`
                        : `Show All 51 Documented Stories (${filtered.length - 9} more)`}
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
