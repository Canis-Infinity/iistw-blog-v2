// src\app\blog\BlogPageClient.tsx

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
        <div className="py-10 text-center">
          An error occurred while rendering the blog posts. Please try again
          later.
        </div>
      }
    >
      <main className="min-h-screen font-sans leading-normal tracking-normal bg-linear-to-b from-gray-100 to-white">
        <div
          className="relative w-full p-0 m-0 bg-bottom bg-cover"
          style={{
            height: '60vh',
            maxHeight: '460px',
            backgroundColor: '#4A90E2',
          }}
        >
          <div className="container relative z-10 max-w-4xl pt-16 mx-auto text-center break-normal md:pt-32">
            <h1 className="mb-4 text-3xl font-extrabold text-white md:text-5xl">
              Blog
            </h1>
            <p className="text-xl text-gray-200 md:text-2xl">
              Thoughts, stories and ideas
            </p>
          </div>
        </div>

        <div className="container relative z-20 max-w-6xl px-4 mx-auto -mt-32 md:px-0">
          <div className="p-8 bg-white rounded-lg shadow-lg">
            <BlogList posts={posts} />
          </div>
        </div>
      </main>
    </ErrorBoundary>
  );
}
