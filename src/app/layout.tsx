// src\app\layout.tsx

import './globals.css';
import { Inter, Noto_Sans_TC, Fira_Code } from 'next/font/google';
import type { Metadata, Viewport } from 'next';
import NextTopLoader from 'nextjs-toploader';
import ClientLayout from './client-layout';

const notoSansTC = Noto_Sans_TC({
  subsets: ['latin'],
  weight: ['100', '400', '700'],
  variable: '--font-noto-sans-tc',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['100', '400', '700'],
  variable: '--font-inter',
});

const firaCode = Fira_Code({
  subsets: ['latin'],
  weight: ['300', '500', '700'],
  variable: '--font-fira-code',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  minimumScale: 1,
  maximumScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL('https://blog.iistw.com'),
  title: '部落格｜Infinity 資訊',
  description: '這是我的部落格，我會不定期在這裡分享自己的學習歷程、見聞等等',
  manifest: 'https://blog.iistw.com/manifest.json',
  keywords: [
    '部落格｜Infinity 資訊',
    '電腦',
    '筆電',
    '零組件',
    '周邊',
    '維修',
    '設計',
    'UI',
    'UX',
    '前端工程師',
    '部落格',
  ],
  authors: [{ name: '張永昌' }],
  creator: '張永昌',
  publisher: '張永昌',
  formatDetection: {
    email: true,
    address: false,
    telephone: true,
  },
  openGraph: {
    title: '部落格｜Infinity 資訊',
    url: 'https://blog.iistw.com/',
    siteName: '部落格｜Infinity 資訊',
    description: '這是我的部落格，我會不定期在這裡分享自己的學習歷程、見聞等等',
    type: 'website',
    locale: 'zh_TW',
  },
  twitter: {
    card: 'summary_large_image',
    title: '部落格｜Infinity 資訊',
    description: '這是我的部落格，我會不定期在這裡分享自己的學習歷程、見聞等等',
    creator: '@iistw22788',
    siteId: '@iistw22788',
  },
  appleWebApp: {
    title: '部落格｜Infinity 資訊',
    statusBarStyle: 'black-translucent',
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
    apple: '/apple-icon.png',
  },
  robots: {
    index: true,
    follow: true,
    nocache: true,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="zh-Hant-TW"
      className="scroll-smooth scroll-pt-12"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body
        className={`${inter.variable} ${notoSansTC.variable} ${firaCode.variable} bg-gray-50`}
      >
        <ClientLayout>
          <NextTopLoader />
          {children}
        </ClientLayout>
      </body>
    </html>
  );
}
