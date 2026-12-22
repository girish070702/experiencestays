import type { Metadata, Viewport } from 'next';
import '../styles/globals.css';
import { SessionBootstrap } from '@/components/common/SessionBootstrap';
import { AppDialogProvider } from '@/components/common/AppDialogProvider';

export const metadata: Metadata = {
  title: 'Experience Stays — Premium Accommodation & Stay Management',
  description:
    'Discover verified short-stays, luxury private villas, boutique homestays, and managed properties across India.',
  keywords: ['stays', 'villas', 'vacation rentals', 'homestays', 'experience stays'],
  icons: {
    icon: [
      { url: '/icon.png', type: 'image/png' },
      { url: '/favicon.ico' },
    ],
    shortcut: '/icon.png',
    apple: '/apple-icon.png',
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
    <html lang="en" className="min-h-full">
      <body className="min-h-full flex flex-col font-sans text-neutral-900 bg-white antialiased overflow-x-hidden">
        <AppDialogProvider>
          <SessionBootstrap />
          {children}
        </AppDialogProvider>
      </body>
    </html>
  );
}
