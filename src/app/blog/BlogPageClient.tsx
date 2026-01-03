// src/app/blog/BlogPageClient.tsx

'use client';

import React from 'react';
import BlogList from '@/components/BlogList';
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
      <main
        className="min-h-screen font-sans leading-normal tracking-normal bg-background text-foreground"
      >
        {/* Hero */}
        <div
          className="relative w-full bg-linear-to-b from-primary/90 to-primary/60"
          style={{
            height: '60vh',
            maxHeight: '460px',
          }}
        >
          <div
            className="container relative z-10 max-w-4xl pt-16 mx-auto text-center break-normal md:pt-32"
          >
            <h1 className="mb-4 text-3xl font-extrabold text-primary-foreground md:text-5xl">
              Blog
            </h1>

            <p className="text-xl text-primary-foreground/80 md:text-2xl">
              Thoughts, stories and ideas
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="container relative z-20 max-w-4xl px-4 mx-auto -mt-32 md:px-0">
          <div
            className="p-8 border rounded-lg shadow-sm border-border bg-card text-card-foreground"
          >
            <BlogList posts={posts} />
          </div>
          {/* <BlogList posts={posts} /> */}
        </div>
      </main>
    </ErrorBoundary>
  );
}
