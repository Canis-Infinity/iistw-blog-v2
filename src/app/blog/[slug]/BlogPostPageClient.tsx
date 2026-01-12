// src\app\blog\[slug]\BlogPostPageClient.tsx

'use client';

import Link from 'next/link';
import ErrorBoundary from '@/components/ErrorBoundary';
import BlogPost from '@/components/BlogPost/index';
import type { BlogPostProps } from '@/lib/getBlogPosts';
import { useCodeCopy } from '@/hooks/useCodeCopy';
import { useCodeCollapse } from '@/hooks/useCodeCollapse';
import { RiErrorWarningLine, RiHomeLine } from 'react-icons/ri';

type Props = {
  post: BlogPostProps;
  relatedPosts: BlogPostProps[];
};

export default function BlogPostPageClient({ post, relatedPosts }: Props) {
  useCodeCopy('.prose');
  useCodeCollapse('.prose');

  return (
    <ErrorBoundary
      fallback={
        <div className="container grid gap-4 px-4 py-8 mx-auto text-center place-items-center">
          <RiErrorWarningLine className="text-4xl" />
          <h1 className="text-2xl font-bold">這篇文章沒能順利顯示</h1>
          <p>不是你的問題，是我的程式剛剛想不開。我會把它救回來。</p>
          <Link
            href="/"
            className="flex items-center gap-2 px-6 py-2 mt-4 text-white no-underline rounded-full bg-primary hover:bg-primary/90"
          >
            <RiHomeLine />
            回到部落格列表
          </Link>
        </div>
      }
    >
      <BlogPost post={post} relatedPosts={relatedPosts} />
    </ErrorBoundary>
  );
}
