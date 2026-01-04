// src\components\Header\index.tsx

'use client';

import React from 'react';
import Link from 'next/link';
import Logo from '@/components/Header/Logo/index';
import ScrollProgressBar from '@/components/ScrollProgressBar';
import ThemeToggle from '@/components/Header/ThemeToggle/index';
import PreviuosPage from '@/components/PreviuosPage';

const Header: React.FC = () => {
  return (
    <header
      className="sticky top-0 z-50 w-full border-b shadow-sm bg-background text-foreground border-border"
    >
      <ScrollProgressBar />
      <nav className="container flex items-center justify-between max-w-5xl px-4 py-2 mx-auto">
        <PreviuosPage />
        <Link href="/">
          <Logo />
        </Link>

        <ThemeToggle />
      </nav>
    </header>
  );
};

export default Header;