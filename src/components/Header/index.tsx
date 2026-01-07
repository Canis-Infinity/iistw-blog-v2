// src\components\Header\index.tsx

'use client';

import React from 'react';
import Logo from '@/components/Header/Logo/index';
import ScrollProgressBar from '@/components/ScrollProgressBar';
import PreviuosPage from '@/components/PreviuosPage';
import ThemeToggle from '@/components/Header/ThemeToggle/index';
import SearchBox from '@/components/Header/SearchBox/index';

const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b shadow-sm bg-background text-foreground border-border">
      <ScrollProgressBar />
      <nav className="container flex items-center justify-between max-w-4xl gap-2 px-4 py-2 mx-auto">
        <PreviuosPage />
        <Logo />
        <SearchBox className="ml-1" />
        <div className="ml-auto">
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
};

export default Header;