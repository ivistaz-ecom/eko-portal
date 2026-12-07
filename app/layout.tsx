import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: { default: 'eKO, HCC Employee Portal', template: '%s · eKO' },
  description: 'HCC employee intranet',
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: '#F50002', width: 'device-width', initialScale: 1, viewportFit: 'cover' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // The design sets classes on <html> and <body> (theme, sign-in, header state) from the browser.
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        {/* Like the design file (opened from disk), send no referrer: hccb.in blocks images hot-linked from other sites */}
        <meta name="referrer" content="no-referrer" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* Same Google Fonts as the approved design */}
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Montserrat:wght@600;700;800&family=Outfit:wght@400;500;600;700&family=Noto+Sans:wght@400;500;600;700&family=Noto+Sans+Devanagari:wght@400;600;700&display=swap"
        />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
