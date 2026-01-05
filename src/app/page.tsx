// src\app\blog\page.tsx

import type { Metadata } from 'next';
import { getBlogPostList, type BlogPostListItem } from '@/lib/getBlogPosts';
import BlogPageClient from '@/app/BlogPageClient';

export const metadata: Metadata = {
  title: 'Canis.dev',
};

export default async function Home() {
  let posts: BlogPostListItem[];

  try {
    posts = await getBlogPostList();
  } catch (error) {
    console.error('Error in BlogPage (getBlogPost):', error);
    return (
      <div className="py-10 text-center">
        An error occurred while loading the blog page. Please try again later.
      </div>
    );
  }

  return <BlogPageClient posts={posts} />;
}
