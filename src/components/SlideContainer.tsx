'use client';

import { ReactNode } from 'react';

interface SlideContainerProps {
  id: string;
  mode: 'website' | 'presentation';
  children: ReactNode;
  className?: string;
  presentationBg?: 'blue' | 'light' | 'deep';
}

export function SlideContainer({
  id,
  mode,
  children,
  className = '',
  presentationBg = 'light',
}: SlideContainerProps) {
  if (mode === 'presentation') {
    const bgClass =
      presentationBg === 'blue'
        ? 'bg-[#4580A8] text-white'
        : presentationBg === 'deep'
        ? 'bg-[#1D3F58] text-white'
        : 'bg-[#FAF8F4] text-[#152430]';

    return (
      <section
        id={id}
        className={`w-full h-full flex items-center justify-center p-2 sm:p-4 lg:p-6 overflow-hidden ${className}`}
      >
        <div
          className={`w-full max-w-[1360px] lg:aspect-video max-h-[calc(100vh-8.5rem)] rounded-2xl sm:rounded-3xl shadow-2xl border overflow-y-auto overflow-x-hidden ${
            presentationBg === 'light' ? 'border-[#4580A8]/15' : 'border-white/15'
          } ${bgClass}`}
        >
          <div className="w-full min-h-full flex flex-col justify-center">{children}</div>
        </div>
      </section>
    );
  }

  return (
    <section id={id} data-section-id={id} className={`scroll-mt-14 ${className}`}>
      {children}
    </section>
  );
}
