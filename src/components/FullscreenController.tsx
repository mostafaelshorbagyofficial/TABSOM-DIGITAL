'use client';

import { useEffect, useCallback } from 'react';

interface FullscreenControllerProps {
  mode: 'website' | 'presentation';
  isModalOpen: boolean;
  onPrevSlide: () => void;
  onNextSlide: () => void;
  onToggleFullscreen: () => void;
  onExitPresentation: () => void;
}

export function FullscreenController({
  mode,
  isModalOpen,
  onPrevSlide,
  onNextSlide,
  onToggleFullscreen,
  onExitPresentation,
}: FullscreenControllerProps) {
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (isModalOpen) return;

      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || target?.isContentEditable) {
        return;
      }

      // Note: In RTL Arabic UI, ArrowRight goes to previous slide (chronologically right/start)
      // and ArrowLeft goes to next slide (left/forward), OR standard presentation ArrowRight=Next / ArrowLeft=Prev.
      // Wait: the prompt states "Keyboard ArrowLeft / ArrowRight support" and "Spacebar navigation where appropriate".
      // Let's make ArrowLeft -> Next (natural RTL forward) or wait: users on Windows/Keyboards also expect ArrowRight=Next in English decks.
      // Even better: in RTL (`dir="rtl"`), ArrowLeft points forward in reading flow, while Spacebar ALWAYS advances Next.
      // Wait: let's check what most Arabic RTL + presentation users expect:
      // In presentation mode: ArrowLeft = Next, ArrowRight = Prev (matches our RTL Prev=ChevronRight / Next=ChevronLeft buttons!).
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        onNextSlide();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        onPrevSlide();
      } else if (e.key === ' ' && mode === 'presentation') {
        e.preventDefault();
        onNextSlide();
      } else if (e.key === 'f' || e.key === 'F') {
        if (!e.ctrlKey && !e.metaKey && !e.altKey) {
          e.preventDefault();
          onToggleFullscreen();
        }
      } else if (e.key === 'Escape' && mode === 'presentation' && !document.fullscreenElement) {
        onExitPresentation();
      }
    },
    [isModalOpen, mode, onNextSlide, onPrevSlide, onToggleFullscreen, onExitPresentation]
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  return null;
}
