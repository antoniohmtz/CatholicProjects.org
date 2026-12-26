import { Analytics } from '@vercel/analytics/next';
import './globals.css';

export const metadata = {
  metadataBase: new URL('https://catholicprojects.org'),
  title: 'CatholicProjects.org',
  description:
    'Fresh, free Catholic resources across subjects for catechists and parish leaders, and short saint films that meet young people on social media. English and Spanish.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600;1,700&family=DM+Sans:wght@400;500;600;700&family=Inter:wght@100..900&display=swap"
        />
      </head>
      <body style={{ margin: 0, background: '#faf9f6' }}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
