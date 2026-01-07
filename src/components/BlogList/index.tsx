'use client';

import React from 'react';
import ErrorBoundary from '@/components/ErrorBoundary';
import { BlogPostListItem } from '@/lib/getBlogPosts';
import FeaturedPost from '@/components/BlogList/FeaturedPost';
import RegularPost from '@/components/BlogList/RegularPost';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';

const containerVariants: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const BlogList: React.FC<{ posts: BlogPostListItem[] }> = ({ posts }) => {
  const [featured, ...rest] = posts;

  return (
    <ErrorBoundary fallback={<div>Error loading blog posts</div>}>
      <div className="w-full text-[hsl(var(--foreground))] text-xl leading-normal md:text-2xl">
        {posts.length === 0 ? (
          <div className="py-10 text-center text-[hsl(var(--muted-foreground))]">
            No posts found
          </div>
        ) : (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="show"
          >
            {/* Featured（也加入排序） */}
            {featured && (
              <motion.div variants={itemVariants} className="grid gap-6 mb-6">
                <FeaturedPost post={featured} />
              </motion.div>
            )}

            {/* List */}
            <div className="grid gap-6">
              {rest.map((post) => (
                <motion.div key={post.slug} variants={itemVariants}>
                  <RegularPost post={post} />
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </ErrorBoundary>
  );
};

export default BlogList;
