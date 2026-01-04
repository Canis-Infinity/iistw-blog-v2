// src\app\BlogPageClient.tsx

'use client';

import React from 'react';
import BlogList from '@/components/BlogList/index';
import ErrorBoundary from '@/components/ErrorBoundary';
import type { BlogPostProps } from '@/lib/getBlogPosts';

type Props = {
  posts: BlogPostProps[];
};

export default function BlogPageClient({ posts }: Props) {
  return (
    <ErrorBoundary
      fallback={
        <div className="py-10 text-center text-muted-foreground">
          發生錯誤，請稍後再試
        </div>
      }
    >
      <main className="min-h-screen font-sans leading-normal tracking-normal bg-background text-foreground">
        {/* Hero */}
        <div className="relative w-full bg-banner text-banner-foreground">
          <div className="container relative z-10 max-w-5xl px-8 py-16 mx-auto text-center break-normal md:px-16">
            <h1 className="mb-8 font-mono text-3xl font-extrabold md:text-5xl text-balance">
              Canis.dev
            </h1>

            <p className="text-xl text-balance">
              這裡是 <span className="font-mono">Canis.dev</span>
              ，一個用來記錄前端開發、系統實作與設計思考的地方，順便保存那些反覆除錯後才學會的事。
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="container relative z-20 max-w-5xl mx-auto">
          <div className="px-8 py-8 md:px-0">
            <BlogList posts={posts} />
          </div>
        </div>
      </main>
    </ErrorBoundary>
  );
}
