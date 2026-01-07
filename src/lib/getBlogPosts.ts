// src\lib\getBlogPosts.ts

import matter from 'gray-matter';
import { markdownToHtmlWithHeadings } from './markdown';
import readingTime from 'reading-time';
import type { HeadingItem } from '@/configs/markdownConfig';

export type GitHubContentItem = {
  name: string;
  path: string;
  type: 'file' | 'dir' | 'symlink' | 'submodule';
};

const GITHUB_REPO = process.env.GITHUB_REPO || 'Canis-Infinity/blog-posts';
const GITHUB_API = `https://api.github.com/repos/${GITHUB_REPO}/contents`;
const GITHUB_RAW = `https://raw.githubusercontent.com/${GITHUB_REPO}/main`;

/** ✅ 列表用：不含 content、htmlContent、headings */
export interface BlogPostListItem {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  category: string;
  tags: string[];
  coverImage: string;
  author: string;
  authorImage: string;
  authorBio: string;
}

/** ✅ 內文用：比列表多 content、htmlContent、headings */
export interface BlogPostProps extends BlogPostListItem {
  content: string;
  htmlContent: string;
  headings: HeadingItem[];
  readingTime: string;
}

interface BlogFrontMatter {
  title?: string;
  date?: string | Date;
  excerpt?: string;
  category?: string;
  tags?: string[];
  coverImage?: string;
  author?: string;
  authorImage?: string;
  authorBio?: string;
}

function buildGitHubHeaders(): HeadersInit {
  const headers: HeadersInit = {
    Accept: 'application/vnd.github.v3+json',
    'User-Agent': 'NextJS-Blog',
  };

  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `token ${process.env.GITHUB_TOKEN}`;
  }

  return headers;
}

/** ✅ 你可以調整 revalidate 秒數：例如 10 分鐘=600、1 小時=3600 */
const REVALIDATE_SECONDS = 60 * 30;

async function fetchMarkdownFileList(headers: HeadersInit): Promise<GitHubContentItem[]> {
  const response = await fetch(GITHUB_API, {
    headers,
    next: { revalidate: REVALIDATE_SECONDS },
  });

  if (!response.ok) {
    throw new Error(
      `GitHub API responded with status ${response.status}: ${await response.text()}`
    );
  }

  const files = (await response.json()) as GitHubContentItem[];
  return files.filter(
    (file): file is GitHubContentItem & { type: 'file' } =>
      file.type === 'file' && file.name.endsWith('.md')
  );
}

function normalizeFrontMatter(data: BlogFrontMatter, fileName: string) {
  if (!data.title || !data.date) {
    console.warn(`Warning: Required fields missing in ${fileName}`);
    data.title = data.title || 'Untitled';
    data.date = data.date || new Date().toISOString();
  }

  return {
    title: data.title as string,
    dateISO: new Date(data.date).toISOString(),
    excerpt: (data.excerpt as string) || '',
    category: (data.category as string) || 'Uncategorized',
    tags: (data.tags as string[]) || [],
    coverImage: (data.coverImage as string) || '/images/default-cover.jpg',
    author: (data.author as string) || 'Anonymous',
    authorImage: (data.authorImage as string) || '/images/default-avatar.jpg',
    authorBio: (data.authorBio as string) || '',
  };
}

async function fetchMarkdownText(path: string, name: string, headers: HeadersInit) {
  const contentResponse = await fetch(`${GITHUB_RAW}/${path}`, {
    headers,
    next: { revalidate: REVALIDATE_SECONDS },
  });

  if (!contentResponse.ok) {
    throw new Error(`Failed to fetch content for ${name}: ${contentResponse.status}`);
  }

  return contentResponse.text();
}

type BuildMode = 'full' | 'list';

async function buildPostFromFile(
  file: GitHubContentItem,
  headers: HeadersInit,
  mode: BuildMode
): Promise<BlogPostProps | BlogPostListItem | null> {
  try {
    const raw = await fetchMarkdownText(file.path, file.name, headers);
    const { data, content: markdown } = matter(raw);
    const fm = normalizeFrontMatter(data, file.name);

    const base: BlogPostListItem = {
      slug: file.name.replace('.md', ''),
      title: fm.title,
      date: fm.dateISO,
      excerpt: fm.excerpt,
      category: fm.category,
      tags: fm.tags,
      coverImage: fm.coverImage,
      author: fm.author,
      authorImage: fm.authorImage,
      authorBio: fm.authorBio,
    };

    if (mode === 'list') return base;

    const { html, headings } = await markdownToHtmlWithHeadings(markdown);

    const full: BlogPostProps = {
      ...base,
      readingTime: `約 ${Math.ceil(readingTime(markdown).minutes)} 分鐘`,
      content: markdown,
      htmlContent: html,
      headings,
    };

    return full;
  } catch (error) {
    console.error(`Error processing file ${file.name}:`, error);
    return null;
  }
}

function sortByDateDesc<T extends { date: string }>(posts: T[]) {
  return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

/** ✅ 取得部落格文章內容（完整） */
export async function getBlogPost(): Promise<BlogPostProps[]> {
  try {
    const headers = buildGitHubHeaders();
    const mdFiles = await fetchMarkdownFileList(headers);

    const posts = await Promise.all(
      mdFiles.map((file) => buildPostFromFile(file, headers, 'full'))
    );

    const validPosts = posts.filter((p): p is BlogPostProps => p !== null);
    return sortByDateDesc(validPosts);
  } catch (error) {
    console.error('Error in getBlogPost:', error);
    throw error;
  }
}

/** ✅ 取得部落格文章列表（不含 content/htmlContent/headings） */
export async function getBlogPostList(): Promise<BlogPostListItem[]> {
  try {
    const headers = buildGitHubHeaders();
    const mdFiles = await fetchMarkdownFileList(headers);

    const posts = await Promise.all(
      mdFiles.map((file) => buildPostFromFile(file, headers, 'list'))
    );

    const validPosts = posts.filter((p): p is BlogPostListItem => p !== null);
    return sortByDateDesc(validPosts);
  } catch (error) {
    console.error('Error in getBlogPostList:', error);
    throw error;
  }
}

/* =========================================================
  ✅ 搜尋 index（給 cmdk 用）
========================================================= */

export type BlogPostSearchItem = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  tags: string[];
  date: string;

  searchableText: string;
};

function toSearchableText(p: BlogPostListItem): string {
  return [
    p.title,
    p.excerpt,
    p.category,
    ...(p.tags ?? []),
    p.slug,
  ]
    .join(' ')
    .toLowerCase();
}

/** ✅ 給 cmdk 用的搜尋 index（建議 Header server 先抓好傳入） */
export async function getBlogPostSearchIndex(): Promise<BlogPostSearchItem[]> {
  const list = await getBlogPostList();

  return list.map((p) => ({
    slug: p.slug,
    title: p.title,
    excerpt: p.excerpt,
    category: p.category,
    tags: p.tags ?? [],
    date: p.date,
    searchableText: toSearchableText(p),
  }));
}
