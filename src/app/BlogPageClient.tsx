'use client';

import React from 'react';
import BlogList from '@/components/BlogList/index';
import ErrorBoundary from '@/components/ErrorBoundary';
import type { BlogPostListItem } from '@/lib/getBlogPosts';
import { motion, type Variants } from 'framer-motion';
import { PiTerminalBold } from 'react-icons/pi';
import { RiErrorWarningLine } from 'react-icons/ri';

type Props = {
  posts: BlogPostListItem[];
};

/* Hero 動畫 */
const heroContainer: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const heroItem: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.3,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

export default function BlogPageClient({ posts }: Props) {
  return (
    <ErrorBoundary
      fallback={
        <div className="grid gap-4 py-10 place-items-center text-muted-foreground">
          <RiErrorWarningLine className="text-4xl" />
          <p>發生錯誤，請稍後再試</p>
        </div>
      }
    >
      <main className="min-h-screen font-sans leading-normal tracking-normal bg-background text-foreground">
        {/* Hero */}
        <div className="relative w-full bg-banner text-banner-foreground">
          <motion.div
            variants={heroContainer}
            initial="hidden"
            animate="show"
            className="container relative z-10 max-w-4xl px-8 py-16 mx-auto text-center break-normal md:px-16"
          >
            <motion.h1
              variants={heroItem}
              className="relative inline-flex gap-1 mb-8 font-mono text-3xl font-extrabold md:text-5xl text-balance"
            >
              <PiTerminalBold className="shrink-0" />
              <span className="inline-flex items-baseline">
                Canis.dev
                <span className="ml-1.5 inline-block w-[5px] h-[0.75em] bg-[hsl(var(--foreground))] align-baseline caret-blink" />
              </span>
            </motion.h1>

            <motion.p variants={heroItem} className="text-xl text-balance">
              這裡是 <span className="font-mono">Canis.dev</span>
              ，一個用來記錄前端開發、系統實作與設計思考的地方，
              順便保存那些反覆除錯後才學會的事。
            </motion.p>
          </motion.div>
        </div>

        {/* Content */}
        <div className="container relative z-20 max-w-4xl mx-auto">
          <div className="px-4 py-8">
            <BlogList posts={posts} />
          </div>
        </div>
      </main>
    </ErrorBoundary>
  );
}
