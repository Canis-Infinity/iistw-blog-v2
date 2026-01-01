// src\components\BlogPost.tsx

'use client';

import React, { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import mediumZoom from 'medium-zoom';
import { formatDate } from '@/utils/dateFormatter';
import { BlogPostProps } from '@/lib/getBlogPosts';
import {
  RiGithubFill,
  RiTwitterXFill,
  RiLinkedinBoxFill,
} from 'react-icons/ri';
import RelatedPosts from './RelatedPosts';
import ErrorBoundary from './ErrorBoundary';
import SocialShare from './SocialShare';
import ClientSideImage from './ClientSideImage';
import Comment from './Comment';

const BlogPost: React.FC<{
  post: BlogPostProps;
  relatedPosts: BlogPostProps[];
}> = ({ post, relatedPosts }) => {
  const pathname = usePathname();

  useEffect(() => {
    const selector = '.prose img.zoomable';

    const zoom = mediumZoom(selector, {
      margin: 24,
      background: 'rgba(0, 0, 0, 0.8)',
    });

    return () => {
      zoom.detach();
    };
  }, [pathname]);

  if (!post) {
    return (
      <div className="container px-4 py-8 mx-auto text-center">
        Error: Post data is missing
      </div>
    );
  }

  const renderHTMLContent = () => {
    if (!post.htmlContent) {
      return <div className="text-red-500">Error: HTML content is missing</div>;
    }

    return (
      <div
        className="prose lg:prose-xl"
        dangerouslySetInnerHTML={{ __html: post.htmlContent }}
      />
    );
  };

  return (
    <div className="font-sans leading-normal tracking-normal bg-gray-100">
      <div className="relative w-full h-64 pt-16 md:h-96">
        {post.coverImage ? (
          <ClientSideImage
            src={post.coverImage}
            alt={`Cover image for ${post.title}`}
            fill
            sizes="100vw"
            style={{ objectFit: 'cover' }}
            className="rounded-b-lg shadow-lg"
          />
        ) : (
          <div className="flex items-center justify-center w-full h-full bg-gray-300">
            <span className="text-gray-600">No cover image available</span>
          </div>
        )}
      </div>

      <div className="container max-w-4xl px-4 py-8 mx-auto">
        <ErrorBoundary fallback={<div>Error loading post meta</div>}>
          <div className="flex flex-col mb-8 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center mb-4 space-x-4 md:mb-0">
              {post.authorImage ? (
                <ClientSideImage
                  src={post.authorImage}
                  alt={`Profile picture of ${post.author}`}
                  width={64}
                  height={64}
                  className="mr-4 rounded-full"
                />
              ) : (
                <div className="flex items-center justify-center w-12 h-12 bg-gray-300 rounded-full">
                  <span className="text-gray-600">?</span>
                </div>
              )}
              <div>
                {post.author && (
                  <p className="font-semibold text-gray-800">{post.author}</p>
                )}
                {post.date && (
                  <p className="text-sm text-gray-600">
                    {formatDate(post.date)}
                  </p>
                )}
              </div>
            </div>
            {post.readingTime && (
              <p className="text-sm text-gray-600">{post.readingTime}</p>
            )}
          </div>
        </ErrorBoundary>

        <ErrorBoundary fallback={<div>Error loading post content</div>}>
          {renderHTMLContent()}
        </ErrorBoundary>

        <ErrorBoundary fallback={<div>Error loading tags</div>}>
          {post.tags && post.tags.length > 0 && (
            <div className="mt-8">
              <h3 className="mb-2 text-xl font-semibold">Tags:</h3>
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 text-sm text-gray-700 bg-gray-200 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}
        </ErrorBoundary>

        <ErrorBoundary fallback={<div>Error loading social share</div>}>
          <SocialShare title={post.title || 'Untitled Post'} />
        </ErrorBoundary>

        <ErrorBoundary fallback={<div>Error loading author bio</div>}>
          {post.author && (
            <div className="p-6 mt-12 bg-white rounded-lg shadow-md">
              <div className="flex items-center mb-4">
                {post.authorImage ? (
                  <ClientSideImage
                    src={post.authorImage}
                    alt={post.author}
                    width={64}
                    height={64}
                    className="mr-4 rounded-full"
                  />
                ) : (
                  <div className="flex items-center justify-center w-16 h-16 mr-4 bg-gray-300 rounded-full">
                    <span className="text-gray-600">?</span>
                  </div>
                )}
                <div>
                  <h3 className="text-xl font-semibold">{post.author}</h3>
                  {post.authorBio && (
                    <p className="text-gray-600">{post.authorBio}</p>
                  )}
                </div>
              </div>
            </div>
          )}
        </ErrorBoundary>

        <ErrorBoundary fallback={<div>Error loading related posts</div>}>
          {relatedPosts && relatedPosts.length > 0 && (
            <RelatedPosts posts={relatedPosts} />
          )}
        </ErrorBoundary>
      </div>

      <Comment />

      <footer className="py-12 mt-16 text-white bg-gray-800">
        <div className="container px-4 mx-auto text-center">
          <p className="text-gray-400">
            Built with NextJS GitHub Markdown Blog
          </p>
          <div className="flex justify-center mt-4 space-x-4">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white"
            >
              <RiGithubFill size={24} />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white"
            >
              <RiTwitterXFill size={24} />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white"
            >
              <RiLinkedinBoxFill size={24} />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default BlogPost;
