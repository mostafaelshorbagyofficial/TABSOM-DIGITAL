export interface MediaCoverageItem {
  id: string;
  outletAr: string;
  outletEn: string;
  viewsDisplay: string | null;
  viewsNumeric: number | null;
  engagementNoteAr: string | null;
  engagementNoteEn: string | null;
  screenshotUrl: string;
  pdfPage: number;
  aspectType: 'landscape-card' | 'portrait-post';
}

export const MEDIA_COVERAGE_ITEMS: MediaCoverageItem[] = [
  {
    id: 'akhbar-al-aan',
    outletAr: 'أخبار الآن',
    outletEn: 'Akhbar Al Aan',
    viewsDisplay: '3.7 M',
    viewsNumeric: 3_700_000,
    engagementNoteAr: 'من هي "#بائعة_الخبز" التي سرقت قلوب النشطاء؟ فيديو مؤثر جداً ومليئ بالإنسانية',
    engagementNoteEn: 'Featured TV & Facebook coverage of the bread seller episode',
    screenshotUrl: '/assets/media/akhbar-al-aan.jpg',
    pdfPage: 60,
    aspectType: 'landscape-card',
  },
  {
    id: 'al-jazeera-egypt',
    outletAr: 'الجزيرة - مصر',
    outletEn: 'Al Jazeera Egypt',
    viewsDisplay: '1.5 M',
    viewsNumeric: 1_500_000,
    engagementNoteAr: 'سخاء رغم الحاجة.. صانع محتوى يتقمص شخصية محتاج أمام بائعة خبز لتذهله بكرمها',
    engagementNoteEn: 'Al Jazeera Egypt spotlight on generosity despite hardship',
    screenshotUrl: '/assets/media/al-jazeera-egypt.jpg',
    pdfPage: 61,
    aspectType: 'landscape-card',
  },
  {
    id: 'dw-jaafar-talk',
    outletAr: 'جعفر توك DW',
    outletEn: 'DW / Jaafar Talk',
    viewsDisplay: '933 K',
    viewsNumeric: 933_000,
    engagementNoteAr: '"هذه السيدة أبكتني!" رسائل إعجاب وحب لكرم بائعة خبز مصرية مع جائع طلب منها خبزاً',
    engagementNoteEn: 'Deutsche Welle Jaafar Talk segment featuring Egyptian bread seller',
    screenshotUrl: '/assets/media/dw-jaafar-talk.jpg',
    pdfPage: 62,
    aspectType: 'landscape-card',
  },
  {
    id: 'rassd-network',
    outletAr: 'شبكة رصد',
    outletEn: 'Rassd Network',
    viewsDisplay: '73 K',
    viewsNumeric: 73_000,
    engagementNoteAr: 'بائعة خبز تدهش الجميع بكرمها مع شخص تقمص شخصية محتاج',
    engagementNoteEn: 'Rassd Network social coverage',
    screenshotUrl: '/assets/media/rassd-network.jpg',
    pdfPage: 63,
    aspectType: 'landscape-card',
  },
  {
    id: 'cairo-24',
    outletAr: 'القاهرة 24',
    outletEn: 'Cairo 24',
    viewsDisplay: '72 K',
    viewsNumeric: 72_000,
    engagementNoteAr: 'الخير في أمتي — تغطية القاهرة ٢٤ لحلقة محمد الهجان',
    engagementNoteEn: 'Cairo 24 Facebook video feature',
    screenshotUrl: '/assets/media/cairo-24.jpg',
    pdfPage: 64,
    aspectType: 'landscape-card',
  },
  {
    id: 'ammar-ali-hassan',
    outletAr: 'دكتور : عمار علي حسن',
    outletEn: 'Dr. Ammar Ali Hassan',
    viewsDisplay: null,
    viewsNumeric: null,
    engagementNoteAr: 'سيظل في مصر خير بفضل هؤلاء الطيبين (تغريدة موثقة على تويتر)',
    engagementNoteEn: 'Endorsement post by Dr. Ammar Ali Hassan (views count not recorded in PDF)',
    screenshotUrl: '/assets/media/ammar-ali-hassan.jpg',
    pdfPage: 65,
    aspectType: 'portrait-post',
  },
  {
    id: 'sky-news-arabia',
    outletAr: 'سكاي نيوز عربية',
    outletEn: 'Sky News Arabia',
    viewsDisplay: null,
    viewsNumeric: null,
    engagementNoteAr: '8,323 إعجاب · 241 تعليق (ريل إنستغرام موثق)',
    engagementNoteEn: 'Instagram Reel coverage (8,323 likes · 241 comments recorded in screenshot)',
    screenshotUrl: '/assets/media/sky-news-arabia.jpg',
    pdfPage: 66,
    aspectType: 'portrait-post',
  },
];
