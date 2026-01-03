// src\lib\getBlogPosts.ts

import matter from 'gray-matter';
import { markdownToHtmlWithHeadings } from './markdown';
import readingTime from 'reading-time';
import type { HeadingItem } from '@/configs/markdownConfig';

export interface BlogPostProps {
  slug: string;
  title: string;
  date: string;
  content: string;
  htmlContent: string;
  headings: HeadingItem[];
  excerpt: string;
  category: string;
  tags: string[];
  coverImage: string;
  author: string;
  authorImage: string;
  authorBio: string;
  readingTime: string;
}

export type GitHubContentItem = {
  name: string;
  path: string;
  type: 'file' | 'dir' | 'symlink' | 'submodule';
};

const GITHUB_REPO = process.env.GITHUB_REPO || 'Canis-Infinity/blog-posts';
const GITHUB_API = `https://api.github.com/repos/${GITHUB_REPO}/contents`;
const GITHUB_RAW = `https://raw.githubusercontent.com/${GITHUB_REPO}/main`;

export async function getBlogPosts(): Promise<BlogPostProps[]> {
  console.log('Fetching blog posts from GitHub...');

  try {
    const headers: HeadersInit = {
      Accept: 'application/vnd.github.v3+json',
      'User-Agent': 'NextJS-Blog',
      'Cache-Control': 'no-cache',
      'If-None-Match': '',
    };

    if (process.env.GITHUB_TOKEN) {
      headers.Authorization = `token ${process.env.GITHUB_TOKEN}`;
    }

    const response = await fetch(GITHUB_API, { headers });

    if (!response.ok) {
      throw new Error(
        `GitHub API responded with status ${
          response.status
        }: ${await response.text()}`
      );
    }

    const files = (await response.json()) as GitHubContentItem[];
    const mdFiles = files.filter(
      (file): file is GitHubContentItem & { type: 'file' } =>
        file.type === 'file' && file.name.endsWith('.md')
    );

    console.log(`Found ${mdFiles.length} Markdown files`);

    const posts = await Promise.all(
      mdFiles.map(async (file) => {
        try {
          const contentResponse = await fetch(`${GITHUB_RAW}/${file.path}`, {
            headers,
          });

          if (!contentResponse.ok) {
            throw new Error(
              `Failed to fetch content for ${file.name}: ${contentResponse.status}`
            );
          }

          const content = await contentResponse.text();
          const { data, content: markdown } = matter(content);

          if (!data.title || !data.date) {
            console.warn(`Warning: Required fields missing in ${file.name}`);
            data.title = data.title || 'Untitled';
            data.date = data.date || new Date().toISOString();
          }

          /**
           * ✅ 同時產生 HTML + headings（側邊 TOC 用）
           * - 舊的 markdownToHtml 仍保留（別的地方如果還用得到）
           */
          const { html, headings } = await markdownToHtmlWithHeadings(markdown);

          const post: BlogPostProps = {
            slug: file.name.replace('.md', ''),
            title: data.title,
            date: new Date(data.date).toISOString(),
            content: markdown,
            htmlContent: html,
            headings,
            excerpt: data.excerpt || '',
            category: data.category || 'Uncategorized',
            tags: data.tags || [],
            coverImage: data.coverImage || '/images/default-cover.jpg',
            author: data.author || 'Anonymous',
            authorImage: data.authorImage || '/images/default-avatar.jpg',
            authorBio: data.authorBio || '',
            readingTime: `約 ${Math.ceil(readingTime(markdown).minutes)} 分鐘`,
          };

          return post;
        } catch (error) {
          console.error(`Error processing file ${file.name}:`, error);
          return null;
        }
      })
    );

    const validPosts = posts.filter(
      (post): post is BlogPostProps => post !== null
    );

    const sortedPosts = validPosts.sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );

    return sortedPosts;
  } catch (error) {
    console.error('Error in getBlogPosts:', error);
    throw error;
  }
}
