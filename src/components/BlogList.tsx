// src\components\BlogList.tsx

'use client';

import React from 'react';
import Link from 'next/link';
import ClientSideImage from './ClientSideImage';
import { BlogPostProps } from '@/lib/getBlogPosts';
import ErrorBoundary from '@/components/ErrorBoundary';

const BlogList: React.FC<{ posts: BlogPostProps[] }> = ({ posts }) => {
  return (
    <ErrorBoundary fallback={<div>Error loading blog posts</div>}>
      <div className="w-full text-xl leading-normal text-gray-800 rounded-t bg-linear-to-b from-gray-100 to-white md:text-2xl ">
        {posts.length === 0 ? (
          <div className="py-10 text-center">No posts found</div>
        ) : (
          posts.map((post, index) => (
            <React.Fragment key={post.slug}>
              {index === 0 ? (
                <FeaturedPost post={post} />
              ) : (
                <RegularPost post={post} />
              )}
            </React.Fragment>
          ))
        )}
      </div>
    </ErrorBoundary>
  );
};

const FeaturedPost: React.FC<{ post: BlogPostProps }> = ({ post }) => (
  <ErrorBoundary fallback={<div>Error loading featured post</div>}>
    <div className="flex flex-col h-full mb-8 overflow-hidden bg-white rounded-lg shadow-lg md:flex-row">
      <Link
        href={`/blog/${post.slug}`}
        className="flex flex-wrap w-full no-underline hover:no-underline"
      >
        <div className="w-full rounded-t md:w-2/3 md:rounded-l md:rounded-t-none">
          <ClientSideImage
            src={post.coverImage}
            alt={`Cover image for ${post.title}`}
            width={800}
            height={600}
            className="object-cover w-full h-64 shadow md:h-full"
          />
        </div>
        <div className="flex flex-col w-full md:w-1/3 grow shrink">
          <div className="flex-1 overflow-hidden bg-white">
            <p className="w-full px-6 pt-6 text-xs text-gray-600 md:text-sm">
              {post.category.toUpperCase()}
            </p>
            <div className="w-full px-6 my-2 text-xl font-bold text-gray-900">
              {post.title}
            </div>
            <p className="px-6 mb-5 font-serif text-base text-gray-800">
              {post.excerpt}
            </p>
          </div>
          <div className="flex-none p-6 mt-auto bg-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <ClientSideImage
                  className="w-8 h-8 mr-4 rounded-full avatar"
                  data-tippy-content={post.author}
                  src={post.authorImage}
                  alt="Avatar of Author"
                  width={32}
                  height={32}
                />
                <p className="text-xs text-gray-600 md:text-sm">
                  {post.author}
                </p>
              </div>
              <p className="text-xs text-gray-600 md:text-sm">
                {post.readingTime}
              </p>
            </div>
          </div>
        </div>
      </Link>
    </div>
  </ErrorBoundary>
);

const RegularPost: React.FC<{ post: BlogPostProps }> = ({ post }) => (
  <ErrorBoundary fallback={<div>Error loading post</div>}>
    <div className="flex flex-col w-full p-6 md:w-1/3 grow shrink">
      <div className="flex-1 overflow-hidden bg-white rounded-t rounded-b-none shadow-lg">
        <Link
          href={`/blog/${post.slug}`}
          className="flex flex-wrap no-underline hover:no-underline"
        >
          <ClientSideImage
            src={post.coverImage}
            alt={`Cover image for ${post.title}`}
            width={800}
            height={600}
            className="object-cover w-full h-64 rounded-t"
          />
          <div className="w-full p-6">
            <p className="text-xs text-gray-600 md:text-sm">
              {post.category.toUpperCase()}
            </p>
            <div className="w-full my-2 text-xl font-bold text-gray-900">
              {post.title}
            </div>
            <p className="mb-5 font-serif text-base text-gray-800">
              {post.excerpt}
            </p>
          </div>
        </Link>
      </div>
      <div className="flex-none p-6 mt-auto overflow-hidden bg-white rounded-t-none rounded-b shadow-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <ClientSideImage
              className="w-8 h-8 mr-4 rounded-full avatar"
              data-tippy-content={post.author}
              src={post.authorImage}
              alt="Avatar of Author"
              width={32}
              height={32}
            />
            <p className="text-xs text-gray-600 md:text-sm">{post.author}</p>
          </div>
          <p className="text-xs text-gray-600 md:text-sm">{post.readingTime}</p>
        </div>
      </div>
    </div>
  </ErrorBoundary>
);

export default BlogList;
