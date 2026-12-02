export interface KpiMetric {
  id: string;
  labelAr: string;
  labelEn: string;
  pdfLabel: string;
  valueDisplay: string;
  valueNumeric: number;
  suffix: string;
  source: 'PDF' | 'EXCEL';
  sourceDetail: string;
  accent: 'blue' | 'yellow' | 'orange' | 'cyan';
}

export const PDF_IMPACT_KPIS: KpiMetric[] = [
  {
    id: 'pdf-episodes',
    labelAr: 'حلقة موثقة في العرض',
    labelEn: 'Documented Episodes',
    pdfLabel: '51 EPISODES',
    valueDisplay: '51',
    valueNumeric: 51,
    suffix: '',
    source: 'PDF',
    sourceDetail: 'تبسم 100....pdf (Pages 4–5)',
    accent: 'blue',
  },
  {
    id: 'pdf-organic-reach',
    labelAr: 'وصول عضوي موثق',
    labelEn: 'Organic Reach',
    pdfLabel: '100M ORGANIC REACH',
    valueDisplay: '100M',
    valueNumeric: 100,
    suffix: 'M',
    source: 'PDF',
    sourceDetail: 'تبسم 100....pdf (Page 4)',
    accent: 'yellow',
  },
  {
    id: 'pdf-elhagan-views',
    labelAr: 'مشاهدات صفحة محمد الهجان',
    labelEn: "Total Views of El Hagan Page",
    pdfLabel: 'TOTAL VIEWS OF EL HAGAN PAGE : 55M',
    valueDisplay: '55M',
    valueNumeric: 55,
    suffix: 'M',
    source: 'PDF',
    sourceDetail: 'تبسم 100....pdf (Page 5)',
    accent: 'cyan',
  },
  {
    id: 'pdf-other-views',
    labelAr: 'مشاهدات المواقع والمنصات الأخرى',
    labelEn: 'Total Views of Other Sites',
    pdfLabel: 'TOTAL VIEWS OF OTHER SITES : 6M',
    valueDisplay: '6M',
    valueNumeric: 6,
    suffix: 'M',
    source: 'PDF',
    sourceDetail: 'تبسم 100....pdf (Page 5)',
    accent: 'orange',
  },
];

export const EXCEL_DOCUMENTED_KPIS: KpiMetric[] = [
  {
    id: 'excel-records',
    labelAr: 'سجل فيديو في ملف الإكسل المحدث',
    labelEn: 'Updated Spreadsheet Video Records',
    pdfLabel: 'EXCEL VIDEO RECORDS',
    valueDisplay: '150',
    valueNumeric: 150,
    suffix: '',
    source: 'EXCEL',
    sourceDetail: 'فيديوهات تبسم مرتبة حسب المشاهدات.xlsx',
    accent: 'blue',
  },
  {
    id: 'excel-total-views',
    labelAr: 'إجمالي المشاهدات الموثق بالإكسل',
    labelEn: 'Recorded Total Views (Spreadsheet)',
    pdfLabel: 'اجمالي المشاهدات : 118.3 M',
    valueDisplay: '118.3M',
    valueNumeric: 118.3,
    suffix: 'M',
    source: 'EXCEL',
    sourceDetail: 'فيديوهات تبسم مرتبة حسب المشاهدات.xlsx (Row 152)',
    accent: 'yellow',
  },
];
