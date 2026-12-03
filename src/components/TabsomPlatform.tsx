'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PRESENTATION_SECTIONS } from '@/data/sections';
import type { VideoRecord } from '@/data/videos';
import type { PdfEpisode } from '@/data/episodes';
import {
  pdfEpisodeToPlayable,
  videoRecordToPlayable,
  type PlayableMediaItem,
} from '@/types/media';
import { PresentationTopBar } from './PresentationTopBar';
import { SlideContainer } from './SlideContainer';
import { SlideNavigation } from './SlideNavigation';
import { FullscreenController } from './FullscreenController';
import { VideoPlayer } from './VideoPlayer';
import { RankingTable } from './RankingTable';
import { StorySection } from './StorySection';
import { CoverSection } from './sections/CoverSection';
import { PresenterSection } from './sections/PresenterSection';
import { AboutSection } from './sections/AboutSection';
import { ImpactSection } from './sections/ImpactSection';
import { VideoLibrarySection } from './sections/VideoLibrarySection';
import { MediaCoverageSection } from './sections/MediaCoverageSection';
import { SponsorsSection } from './sections/SponsorsSection';
import { ClosingSection } from './sections/ClosingSection';

export function TabsomPlatform() {
  const [mode, setMode] = useState<'website' | 'presentation'>('website');
  const [currentSectionIndex, setCurrentSectionIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(11);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Unified VideoPlayer Queue State
  const [playerQueue, setPlayerQueue] = useState<PlayableMediaItem[]>([]);
  const [playerIndex, setPlayerIndex] = useState<number>(-1);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const activeMedia =
    playerIndex >= 0 && playerIndex < playerQueue.length ? playerQueue[playerIndex] : null;

  // Sync browser Fullscreen state
  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  // Track active section & scroll progress in Website mode
  useEffect(() => {
    if (mode !== 'website') return;

    const updateOnScroll = () => {
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const pct = Math.min(100, Math.max(8, Math.round((window.scrollY / maxScroll) * 100)));
      setScrollProgress(pct);

      // Find section closest to top offset
      const offset = 140;
      let bestIdx = 0;
      for (let i = 0; i < PRESENTATION_SECTIONS.length; i++) {
        const el = document.getElementById(PRESENTATION_SECTIONS[i].id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= offset) {
          bestIdx = i;
        }
      }
      setCurrentSectionIndex(bestIdx);
    };

    updateOnScroll();
    window.addEventListener('scroll', updateOnScroll, { passive: true });
    return () => window.removeEventListener('scroll', updateOnScroll);
  }, [mode]);

  const handleSelectSection = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(PRESENTATION_SECTIONS.length - 1, index));
      setCurrentSectionIndex(clamped);
      if (mode === 'website') {
        const target = document.getElementById(PRESENTATION_SECTIONS[clamped].id);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    },
    [mode]
  );

  const handlePrevSlide = useCallback(() => {
    handleSelectSection(currentSectionIndex - 1);
  }, [currentSectionIndex, handleSelectSection]);

  const handleNextSlide = useCallback(() => {
    handleSelectSection(currentSectionIndex + 1);
  }, [currentSectionIndex, handleSelectSection]);

  const handleToggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      setMode('presentation');
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  }, []);

  const handleStartPresentation = useCallback(() => {
    setMode('presentation');
    document.documentElement.requestFullscreen().catch(() => {});
  }, []);

  const handleExitPresentation = useCallback(() => {
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
    setMode('website');
  }, []);

  const handleToggleMode = useCallback(() => {
    if (mode === 'website') {
      setMode('presentation');
    } else {
      handleExitPresentation();
    }
  }, [mode, handleExitPresentation]);

  const handlePlayVideo = useCallback((video: VideoRecord, list: VideoRecord[]) => {
    const queue = list.map(videoRecordToPlayable);
    const idx = list.findIndex((item) => item.id === video.id);
    setPlayerQueue(queue);
    setPlayerIndex(idx >= 0 ? idx : 0);
  }, []);

  const handlePlayEpisode = useCallback((episode: PdfEpisode, list: PdfEpisode[]) => {
    const queue = list.map(pdfEpisodeToPlayable);
    const idx = list.findIndex((item) => item.id === episode.id);
    setPlayerQueue(queue);
    setPlayerIndex(idx >= 0 ? idx : 0);
  }, []);

  const renderSlideContent = (index: number, currentMode: 'website' | 'presentation') => {
    switch (index) {
      case 0:
        return (
          <CoverSection
            mode={currentMode}
            onStartPresentation={handleStartPresentation}
            onExploreWebsite={() =>
              currentMode === 'presentation' ? handleSelectSection(1) : handleSelectSection(1)
            }
          />
        );
      case 1:
        return <PresenterSection mode={currentMode} />;
      case 2:
        return <AboutSection mode={currentMode} />;
      case 3:
        return <ImpactSection mode={currentMode} />;
      case 4:
        return <RankingTable mode={currentMode} onPlayVideo={handlePlayVideo} />;
      case 5:
        return <StorySection mode={currentMode} onPlayEpisode={handlePlayEpisode} />;
      case 6:
        return <VideoLibrarySection mode={currentMode} onPlayVideo={handlePlayVideo} />;
      case 7:
        return <MediaCoverageSection mode={currentMode} />;
      case 8:
        return <SponsorsSection mode={currentMode} />;
      case 9:
        return <ClosingSection mode={currentMode} />;
      default:
        return null;
    }
  };

  return (
    <div ref={rootRef} className="min-h-screen relative">
      {/* Keyboard & Fullscreen Controller */}
      <FullscreenController
        mode={mode}
        isModalOpen={Boolean(activeMedia)}
        onPrevSlide={handlePrevSlide}
        onNextSlide={handleNextSlide}
        onToggleFullscreen={handleToggleFullscreen}
        onExitPresentation={handleExitPresentation}
      />

      {/* Consistent Global Top Bar + Progress Bar */}
      <PresentationTopBar
        mode={mode}
        currentSectionIndex={currentSectionIndex}
        scrollProgress={scrollProgress}
        isFullscreen={isFullscreen}
        onSelectSection={handleSelectSection}
        onToggleMode={handleToggleMode}
        onToggleFullscreen={handleToggleFullscreen}
      />

      {/* MODE A: INTERACTIVE SCROLLABLE WEBSITE */}
      {mode === 'website' && (
        <main>
          {PRESENTATION_SECTIONS.map((sec) => (
            <SlideContainer key={sec.id} id={sec.id} mode="website">
              {renderSlideContent(sec.index, 'website')}
            </SlideContainer>
          ))}
        </main>
      )}

      {/* MODE B: FULLSCREEN 16:9 PRESENTATION (with mobile swipe & iOS safe areas) */}
      {mode === 'presentation' && (
        <main
          className="h-dvh w-screen bg-[#163146] overflow-hidden flex items-center justify-center"
          style={{
            paddingTop: 'calc(3.75rem + env(safe-area-inset-top, 0px))',
            paddingBottom: 'calc(3.75rem + env(safe-area-inset-bottom, 0px))',
          }}
          onTouchStart={(e) => {
            if (activeMedia || e.touches.length !== 1) return;
            const target = e.target as HTMLElement | null;
            if (target?.closest('input, select, textarea, [data-no-swipe]')) return;
            touchStartRef.current = {
              x: e.touches[0].clientX,
              y: e.touches[0].clientY,
            };
          }}
          onTouchEnd={(e) => {
            if (!touchStartRef.current || activeMedia || e.changedTouches.length !== 1) {
              touchStartRef.current = null;
              return;
            }
            const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
            const dy = e.changedTouches[0].clientY - touchStartRef.current.y;
            touchStartRef.current = null;

            if (Math.abs(dx) > 52 && Math.abs(dx) > Math.abs(dy) * 1.3) {
              // In RTL: swipe left (dx < 0) advances Next; swipe right (dx > 0) goes Prev
              if (dx < 0) handleNextSlide();
              else handlePrevSlide();
            }
          }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={PRESENTATION_SECTIONS[currentSectionIndex].id}
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 24 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
              className="w-full h-full flex items-center justify-center"
            >
              <SlideContainer
                id={PRESENTATION_SECTIONS[currentSectionIndex].id}
                mode="presentation"
                presentationBg={
                  currentSectionIndex === 0 || currentSectionIndex === 1 || currentSectionIndex === 3 || currentSectionIndex === 7
                    ? 'blue'
                    : currentSectionIndex === 9
                    ? 'deep'
                    : 'light'
                }
              >
                {renderSlideContent(currentSectionIndex, 'presentation')}
              </SlideContainer>
            </motion.div>
          </AnimatePresence>
        </main>
      )}

      {/* Slide / Section Navigation Controls */}
      <SlideNavigation
        currentIndex={currentSectionIndex}
        totalSlides={PRESENTATION_SECTIONS.length}
        mode={mode}
        isFullscreen={isFullscreen}
        onPrev={handlePrevSlide}
        onNext={handleNextSlide}
        onSelectSlide={handleSelectSection}
        onExitPresentation={handleExitPresentation}
      />

      {/* Custom In-Site Embedded Video Player Modal */}
      <VideoPlayer
        item={activeMedia}
        onClose={() => {
          setPlayerIndex(-1);
          setPlayerQueue([]);
        }}
        hasPrev={playerIndex > 0}
        hasNext={playerIndex >= 0 && playerIndex < playerQueue.length - 1}
        onPrev={() => setPlayerIndex((i) => Math.max(0, i - 1))}
        onNext={() =>
          setPlayerIndex((i) => Math.min(playerQueue.length - 1, i + 1))
        }
      />
    </div>
  );
}
