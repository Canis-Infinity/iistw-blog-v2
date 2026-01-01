// src/configs/markdownConfig.ts

import type { Plugin } from 'unified';
import type { Root } from 'hast';
import type { Schema } from 'hast-util-sanitize';

import rehypeFigure from 'rehype-figure';
import rehypePrettyCode, {
  type Options as PrettyCodeOptions,
} from 'rehype-pretty-code';

import { rehypeForceLineNumbers } from '@/lib/plugins/rehype-force-line-numbers';
import { rehypeCodeWrap } from '@/lib/plugins/rehype-code-wrap';
import { rehypeCodeWrapInheritPreBg } from '@/lib/plugins/rehype-code-wrap-inherit-pre-bg';
import { rehypeCodeCollapse } from '@/lib/plugins/rehype-code-collapse';
import { rehypeMediumZoom } from '@/lib/plugins/rehype-medium-zoom';
import { sanitizeSchema } from '@/lib/markdown/sanitize-schema';

/* ---------------------------------------------------------
 * Step types (no any, options are strongly typed)
 * --------------------------------------------------------- */

export type RehypeStep =
  | { kind: 'plugin'; plugin: Plugin<[], Root> }
  | { kind: 'sanitize'; schema: Schema }
  | RehypeStepWithOptions<PrettyCodeOptions>; // 目前只有 pretty-code 需要 options

export type RehypeStepWithOptions<TOptions> = {
  kind: 'plugin-with-options';
  plugin: Plugin<[TOptions?], Root>;
  options: TOptions;
};

/* ---------------------------------------------------------
 * pretty-code options
 * --------------------------------------------------------- */

export const prettyCodeOptions: PrettyCodeOptions = {
  theme: 'one-dark-pro',
  keepBackground: true,
};

/* ---------------------------------------------------------
 * rehype pipeline order (VERY IMPORTANT)
 * --------------------------------------------------------- */

export const rehypePipeline: readonly RehypeStep[] = [
  { kind: 'plugin', plugin: rehypeFigure },

  {
    kind: 'plugin-with-options',
    plugin: rehypePrettyCode,
    options: prettyCodeOptions,
  },

  { kind: 'plugin', plugin: rehypeForceLineNumbers },
  { kind: 'plugin', plugin: rehypeCodeWrap },
  { kind: 'plugin', plugin: rehypeCodeWrapInheritPreBg },
  { kind: 'plugin', plugin: rehypeCodeCollapse },

  // MUST be before sanitize
  { kind: 'plugin', plugin: rehypeMediumZoom },

  { kind: 'sanitize', schema: sanitizeSchema },
] as const;
