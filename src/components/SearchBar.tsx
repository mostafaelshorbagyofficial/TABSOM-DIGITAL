'use client';

import { Search, X } from 'lucide-react';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  resultsCount?: number;
  totalCount?: number;
}

export function SearchBar({
  value,
  onChange,
  placeholder = 'ابحث باسم الحلقة أو رقم الهدية...',
  resultsCount,
  totalCount,
}: SearchBarProps) {
  return (
    <div className="relative flex-1 min-w-0 w-full">
      <Search className="w-4 h-4 text-[#4580A8] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full min-h-[44px] rounded-xl bg-white border border-[#4580A8]/20 pr-10 pl-24 text-base md:text-sm text-[#152430] placeholder:text-[#486073]/65 focus:outline-none focus:border-[#4580A8] focus:ring-2 focus:ring-[#4580A8]/15 transition-all"
      />
      <div className="absolute left-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
        {typeof resultsCount === 'number' && typeof totalCount === 'number' && (
          <span
            dir="ltr"
            className="font-mono-num text-[11px] font-semibold text-[#486073] bg-[#F2F5F8] px-2 py-0.5 rounded-md"
          >
            {resultsCount}/{totalCount}
          </span>
        )}
        {value && (
          <button
            type="button"
            onClick={() => onChange('')}
            aria-label="مسح البحث"
            className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-lg text-[#486073] hover:text-[#152430] hover:bg-[#F2F5F8] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}
