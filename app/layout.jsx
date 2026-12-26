import { Analytics } from '@vercel/analytics/next';

export const metadata = {
  metadataBase: new URL('https://catholicprojects.org'),
  title: 'CatholicProjects.org',
  description:
    'Free printable Catholic CCD worksheets for Directors of Religious Education, parish Faith Formation, and families, with bilingual saint stories in English and Spanish.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600&family=DM+Sans:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body style={{ margin: 0, background: '#faf9f6' }}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
