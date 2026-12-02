import type { Metadata } from 'next';
import { Cairo, Manrope, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-cairo',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-manrope',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'TABSOM | تبسم — Interactive Digital Presentation Platform · ProMedia',
  description:
    'العرض الرقمي التفاعلي الرسمي لبرنامج تبسم (TABSOM) تقديم محمد الهجان وإنتاج بروميديا (ProMedia) — توثيق شامل لـ 51 قصة إنسانية و150 فيديو وتغطية إعلامية عربية وعالمية.',
  icons: {
    icon: '/assets/brand/tabsom-pill.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${cairo.variable} ${manrope.variable} ${jetbrainsMono.variable}`}
    >
      <body className="antialiased bg-[#FAF8F4] text-[#152430] selection:bg-[#FFCC2A]/40 selection:text-[#152430]">
        {children}
      </body>
    </html>
  );
}
