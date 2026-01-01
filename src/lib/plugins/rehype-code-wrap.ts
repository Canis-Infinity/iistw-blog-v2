import { visit } from 'unist-util-visit';
import type { Plugin } from 'unified';
import type { Root, Properties, Text, ElementContent } from 'hast';
import {
  isElement,
  isParent,
  findChildElement,
  getNodeText,
} from '../markdown/hast-utils';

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

      const figure = node;

      const figcaption = findChildElement(figure, 'figcaption');
      const pre = findChildElement(figure, 'pre');
      if (!pre || !isParent(pre)) return;

      const title = figcaption ? getNodeText(figcaption) : '';

      if (figcaption) {
        figure.children = figure.children.filter((c) => c !== figcaption);
      }

      const head = {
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
      } as const;

      const wrap = {
        type: 'element',
        tagName: 'div',
        properties: { className: ['code-wrap', 'not-prose'] },
        children: [head, figure as unknown as ElementContent],
      } as const;

      parent.children[index] = wrap as unknown as ElementContent;
    });
  };
};
