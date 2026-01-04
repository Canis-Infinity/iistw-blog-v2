// src\components\BlogList\RegularPost.tsx

'use client';

import React from 'react';
import Link from 'next/link';
import ClientSideImage from '@/components/ClientSideImage';
import ErrorBoundary from '@/components/ErrorBoundary';
import { BlogPostProps } from '@/lib/getBlogPosts';
import { formatDate } from '@/utils/dateFormatter';
import { motion } from 'framer-motion';

const RegularPost: React.FC<{ post: BlogPostProps }> = ({ post }) => (
  <ErrorBoundary fallback={<div>Error loading post</div>}>
    <Link href={`/blog/${post.slug}`} className="block no-underline group">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.99 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        className="flex flex-col overflow-hidden rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] shadow-sm hover:shadow-md md:flex-row"
      >
        {/* Thumbnail */}
        <div className="w-full shrink-0 md:w-80">
          <ClientSideImage
            src={post.coverImage}
            alt={`Cover image for ${post.title}`}
            width={800}
            height={600}
            className="object-cover w-full h-48 md:h-full"
          />
        </div>

        {/* Content */}
        <div className="flex flex-col flex-1 p-6">
          {/* Category + Date */}
          <p className="flex items-center justify-between text-xs text-[hsl(var(--muted-foreground))] md:text-sm">
            <span>{post.category.toUpperCase()}</span>
            <span>{post.readingTime}</span>
          </p>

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
      </motion.div>
    </Link>
  </ErrorBoundary>
);

export default RegularPost;
