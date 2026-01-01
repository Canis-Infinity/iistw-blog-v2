// src\app\client-layout.tsx

'use client';

import Providers from '@/provider/providers';
import Header from '@/components/Header';
import ScrollToTopButton from '@/components/ScrollToTopButton';

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Providers>
      <Header />
      {children}
      <ScrollToTopButton />
    </Providers>
  );
}
