'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Maximize2,
  Minimize2,
  ExternalLink,
  RotateCcw,
  ChevronRight,
  ChevronLeft,
  AlertTriangle,
  Eye,
  Heart,
  Share2,
  Target,
  Play,
  Loader2,
  ArrowRight,
  ArrowLeft,
} from 'lucide-react';
import type { PlayableMediaItem } from '@/types/media';
import { useLanguage } from '@/context/LanguageContext';

interface VideoPlayerProps {
  item: PlayableMediaItem | null;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  hasPrev?: boolean;
  hasNext?: boolean;
}

function VideoPlayerInner({
  item,
  onClose,
  onPrev,
  onNext,
  hasPrev = false,
  hasNext = false,
}: {
  item: PlayableMediaItem;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  hasPrev?: boolean;
  hasNext?: boolean;
}) {
  const { lang, isRtl } = useLanguage();
  const isAr = lang === 'ar';
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const [forceFallback, setForceFallback] = useState(false);
  const [reloadNonce, setReloadNonce] = useState(0);
  const [isPlayerFullscreen, setIsPlayerFullscreen] = useState(false);
  const [isPlayingEmbed, setIsPlayingEmbed] = useState(true);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (document.fullscreenElement) {
          document.exitFullscreen().catch(() => {});
        } else {
          onClose();
        }
      } else if (e.key === 'ArrowRight') {
        if (isRtl && hasPrev && onPrev) onPrev();
        else if (!isRtl && hasNext && onNext) onNext();
      } else if (e.key === 'ArrowLeft') {
        if (isRtl && hasNext && onNext) onNext();
        else if (!isRtl && hasPrev && onPrev) onPrev();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose, onPrev, onNext, hasPrev, hasNext, isRtl]);

  useEffect(() => {
    const onFs = () => setIsPlayerFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFs);
    return () => document.removeEventListener('fullscreenchange', onFs);
  }, []);

  const togglePlayerFullscreen = () => {
    if (!stageRef.current) return;
    if (!document.fullscreenElement) {
      stageRef.current.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  };

  const embedHref = item.resolvedEmbedUrl;
  const canEmbed = Boolean(item.embeddable && embedHref && !forceFallback);
  const pluginSrc = embedHref
    ? `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(
        embedHref
      )}&show_text=false&width=720&autoplay=true`
    : null;

  const BackIcon = isRtl ? ArrowRight : ArrowLeft;
  const PrevIcon = isRtl ? ChevronRight : ChevronLeft;
  const NextIcon = isRtl ? ChevronLeft : ChevronRight;

  return (
    <motion.div
      key="video-player-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-[#0D1A25]/88 backdrop-blur-md flex items-center justify-center p-2 sm:p-5 overflow-y-auto"
      style={{
        paddingTop: 'max(0.5rem, env(safe-area-inset-top, 0px))',
        paddingBottom: 'max(0.5rem, env(safe-area-inset-bottom, 0px))',
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
    >
      <motion.div
        ref={stageRef}
        initial={{ opacity: 0, scale: 0.97, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97 }}
        transition={{ duration: 0.22 }}
        className="w-full max-w-5xl bg-[#132533] text-white rounded-2xl sm:rounded-3xl border border-white/15 shadow-2xl overflow-hidden flex flex-col max-h-[96dvh]"
      >
        {/* Top Player Header */}
        <div className="px-3 sm:px-6 py-2.5 sm:py-3.5 bg-[#0F1E2B] border-b border-white/10 flex items-center justify-between gap-2 sm:gap-3">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] sm:min-h-[38px] px-2.5 sm:px-3 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold text-white transition-colors cursor-pointer shrink-0"
            >
              <BackIcon className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
              <span className="hidden min-[380px]:inline">
                {isAr ? 'العودة للعرض' : 'Back'}
              </span>
            </button>

            <div className="min-w-0">
              <div className="flex items-center gap-2">
                {item.rank !== null && (
                  <span
                    dir="ltr"
                    className="font-mono-num text-[11px] font-extrabold px-2 py-0.5 rounded bg-[#FFCC2A] text-[#152430] shrink-0"
                  >
                    #{item.rank}
                  </span>
                )}
                <h2 dir="rtl" className="text-xs sm:text-base font-extrabold truncate">
                  {item.title}
                </h2>
              </div>
              {item.subtitle && (
                <p className="text-[11px] text-white/60 truncate mt-0.5">{item.subtitle}</p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
            {hasPrev && onPrev && (
              <button
                type="button"
                onClick={onPrev}
                className="min-w-[44px] min-h-[44px] sm:min-w-[38px] sm:min-h-[38px] flex items-center justify-center rounded-xl bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                title={isAr ? 'الفيديو السابق' : 'Previous Video'}
                aria-label={isAr ? 'الفيديو السابق' : 'Previous Video'}
              >
                <PrevIcon className="w-4 h-4" />
              </button>
            )}
            {hasNext && onNext && (
              <button
                type="button"
                onClick={onNext}
                className="min-w-[44px] min-h-[44px] sm:min-w-[38px] sm:min-h-[38px] flex items-center justify-center rounded-xl bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                title={isAr ? 'الفيديو التالي' : 'Next Video'}
                aria-label={isAr ? 'الفيديو التالي' : 'Next Video'}
              >
                <NextIcon className="w-4 h-4" />
              </button>
            )}

            <button
              type="button"
              onClick={togglePlayerFullscreen}
              className="hidden sm:flex min-w-[38px] min-h-[38px] items-center justify-center rounded-xl bg-white/10 hover:bg-white/20 text-white cursor-pointer"
              title={
                isPlayerFullscreen
                  ? isAr
                    ? 'تصغير المشغل'
                    : 'Exit Player Fullscreen'
                  : isAr
                  ? 'تكبير المشغل'
                  : 'Player Fullscreen'
              }
              aria-label={isAr ? 'ملء الشاشة' : 'Fullscreen'}
            >
              {isPlayerFullscreen ? (
                <Minimize2 className="w-4 h-4" />
              ) : (
                <Maximize2 className="w-4 h-4" />
              )}
            </button>

            <button
              type="button"
              onClick={onClose}
              className="min-w-[44px] min-h-[44px] sm:min-w-[38px] sm:min-h-[38px] flex items-center justify-center rounded-xl bg-white/10 hover:bg-[#F58633] text-white transition-colors cursor-pointer"
              title={isAr ? 'إغلاق المشغل (Esc)' : 'Close Player (Esc)'}
              aria-label={isAr ? 'إغلاق' : 'Close'}
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Main Stage */}
        <div
          className="overflow-y-auto flex-1 overscroll-contain"
          style={{ WebkitOverflowScrolling: 'touch' }}
        >
          <div className="relative w-full bg-[#09131C] flex items-center justify-center min-h-[220px] sm:min-h-[380px]">
            {item.thumbnail && (
              <img
                src={item.thumbnail}
                alt={item.title}
                className={`absolute inset-0 w-full h-full object-contain transition-opacity duration-300 ${
                  canEmbed && isPlayingEmbed && iframeLoaded
                    ? 'opacity-15 blur-xl scale-105'
                    : 'opacity-35'
                }`}
              />
            )}

            {canEmbed && isPlayingEmbed && pluginSrc ? (
              <div className="relative z-10 w-full flex flex-col items-center justify-center p-2 sm:p-4">
                {!iframeLoaded && (
                  <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#09131C]/75 backdrop-blur-sm">
                    {item.thumbnail && (
                      <img
                        src={item.thumbnail}
                        alt={item.title}
                        className="w-44 h-28 object-cover rounded-xl border border-white/20 mb-3 shadow-lg"
                      />
                    )}
                    <div className="flex items-center gap-2 text-sm font-bold text-[#FFCC2A]">
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>
                        {isAr
                          ? 'جاري تحميل المشغل المدمج من فيسبوك...'
                          : 'Loading embedded Facebook player...'}
                      </span>
                    </div>
                  </div>
                )}

                <div
                  className={`w-full overflow-hidden rounded-xl border border-white/15 bg-black shadow-2xl ${
                    item.isReel
                      ? 'max-w-[380px] aspect-[9/16] max-h-[62vh]'
                      : 'max-w-3xl aspect-video'
                  }`}
                >
                  <iframe
                    key={`${item.id}-${reloadNonce}`}
                    src={pluginSrc}
                    title={item.title}
                    className="w-full h-full border-0"
                    allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share; fullscreen"
                    allowFullScreen
                    onLoad={() => setIframeLoaded(true)}
                    onError={() => setForceFallback(true)}
                  />
                </div>
              </div>
            ) : (
              <div className="relative z-10 w-full max-w-2xl mx-auto p-6 sm:p-8 flex flex-col items-center text-center">
                {item.thumbnail && (
                  <div className="relative mb-5 rounded-2xl overflow-hidden border border-white/20 shadow-2xl max-w-sm w-full aspect-[4/3] bg-black/40">
                    <img
                      src={item.thumbnail}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                {!canEmbed ? (
                  <div className="bg-[#1B3447]/95 border border-[#FFCC2A]/35 rounded-2xl p-5 w-full">
                    <div className="inline-flex items-center gap-2 text-[#FFCC2A] font-extrabold text-sm mb-2">
                      <AlertTriangle className="w-4 h-4" />
                      <span>
                        {isAr
                          ? 'المشغل المدمج غير متاح لهذا الفيديو'
                          : 'Embedded Player Unavailable for This Video'}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-white/80 leading-relaxed mb-4">
                      {item.sourceUrl
                        ? isAr
                          ? 'قد يكون التضمين المباشر مقيداً من إعدادات الخصوصية أو الصلاحيات على فيسبوك. الصورة الأصلية ورابط المصدر الأصلي محفوظان بالكامل.'
                          : 'Direct embedding may be restricted by Facebook privacy or availability settings. The original thumbnail and source URL are preserved.'
                        : isAr
                        ? 'لم يتم تسجيل رابط فيديو لهذا السجل في الملف المرجعي الأصلي.'
                        : 'No video URL was recorded for this entry in the original reference file.'}
                    </p>
                    {item.sourceUrl && (
                      <div className="flex flex-wrap items-center justify-center gap-2.5">
                        <a
                          href={item.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl bg-[#FFCC2A] text-[#152430] font-extrabold text-xs hover:bg-[#ffd654] transition-colors"
                        >
                          <span>
                            {isAr ? 'فتح المصدر الأصلي على فيسبوك' : 'Open Original Source on Facebook'}
                          </span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                        {item.embeddable && (
                          <button
                            type="button"
                            onClick={() => {
                              setForceFallback(false);
                              setIsPlayingEmbed(true);
                              setIframeLoaded(false);
                              setReloadNonce((n) => n + 1);
                            }}
                            className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold text-white cursor-pointer"
                          >
                            <RotateCcw className="w-3.5 h-3.5" />
                            <span>{isAr ? 'إعادة محاولة التضمين' : 'Retry Embed'}</span>
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setIsPlayingEmbed(true);
                      setIframeLoaded(false);
                    }}
                    className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-[#FFCC2A] text-[#152430] font-extrabold text-sm cursor-pointer"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    <span>{isAr ? 'تشغيل المشغل المدمج' : 'Launch Embedded Player'}</span>
                  </button>
                )}
              </div>
            )}
          </div>

          <div className="p-4 sm:p-6 bg-[#132533] border-t border-white/10 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/10">
              <div className="flex flex-wrap items-center gap-2">
                {item.embeddable && (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setForceFallback(false);
                        setIsPlayingEmbed((p) => !p);
                        setIframeLoaded(false);
                      }}
                      className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold cursor-pointer"
                    >
                      <Play className="w-3.5 h-3.5" />
                      <span>
                        {isPlayingEmbed && !forceFallback
                          ? isAr
                            ? 'عرض الصورة المصغرة'
                            : 'Show Thumbnail'
                          : isAr
                          ? 'تشغيل المدمج'
                          : 'Play Embed'}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setForceFallback(false);
                        setIsPlayingEmbed(true);
                        setIframeLoaded(false);
                        setReloadNonce((n) => n + 1);
                      }}
                      className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>{isAr ? 'إعادة تحميل المشغل' : 'Reload Player'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setForceFallback((v) => !v)}
                      className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold text-white/80 cursor-pointer"
                    >
                      <AlertTriangle className="w-3.5 h-3.5 text-[#FFCC2A]" />
                      <span>
                        {forceFallback
                          ? isAr
                            ? 'العودة للمشغل'
                            : 'Back to Player'
                          : isAr
                          ? 'تعذر التشغيل؟ خيار بديل'
                          : 'Playback issue? Fallback'}
                      </span>
                    </button>
                  </>
                )}
              </div>

              {item.sourceUrl && (
                <a
                  href={item.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6BE4E7] hover:underline"
                >
                  <span>{isAr ? 'الرابط الأصلي الموثق' : 'Verified Source URL'}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>

            {item.description && (
              <p
                dir="rtl"
                className="text-sm sm:text-base text-white/90 leading-relaxed bg-white/5 border border-white/10 rounded-xl p-4"
              >
                {item.description}
              </p>
            )}

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <div className="rounded-xl bg-white/5 border border-white/10 p-3">
                <div className="flex items-center gap-1.5 text-[11px] text-white/60 mb-1">
                  <Eye className="w-3.5 h-3.5 text-[#6BE4E7]" />
                  <span>{isAr ? 'المشاهدات (Views)' : 'Views'}</span>
                </div>
                <div dir="ltr" className="font-mono-num text-base font-extrabold text-white">
                  {item.viewsDisplay ?? (isAr ? 'غير مسجل' : 'Not recorded')}
                </div>
              </div>

              <div className="rounded-xl bg-white/5 border border-white/10 p-3">
                <div className="flex items-center gap-1.5 text-[11px] text-white/60 mb-1">
                  <Target className="w-3.5 h-3.5 text-[#FFCC2A]" />
                  <span>{isAr ? 'الوصول (Reach)' : 'Reach'}</span>
                </div>
                <div dir="ltr" className="font-mono-num text-base font-extrabold text-white">
                  {item.reachDisplay ?? (isAr ? 'غير مسجل' : 'Not recorded')}
                </div>
              </div>

              <div className="rounded-xl bg-white/5 border border-white/10 p-3">
                <div className="flex items-center gap-1.5 text-[11px] text-white/60 mb-1">
                  <Heart className="w-3.5 h-3.5 text-[#F58633]" />
                  <span>{isAr ? 'التفاعلات (React)' : 'Reactions'}</span>
                </div>
                <div dir="ltr" className="font-mono-num text-base font-extrabold text-white">
                  {item.reactionsDisplay ?? (isAr ? 'غير مسجل' : 'Not recorded')}
                </div>
              </div>

              <div className="rounded-xl bg-white/5 border border-white/10 p-3">
                <div className="flex items-center gap-1.5 text-[11px] text-white/60 mb-1">
                  <Share2 className="w-3.5 h-3.5 text-white/80" />
                  <span>{isAr ? 'المشاركات (Shares)' : 'Shares'}</span>
                </div>
                <div dir="ltr" className="font-mono-num text-base font-extrabold text-white">
                  {item.sharesDisplay ?? (isAr ? 'غير مسجل' : 'Not recorded')}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-white/55">
              <span>
                {isAr ? 'التوثيق المصدري:' : 'Source Record:'} {item.sourceFileLabel}
              </span>
              {item.alternateExcelUrl && (
                <a
                  href={item.alternateExcelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#FFCC2A] hover:underline inline-flex items-center gap-1"
                >
                  <span>{isAr ? 'رابط النسخة المحدثة بالإكسل' : 'Updated Excel Link'}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function VideoPlayer({
  item,
  onClose,
  onPrev,
  onNext,
  hasPrev = false,
  hasNext = false,
}: VideoPlayerProps) {
  return (
    <AnimatePresence>
      {item && (
        <VideoPlayerInner
          key={item.id}
          item={item}
          onClose={onClose}
          onPrev={onPrev}
          onNext={onNext}
          hasPrev={hasPrev}
          hasNext={hasNext}
        />
      )}
    </AnimatePresence>
  );
}
