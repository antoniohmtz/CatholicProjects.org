import { headers } from 'next/headers';
import { Cinzel, Cormorant_Garamond, DM_Sans, Inter } from 'next/font/google';
import { Suspense } from 'react';
import DeferredAnalytics from '../components/DeferredAnalytics';
import DeferredSiteTracker from '../components/DeferredSiteTracker';
import RouteProgress from '../components/RouteProgress';
import './globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  style: ['normal', 'italic'],
  display: 'swap',
  adjustFontFallback: true,
  preload: true,
  variable: '--font-cormorant',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  adjustFontFallback: true,
  preload: true,
  variable: '--font-dm-sans',
});

const cinzel = Cinzel({
  subsets: ['latin'],
  weight: ['500', '600'],
  display: 'swap',
  adjustFontFallback: true,
  preload: true,
  variable: '--font-cinzel',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  display: 'swap',
  adjustFontFallback: true,
  preload: false,
  variable: '--font-inter',
});

export const metadata = {
  metadataBase: new URL('https://www.catholicprojects.org'),
  title: {
    default: 'Catholic Projects',
    template: '%s | Catholic Projects',
  },
  description:
    'Fresh, free Catholic resources across subjects for catechists and parish leaders, and short lives of the saints. English and Spanish.',
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
    apple: [{ url: '/apple-icon' }],
  },
};

export default function RootLayout({ children }) {
  const lang = headers().get('x-cp-lang') === 'es' ? 'es' : 'en';
  return (
    <html lang={lang} className={`${cormorant.variable} ${dmSans.variable} ${cinzel.variable} ${inter.variable}`}>
      <body style={{ margin: 0, background: '#faf9f6' }}>
        <Suspense fallback={null}>
          <RouteProgress />
        </Suspense>
        {children}
        <DeferredSiteTracker />
        <DeferredAnalytics />
      </body>
    </html>
  );
}
