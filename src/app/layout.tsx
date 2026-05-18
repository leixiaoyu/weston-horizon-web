import type {ReactNode} from 'react';
import './globals.css';

// Root layout. Kept intentionally minimal: the real locale-aware layout
// lives at app/[locale]/layout.tsx. This root layout only exists because
// Next.js requires html/body at the app root, and because the root `/`
// route (which redirects to the default locale) needs a layout.
export default function RootLayout({children}: {children: ReactNode}) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
