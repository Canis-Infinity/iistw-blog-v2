// src\sw.ts

/// <reference lib="webworker" />

import type { PrecacheEntry, SerwistGlobalConfig } from 'serwist';
import {
  CacheFirst,
  ExpirationPlugin,
  Serwist,
  StaleWhileRevalidate,
} from 'serwist';
import { defaultCache } from '@serwist/next/worker';

declare global {
  interface WorkerGlobalScope extends SerwistGlobalConfig {
    __SW_MANIFEST: (PrecacheEntry | string)[] | undefined;
  }
}

declare const self: ServiceWorkerGlobalScope;

const serwist = new Serwist({
  precacheEntries: self.__SW_MANIFEST,
  skipWaiting: true,
  clientsClaim: true,
  navigationPreload: true,
  disableDevLogs: true,

  // ✅ 先吃 Next 的預設 runtime caching
  runtimeCaching: [
    ...defaultCache,

    // ✅ 外部/本地圖片：Stale-While-Revalidate + 期限控制
    {
      matcher: ({ request }) => request.destination === 'image',
      handler: new StaleWhileRevalidate({
        cacheName: 'images',
        plugins: [
          new ExpirationPlugin({
            maxEntries: 300,
            maxAgeSeconds: 60 * 60 * 24 * 30, // 30 天
          }),
        ],
      }),
    },

    // ✅ _next/static：Cache First（版本化檔案，快取很安全）
    {
      matcher: ({ url }) => url.pathname.startsWith('/_next/static/'),
      handler: new CacheFirst({
        cacheName: 'next-static',
        plugins: [
          new ExpirationPlugin({
            maxEntries: 200,
            maxAgeSeconds: 60 * 60 * 24 * 30, // 30 天
          }),
        ],
      }),
    },
  ],
});

// ✅ 離線 fallback：導航失敗就回 /offline
serwist.setCatchHandler(async ({ request }) => {
  if (request.destination === 'document') {
    return (await serwist.matchPrecache('/offline')) ?? Response.error();
  }
  return Response.error();
});

serwist.addEventListeners();
