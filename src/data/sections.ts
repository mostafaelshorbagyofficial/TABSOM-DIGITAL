export interface PresentationSectionMeta {
  index: number;
  id: string;
  code: string;
  titleAr: string;
  titleEn: string;
}

export const PRESENTATION_SECTIONS: PresentationSectionMeta[] = [
  { index: 0, id: 'cover', code: '01', titleAr: 'الغلاف', titleEn: 'Cover' },
  { index: 1, id: 'presenter', code: '02', titleAr: 'مقدم البرنامج', titleEn: 'About the Presenter' },
  { index: 2, id: 'about', code: '03', titleAr: 'عن البرنامج', titleEn: 'About the Programme' },
  { index: 3, id: 'impact', code: '04', titleAr: 'أثر البرنامج', titleEn: 'Programme Impact' },
  { index: 4, id: 'ranking', code: '05', titleAr: 'ترتيب الفيديوهات', titleEn: 'Video Ranking' },
  { index: 5, id: 'stories', code: '06', titleAr: 'القصص الإنسانية', titleEn: 'Human Stories & Episodes' },
  { index: 6, id: 'library', code: '07', titleAr: 'مكتبة الفيديوهات', titleEn: 'Video Library' },
  { index: 7, id: 'media', code: '08', titleAr: 'قالوا عن تبسم', titleEn: 'Media Coverage' },
  { index: 8, id: 'closing', code: '09', titleAr: 'الختام والتواصل', titleEn: 'Closing' },
];
