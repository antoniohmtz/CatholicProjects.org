import { Analytics } from '@vercel/analytics/next';
import { headers } from 'next/headers';
import { Cormorant_Garamond, DM_Sans, Inter } from 'next/font/google';
import { Suspense } from 'react';
import RouteProgress from '../components/RouteProgress';
import SiteTracker from '../components/SiteTracker';
import './globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin', 'latin-ext'],
  weight: ['500', '600', '700'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-cormorant',
});

const dmSans = DM_Sans({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-dm-sans',
});

const inter = Inter({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata = {
  metadataBase: new URL('https://www.catholicprojects.org'),
  title: 'CatholicProjects.org',
  description:
    'Fresh, free Catholic resources across subjects for catechists and parish leaders, and short saint films that meet young people on social media. English and Spanish.',
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
    apple: [{ url: '/apple-icon' }],
  },
};

export default function RootLayout({ children }) {
  const lang = headers().get('x-cp-lang') === 'es' ? 'es' : 'en';
  return (
    <html lang={lang} className={`${cormorant.variable} ${dmSans.variable} ${inter.variable}`}>
      <body style={{ margin: 0, background: '#faf9f6' }}>
        <Suspense fallback={null}>
          <RouteProgress />
        </Suspense>
        {children}
        <SiteTracker />
        <Analytics />
      </body>
    </html>
  );
}
