// src\components\BlogPost\RelatedPosts.tsx

import React from 'react';
import Link from 'next/link';
import ClientSideImage from '@/components/ClientSideImage';
import { BlogPostListItem } from '@/lib/getBlogPosts';
import ErrorBoundary from '@/components/ErrorBoundary';

const RelatedPosts: React.FC<{ posts: BlogPostListItem[] }> = ({ posts }) => {
  return (
    <ErrorBoundary
      fallback={
        <div className="p-4 mt-12 text-sm border rounded-lg border-border bg-card text-muted-foreground">
          相關文章載入失敗
        </div>
      }
    >
      <div className="mt-12">
        <h2 className="mb-6 text-2xl font-bold text-foreground">相關文章</h2>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="block"
            >
              <article
                className="
                  overflow-hidden rounded-lg
                  border border-border
                  bg-card text-card-foreground
                  shadow-sm
                  transition-transform duration-300
                  hover:scale-[1.02]
                "
              >
                <ClientSideImage
                  src={post.coverImage}
                  alt={post.title}
                  width={400}
                  height={200}
                  className="object-cover w-full h-48"
                />

                <div className="p-4">
                  <h3 className="mb-2 text-lg font-semibold line-clamp-2 text-foreground">
                    {post.title}
                  </h3>

                  <p className="text-sm text-muted-foreground">
                    {post.excerpt}
                  </p>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </div>
    </ErrorBoundary>
  );
};

export default RelatedPosts;
