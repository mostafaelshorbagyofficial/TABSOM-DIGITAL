'use client';

import { motion } from 'framer-motion';

interface ProgressIndicatorProps {
  currentIndex: number;
  totalSlides: number;
  progressPercent?: number;
  dark?: boolean;
}

export function ProgressIndicator({
  currentIndex,
  totalSlides,
  progressPercent,
  dark = false,
}: ProgressIndicatorProps) {
  const computed =
    typeof progressPercent === 'number'
      ? Math.max(0, Math.min(100, progressPercent))
      : Math.round(((currentIndex + 1) / totalSlides) * 100);

  return (
    <div className="w-full">
      <div
        className={`h-[3px] w-full overflow-hidden ${
          dark ? 'bg-white/15' : 'bg-[#4580A8]/15'
        }`}
        role="progressbar"
        aria-valuenow={computed}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="تقدم العرض التقديمي"
      >
        <motion.div
          className="h-full bg-gradient-to-l from-[#FFCC2A] via-[#F58633] to-[#FFCC2A]"
          initial={false}
          animate={{ width: `${computed}%` }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
}
