// src\lib\getBlogPosts.ts

import matter from 'gray-matter';
import { markdownToHtml } from './markdown';
import readingTime from 'reading-time';

export interface BlogPostProps {
  slug: string;
  title: string;
  date: string;
  content: string;
  htmlContent: string;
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

const testMD = `
# Introducing Our New Next.js Blogging System with Tailwind CSS

## A Sleek and Efficient Way to Share Your Thoughts

Hello, fellow developers and tech enthusiasts! Today, I'm excited to introduce our brand new blogging system built with Next.js and styled with Tailwind CSS. This powerful combination allows for a fast, responsive, and visually appealing blog that's easy to maintain and expand.

### Key Features

1. **GitHub-Powered Content**: All our blog posts are stored as Markdown files in a public GitHub repository. This means version control and collaboration are built right in!

2. **Rich Markdown Support**: We support GitHub Flavored Markdown, allowing for a wide range of formatting options. Let's test some of them:

   - *Italic* and **bold** text
   - [Links to external sites](https://nextjs.org)
\`\`\`javascript title="test.js" {3-6,15}
async function initPage() {
  // Theme
  const prefersTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  const currentTheme = localStorage.getItem('iistw-resume-theme') || prefersTheme;
  document.documentElement.setAttribute('data-theme', currentTheme);
  themeBtn.removeAttribute('disabled');

  await fetchCollections();

  wrapper.classList.add('hidden');

  // Language
  const currentLang = localStorage.getItem('iistw-resume-lang') || 'zh-Hant-TW';
  document.documentElement.setAttribute('lang', currentLang);
  changeLang(currentLang);

  wrapper.classList.remove('hidden');
}
\`\`\`
`.trim();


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

          // console.log(testMD);
          // const htmlContent = await markdownToHtml(testMD);
          const htmlContent = await markdownToHtml(markdown);

          const post: BlogPostProps = {
            slug: file.name.replace('.md', ''),
            title: data.title,
            date: new Date(data.date).toISOString(),
            content: markdown,
            htmlContent,
            excerpt: data.excerpt || '',
            category: data.category || 'Uncategorized',
            tags: data.tags || [],
            coverImage: data.coverImage || '/images/default-cover.jpg',
            author: data.author || 'Anonymous',
            authorImage: data.authorImage || '/images/default-avatar.jpg',
            authorBio: data.authorBio || '',
            readingTime: readingTime(markdown).text,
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
