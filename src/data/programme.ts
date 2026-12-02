export interface ContactLink {
  id: string;
  platform: string;
  labelAr: string;
  value: string;
  href: string;
  type: 'facebook' | 'youtube' | 'twitter' | 'email' | 'phone';
}

export const PROGRAMME_DATA = {
  brand: {
    nameEn: 'TABSOM',
    nameAr: 'تبسم',
    subtitleEn: 'Programme presentation',
    subtitleAr: 'العرض التقديمي الرسمي للبرنامج',
    organization: 'ProMedia',
    pdfWebsite: 'www.promedia.com',
    promediaWebsite: 'www.pro-m-edia.com',
    logoUrl: '/assets/brand/tabsom-logo.png',
    pillLogoUrl: '/assets/brand/tabsom-pill.png',
    promediaLogoUrl: '/assets/brand/promedia-logo.png',
    palette: {
      primaryBlue: '#4580A8',
      referenceBlue: '#4B83A5',
      accentYellow: '#FFCC2A',
      secondaryOrange: '#F58633',
      chartCyan: '#6BE4E7',
      white: '#FFFFFF',
    },
  },
  presenter: {
    sectionTitleAr: 'نبذة عن مقدم البرنامج "محمد الهجان"',
    sectionTitleEn: 'About the Presenter',
    nameAr: 'محمد الهجان',
    nameEn: 'Mohamed Elhagan',
    rolesAr: [
      'منتج فني وصانع محتوي',
      'المدير التنفيذي وصاحب شركة بروميديا',
    ],
    rolesEn: [
      'Artistic Producer & Content Creator',
      'CEO & Founder of ProMedia',
    ],
    photoUrl: '/assets/presenter/mohamed-elhagan.jpg',
    sourcePage: 2,
  },
  about: {
    sectionTitleAr: 'نبذة عن البرنامج وهدفه :',
    sectionTitleEn: 'About the Programme & Mission',
    descriptionAr:
      'هو برنامج إجتماعي يهتم بتغيير النظرة السلبية عن الحياة التي رسختها السوشيال ميديا مؤخرا والتأكيد أن مصر لازالت تحمل في داخلها أناس طيبين الأصل متبسمين الوجه رغم ما يقاسون يوميا والمحاولة على رسم البسمة ليس على وجوه أبطال تبسم فقط بل على وجه كل من يشاهد برنامج تبسم وتملك اليأس من قلبه.',
    descriptionEn:
      'A social programme dedicated to changing the negative outlook on life reinforced by social media, reaffirming that Egypt still holds authentic, kind-hearted people who keep smiling despite daily hardships — striving to draw a smile not only on the faces of Tabsom’s heroes, but on every viewer whose heart has been touched by despair.',
    photoUrl: '/assets/programme/about-hands.jpg',
    sourcePage: 3,
  },
  closing: {
    headingEn: 'THANKS FOR WATCHING',
    headingAr: 'شكراً للمشاهدة',
    dividerHeadingAr: '"قالو عن تبسم"',
    sourcePages: [58, 67],
    contacts: [
      {
        id: 'facebook',
        platform: 'Facebook',
        labelAr: 'فيسبوك',
        value: 'https://www.facebook.com/mohamed.elhagan.54',
        href: 'https://www.facebook.com/mohamed.elhagan.54',
        type: 'facebook',
      },
      {
        id: 'youtube',
        platform: 'YouTube',
        labelAr: 'يوتيوب',
        value: 'https://www.youtube.com/MohamedElhagan',
        href: 'https://www.youtube.com/MohamedElhagan',
        type: 'youtube',
      },
      {
        id: 'twitter',
        platform: 'Twitter / X',
        labelAr: 'تويتر',
        value: 'https://twitter.com/mohamedelhagan2?fbclid',
        href: 'https://twitter.com/mohamedelhagan2?fbclid',
        type: 'twitter',
      },
      {
        id: 'email',
        platform: 'Email',
        labelAr: 'البريد الإلكتروني',
        value: 'mohamed.elhagan2013@gmail.com',
        href: 'mailto:mohamed.elhagan2013@gmail.com',
        type: 'email',
      },
      {
        id: 'phone-1',
        platform: 'Phone 1',
        labelAr: 'هاتف ١',
        value: '01061119700',
        href: 'tel:01061119700',
        type: 'phone',
      },
      {
        id: 'phone-2',
        platform: 'Phone 2',
        labelAr: 'هاتف ٢',
        value: '01110070072',
        href: 'tel:01110070072',
        type: 'phone',
      },
    ] as ContactLink[],
  },
};
