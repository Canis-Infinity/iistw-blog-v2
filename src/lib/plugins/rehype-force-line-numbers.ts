// src\lib\rehype-force-line-numbers.ts

import { visit } from 'unist-util-visit';
import type { Plugin } from 'unified';
import type { Root, Element, Parent, Properties } from 'hast';

type AnyProps = Properties & Record<string, unknown>;
type HastParent = Parent & { children: unknown[] };

const isRecord = (v: unknown): v is Record<string, unknown> =>
  typeof v === 'object' && v !== null;

const isElement = (n: unknown): n is Element =>
  isRecord(n) &&
  (n as { type?: unknown }).type === 'element' &&
  typeof (n as { tagName?: unknown }).tagName === 'string';

const isParent = (n: unknown): n is HastParent =>
  isRecord(n) && Array.isArray((n as { children?: unknown }).children);

const getProp = (props: Properties | undefined, key: string): unknown =>
  props ? (props as Record<string, unknown>)[key] : undefined;

const hasDataLine = (props: Properties | undefined): boolean =>
  getProp(props, 'data-line') != null || getProp(props, 'dataLine') != null;

export const rehypeForceLineNumbers: Plugin<[], Root> = () => {
  return (tree) => {
    visit(tree, 'element', (node) => {
      if (!isElement(node)) return;
      if (node.tagName !== 'code') return;

      if (!isParent(node)) return;

      node.properties = node.properties ?? {};
      const props = node.properties as AnyProps;

      // 已經有就不動
      if (props['data-line-numbers'] != null) return;

      const lineCount = node.children.filter(
        (c) => isElement(c) && hasDataLine(c.properties)
      ).length;

      if (lineCount <= 0) return;

      props['data-line-numbers'] = true;
      props['data-line-numbers-max-digits'] = String(String(lineCount).length);
    });
  };
};
