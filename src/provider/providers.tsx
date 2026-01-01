// src\app\providers.tsx

'use client';

import { ReactNode } from 'react';
import { ThemeProvider } from 'next-themes'

interface ProvidersProps {
  children: ReactNode;
}

export default function Providers({ children }: ProvidersProps) {
  return (
    <ThemeProvider
      themes={['light', 'dark']}
    >
      {children}
    </ThemeProvider>
  );
}
