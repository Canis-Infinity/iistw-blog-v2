// src\app\blog\page.tsx

import type { Metadata } from 'next';
import { getBlogPosts, type BlogPostProps } from '@/lib/getBlogPosts';
import BlogPageClient from '@/app/BlogPageClient';

export const metadata: Metadata = {
  title: 'Canis.dev',
};

export default async function Home() {
  let posts: BlogPostProps[];

  try {
    posts = await getBlogPosts();
  } catch (error) {
    console.error('Error in BlogPage (getBlogPosts):', error);
    return (
      <div className="py-10 text-center">
        An error occurred while loading the blog page. Please try again later.
      </div>
    );
  }

  return <BlogPageClient posts={posts} />;
}
