'use client';

import { Play, Eye, ExternalLink, Film, AlertCircle, CopyCheck } from 'lucide-react';
import type { VideoRecord } from '@/data/videos';

interface VideoCardProps {
  video: VideoRecord;
  onPlay: (video: VideoRecord) => void;
  compact?: boolean;
}

export function VideoCard({ video, onPlay, compact = false }: VideoCardProps) {
  return (
    <article className="group bg-white rounded-2xl border border-[#4580A8]/15 overflow-hidden shadow-[0_4px_20px_rgba(21,36,48,0.04)] hover:shadow-[0_14px_34px_rgba(36,79,110,0.12)] hover:border-[#4580A8]/40 transition-all duration-200 flex flex-col">
      {/* Thumbnail Stage (Consistent 16:10 aspect ratio) */}
      <button
        type="button"
        onClick={() => onPlay(video)}
        className="relative aspect-[16/10] w-full bg-[#1C3548] overflow-hidden cursor-pointer text-right focus-visible:outline-none"
        aria-label={`تشغيل فيديو ${video.title}`}
      >
        {video.thumbnail ? (
          <img
            src={video.thumbnail}
            alt={video.title}
            loading="lazy"
            className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-4 bg-gradient-to-br from-[#244F6E] to-[#173044] text-white/80">
            <AlertCircle className="w-7 h-7 text-[#FFCC2A] mb-2" />
            <span className="text-xs font-bold text-center">الصورة المصغرة غير متاحة من المصدر</span>
            <span className="text-[10px] text-white/55 mt-0.5">المصدر الأصلي محفوظ</span>
          </div>
        )}

        {/* Scrim */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#10202D]/85 via-[#10202D]/15 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />

        {/* Top Badges */}
        <div className="absolute top-2.5 inset-x-2.5 flex items-center justify-between gap-2">
          <span
            dir="ltr"
            className="font-mono-num text-xs font-extrabold px-2.5 py-1 rounded-lg bg-[#FFCC2A] text-[#152430] shadow-sm"
          >
            #{video.rank}
          </span>

          <div className="flex items-center gap-1">
            {video.isReel && (
              <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-md bg-[#F58633] text-white">
                <Film className="w-2.5 h-2.5" />
                Reel
              </span>
            )}
            {!video.embeddable && (
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-black/70 text-[#FFCC2A] border border-white/15">
                رابط خارجي
              </span>
            )}
          </div>
        </div>

        {/* Center Play Trigger */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-12 h-12 rounded-full bg-white/95 text-[#244F6E] flex items-center justify-center shadow-xl transition-transform duration-200 group-hover:scale-110 group-hover:bg-[#FFCC2A] group-hover:text-[#152430]">
            <Play className="w-5 h-5 fill-current -mr-0.5" />
          </div>
        </div>

        {/* Bottom Views Overlay */}
        <div className="absolute bottom-2.5 inset-x-2.5 flex items-center justify-between text-white">
          <span
            dir="ltr"
            className="inline-flex items-center gap-1.5 text-xs font-extrabold bg-black/55 backdrop-blur-sm px-2.5 py-1 rounded-lg"
          >
            <Eye className="w-3.5 h-3.5 text-[#6BE4E7]" />
            <span className="font-mono-num">{video.viewsDisplay}</span>
          </span>

          {video.episodeNumber !== null && (
            <span className="text-[11px] font-bold bg-[#4580A8]/90 px-2 py-0.5 rounded-md">
              حلقة {video.episodeNumber}
            </span>
          )}
        </div>
      </button>

      {/* Card Body */}
      <div className={`${compact ? 'p-3.5' : 'p-4'} flex-1 flex flex-col justify-between gap-3`}>
        <div>
          <h3 className="text-sm sm:text-[15px] font-extrabold text-[#152430] leading-snug line-clamp-2 group-hover:text-[#4580A8] transition-colors">
            {video.title}
          </h3>
          {video.hasDuplicateTitle && (
            <span
              className="inline-flex items-center gap-1 mt-1.5 text-[10px] font-semibold text-[#486073] bg-[#F2F5F8] px-2 py-0.5 rounded"
              title="سجل منفصل في الإكسل بعنوان مكرر ورابط مستقل"
            >
              <CopyCheck className="w-3 h-3 text-[#4580A8]" />
              سجل مستقل بعنوان مكرر
            </span>
          )}
        </div>

        <div className="pt-2.5 border-t border-[#4580A8]/10 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => onPlay(video)}
            className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[36px] text-xs font-extrabold text-[#4580A8] hover:text-[#244F6E] cursor-pointer"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>{video.embeddable ? 'مشاهدة داخل المنصة' : 'عرض التفاصيل'}</span>
          </button>

          <a
            href={video.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 min-h-[44px] sm:min-h-[36px] px-1.5 text-[11px] font-semibold text-[#486073] hover:text-[#152430]"
            title="فتح الرابط الأصلي على فيسبوك"
          >
            <span>المصدر</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </article>
  );
}
