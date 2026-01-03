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
      <div className="container px-4 py-10 mx-auto text-center text-muted-foreground">
        發生錯誤：文章資料不見了（不是你眼花）
      </div>
    );
  }

  const renderHTMLContent = () => {
    if (!post.htmlContent) {
      return (
        <div className="p-4 border rounded-lg border-border bg-card text-card-foreground">
          <p className="font-semibold">發生錯誤：HTML 內容遺失</p>
          <p className="mt-1 text-sm text-muted-foreground">
            可能是文章編譯或讀取流程出問題。
          </p>
        </div>
      );
    }

    return (
      <div
        className="prose lg:prose-xl"
        dangerouslySetInnerHTML={{ __html: post.htmlContent }}
      />
    );
  };

  return (
    <div className="min-h-screen font-sans leading-normal tracking-normal bg-background text-foreground">
      {/* ===== Cover ===== */}
      <div className="relative w-full h-64 pt-16 md:h-96">
        {post.coverImage ? (
          <ClientSideImage
            src={post.coverImage}
            alt={`Cover image for ${post.title}`}
            fill
            sizes="100vw"
            style={{ objectFit: 'cover' }}
            className="rounded-b-lg shadow-sm"
          />
        ) : (
          <div className="flex items-center justify-center w-full h-full bg-muted">
            <span className="text-muted-foreground">沒有封面圖</span>
          </div>
        )}
      </div>

      {/* ===== Content ===== */}
      <div className="container max-w-4xl px-4 py-8 mx-auto">
        <ErrorBoundary
          fallback={
            <div className="p-4 mb-8 text-sm border rounded-lg border-border bg-card text-muted-foreground">
              文章資訊載入失敗
            </div>
          }
        >
          <div className="flex flex-col gap-4 mb-8 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-4">
              {post.authorImage ? (
                <ClientSideImage
                  src={post.authorImage}
                  alt={`Profile picture of ${post.author}`}
                  width={64}
                  height={64}
                  className="border rounded-full border-border"
                />
              ) : (
                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-muted text-muted-foreground">
                  ?
                </div>
              )}

              <div>
                {post.author && (
                  <p className="font-semibold text-foreground">{post.author}</p>
                )}
                {post.date && (
                  <p className="text-sm text-muted-foreground">
                    {formatDate(post.date)}
                  </p>
                )}
              </div>
            </div>

            {post.readingTime && (
              <p className="text-sm text-muted-foreground">{post.readingTime}</p>
            )}
          </div>
        </ErrorBoundary>

        <ErrorBoundary
          fallback={
            <div className="p-4 text-sm border rounded-lg border-border bg-card text-muted-foreground">
              文章內容載入失敗
            </div>
          }
        >
          {renderHTMLContent()}
        </ErrorBoundary>

        <ErrorBoundary
          fallback={
            <div className="p-4 mt-8 text-sm border rounded-lg border-border bg-card text-muted-foreground">
              標籤載入失敗
            </div>
          }
        >
          {post.tags && post.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-8">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 text-sm border rounded-full border-border bg-muted text-foreground/90"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </ErrorBoundary>

        <ErrorBoundary
          fallback={
            <div className="p-4 mt-8 text-sm border rounded-lg border-border bg-card text-muted-foreground">
              分享工具載入失敗
            </div>
          }
        >
          <SocialShare title={post.title || 'Untitled Post'} />
        </ErrorBoundary>

        <ErrorBoundary
          fallback={
            <div className="p-4 mt-12 text-sm border rounded-lg border-border bg-card text-muted-foreground">
              作者資訊載入失敗
            </div>
          }
        >
          {post.author && (
            <div className="p-6 mt-12 border shadow-sm rounded-xl border-border bg-card text-card-foreground">
              <div className="flex items-center gap-4 mb-4">
                {post.authorImage ? (
                  <ClientSideImage
                    src={post.authorImage}
                    alt={post.author}
                    width={64}
                    height={64}
                    className="border rounded-full border-border"
                  />
                ) : (
                  <div className="flex items-center justify-center w-16 h-16 rounded-full bg-muted text-muted-foreground">
                    ?
                  </div>
                )}

                <div>
                  <h3 className="text-xl font-semibold text-foreground">
                    {post.author}
                  </h3>
                  {post.authorBio && (
                    <p className="text-muted-foreground">{post.authorBio}</p>
                  )}
                </div>
              </div>
            </div>
          )}
        </ErrorBoundary>

        <ErrorBoundary
          fallback={
            <div className="p-4 mt-10 text-sm border rounded-lg border-border bg-card text-muted-foreground">
              相關文章載入失敗
            </div>
          }
        >
          {relatedPosts && relatedPosts.length > 0 && (
            <RelatedPosts posts={relatedPosts} />
          )}
        </ErrorBoundary>
      </div>

      <Comment />
    </div>
  );
};

export default BlogPost;
