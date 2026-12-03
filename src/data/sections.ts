export interface PresentationSectionMeta {
  index: number;
  id: string;
  code: string;
  titleAr: string;
  titleEn: string;
}

export const PRESENTATION_SECTIONS: PresentationSectionMeta[] = [
  { index: 0, id: 'cover', code: '01', titleAr: 'الغلاف', titleEn: 'Cover' },
  { index: 1, id: 'presenter', code: '02', titleAr: 'مقدم البرنامج', titleEn: 'Presenter' },
  { index: 2, id: 'about', code: '03', titleAr: 'عن البرنامج', titleEn: 'About' },
  { index: 3, id: 'impact', code: '04', titleAr: 'أثر البرنامج', titleEn: 'Impact' },
  { index: 4, id: 'ranking', code: '05', titleAr: 'ترتيب الفيديوهات', titleEn: 'Ranking' },
  { index: 5, id: 'stories', code: '06', titleAr: 'القصص الإنسانية', titleEn: 'Stories' },
  { index: 6, id: 'library', code: '07', titleAr: 'مكتبة الفيديوهات', titleEn: 'Library' },
  { index: 7, id: 'media', code: '08', titleAr: 'قالوا عن تبسم', titleEn: 'Media' },
  { index: 8, id: 'sponsors', code: '09', titleAr: 'رعاة البرنامج', titleEn: 'Our Sponsors' },
  { index: 9, id: 'closing', code: '10', titleAr: 'الختام والتواصل', titleEn: 'Closing' },
];
