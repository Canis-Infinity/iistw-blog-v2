// src\app\blog\page.tsx

import type { Metadata } from 'next';
import { getBlogPosts, type BlogPostProps } from '@/lib/getBlogPosts';
import BlogPageClient from './BlogPageClient';

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Read our latest blog posts',
};

export default async function BlogPage() {
  let posts: BlogPostProps[];

  try {
    posts = await getBlogPosts();
  } catch (error) {
    console.error('Error in BlogPage (getBlogPosts):', error);
    return (
      <div className="text-center py-10">
        An error occurred while loading the blog page. Please try again later.
      </div>
    );
  }

  // ✅ JSX 不在 try/catch 裡，ESLint 不會再靠北
  return <BlogPageClient posts={posts} />;
}
