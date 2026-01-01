// src\components\Header.tsx

'use client';

import React from 'react';
import Link from 'next/link';
import ScrollProgressBar from './ScrollProgressBar';

const Header: React.FC = () => {
  return (
    <header className="fixed top-0 z-10 w-full bg-white shadow">
      <ScrollProgressBar />
      <nav className="container max-w-4xl px-4 py-2 mx-auto">
        <Link href="/blog" className="text-gray-800 hover:text-gray-600">
          ← Back to Blog
        </Link>
      </nav>
    </header>
  );
};

export default Header;