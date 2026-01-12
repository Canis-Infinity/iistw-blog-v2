// src\components\BlogList\index.tsx

'use client';

import React from 'react';
import ErrorBoundary from '@/components/ErrorBoundary';
import { BlogPostListItem } from '@/lib/getBlogPosts';
import FeaturedPost from '@/components/BlogList/FeaturedPost';
import RegularPost from '@/components/BlogList/RegularPost';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { RiErrorWarningLine } from 'react-icons/ri';

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 12, scale: 0.85 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const BlogList: React.FC<{ posts: BlogPostListItem[] }> = ({ posts }) => {
  const [featured, ...rest] = posts;

  return (
    <ErrorBoundary
      fallback={
        <div className="grid gap-4 py-10 place-items-center text-muted-foreground">
          <RiErrorWarningLine className="text-4xl" />
          <h1 className="text-2xl font-bold">文章列表載入失敗</h1>
          <p>可能是網路或伺服器剛好在鬧脾氣，請稍後再試。</p>
        </div>
      }
    >
      <div className="w-full text-[hsl(var(--foreground))] text-xl leading-normal md:text-2xl">
        {posts.length === 0 ? (
          <div className="py-10 text-center text-[hsl(var(--muted-foreground))]">
            No posts found
          </div>
        ) : (
          <div>
            {/* Featured */}
            {featured && (
              <motion.div
                variants={itemVariants}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.35 }}
                className="grid gap-6 mb-6"
              >
                <FeaturedPost post={featured} />
              </motion.div>
            )}

            {/* List */}
            <div className="grid gap-6">
              {rest.map((post) => (
                <motion.div
                  key={post.slug}
                  variants={itemVariants}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.35 }}
                >
                  <RegularPost post={post} />
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </ErrorBoundary>
  );
};

export default BlogList;
