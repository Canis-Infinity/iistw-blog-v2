// src\components\Header\index.tsx

'use client';

import React from 'react';
import Logo from '@/components/Header/Logo/index';
import ScrollProgressBar from '@/components/ScrollProgressBar';
import PreviuosPage from '@/components/PreviuosPage';
import ThemeToggle from '@/components/Header/ThemeToggle/index';
import SearchBox from '@/components/Header/SearchBox/index';
import CommandPalette from '@/components/CommandPalette';
import type { BlogPostSearchItem } from '@/lib/getBlogPosts';

// ✅ 記憶體快取（全站共用，refresh 才會清空）
let CACHE: BlogPostSearchItem[] | null = null;

const Header: React.FC = () => {
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState('');

  const [posts, setPosts] = React.useState<BlogPostSearchItem[]>(CACHE ?? []);
  const [isLoading, setIsLoading] = React.useState<boolean>(!CACHE);
  const [error, setError] = React.useState<string | null>(null);

  const loadIndex = React.useCallback(async () => {
    if (CACHE) {
      setPosts(CACHE);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/search-index', { cache: 'no-store' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      const json = (await res.json()) as { data: BlogPostSearchItem[] };
      CACHE = json.data ?? [];
      setPosts(CACHE);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Unknown error');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleOpenChange = React.useCallback((nextOpen: boolean) => {
    setOpen(nextOpen);
    if (nextOpen) void loadIndex();
    else setQuery('');
  }, [loadIndex]);

  // Ctrl+K / ⌘K
  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const isMac = /Mac|iPhone|iPad|iPod/.test(navigator.platform);
      const mod = isMac ? e.metaKey : e.ctrlKey;

      if (mod && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        handleOpenChange(!open);
      }

      if (e.key === 'Escape') handleOpenChange(false);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, handleOpenChange]);

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b shadow-sm bg-background text-foreground border-border">
        <ScrollProgressBar />
        <nav className="container flex items-center justify-between max-w-4xl gap-2 px-4 py-2 mx-auto">
          <PreviuosPage />
          <Logo />
          <div className="flex items-center gap-2 ml-auto">
            <SearchBox className="ml-1" clickEvent={handleOpenChange} />
            <ThemeToggle />
          </div>
        </nav>
      </header>
      <CommandPalette
        open={open}
        onOpenChange={handleOpenChange}
        query={query}
        onQueryChange={setQuery}
        posts={posts}
        isLoading={isLoading}
        error={error}
        recentCount={6}
      />
    </>
  );
};

export default Header;
