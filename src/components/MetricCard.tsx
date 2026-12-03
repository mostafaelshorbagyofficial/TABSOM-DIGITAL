'use client';

import { motion } from 'framer-motion';
import { AnimatedCounter } from './AnimatedCounter';
import type { KpiMetric } from '@/data/statistics';
import { useLanguage } from '@/context/LanguageContext';

interface MetricCardProps {
  metric: KpiMetric;
  index?: number;
  darkSurface?: boolean;
  compact?: boolean;
}

export function MetricCard({
  metric,
  index = 0,
  darkSurface = false,
  compact = false,
}: MetricCardProps) {
  const { lang } = useLanguage();
  const isAr = lang === 'ar';
  const hasDecimal = !Number.isInteger(metric.valueNumeric);

  const accentBorder =
    metric.accent === 'yellow'
      ? 'border-t-[#FFCC2A]'
      : metric.accent === 'orange'
      ? 'border-t-[#F58633]'
      : metric.accent === 'cyan'
      ? 'border-t-[#6BE4E7]'
      : 'border-t-[#4580A8]';

  const valueColor =
    metric.accent === 'yellow'
      ? darkSurface
        ? 'text-[#FFCC2A]'
        : 'text-[#B87D00]'
      : metric.accent === 'orange'
      ? darkSurface
        ? 'text-[#FBAE42]'
        : 'text-[#C85B0E]'
      : metric.accent === 'cyan'
      ? darkSurface
        ? 'text-[#6BE4E7]'
        : 'text-[#1F6A8C]'
      : darkSurface
      ? 'text-white'
      : 'text-[#244F6E]';

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.05 }}
      className={`rounded-2xl border-t-4 ${accentBorder} ${
        compact ? 'p-4' : 'p-5 sm:p-6'
      } transition-transform duration-200 hover:-translate-y-0.5 ${
        darkSurface
          ? 'bg-white/12 border border-white/18 backdrop-blur-sm text-white'
          : 'bg-white border border-[#4580A8]/15 shadow-[0_8px_28px_rgba(21,36,48,0.06)] text-[#152430]'
      }`}
    >
      <div className="flex items-center justify-between gap-2 mb-2">
        <span
          dir="ltr"
          className={`font-latin text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 rounded-full ${
            metric.source === 'PDF'
              ? darkSurface
                ? 'bg-[#FFCC2A]/25 text-[#FFCC2A]'
                : 'bg-[#4580A8]/10 text-[#244F6E]'
              : darkSurface
              ? 'bg-[#F58633]/25 text-[#FFD7A3]'
              : 'bg-[#F58633]/12 text-[#A84805]'
          }`}
        >
          {metric.source === 'PDF' ? 'PDF Authority' : 'Updated Excel'}
        </span>
      </div>

      <div
        className={`${
          compact ? 'text-3xl sm:text-4xl' : 'text-4xl sm:text-5xl'
        } font-black tracking-tight mb-1.5 ${valueColor}`}
      >
        <AnimatedCounter
          target={metric.valueNumeric}
          suffix={metric.suffix}
          decimals={hasDecimal ? 1 : 0}
          durationMs={750}
        />
      </div>

      <div className={`${compact ? 'text-sm' : 'text-sm sm:text-base'} font-bold mb-0.5`}>
        {isAr ? metric.labelAr : metric.labelEn}
      </div>
      <div
        dir={isAr ? 'ltr' : 'rtl'}
        className={`font-latin text-[11px] font-medium ${
          darkSurface ? 'text-white/75' : 'text-[#486073]'
        }`}
      >
        {isAr ? metric.labelEn : metric.labelAr}
      </div>

      {!compact && (
        <div
          className={`mt-3 pt-2.5 border-t text-[11px] truncate ${
            darkSurface ? 'border-white/10 text-white/60' : 'border-[#4580A8]/10 text-[#486073]'
          }`}
        >
          {isAr ? 'المصدر:' : 'Source:'} {metric.sourceDetail}
        </div>
      )}
    </motion.div>
  );
}
