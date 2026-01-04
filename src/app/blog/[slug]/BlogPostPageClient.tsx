// src\app\blog\[slug]\BlogPostPageClient.tsx

'use client';

import Link from 'next/link';
import ErrorBoundary from '@/components/ErrorBoundary';
import BlogPost from '@/components/BlogPost/index';
import type { BlogPostProps } from '@/lib/getBlogPosts';
import { useCodeCopy } from '@/hooks/useCodeCopy';
import { useCodeCollapse } from '@/hooks/useCodeCollapse';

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
        <div className="container px-4 py-8 mx-auto text-center">
          <h1 className="mb-4 text-2xl font-bold">Error Rendering Blog Post</h1>
          <p>
            We&apos;re sorry, but an error occurred while trying to render this
            blog post.
          </p>
          <Link
            href="/blog"
            className="inline-block mt-4 text-primary hover:underline"
          >
            Return to Blog
          </Link>
        </div>
      }
    >
      <BlogPost post={post} relatedPosts={relatedPosts} />
    </ErrorBoundary>
  );
}
