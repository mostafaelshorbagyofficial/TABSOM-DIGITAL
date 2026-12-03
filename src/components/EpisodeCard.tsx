'use client';

import { Play, Eye, Target, Heart, Share2, ExternalLink } from 'lucide-react';
import type { PdfEpisode } from '@/data/episodes';
import { useLanguage } from '@/context/LanguageContext';

interface EpisodeCardProps {
  episode: PdfEpisode;
  onPlay: (episode: PdfEpisode) => void;
}

export function EpisodeCard({ episode, onPlay }: EpisodeCardProps) {
  const { lang, isRtl } = useLanguage();
  const isAr = lang === 'ar';

  return (
    <article className="group bg-white rounded-2xl border border-[#4580A8]/18 overflow-hidden shadow-[0_6px_24px_rgba(21,36,48,0.05)] hover:shadow-[0_16px_38px_rgba(36,79,110,0.14)] hover:border-[#4580A8]/45 transition-all duration-200 flex flex-col">
      {/* Original PDF Photo */}
      <button
        type="button"
        onClick={() => onPlay(episode)}
        className="relative aspect-[4/3] w-full bg-[#1C3548] overflow-hidden cursor-pointer focus-visible:outline-none"
        aria-label={`${isAr ? 'تشغيل قصة' : 'Play story'} ${episode.title}`}
      >
        <img
          src={episode.pdfImage}
          alt={episode.title}
          loading="lazy"
          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#10202D]/85 via-[#10202D]/10 to-transparent" />

        {/* Top Badges */}
        <div className="absolute top-3 inset-x-3 flex items-center justify-between gap-2">
          <span
            dir="ltr"
            className="font-mono-num text-[11px] font-extrabold px-2.5 py-1 rounded-lg bg-[#FFCC2A] text-[#152430] shadow-sm"
          >
            PDF #{episode.pdfOrder} · P.{episode.pdfPage}
          </span>
          {episode.episodeNumber !== null && (
            <span className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-[#4580A8]/95 text-white">
              {isAr ? `الحلقة ${episode.episodeNumber}` : `Episode ${episode.episodeNumber}`}
            </span>
          )}
        </div>

        {/* Play Trigger */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-12 h-12 rounded-full bg-white/95 text-[#244F6E] flex items-center justify-center shadow-xl transition-transform duration-200 group-hover:scale-110 group-hover:bg-[#FFCC2A] group-hover:text-[#152430]">
            <Play className="w-5 h-5 fill-current -mr-0.5" />
          </div>
        </div>

        {/* Bottom Reach + Views */}
        <div className="absolute bottom-3 inset-x-3 flex items-center justify-between gap-2 text-white">
          <span
            dir="ltr"
            className="inline-flex items-center gap-1.5 text-xs font-bold bg-black/55 backdrop-blur-sm px-2.5 py-1 rounded-lg"
          >
            <Target className="w-3.5 h-3.5 text-[#6BE4E7]" />
            <span className="font-mono-num">{episode.reachDisplay}</span>
          </span>
          <span
            dir="ltr"
            className="inline-flex items-center gap-1.5 text-xs font-bold bg-black/55 backdrop-blur-sm px-2.5 py-1 rounded-lg"
          >
            <Eye className="w-3.5 h-3.5 text-[#FFCC2A]" />
            <span className="font-mono-num">{episode.viewsDisplay}</span>
          </span>
        </div>
      </button>

      {/* Editorial Body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          <h3
            dir="rtl"
            className={`text-base sm:text-lg font-black text-[#244F6E] mb-2 group-hover:text-[#4580A8] transition-colors ${
              isRtl ? 'text-right' : 'text-left'
            }`}
          >
            {episode.title}
          </h3>
          <p
            dir="rtl"
            className={`text-sm text-[#486073] leading-relaxed line-clamp-3 ${
              isRtl ? 'text-right' : 'text-left'
            }`}
          >
            {episode.description}
          </p>
        </div>

        <div className="space-y-3">
          <div className="grid grid-cols-4 gap-1.5 bg-[#F2F5F8] rounded-xl p-2 text-center">
            <div>
              <div className="text-[10px] text-[#486073] flex items-center justify-center gap-0.5">
                <Target className="w-2.5 h-2.5 text-[#4580A8]" />
                <span>Reach</span>
              </div>
              <div dir="ltr" className="font-mono-num text-xs font-extrabold text-[#152430]">
                {episode.reachDisplay}
              </div>
            </div>
            <div>
              <div className="text-[10px] text-[#486073] flex items-center justify-center gap-0.5">
                <Eye className="w-2.5 h-2.5 text-[#4580A8]" />
                <span>Views</span>
              </div>
              <div dir="ltr" className="font-mono-num text-xs font-extrabold text-[#152430]">
                {episode.viewsDisplay}
              </div>
            </div>
            <div>
              <div className="text-[10px] text-[#486073] flex items-center justify-center gap-0.5">
                <Heart className="w-2.5 h-2.5 text-[#F58633]" />
                <span>React</span>
              </div>
              <div dir="ltr" className="font-mono-num text-xs font-extrabold text-[#152430]">
                {episode.reactionsDisplay ?? '—'}
              </div>
            </div>
            <div>
              <div className="text-[10px] text-[#486073] flex items-center justify-center gap-0.5">
                <Share2 className="w-2.5 h-2.5 text-[#4580A8]" />
                <span>Shares</span>
              </div>
              <div dir="ltr" className="font-mono-num text-xs font-extrabold text-[#152430]">
                {episode.sharesDisplay ?? '—'}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between gap-2 pt-1">
            <button
              type="button"
              onClick={() => onPlay(episode)}
              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] sm:min-h-[38px] px-4 py-2 rounded-xl bg-[#4580A8] hover:bg-[#244F6E] text-white text-xs font-extrabold transition-colors cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>{isAr ? 'مشاهدة القصة' : 'Watch Story'}</span>
            </button>

            {episode.sourceUrl ? (
              <a
                href={episode.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 min-h-[44px] sm:min-h-[38px] px-2 text-[11px] font-semibold text-[#486073] hover:text-[#152430]"
              >
                <span>{isAr ? 'رابط PDF' : 'PDF Link'}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            ) : (
              <span className="text-[11px] text-[#486073]/60">
                {isAr ? 'بدون رابط بالملف' : 'No PDF URL recorded'}
              </span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
