import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'TABSOM | تبسم — Interactive Digital Presentation',
    short_name: 'تبسم | TABSOM',
    description:
      'العرض الرقمي التفاعلي الرسمي لبرنامج تبسم (TABSOM) تقديم محمد الهجان وإنتاج بروميديا (ProMedia).',
    start_url: '/',
    display: 'standalone',
    orientation: 'any',
    background_color: '#4580A8',
    theme_color: '#4580A8',
    dir: 'rtl',
    lang: 'ar',
    icons: [
      {
        src: '/assets/brand/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/assets/brand/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
      },
      {
        src: '/assets/brand/apple-touch-icon.png',
        sizes: '180x180',
        type: 'image/png',
      },
    ],
  };
}
