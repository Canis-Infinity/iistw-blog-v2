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
        // ❌ 不要 initial/animate（交給 BlogList 的 stagger）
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
          <div className="w-full overflow-hidden md:w-1/2">
            <ClientSideImage
              src={post.coverImage}
              alt={`Cover image for ${post.title}`}
              width={800}
              height={600}
              className="object-cover w-full h-56 transition-all duration-300 md:h-full group-hover:scale-110"
            />
          </div>

          {/* Content */}
          <div className="flex flex-col w-full md:w-1/2">
            <div className="flex-1 overflow-hidden">
              <p className="px-6 pt-6 flex items-center justify-between text-xs text-[hsl(var(--muted-foreground))] md:text-sm">
                <span>{post.category.toUpperCase()}</span>
                <span>{post.readingTime}</span>
              </p>

              <h2 className="px-6 my-2 text-xl font-bold leading-snug group-hover:underline">
                {post.title}
              </h2>

              <p className="px-6 mb-5 font-serif text-base text-[hsl(var(--muted-foreground))] line-clamp-4">
                {post.excerpt}
              </p>
            </div>

            {/* Meta */}
            <div className="mt-auto border-t border-[hsl(var(--border))] p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <ClientSideImage
                    className="w-8 h-8 mr-4 rounded-full"
                    src={post.authorImage}
                    alt="Avatar of Author"
                    width={32}
                    height={32}
                  />
                  <p className="text-xs text-[hsl(var(--muted-foreground))] md:text-sm">
                    {post.author}
                  </p>
                </div>
                <time
                  className="text-xs text-[hsl(var(--muted-foreground))] md:text-sm"
                  dateTime={post.date}
                >
                  {formatDate(post.date)}
                </time>
              </div>
            </div>
          </div>
        </Link>
      </motion.div>
    </ErrorBoundary>
  );
};

export default FeaturedPost;
