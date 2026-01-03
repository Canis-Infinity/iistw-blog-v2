// src\lib\plugins\rehype-collect-headings.ts

import { visit } from 'unist-util-visit';
import type {
  Root,
  Element,
  Text,
  Parent,
  ElementContent,
  Properties,
} from 'hast';
import type { Plugin } from 'unified';

export type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;

export type HeadingItem = {
  id: string;
  text: string;
  level: HeadingLevel;
};

export type RehypeCollectHeadingsOptions = {
  /**
   * 要收集的 heading level
   * 例：levels: [2,3] 只收 h2/h3
   */
  levels?: readonly HeadingLevel[];
  /**
   * 是否允許沒有 id 的 heading（預設 false）
   * - false：沒 id 就跳過
   * - true：會收集但 id 會是 ''（通常不建議）
   */
  allowMissingId?: boolean;
};

type HastParent = Parent & { children: ElementContent[] };

const isRecord = (v: unknown): v is Record<string, unknown> =>
  typeof v === 'object' && v !== null;

const isElement = (n: unknown): n is Element =>
  isRecord(n) &&
  (n as { type?: unknown }).type === 'element' &&
  typeof (n as { tagName?: unknown }).tagName === 'string';

const isText = (n: unknown): n is Text =>
  isRecord(n) &&
  (n as { type?: unknown }).type === 'text' &&
  typeof (n as { value?: unknown }).value === 'string';

const isParent = (n: unknown): n is HastParent =>
  isRecord(n) && Array.isArray((n as { children?: unknown }).children);

const getProp = (props: Properties | undefined, key: string): unknown =>
  props ? (props as Record<string, unknown>)[key] : undefined;

const toPlainText = (node: ElementContent): string => {
  if (isText(node)) return node.value;
  if (isElement(node) && isParent(node)) {
    return node.children.map(toPlainText).join('');
  }
  return '';
};

const parseHeadingLevel = (tagName: string): HeadingLevel | null => {
  // 'h1' ~ 'h6'
  if (tagName.length !== 2) return null;
  if (tagName[0] !== 'h') return null;
  const n = tagName.charCodeAt(1) - 48; // '1' -> 1
  if (n >= 1 && n <= 6) return n as HeadingLevel;
  return null;
};

export const rehypeCollectHeadings: Plugin<
  [RehypeCollectHeadingsOptions?],
  Root
> = (options) => {
  const levels = new Set<HeadingLevel>(options?.levels ?? [2, 3]);
  const allowMissingId = options?.allowMissingId ?? false;

  return (tree, file) => {
    const headings: HeadingItem[] = [];

    visit(tree, 'element', (node) => {
      if (!isElement(node)) return;

      const level = parseHeadingLevel(node.tagName);
      if (!level) return;
      if (!levels.has(level)) return;

      const idRaw = getProp(node.properties, 'id');
      const id = typeof idRaw === 'string' ? idRaw : '';

      if (!allowMissingId && !id) return;

      const text = isParent(node)
        ? node.children.map(toPlainText).join('').trim()
        : '';

      if (!text) return;

      headings.push({ id, text, level });
    });

    if (!isRecord(file.data)) file.data = {};
    file.data.headings = headings;
  };
};
