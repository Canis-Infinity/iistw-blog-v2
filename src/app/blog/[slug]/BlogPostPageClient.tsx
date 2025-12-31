// src\app\blog\[slug]\BlogPostPageClient.tsx

'use client';

import Link from 'next/link';
import ErrorBoundary from '@/components/ErrorBoundary';
import BlogPost from '@/components/BlogPost';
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
        <div className="container mx-auto px-4 py-8 text-center">
          <h1 className="text-2xl font-bold mb-4">Error Rendering Blog Post</h1>
          <p>
            We&apos;re sorry, but an error occurred while trying to render this
            blog post.
          </p>
          <Link
            href="/blog"
            className="text-blue-500 hover:underline mt-4 inline-block"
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
