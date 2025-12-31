// src/lib/markdown.ts

import { remark } from 'remark';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import remarkRehype from 'remark-rehype';
import rehypeStringify from 'rehype-stringify';
import rehypeSanitize, { defaultSchema } from 'rehype-sanitize';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import { rehypeCodeCollapse } from './rehype-code-collapse';
import { rehypeForceLineNumbers } from './rehype-force-line-numbers';
import rehypePrettyCode, {
  type Options as PrettyCodeOptions,
} from 'rehype-pretty-code';
import { visit } from 'unist-util-visit';
import { rehypeLcpImage } from './rehype-lcp-image';
import type { Plugin } from 'unified';
import type { Schema } from 'hast-util-sanitize';
import type {
  Root,
  Element,
  Properties,
  Text,
  Parent,
  ElementContent,
  Comment,
  Doctype,
} from 'hast';

type HastNode = Element | Text | Comment | Doctype;
type HastParent = Parent & { children: ElementContent[] };
type HastElement = Element & { properties?: Properties };

const isRecord = (v: unknown): v is Record<string, unknown> =>
  typeof v === 'object' && v !== null;

const isElement = (n: unknown): n is HastElement =>
  isRecord(n) &&
  (n as { type?: unknown }).type === 'element' &&
  typeof (n as { tagName?: unknown }).tagName === 'string';

const isParent = (n: unknown): n is HastParent =>
  isRecord(n) && Array.isArray((n as { children?: unknown }).children);

const isText = (n: unknown): n is Text =>
  isRecord(n) &&
  (n as { type?: unknown }).type === 'text' &&
  typeof (n as { value?: unknown }).value === 'string';

const extractText = (node: unknown): string => {
  if (isText(node)) return node.value;
  if (isParent(node)) return node.children.map(extractText).join('');
  return '';
};

const findChildElement = (
  parent: HastParent,
  tagName: string
): HastElement | undefined => {
  for (const c of parent.children) {
    if (isElement(c) && c.tagName === tagName) return c;
  }
  return undefined;
};

const getNodeText = (node: HastElement): string => extractText(node).trim();

const getStyle = (props: Properties | undefined): string => {
  const v = props?.style;
  return typeof v === 'string' ? v : '';
};

const setStyle = (props: Properties, style: string): void => {
  props.style = style;
};

const pickCssValue = (style: string, key: string): string => {
  const re = new RegExp(`${key}\\s*:\\s*([^;]+)`, 'i');
  const m = style.match(re);
  return m?.[1]?.trim() ?? '';
};

const removeCssDecl = (style: string, key: string): string => {
  const lowerKey = key.toLowerCase();
  return style
    .split(';')
    .map((s) => s.trim())
    .filter((s) => s.length > 0)
    .filter((decl) => !decl.toLowerCase().startsWith(`${lowerKey}:`))
    .join('; ');
};

export const rehypeCodeWrap: Plugin<[], Root> = () => {
  return (tree: Root) => {
    visit(tree, 'element', (node, index, parent) => {
      if (!isElement(node)) return;
      if (!isParent(parent)) return;
      if (typeof index !== 'number') return;

      if (node.tagName !== 'figure') return;

      const props: Properties = node.properties ?? {};
      const isPretty = Object.prototype.hasOwnProperty.call(
        props as Record<string, unknown>,
        'data-rehype-pretty-code-figure'
      );
      if (!isPretty) return;
      if (!isParent(node)) return;

      const figure = node as HastElement & HastParent;

      const figcaption = findChildElement(figure, 'figcaption');
      const pre = findChildElement(figure, 'pre');
      if (!pre || !isParent(pre)) return;

      const title = figcaption ? getNodeText(figcaption) : '';

      if (figcaption) {
        figure.children = figure.children.filter((c) => c !== figcaption);
      }

      const head: HastElement = {
        type: 'element',
        tagName: 'div',
        properties: { className: ['code-head'] },
        children: [
          {
            type: 'element',
            tagName: 'div',
            properties: { className: ['code-title'] },
            children: [{ type: 'text', value: title } satisfies Text],
          },
          {
            type: 'element',
            tagName: 'button',
            properties: {
              type: 'button',
              className: ['copy-btn'],
            } as Properties,
            children: [{ type: 'text', value: '複製' } satisfies Text],
          },
        ],
      };

      const wrap: HastElement = {
        type: 'element',
        tagName: 'div',
        properties: { className: ['code-wrap', 'not-prose'] },
        children: [head, figure as unknown as ElementContent],
      };

      parent.children[index] = wrap as unknown as ElementContent;
    });
  };
};

export const rehypeCodeWrapInheritPreBg: Plugin<[], Root> = () => {
  return (tree: Root) => {
    visit(tree, 'element', (node) => {
      if (!isElement(node)) return;
      if (node.tagName !== 'div') return;

      const props: Properties = node.properties ?? {};
      const className = props.className;

      const classes: string[] =
        typeof className === 'string'
          ? className.split(' ').filter(Boolean)
          : Array.isArray(className)
          ? className.filter((v): v is string => typeof v === 'string')
          : [];

      if (!classes.includes('code-wrap')) return;

      if (!isParent(node)) return;

      const wrap = node as HastElement & HastParent;

      const figure = wrap.children.find(
        (c): c is HastElement => isElement(c) && c.tagName === 'figure'
      );
      if (!figure || !isParent(figure)) return;

      const pre = figure.children.find(
        (c): c is HastElement => isElement(c) && c.tagName === 'pre'
      );
      if (!pre) return;

      pre.properties = pre.properties ?? {};
      wrap.properties = wrap.properties ?? {};

      const preStyle = getStyle(pre.properties);
      const bg = pickCssValue(preStyle, 'background-color');
      const fg = pickCssValue(preStyle, 'color');

      const wrapStyle = getStyle(wrap.properties);
      const mergedWrapStyle = [
        wrapStyle,
        bg ? `background-color:${bg}` : '',
        fg ? `color:${fg}` : '',
      ]
        .filter((s) => s.length > 0)
        .join('; ');

      setStyle(wrap.properties, mergedWrapStyle);

      let nextPreStyle = preStyle;
      nextPreStyle = removeCssDecl(nextPreStyle, 'background-color');
      nextPreStyle = removeCssDecl(nextPreStyle, 'color');
      setStyle(pre.properties, nextPreStyle);
    });
  };
};

const sanitizeSchema: Schema = {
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

export async function markdownToHtml(markdown: string): Promise<string> {
  const prettyCodeOptions: PrettyCodeOptions = {
    theme: 'one-dark-pro',
    keepBackground: true,
  };

  const file = await remark()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype, {
      allowDangerousHtml: true,
      clobber: [],
      clobberPrefix: '',
    })
    .use(rehypeLcpImage)
    .use(rehypePrettyCode, prettyCodeOptions)
    .use(rehypeForceLineNumbers)
    .use(rehypeCodeWrap)
    .use(rehypeCodeWrapInheritPreBg)
    .use(rehypeCodeCollapse)
    .use(rehypeSanitize, sanitizeSchema)
    .use(rehypeAutolinkHeadings)
    .use(rehypeStringify, { allowDangerousHtml: true })
    .process(markdown);

  return String(file);
}
