'use client';

import { ArrowUpDown, LayoutGrid, List } from 'lucide-react';
import type { VideoCategory } from '@/data/videos';

export type SortMode = 'rank-asc' | 'rank-desc' | 'views-desc' | 'views-asc' | 'title-asc';
export type FormatFilter = 'all' | 'video' | 'reel' | 'embeddable';

interface FilterControlsProps {
  category: VideoCategory | 'all';
  onCategoryChange: (c: VideoCategory | 'all') => void;
  format: FormatFilter;
  onFormatChange: (f: FormatFilter) => void;
  sortMode: SortMode;
  onSortChange: (s: SortMode) => void;
  viewMode?: 'grid' | 'table';
  onViewModeChange?: (v: 'grid' | 'table') => void;
}

const CATEGORY_OPTIONS: { id: VideoCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'الكل (150)' },
  { id: 'gift-series', label: 'سلسلة الهدية' },
  { id: 'human-story', label: 'قصص إنسانية' },
  { id: 'community-impact', label: 'مبادرات وتكافل' },
  { id: 'seasonal', label: 'رمضان والأعياد' },
  { id: 'brand-collaboration', label: 'شراكات' },
];

export function FilterControls({
  category,
  onCategoryChange,
  format,
  onFormatChange,
  sortMode,
  onSortChange,
  viewMode,
  onViewModeChange,
}: FilterControlsProps) {
  return (
    <div className="flex flex-col gap-3">
      {/* Category Pills */}
      <div className="flex flex-wrap items-center gap-1.5">
        {CATEGORY_OPTIONS.map((opt) => {
          const active = category === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => onCategoryChange(opt.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                active
                  ? 'bg-[#4580A8] text-white shadow-sm'
                  : 'bg-white text-[#486073] border border-[#4580A8]/15 hover:border-[#4580A8]/40 hover:text-[#152430]'
              }`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>

      {/* Format + Sort + View Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label="تصفية حسب نوع الفيديو"
            value={format}
            onChange={(e) => onFormatChange(e.target.value as FormatFilter)}
            className="h-9 rounded-xl bg-white border border-[#4580A8]/20 px-3 text-xs font-semibold text-[#152430] cursor-pointer"
          >
            <option value="all">جميع الصيغ والروابط</option>
            <option value="video">فيديو فيسبوك (Share V)</option>
            <option value="reel">ريلز (Reel)</option>
            <option value="embeddable">قابل للتشغيل المدمج فقط</option>
          </select>

          <div className="relative flex items-center">
            <ArrowUpDown className="w-3.5 h-3.5 text-[#4580A8] pointer-events-none absolute right-2.5" />
            <select
              aria-label="الترتيب"
              value={sortMode}
              onChange={(e) => onSortChange(e.target.value as SortMode)}
              className="h-9 rounded-xl bg-white border border-[#4580A8]/20 pr-8 pl-3 text-xs font-semibold text-[#152430] cursor-pointer"
            >
              <option value="rank-asc">ترتيب الإكسل الأصلي (1 ← 150)</option>
              <option value="rank-desc">ترتيب الإكسل العكسي (150 ← 1)</option>
              <option value="views-desc">المشاهدات: الأعلى أولاً</option>
              <option value="views-asc">المشاهدات: الأقل أولاً</option>
              <option value="title-asc">أبجدياً حسب العنوان</option>
            </select>
          </div>
        </div>

        {viewMode && onViewModeChange && (
          <div className="inline-flex rounded-xl bg-white border border-[#4580A8]/20 p-0.5">
            <button
              type="button"
              onClick={() => onViewModeChange('grid')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-[#4580A8] text-white'
                  : 'text-[#486073] hover:text-[#152430]'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>بطاقات</span>
            </button>
            <button
              type="button"
              onClick={() => onViewModeChange('table')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                viewMode === 'table'
                  ? 'bg-[#4580A8] text-white'
                  : 'text-[#486073] hover:text-[#152430]'
              }`}
            >
              <List className="w-3.5 h-3.5" />
              <span>جدول التصنيف</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
