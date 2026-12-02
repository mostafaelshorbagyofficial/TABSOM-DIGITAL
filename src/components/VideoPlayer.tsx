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
} from 'lucide-react';
import type { PlayableMediaItem } from '@/types/media';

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
      } else if (e.key === 'ArrowRight' && hasPrev && onPrev) {
        onPrev();
      } else if (e.key === 'ArrowLeft' && hasNext && onNext) {
        onNext();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose, onPrev, onNext, hasPrev, hasNext]);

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
              <ArrowRight className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
              <span className="hidden min-[380px]:inline">العودة للعرض</span>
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
                <h2 className="text-xs sm:text-base font-extrabold truncate">{item.title}</h2>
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
                title="الفيديو السابق"
                aria-label="الفيديو السابق"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            )}
            {hasNext && onNext && (
              <button
                type="button"
                onClick={onNext}
                className="min-w-[44px] min-h-[44px] sm:min-w-[38px] sm:min-h-[38px] flex items-center justify-center rounded-xl bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                title="الفيديو التالي"
                aria-label="الفيديو التالي"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
            )}

            <button
              type="button"
              onClick={togglePlayerFullscreen}
              className="hidden sm:flex min-w-[38px] min-h-[38px] items-center justify-center rounded-xl bg-white/10 hover:bg-white/20 text-white cursor-pointer"
              title={isPlayerFullscreen ? 'تصغير المشغل' : 'تكبير المشغل'}
              aria-label="ملء الشاشة"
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
              title="إغلاق المشغل (Esc)"
              aria-label="إغلاق"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Main Stage */}
        <div className="overflow-y-auto flex-1 overscroll-contain" style={{ WebkitOverflowScrolling: 'touch' }}>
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
                      <span>جاري تحميل المشغل المدمج من فيسبوك...</span>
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
                      <span>المشغل المدمج غير متاح لهذا الفيديو</span>
                    </div>
                    <p className="text-xs sm:text-sm text-white/80 leading-relaxed mb-4">
                      {item.sourceUrl
                        ? 'قد يكون التضمين المباشر مقيداً من إعدادات الخصوصية أو الصلاحيات على فيسبوك. الصورة الأصلية ورابط المصدر الأصلي محفوظان بالكامل.'
                        : 'لم يتم تسجيل رابط فيديو لهذا السجل في الملف المرجعي الأصلي.'}
                    </p>
                    {item.sourceUrl && (
                      <div className="flex flex-wrap items-center justify-center gap-2.5">
                        <a
                          href={item.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#FFCC2A] text-[#152430] font-extrabold text-xs hover:bg-[#ffd654] transition-colors"
                        >
                          <span>فتح المصدر الأصلي على فيسبوك</span>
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
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold text-white cursor-pointer"
                          >
                            <RotateCcw className="w-3.5 h-3.5" />
                            <span>إعادة محاولة التضمين</span>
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
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#FFCC2A] text-[#152430] font-extrabold text-sm cursor-pointer"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    <span>تشغيل المشغل المدمج</span>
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
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold cursor-pointer"
                    >
                      <Play className="w-3.5 h-3.5" />
                      <span>
                        {isPlayingEmbed && !forceFallback ? 'عرض الصورة المصغرة' : 'تشغيل المدمج'}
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
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>إعادة تحميل المشغل</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setForceFallback((v) => !v)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold text-white/80 cursor-pointer"
                    >
                      <AlertTriangle className="w-3.5 h-3.5 text-[#FFCC2A]" />
                      <span>{forceFallback ? 'العودة للمشغل' : 'تعذر التشغيل؟ خيار بديل'}</span>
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
                  <span>الرابط الأصلي الموثق</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>

            {item.description && (
              <p className="text-sm sm:text-base text-white/90 leading-relaxed bg-white/5 border border-white/10 rounded-xl p-4">
                {item.description}
              </p>
            )}

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <div className="rounded-xl bg-white/5 border border-white/10 p-3">
                <div className="flex items-center gap-1.5 text-[11px] text-white/60 mb-1">
                  <Eye className="w-3.5 h-3.5 text-[#6BE4E7]" />
                  <span>المشاهدات (Views)</span>
                </div>
                <div dir="ltr" className="font-mono-num text-base font-extrabold text-white">
                  {item.viewsDisplay ?? 'غير مسجل'}
                </div>
              </div>

              <div className="rounded-xl bg-white/5 border border-white/10 p-3">
                <div className="flex items-center gap-1.5 text-[11px] text-white/60 mb-1">
                  <Target className="w-3.5 h-3.5 text-[#FFCC2A]" />
                  <span>الوصول (Reach)</span>
                </div>
                <div dir="ltr" className="font-mono-num text-base font-extrabold text-white">
                  {item.reachDisplay ?? 'غير مسجل'}
                </div>
              </div>

              <div className="rounded-xl bg-white/5 border border-white/10 p-3">
                <div className="flex items-center gap-1.5 text-[11px] text-white/60 mb-1">
                  <Heart className="w-3.5 h-3.5 text-[#F58633]" />
                  <span>التفاعلات (React)</span>
                </div>
                <div dir="ltr" className="font-mono-num text-base font-extrabold text-white">
                  {item.reactionsDisplay ?? 'غير مسجل'}
                </div>
              </div>

              <div className="rounded-xl bg-white/5 border border-white/10 p-3">
                <div className="flex items-center gap-1.5 text-[11px] text-white/60 mb-1">
                  <Share2 className="w-3.5 h-3.5 text-white/80" />
                  <span>المشاركات (Shares)</span>
                </div>
                <div dir="ltr" className="font-mono-num text-base font-extrabold text-white">
                  {item.sharesDisplay ?? 'غير مسجل'}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-white/55">
              <span>التوثيق المصدري: {item.sourceFileLabel}</span>
              {item.alternateExcelUrl && (
                <a
                  href={item.alternateExcelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#FFCC2A] hover:underline inline-flex items-center gap-1"
                >
                  <span>رابط النسخة المحدثة بالإكسل</span>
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
