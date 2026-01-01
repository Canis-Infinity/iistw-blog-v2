// src\components\RelatedPosts.tsx

import React from 'react';
import Link from 'next/link';
import ClientSideImage from './ClientSideImage';
import { BlogPostProps } from '@/lib/getBlogPosts';
import ErrorBoundary from './ErrorBoundary';

const RelatedPosts: React.FC<{ posts: BlogPostProps[] }> = ({ posts }) => {
  return (
    <ErrorBoundary fallback={<div>Error loading related posts</div>}>
      <div className="mt-12">
        <h2 className="mb-6 text-2xl font-bold">Related Posts</h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {posts.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="block">
              <div className="overflow-hidden transition-transform duration-300 bg-white rounded-lg shadow-md hover:scale-105">
                <ClientSideImage
                  src={post.coverImage}
                  alt={post.title}
                  width={400}
                  height={200}
                  className="object-cover w-full h-48"
                />
                <div className="p-4">
                  <h3 className="mb-2 text-lg font-semibold">{post.title}</h3>
                  <p className="text-sm text-gray-600">{post.excerpt}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </ErrorBoundary>
  );
};

export default RelatedPosts;
