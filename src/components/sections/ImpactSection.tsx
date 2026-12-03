'use client';

import { FileSpreadsheet, FileText, Info } from 'lucide-react';
import { PDF_IMPACT_KPIS, EXCEL_DOCUMENTED_KPIS } from '@/data/statistics';
import { MetricCard } from '@/components/MetricCard';
import { useLanguage } from '@/context/LanguageContext';

interface ImpactSectionProps {
  mode: 'website' | 'presentation';
}

export function ImpactSection({ mode }: ImpactSectionProps) {
  const { lang } = useLanguage();
  const isAr = lang === 'ar';
  const isPres = mode === 'presentation';

  return (
    <div
      className={`relative overflow-hidden bg-[#4580A8] text-white ${
        isPres ? 'p-5 sm:p-7 lg:p-9' : 'py-16 sm:py-24'
      }`}
    >
      <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${isPres ? 'space-y-4' : 'space-y-8'}`}>
        {/* Header */}
        <div
          className={`flex flex-col md:flex-row md:items-end justify-between gap-3 border-b border-white/15 ${
            isPres ? 'pb-3' : 'pb-5'
          }`}
        >
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-extrabold text-[#152430] bg-[#FFCC2A] px-3.5 py-1 rounded-full mb-2">
              <FileText className="w-3.5 h-3.5" />
              <span>
                {isAr
                  ? 'القسم 04 · مؤشرات الأداء والتأثير الموثقة'
                  : 'Section 04 · Documented Programme Impact KPIs'}
              </span>
            </div>
            <h2 className={`${isPres ? 'text-2xl sm:text-3xl' : 'text-3xl sm:text-4xl'} font-black text-white`}>
              {isAr ? 'أثر البرنامج بالأرقام الرسمية' : 'Programme Impact by the Numbers'}
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-white/85 max-w-md leading-relaxed">
            {isAr ? (
              <>
                التزاماً بالمنهجية التوثيقية: تُعرض أرقام العرض المرجعي (
                <span dir="ltr" className="font-latin">PDF</span>) وأرقام ملف الإكسل المحدث بشكل منفصل تماماً مع ذكر مصدر كل رقم.
              </>
            ) : (
              'In strict accordance with documentation integrity, official PDF figures and updated Excel spreadsheet figures are presented separately with explicit source attribution.'
            )}
          </p>
        </div>

        {/* Primary Authority: PDF 4 KPIs */}
        <div className="space-y-2.5">
          <div className="flex items-center gap-2 text-xs font-extrabold text-[#FFCC2A]">
            <FileText className="w-4 h-4" />
            <span>
              {isAr
                ? 'المرجع الأساسي: العرض التقديمي (تبسم 100....pdf · الصفحات ٤–٥)'
                : 'Primary Authority: Original PDF Presentation (Pages 4–5)'}
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {PDF_IMPACT_KPIS.map((metric, idx) => (
              <MetricCard key={metric.id} metric={metric} index={idx} darkSurface compact={isPres} />
            ))}
          </div>
        </div>

        {/* Secondary Documentation: Updated Excel Metrics */}
        <div className="space-y-2.5 pt-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-extrabold text-[#FFD7A3]">
              <FileSpreadsheet className="w-4 h-4" />
              <span>
                {isAr
                  ? 'التوثيق الإضافي المحدث: جدول الإكسل (فيديوهات تبسم مرتبة حسب المشاهدات.xlsx)'
                  : 'Updated Excel Documentation: Ranked Video Spreadsheet (150 Records)'}
              </span>
            </div>
            <span className="inline-flex items-center gap-1.5 text-[11px] text-white/85 bg-white/10 px-3 py-1 rounded-full">
              <Info className="w-3.5 h-3.5 text-[#6BE4E7]" />
              <span>
                {isAr
                  ? 'لا يتم دمج أرقام الملفين في مجموع واحد حفاظاً على دقة التوثيق'
                  : 'Metrics from both sources are never merged into an unrelated combined total'}
              </span>
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {EXCEL_DOCUMENTED_KPIS.map((metric, idx) => (
              <MetricCard key={metric.id} metric={metric} index={idx + 4} darkSurface compact={isPres} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
