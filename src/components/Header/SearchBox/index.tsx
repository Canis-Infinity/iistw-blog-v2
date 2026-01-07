// src\components\Header\SearchBox\index.tsx

'use client';

import * as React from 'react';
import clsx from 'clsx';
import { RiSearch2Line } from 'react-icons/ri';
import { useSyncExternalStore } from 'react';
import CommandPalette from '@/components/CommandPalette';
import type { BlogPostSearchItem } from '@/lib/getBlogPosts';

function useIsClient(): boolean {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
}

// ✅ 記憶體快取（全站共用，refresh 才會清空）
let CACHE: BlogPostSearchItem[] | null = null;

type Props = {
  className: string;
};

export default function SearchBox({ className }: Props) {
  const isClient = useIsClient();
  const [open, setOpen] = React.useState(false);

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

  // 打開時才載入（避免首頁就做多餘的事）
  React.useEffect(() => {
    if (open) void loadIndex();
  }, [open, loadIndex]);

  // Ctrl+K / ⌘K
  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const isMac = /Mac|iPhone|iPad|iPod/.test(navigator.platform);
      const mod = isMac ? e.metaKey : e.ctrlKey;

      if (mod && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((v) => !v);
      }

      if (e.key === 'Escape') setOpen(false);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  if (!isClient) return null;

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className={clsx(
          className,
          'relative flex items-center justify-center w-auto gap-2 px-4 py-1 rounded-full cursor-pointer bg-banner text-muted-foreground'
        )}
        aria-label="Open command palette"
      >
        <RiSearch2Line />
        <span className="min-w-[10ch] text-start">搜索</span>
        <kbd className="rounded-md border border-border bg-background/40 px-2 py-0.5 text-xs">
          Ctrl K
        </kbd>
      </button>

      <CommandPalette
        open={open}
        onOpenChange={setOpen}
        posts={posts}
        isLoading={isLoading}
        error={error}
        recentCount={6}
      />
    </>
  );
}