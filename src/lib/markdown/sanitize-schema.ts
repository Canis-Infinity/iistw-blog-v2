// src\lib\markdown\sanitize-schema.ts

import { defaultSchema } from 'rehype-sanitize';
import type { Schema } from 'hast-util-sanitize';

export const sanitizeSchema: Schema = {
  ...defaultSchema,
  clobber: [],
  clobberPrefix: '',
  tagNames: Array.from(
    new Set([
      ...(defaultSchema.tagNames ?? []),
      'span',
      'div',
      'button',
      'figure',
      'figcaption',
      'details',
      'summary',
    ])
  ),
  attributes: {
    ...defaultSchema.attributes,

    details: [
      ...(defaultSchema.attributes?.details ?? []),
      'className',
      'style',
      'open',
      'data-*',
    ],
    summary: [
      ...(defaultSchema.attributes?.summary ?? []),
      'className',
      'style',
      'data-*',
      'aria-label',
    ],

    figure: [
      ...(defaultSchema.attributes?.figure ?? []),
      'className',
      'data-rehype-pretty-code-figure',
      'data-*',
    ],
    figcaption: [
      ...(defaultSchema.attributes?.figcaption ?? []),
      'className',
      'data-rehype-pretty-code-title',
      'data-*',
    ],

    pre: [
      ...(defaultSchema.attributes?.pre ?? []),
      'className',
      'style',
      'tabIndex',
      'data-language',
      'data-theme',
      'data-*',
    ],
    code: [
      ...(defaultSchema.attributes?.code ?? []),
      'className',
      'style',
      'data-language',
      'data-theme',
      'data-line-numbers',
      'data-line-numbers-max-digits',
      'data-*',
    ],

    span: [
      ...(defaultSchema.attributes?.span ?? []),
      'className',
      'style',
      'data-line',
      'data-highlighted-line',
      'data-*',
    ],

    div: [
      ...(defaultSchema.attributes?.div ?? []),
      'className',
      'style',
      'data-lang',
      'data-*',
    ],
    button: [
      ...(defaultSchema.attributes?.button ?? []),
      'className',
      'type',
      'data-code',
      'aria-label',
      'data-*',
    ],

    a: [...(defaultSchema.attributes?.a ?? []), 'href', 'target', 'rel'],

    img: [
      ...(defaultSchema.attributes?.img ?? []),
      'className',
      'data-zoomable',
      'data-no-zoom',
      'src',
      'alt',
      'title',
      'width',
      'height',
      'loading',
      'fetchpriority',
      'fetchPriority',
      'decoding',
      'data-*',
    ],
  },
};
