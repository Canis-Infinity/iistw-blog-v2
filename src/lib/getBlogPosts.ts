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
  readingTime: string;
}

/** ✅ 內文用：比列表多 content、htmlContent、headings */
export interface BlogPostProps extends BlogPostListItem {
  content: string;
  htmlContent: string;
  headings: HeadingItem[];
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
    'Cache-Control': 'no-cache',
    'If-None-Match': '',
  };

  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `token ${process.env.GITHUB_TOKEN}`;
  }

  return headers;
}

async function fetchMarkdownFileList(headers: HeadersInit): Promise<GitHubContentItem[]> {
  const response = await fetch(GITHUB_API, { headers });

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
  const contentResponse = await fetch(`${GITHUB_RAW}/${path}`, { headers });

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
      readingTime: `約 ${Math.ceil(readingTime(markdown).minutes)} 分鐘`,
    };

    if (mode === 'list') return base;

    const { html, headings } = await markdownToHtmlWithHeadings(markdown);

    const full: BlogPostProps = {
      ...base,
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
export async function getBlogPosts(): Promise<BlogPostProps[]> {
  console.log('Fetching full blog posts from GitHub...');

  try {
    const headers = buildGitHubHeaders();
    const mdFiles = await fetchMarkdownFileList(headers);

    console.log(`Found ${mdFiles.length} Markdown files`);

    const posts = await Promise.all(
      mdFiles.map((file) => buildPostFromFile(file, headers, 'full'))
    );

    const validPosts = posts.filter((p): p is BlogPostProps => p !== null) as BlogPostProps[];
    return sortByDateDesc(validPosts);
  } catch (error) {
    console.error('Error in getBlogPosts:', error);
    throw error;
  }
}

/** ✅ 取得部落格文章列表（不含 content/htmlContent/headings） */
export async function getBlogPostsList(): Promise<BlogPostListItem[]> {
  console.log('Fetching blog posts list from GitHub...');

  try {
    const headers = buildGitHubHeaders();
    const mdFiles = await fetchMarkdownFileList(headers);

    console.log(`Found ${mdFiles.length} Markdown files`);

    const posts = await Promise.all(
      mdFiles.map((file) => buildPostFromFile(file, headers, 'list'))
    );

    const validPosts = posts.filter(
      (p): p is BlogPostListItem => p !== null
    ) as BlogPostListItem[];

    return sortByDateDesc(validPosts);
  } catch (error) {
    console.error('Error in getBlogPostsList:', error);
    throw error;
  }
}
