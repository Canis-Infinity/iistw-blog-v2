// src\lib\plugins\rehype-code-collapse.ts

import { visit } from 'unist-util-visit';
import type { Plugin } from 'unified';
import type {
  Root,
  Element,
  Parent,
  Properties,
  Text,
  ElementContent,
} from 'hast';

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

const getClassList = (el: HastElement): string[] => {
  const cn = el.properties?.className;
  if (typeof cn === 'string') return cn.split(' ').filter(Boolean);
  if (Array.isArray(cn))
    return cn.filter((v): v is string => typeof v === 'string');
  return [];
};

const hasClass = (el: HastElement, className: string): boolean =>
  getClassList(el).includes(className);

const uniq = (arr: string[]): string[] => Array.from(new Set(arr));

export const rehypeCodeCollapse: Plugin<[], Root> = () => {
  return (tree) => {
    visit(tree, 'element', (node, index, parent) => {
      if (!isElement(node)) return;
      if (!isParent(parent)) return;
      if (typeof index !== 'number') return;

      if (node.tagName !== 'div') return;
      if (!hasClass(node, 'code-wrap')) return;
      if (!isParent(node)) return;

      const wrap = node as HastElement & HastParent;

      const head = wrap.children.find(
        (c): c is HastElement =>
          isElement(c) && c.tagName === 'div' && hasClass(c, 'code-head')
      );
      if (!head || !isParent(head)) return;

      const titleEl = head.children.find(
        (c): c is HastElement =>
          isElement(c) && c.tagName === 'div' && hasClass(c, 'code-title')
      );

      const actionNodes = head.children.filter(
        (c): c is HastElement =>
          isElement(c) && c.tagName === 'button' && hasClass(c, 'copy-btn')
      );

      const bodyNodes = wrap.children.filter((c) => c !== head);

      const wrapProps = (wrap.properties ?? {}) as Properties;
      const wrapClass = getClassList(wrap);
      const detailsClass = uniq([...wrapClass, 'code-collapse']);

      const details: HastElement & HastParent = {
        type: 'element',
        tagName: 'details',
        properties: {
          ...wrapProps,
          className: detailsClass,
          open: wrapProps.open ?? true,
        } as Properties,
        children: [],
      };

      const summary: HastElement & HastParent = {
        type: 'element',
        tagName: 'summary',
        properties: { className: ['code-head'] } as Properties,
        children: [],
      };

      if (titleEl) {
        summary.children.push(titleEl as unknown as ElementContent);
      } else {
        summary.children.push({ type: 'text', value: '' } satisfies Text);
      }

      const iconHolder: HastElement = {
        type: 'element',
        tagName: 'span',
        properties: {
          className: ['collapse-icon'],
          'aria-hidden': 'true',
          'data-mounted': '0',
        } as Properties,
        children: [],
      };

      summary.children.push(iconHolder as unknown as ElementContent);

      const actions: HastElement & HastParent = {
        type: 'element',
        tagName: 'div',
        properties: { className: ['code-actions'] } as Properties,
        children: actionNodes as unknown as ElementContent[],
      };

      details.children.push(summary);
      details.children.push(actions);

      details.children.push(...(bodyNodes as unknown as ElementContent[]));

      parent.children[index] = details as unknown as ElementContent;
    });
  };
};
