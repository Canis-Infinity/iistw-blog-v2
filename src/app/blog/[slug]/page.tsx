// src\app\blog\[slug]\page.tsx

import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getBlogPosts, type BlogPostProps } from '@/lib/getBlogPosts';
import BlogPostPageClient from './BlogPostPageClient';

type ParamsPromise = Promise<{ slug: string }>;

export async function generateStaticParams() {
  try {
    const posts = await getBlogPosts();
    return posts.map((post) => ({ slug: post.slug }));
  } catch (error) {
    console.error('Error generating static params:', error);
    return [];
  }
}

export async function generateMetadata({
  params,
}: {
  params: ParamsPromise;
}): Promise<Metadata> {
  try {
    const { slug } = await params;

    const posts = await getBlogPosts();
    const post = posts.find((p) => p.slug === slug);

    if (!post) {
      return { title: 'Post Not Found' };
    }

    return {
      title: post.title,
      description: post.excerpt,
      openGraph: {
        title: post.title,
        description: post.excerpt,
        images: post.coverImage ? [{ url: post.coverImage }] : undefined,
      },
      twitter: {
        card: 'summary_large_image',
        title: post.title,
        description: post.excerpt,
        images: post.coverImage ? [post.coverImage] : undefined,
      },
    };
  } catch (error) {
    console.error('Error generating metadata:', error);
    return {
      title: 'Error',
      description: 'An error occurred while generating metadata',
    };
  }
}

const getRelatedPosts = (
  currentPost: BlogPostProps,
  allPosts: BlogPostProps[],
  limit = 3
): BlogPostProps[] => {
  return allPosts
    .filter((p) => p.slug !== currentPost.slug)
    .sort((a, b) => {
      const aCommonTags =
        a.tags?.filter((tag) => currentPost.tags?.includes(tag)).length ?? 0;
      const bCommonTags =
        b.tags?.filter((tag) => currentPost.tags?.includes(tag)).length ?? 0;
      return bCommonTags - aCommonTags;
    })
    .slice(0, limit);
};

export default async function BlogPostPage({
  params,
}: {
  params: ParamsPromise;
}) {
  const { slug } = await params;

  // ✅ try/catch 只包「抓資料」，不要把 JSX 放裡面
  let posts: BlogPostProps[];

  try {
    posts = await getBlogPosts();
  } catch (error) {
    console.error('Error in BlogPostPage (getBlogPosts):', error);
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-2xl font-bold mb-4">Error Loading Blog Post</h1>
        <p>
          We&apos;re sorry, but an error occurred while trying to load this blog
          post.
        </p>
        <p className="text-sm text-gray-600 mt-2">
          Error details:{' '}
          {error instanceof Error ? error.message : String(error)}
        </p>
        <Link
          href="/blog"
          className="text-blue-500 hover:underline mt-4 inline-block"
        >
          Return to Blog
        </Link>
      </div>
    );
  }

  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();

  const relatedPosts = getRelatedPosts(post, posts);

  // ✅ ErrorBoundary 在 Client Component 裡處理 render error
  return <BlogPostPageClient post={post} relatedPosts={relatedPosts} />;
}
