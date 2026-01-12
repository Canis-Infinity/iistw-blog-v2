// src\components\CommandPalette\index.tsx

'use client';

import * as React from 'react';
import { usePathname } from 'next/navigation';
import { useRouter } from 'nextjs-toploader/app';
import { useTheme } from 'next-themes';
import { Command } from 'cmdk';
import * as Dialog from '@radix-ui/react-dialog';
import type { BlogPostSearchItem } from '@/lib/getBlogPosts';
import {
  RiInbox2Line,
  RiErrorWarningLine,
  RiLoader4Line,
  RiHomeLine,
  RiSunLine,
  RiMoonLine,
  RiComputerLine,
  RiArrowLeftRightLine,
  RiLinkM,
  RiTwitterXFill,
  RiFacebookCircleFill,
  RiLinkedinBoxFill,
  RiCheckLine,
} from 'react-icons/ri';
import { SiBuymeacoffee } from 'react-icons/si';

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  posts: BlogPostSearchItem[];
  isLoading?: boolean;
  error?: string | null;
  recentCount?: number;

  /** 可選：你想用文章標題就傳，不傳就用 document.title */
  shareTitle?: string;
};

function normalize(q: string) {
  return q.trim().toLowerCase();
}

function score(item: BlogPostSearchItem, q: string) {
  const qq = normalize(q);
  if (!qq) return 0;

  const t = item.title.toLowerCase();
  const e = item.excerpt.toLowerCase();
  const c = item.category.toLowerCase();
  const s = item.slug.toLowerCase();
  const tags = (item.tags ?? []).map((x) => x.toLowerCase()).join(' ');

  let n = 0;

  if (t.includes(qq)) n += 100;
  if (s.includes(qq)) n += 80;
  if (c.includes(qq) || tags.includes(qq)) n += 60;
  if (e.includes(qq)) n += 30;
  if (item.searchableText?.includes(qq)) n += 15;

  // 簡易 fuzzy：q 字元依序命中 title
  let i = 0;
  for (const ch of t) {
    if (ch === qq[i]) i++;
    if (i >= qq.length) break;
  }
  n += Math.min(25, i * 5);

  return n;
}

type SharePlatform = 'X' | 'Facebook' | 'LinkedIn';

const sharePlatforms: Array<{
  name: SharePlatform;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  getShareUrl: (url: string, title: string) => string;
}> = [
  {
    name: 'X',
    label: '分享到 X',
    icon: RiTwitterXFill,
    getShareUrl: (url, t) =>
      `https://x.com/share?url=${encodeURIComponent(
        url
      )}&text=${encodeURIComponent(t)}`,
  },
  {
    name: 'Facebook',
    label: '分享到 Facebook',
    icon: RiFacebookCircleFill,
    getShareUrl: (url) =>
      `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
  },
  {
    name: 'LinkedIn',
    label: '分享到 LinkedIn',
    icon: RiLinkedinBoxFill,
    getShareUrl: (url, t) =>
      `https://www.linkedin.com/shareArticle?url=${encodeURIComponent(
        url
      )}&title=${encodeURIComponent(t)}`,
  },
];

export default function CommandPalette({
  open,
  onOpenChange,
  posts,
  isLoading = false,
  error = null,
  recentCount = 6,
  shareTitle,
}: Props) {
  const router = useRouter();
  const pathname = usePathname();

  const { theme, setTheme, systemTheme } = useTheme();
  const currentTheme = theme === 'system' ? systemTheme : theme;

  const [query, setQuery] = React.useState('');

  React.useEffect(() => {
    if (!open) setQuery('');
  }, [open]);

  const run = React.useCallback(
    (fn: () => void) => {
      onOpenChange(false);
      requestAnimationFrame(fn);
    },
    [onOpenChange]
  );

  const recentPosts = React.useMemo(() => {
    return [...posts]
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, recentCount);
  }, [posts, recentCount]);

  const results = React.useMemo(() => {
    const q = normalize(query);
    if (!q) return [];

    return [...posts]
      .map((p) => ({ p, sc: score(p, q) }))
      .filter((x) => x.sc > 0)
      .sort((a, b) => {
        if (b.sc !== a.sc) return b.sc - a.sc;
        return new Date(b.p.date).getTime() - new Date(a.p.date).getTime();
      })
      .map((x) => x.p);
  }, [posts, query]);

  const cycleTheme = React.useCallback(() => {
    const next = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
  }, [theme, setTheme]);

  const showQuery = normalize(query);

  /* =========================
    ✅ 分享：目前頁面 URL + title
  ========================= */

  const currentUrl = React.useMemo(() => {
    if (typeof window === 'undefined') return '';
    return `${window.location.origin}${pathname || ''}`;
  }, [pathname]);

  const currentShareTitle = React.useMemo(() => {
    if (shareTitle && shareTitle.trim()) return shareTitle.trim();
    if (typeof document !== 'undefined' && document.title)
      return document.title;
    return 'Canis.dev';
  }, [shareTitle]);

  const copyLink = React.useCallback(async () => {
    if (!currentUrl) return;
    try {
      await navigator.clipboard.writeText(currentUrl);
    } catch {
      // clipboard 被瀏覽器擋掉就退回 prompt（老派但能用）
      window.prompt('複製這個連結：', currentUrl);
    }
  }, [currentUrl]);

  const openShare = React.useCallback(
    (platform: SharePlatform) => {
      if (!currentUrl) return;
      const item = sharePlatforms.find((p) => p.name === platform);
      if (!item) return;

      const shareUrl = item.getShareUrl(currentUrl, currentShareTitle);
      window.open(shareUrl, '_blank', 'noopener,noreferrer');
    },
    [currentUrl, currentShareTitle]
  );

  const openExternal = React.useCallback((url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  }, []);

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/50" />

        <Dialog.Content className="fixed left-1/2 top-[12vh] z-50 w-[min(680px,92vw)] -translate-x-1/2 overflow-hidden rounded-2xl border border-border bg-card shadow-xl outline-none">
          <Dialog.Title className="sr-only">Command Palette</Dialog.Title>

          <Dialog.Description className="sr-only">
            輸入關鍵字搜尋文章，或用指令快速導航、切換主題與分享。
          </Dialog.Description>

          <Command className="w-full">
            <Command.Input
              autoFocus
              value={query}
              onValueChange={setQuery}
              placeholder="輸入指令 / 搜尋文章…"
              className="w-full px-4 py-3 text-sm bg-transparent border-b outline-none border-border"
            />

            <Command.List className="max-h-[60vh] overflow-y-auto p-2">
              <Command.Empty className="px-3 py-6 text-sm text-center text-muted-foreground">
                <span className="inline-flex items-center gap-2">
                  <RiInbox2Line />
                  找不到結果（不是你廢，是資料不在這）
                </span>
              </Command.Empty>

              {error ? (
                <div className="px-3 py-3 text-sm text-destructive">
                  <span className="inline-flex items-center gap-2">
                    <RiErrorWarningLine />
                    搜尋索引載入失敗：{error}
                  </span>
                </div>
              ) : null}

              {isLoading ? (
                <div className="px-3 py-3 text-sm text-muted-foreground">
                  <span className="inline-flex items-center gap-2">
                    <RiLoader4Line className="animate-spin" />
                    正在載入文章索引...
                  </span>
                </div>
              ) : null}

              {/* Home */}
              <Command.Group
                heading="導航"
                className="px-2 py-1 text-xs text-muted-foreground"
              >
                <Command.Item
                  value="home 回首頁 /"
                  onSelect={() => run(() => router.push('/'))}
                  className="flex items-center gap-2 px-3 py-2 text-sm cursor-pointer select-none rounded-xl aria-selected:bg-muted"
                >
                  <RiHomeLine />
                  回首頁
                  <span className="ml-auto text-xs text-muted-foreground">
                    /
                  </span>
                </Command.Item>
              </Command.Group>

              {/* 文章 */}
              {!showQuery ? (
                <Command.Group
                  heading="最近文章"
                  className="px-2 py-1 text-xs text-muted-foreground"
                >
                  {recentPosts.map((p) => (
                    <Command.Item
                      key={p.slug}
                      value={`recent ${p.title} ${p.slug} ${p.category} ${(
                        p.tags ?? []
                      ).join(' ')}`}
                      onSelect={() => run(() => router.push(`/blog/${p.slug}`))}
                      className="flex items-center px-3 py-2 text-sm cursor-pointer select-none rounded-xl aria-selected:bg-muted"
                    >
                      <div className="flex flex-col gap-0.5">
                        <span className="text-sm">{p.title}</span>
                        <span className="text-xs line-clamp-1 text-muted-foreground">
                          {p.tags?.length ? p.tags.join(' · ') : ''}
                        </span>
                      </div>
                      <span className="hidden ml-auto text-xs md:block text-muted-foreground">
                        {p.category}
                      </span>
                    </Command.Item>
                  ))}
                </Command.Group>
              ) : (
                <Command.Group
                  heading={`搜尋結果（${results.length}）`}
                  className="px-2 py-1 text-xs text-muted-foreground"
                >
                  {results.map((p) => (
                    <Command.Item
                      key={p.slug}
                      value={`${p.title} ${p.slug} ${p.category} ${(
                        p.tags ?? []
                      ).join(' ')}`}
                      onSelect={() => run(() => router.push(`/blog/${p.slug}`))}
                      className="flex items-center px-3 py-2 text-sm cursor-pointer select-none rounded-xl aria-selected:bg-muted"
                    >
                      <div className="flex flex-col gap-0.5">
                        <span className="text-sm">{p.title}</span>
                        <span className="text-xs line-clamp-1 text-muted-foreground">
                          {p.excerpt ||
                            `${p.category}${
                              p.tags?.length ? ` · ${p.tags.join(', ')}` : ''
                            }`}
                        </span>
                      </div>
                    </Command.Item>
                  ))}
                </Command.Group>
              )}

              {/* Theme */}
              <Command.Group
                heading="主題"
                className="px-2 py-1 text-xs text-muted-foreground"
              >
                <Command.Item
                  value="theme light 淺色"
                  onSelect={() => run(() => setTheme('light'))}
                  className="flex items-center gap-2 px-3 py-2 text-sm cursor-pointer select-none rounded-xl aria-selected:bg-muted"
                >
                  <RiSunLine />
                  切換到淺色
                  <span className="ml-auto text-xs text-muted-foreground">
                    {currentTheme === 'light' ? <RiCheckLine /> : ''}
                  </span>
                </Command.Item>

                <Command.Item
                  value="theme dark 深色"
                  onSelect={() => run(() => setTheme('dark'))}
                  className="flex items-center gap-2 px-3 py-2 text-sm cursor-pointer select-none rounded-xl aria-selected:bg-muted"
                >
                  <RiMoonLine />
                  切換到深色
                  <span className="ml-auto text-xs text-muted-foreground">
                    {currentTheme === 'dark' ? <RiCheckLine /> : ''}
                  </span>
                </Command.Item>

                <Command.Item
                  value="theme system 跟隨系統"
                  onSelect={() => run(() => setTheme('system'))}
                  className="flex items-center gap-2 px-3 py-2 text-sm cursor-pointer select-none rounded-xl aria-selected:bg-muted"
                >
                  <RiComputerLine />
                  跟隨系統
                  <span className="ml-auto text-xs text-muted-foreground">
                    {theme === 'system' ? <RiCheckLine /> : ''}
                  </span>
                </Command.Item>

                <Command.Item
                  value="theme cycle 切換主題"
                  onSelect={() => run(cycleTheme)}
                  className="flex items-center gap-2 px-3 py-2 text-sm cursor-pointer select-none rounded-xl aria-selected:bg-muted"
                >
                  <RiArrowLeftRightLine />
                  快速切換
                  <span className="ml-auto text-xs text-muted-foreground">
                    {currentTheme === 'dark' ? <RiSunLine /> : <RiMoonLine />}
                  </span>
                </Command.Item>
              </Command.Group>

              {/* ✅ Share */}
              <Command.Group
                heading="分享"
                className="px-2 py-1 text-xs text-muted-foreground"
              >
                <Command.Item
                  value="share copy link 複製連結"
                  onSelect={() =>
                    run(() => {
                      void copyLink();
                    })
                  }
                  className="flex items-center gap-2 px-3 py-2 text-sm cursor-pointer select-none rounded-xl aria-selected:bg-muted"
                >
                  <RiLinkM />
                  複製目前頁面連結
                  <span className="hidden ml-auto text-xs md:block text-muted-foreground">
                    {currentUrl ? currentUrl.replace(/^https?:\/\//, '') : ''}
                  </span>
                </Command.Item>

                {sharePlatforms.map((p) => {
                  const Icon = p.icon;
                  return (
                    <Command.Item
                      key={p.name}
                      value={`share ${p.name} ${p.label}`}
                      onSelect={() => run(() => openShare(p.name))}
                      className="flex items-center gap-2 px-3 py-2 text-sm cursor-pointer select-none rounded-xl aria-selected:bg-muted"
                    >
                      <Icon />
                      {p.label}
                      <span className="ml-auto text-xs text-muted-foreground">
                        {p.name}
                      </span>
                    </Command.Item>
                  );
                })}
              </Command.Group>
              {/* ✅ Sponsor */}
              <Command.Group
                heading="贊助"
                className="px-2 py-1 text-xs text-muted-foreground"
              >
                <Command.Item
                  value="buy me a coffee donate 贊助"
                  onSelect={() =>
                    run(() =>
                      openExternal('https://www.buymeacoffee.com/iistw22788')
                    )
                  }
                  className="flex items-center gap-2 px-3 py-2 text-sm cursor-pointer select-none rounded-xl aria-selected:bg-muted"
                >
                  <SiBuymeacoffee />
                  Buy Me a Coffee
                  <span className="ml-auto text-xs text-muted-foreground">
                    贊助
                  </span>
                </Command.Item>
              </Command.Group>
            </Command.List>
          </Command>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
