// src\lib\markdown\pipeline.ts

import { remark } from 'remark';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import remarkRehype from 'remark-rehype';
import rehypeStringify from 'rehype-stringify';
import rehypeSanitize from 'rehype-sanitize';
import rehypeRaw from 'rehype-raw';

import { rehypePipeline, type HeadingItem } from '@/configs/markdownConfig';
import { rehypeAllowIframes } from '@/lib/plugins/rehype-allow-iframe-origins';

/* =========================================================
  型別：帶 TOC 的結果
========================================================= */

export type MarkdownResult = {
  html: string;
  headings: HeadingItem[];
};

/* =========================================================
  小工具：安全讀取 vfile.data.headings（避免型別污染）
========================================================= */

const isRecord = (v: unknown): v is Record<string, unknown> =>
  typeof v === 'object' && v !== null;

const readHeadingsFromVFileData = (data: unknown): HeadingItem[] => {
  if (!isRecord(data)) return [];

  const raw = data.headings;
  if (!Array.isArray(raw)) return [];

  const out: HeadingItem[] = [];
  for (const item of raw) {
    if (!isRecord(item)) continue;

    const { id, text, level } = item;

    if (typeof id !== 'string') continue;
    if (typeof text !== 'string') continue;
    if (
      level !== 1 &&
      level !== 2 &&
      level !== 3 &&
      level !== 4 &&
      level !== 5 &&
      level !== 6
    )
      continue;

    out.push({ id, text, level });
  }

  return out;
};

/* =========================================================
  只允許的 iframe 網站（你自己加）
========================================================= */

const ALLOW_IFRAME_RULES = [
  /* =========================
    CodePen
    https://codepen.io/{user}/embed/{id}
  ========================= */
  /^https:\/\/codepen\.io\/[^/]+\/embed\/[^/?#]+/,

  /* =========================
    CodeSandbox
    https://codesandbox.io/embed/{id}
  ========================= */
  /^https:\/\/codesandbox\.io\/embed\/[^/?#]+/,

  /* =========================
    StackBlitz
    https://stackblitz.com/edit/{project}
    https://stackblitz.com/run/{project}
  ========================= */
  /^https:\/\/stackblitz\.com\/(edit|run)\/[^/?#]+/,

  /* =========================
    YouTube
    https://www.youtube.com/embed/{videoId}
  ========================= */
  /^https:\/\/www\.youtube\.com\/embed\/[a-zA-Z0-9_-]+/,
] as const;


/* =========================================================
  建立 remark/rehype processor（抽成一個函式避免重複）
========================================================= */

const createProcessor = () => {
  const processor = remark()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype, {
      allowDangerousHtml: true,
      clobber: [],
      clobberPrefix: '',
    })
    .use(rehypeRaw);

  for (const step of rehypePipeline) {
    switch (step.kind) {
      case 'plugin':
        processor.use(step.plugin);
        break;

      case 'plugin-with-options-pretty-code':
        processor.use(step.plugin, step.options);
        break;

      case 'plugin-with-options-collect-headings':
        processor.use(step.plugin, step.options);
        break;

      case 'sanitize':
        processor.use(rehypeSanitize, step.schema);
        break;
    }
  }

  processor.use(rehypeAllowIframes([...ALLOW_IFRAME_RULES]));

  processor.use(rehypeStringify, { allowDangerousHtml: true });
  return processor;
};

/* =========================================================
  ✅ 舊 API：維持回傳 string（不會讓你的頁面變 [object Object]）
========================================================= */

export async function markdownToHtml(markdown: string): Promise<string> {
  const processor = createProcessor();
  const file = await processor.process(markdown);
  return String(file);
}

/* =========================================================
  ✅ 新 API：需要 TOC 才用這個
========================================================= */

export async function markdownToHtmlWithHeadings(
  markdown: string
): Promise<MarkdownResult> {
  const processor = createProcessor();
  const file = await processor.process(markdown);

  return {
    html: String(file),
    headings: readHeadingsFromVFileData(file.data),
  };
}