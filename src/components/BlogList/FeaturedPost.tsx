'use client';

import React from 'react';
import Link from 'next/link';
import ClientSideImage from '@/components/ClientSideImage';
import ErrorBoundary from '@/components/ErrorBoundary';
import { BlogPostListItem } from '@/lib/getBlogPosts';
import { formatDate } from '@/utils/dateFormatter';
import { motion } from 'framer-motion';

const FeaturedPost: React.FC<{ post: BlogPostListItem }> = ({ post }) => {
  return (
    <ErrorBoundary fallback={<div>Error loading featured post</div>}>
      <motion.div
        whileHover={{ y: -4 }}
        whileTap={{ scale: 0.99 }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
        className="mb-8 overflow-hidden rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--card))] shadow-sm hover:shadow-md"
      >
        <Link
          href={`/blog/${post.slug}`}
          className="flex flex-col no-underline md:flex-row group"
        >
          {/* Image */}
          <div className="w-full overflow-hidden shrink-0 md:w-80">
            <ClientSideImage
              src={post.coverImage}
              alt={`Cover image for ${post.title}`}
              width={800}
              height={600}
              className="object-cover w-full h-48 transition-all duration-300 md:h-full group-hover:scale-110"
            />
          </div>

          {/* Content */}
          <div className="flex flex-col flex-1 p-6">
            {/* Category + badge */}
            <div className="flex items-center justify-between text-xs text-[hsl(var(--muted-foreground))] md:text-sm">
              <span>{post.category.toUpperCase()}</span>
              <span
                className="px-3 py-1 text-xs border rounded-full border-border bg-badge text-badge-foreground"
              >
                精選
              </span>
            </div>

            <h3 className="my-2 text-lg font-bold leading-snug transition group-hover:underline md:text-xl">
              {post.title}
            </h3>

            <p className="mb-4 font-serif text-base text-[hsl(var(--muted-foreground))] line-clamp-3">
              {post.excerpt}
            </p>

            {/* Meta */}
            <div className="mt-auto flex items-center justify-between border-t border-[hsl(var(--border))] pt-4">
              <div className="flex items-center">
                <ClientSideImage
                  className="w-8 h-8 mr-3 rounded-full"
                  src={post.authorImage}
                  alt="Avatar of Author"
                  width={32}
                  height={32}
                />
                <span className="text-xs text-[hsl(var(--muted-foreground))] md:text-sm">
                  {post.author}
                </span>
              </div>
              <time
                className="text-xs text-[hsl(var(--muted-foreground))] md:text-sm"
                dateTime={post.date}
              >
                {formatDate(post.date)}
              </time>
            </div>
          </div>
        </Link>
      </motion.div>
    </ErrorBoundary>
  );
};

export default FeaturedPost;
