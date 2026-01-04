// src\components\BlogList.tsx

'use client';

import React from 'react';
import ErrorBoundary from '@/components/ErrorBoundary';
import { BlogPostProps } from '@/lib/getBlogPosts';
import FeaturedPost from '@/components/BlogList/FeaturedPost';
import RegularPost from '@/components/BlogList/RegularPost';

const BlogList: React.FC<{ posts: BlogPostProps[] }> = ({ posts }) => {
  const [featured, ...rest] = posts;

  return (
    <ErrorBoundary fallback={<div>Error loading blog posts</div>}>
      <div className="w-full text-[hsl(var(--foreground))] text-xl leading-normal md:text-2xl">
        {posts.length === 0 ? (
          <div className="py-10 text-center text-[hsl(var(--muted-foreground))]">
            No posts found
          </div>
        ) : (
          <>
            {/* Featured */}
            {featured && <FeaturedPost post={featured} />}

            {/* List */}
            <div className="space-y-6">
              {rest.map((post) => (
                <RegularPost key={post.slug} post={post} />
              ))}
            </div>
          </>
        )}
      </div>
    </ErrorBoundary>
  );
};

export default BlogList;
