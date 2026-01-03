// src\configs\markdownConfig.ts

import type { Plugin } from 'unified';
import type { Root } from 'hast';
import type { Schema } from 'hast-util-sanitize';

import rehypeFigure from 'rehype-figure';
import rehypeSlug from 'rehype-slug';
import rehypePrettyCode, {
  type Options as PrettyCodeOptions,
} from 'rehype-pretty-code';

import { rehypeForceLineNumbers } from '@/lib/plugins/rehype-force-line-numbers';
import { rehypeCodeWrap } from '@/lib/plugins/rehype-code-wrap';
import { rehypeCodeWrapInheritPreBg } from '@/lib/plugins/rehype-code-wrap-inherit-pre-bg';
import { rehypeCodeCollapse } from '@/lib/plugins/rehype-code-collapse';
import { rehypeMediumZoom } from '@/lib/plugins/rehype-medium-zoom';

import {
  rehypeCollectHeadings,
  type RehypeCollectHeadingsOptions,
  type HeadingItem,
  type HeadingLevel,
} from '@/lib/plugins/rehype-collect-headings';

import { sanitizeSchema } from '@/lib/markdown/sanitize-schema';

/* =========================================================
  Re-export types (給外部用)
========================================================= */

export type { HeadingItem, HeadingLevel };

/* =========================================================
  步驟類型（不使用 any，所有 options 都是強型別）
========================================================= */

type RehypePluginNoOptions = Plugin<[], Root>;
type RehypePluginPrettyCode = Plugin<[PrettyCodeOptions?], Root>;
type RehypePluginCollectHeadings = Plugin<
  [RehypeCollectHeadingsOptions?],
  Root
>;

export type RehypeStep =
  | { kind: 'plugin'; plugin: RehypePluginNoOptions }
  | { kind: 'sanitize'; schema: Schema }
  | {
      kind: 'plugin-with-options-pretty-code';
      plugin: RehypePluginPrettyCode;
      options: PrettyCodeOptions;
    }
  | {
      kind: 'plugin-with-options-collect-headings';
      plugin: RehypePluginCollectHeadings;
      options: RehypeCollectHeadingsOptions;
    };

/* =========================================================
  pretty-code 設定選項
========================================================= */

export const prettyCodeOptions: PrettyCodeOptions = {
  theme: 'one-dark-pro',
  keepBackground: true,
};

/* =========================================================
  collect-headings 設定選項
  - 你可以在別處覆寫這個 options（levels 想收哪些自己決定）
========================================================= */

export const collectHeadingsOptions: RehypeCollectHeadingsOptions = {
  // 預設只收 h2/h3（最常見），你想全收就改成 [1,2,3,4,5,6]
  levels: [2, 3],
  allowMissingId: false,
};

/* =========================================================
  rehype 處理流程順序（非常重要）
========================================================= */

export const rehypePipeline: readonly RehypeStep[] = [
  { kind: 'plugin', plugin: rehypeFigure },

  // 先補標題 id（錨點用）
  { kind: 'plugin', plugin: rehypeSlug },

  // 再收集 headings（依 options 決定收哪些 h1~h6）
  {
    kind: 'plugin-with-options-collect-headings',
    plugin: rehypeCollectHeadings,
    options: collectHeadingsOptions,
  },

  // pretty-code & 你的 code pipeline
  {
    kind: 'plugin-with-options-pretty-code',
    plugin: rehypePrettyCode,
    options: prettyCodeOptions,
  },

  { kind: 'plugin', plugin: rehypeForceLineNumbers },
  { kind: 'plugin', plugin: rehypeCodeWrap },
  { kind: 'plugin', plugin: rehypeCodeWrapInheritPreBg },
  { kind: 'plugin', plugin: rehypeCodeCollapse },

  { kind: 'plugin', plugin: rehypeMediumZoom },

  // 最後 sanitize
  { kind: 'sanitize', schema: sanitizeSchema },
] as const;
