import type {ReactNode} from 'react';
import {Inter} from 'next/font/google';
import './globals.css';

// Inter is the locked brand body+display typeface (see wh-brand skill).
// next/font/google self-hosts the font and exposes a CSS variable that
// globals.css picks up as the default sans family.
const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

// Root layout. Kept intentionally minimal: the real locale-aware layout
// lives at app/[locale]/layout.tsx. This root layout only exists because
// Next.js requires html/body at the app root, and because the root `/`
// route (which redirects to the default locale) needs a layout.
export default function RootLayout({children}: {children: ReactNode}) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
