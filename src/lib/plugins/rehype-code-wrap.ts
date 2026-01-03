// src\lib\plugins\rehype-code-wrap.ts

import { visit } from 'unist-util-visit';
import type { Plugin } from 'unified';
import type {
  Root,
  Properties,
  Text,
  ElementContent,
  Element,
  Parent,
} from 'hast';
import {
  isElement,
  isParent,
  findChildElement,
  getNodeText,
} from '../markdown/hast-utils';

type HastElement = Element & { properties?: Properties };
type HastParent = Parent & { children: ElementContent[] };

const getClassList = (props?: Properties): string[] => {
  const cn = props?.className;
  if (typeof cn === 'string') return cn.split(' ').filter(Boolean);
  if (Array.isArray(cn))
    return cn.filter((v): v is string => typeof v === 'string');
  return [];
};

const pickLangFromClass = (classList: string[]): string => {
  // 常見：language-ts / lang-ts / language-typescript ...
  const hit = classList.find(
    (c) => c.startsWith('language-') || c.startsWith('lang-')
  );
  if (!hit) return '';
  const lang = hit.replace(/^language-/, '').replace(/^lang-/, '');
  return lang.trim();
};

const getPropString = (props: Properties | undefined, key: string): string => {
  const v = props?.[key as keyof Properties];
  return typeof v === 'string' ? v : '';
};

const getCodeLang = (figure: HastElement & HastParent): string => {
  const pre = findChildElement(figure, 'pre') as HastElement | null;
  if (!pre || !isParent(pre)) return '';

  // 1) rehype-pretty-code 常見：pre/data-language 或 figure/data-language
  const preData = getPropString(pre.properties, 'data-language');
  if (preData) return preData;

  const figData = getPropString(figure.properties, 'data-language');
  if (figData) return figData;

  // 2) 從 code.className 拿 language-xxx
  const code = pre.children.find(
    (c): c is HastElement => isElement(c) && c.tagName === 'code'
  );
  if (!code) return '';

  const codeData = getPropString(code.properties, 'data-language');
  if (codeData) return codeData;

  const langFromClass = pickLangFromClass(getClassList(code.properties));
  if (langFromClass) return langFromClass;

  // 3) 最後備援：pre.className
  return pickLangFromClass(getClassList(pre.properties));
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
      const lang = getCodeLang(figure); // ✅ 新增：抓語言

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
            properties: {
              className: ['code-title'],
              ...(lang ? { 'data-lang': lang } : {}),
            } as Properties,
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
