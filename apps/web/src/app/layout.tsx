import type { Metadata, Viewport } from 'next';
import '../styles/globals.css';

export const metadata: Metadata = {
  title: 'Experience Stays — Premium Accommodation & Stay Management',
  description:
    'Discover verified short-stays, luxury private villas, boutique homestays, and managed properties across India.',
  keywords: ['stays', 'villas', 'vacation rentals', 'homestays', 'experience stays'],
  icons: {
    icon: [
      { url: '/images/half-logo.png', type: 'image/png' },
      { url: '/icon.png', type: 'image/png' },
    ],
    shortcut: '/images/half-logo.png',
    apple: '/images/half-logo.png',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full">
      <body className="h-full flex flex-col font-sans text-neutral-900 bg-white antialiased">
        {children}
      </body>
    </html>
  );
}
