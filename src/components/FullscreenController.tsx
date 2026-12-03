'use client';

import { useEffect, useCallback } from 'react';
import { useLanguage } from '@/context/LanguageContext';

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
  const { isRtl } = useLanguage();

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (isModalOpen) return;

      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || target?.isContentEditable) {
        return;
      }

      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        if (isRtl) onNextSlide();
        else onPrevSlide();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        if (isRtl) onPrevSlide();
        else onNextSlide();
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
    [isModalOpen, isRtl, mode, onNextSlide, onPrevSlide, onToggleFullscreen, onExitPresentation]
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  return null;
}
