// src\lib\plugins\rehype-medium-zoom.ts

import { visitParents } from 'unist-util-visit-parents';
import type { Plugin } from 'unified';
import type { Root } from 'hast';
import {
  isElement,
  hasAncestor,
  hasClass,
  getPropsRecord,
  getClassList,
  setClassList,
} from '../markdown/hast-utils';

/**
 * MediumZoom 適配：
 * - 為文章內圖片自動加上 .zoomable + data-zoomable
 * - 避開：pre/code、.code-wrap、a 裡的 img（避免衝突）
 */
export const rehypeMediumZoom: Plugin<[], Root> = () => {
  return (tree: Root) => {
    visitParents(tree, 'element', (node, ancestors) => {
      if (!isElement(node)) return;
      if (node.tagName !== 'img') return;

      const insidePre = hasAncestor(ancestors, (el) => el.tagName === 'pre');
      const insideCode = hasAncestor(ancestors, (el) => el.tagName === 'code');
      const insideCodeWrap = hasAncestor(ancestors, (el) =>
        hasClass(el.properties, 'code-wrap')
      );
      const insideLink = hasAncestor(ancestors, (el) => el.tagName === 'a');

      if (insidePre || insideCode || insideCodeWrap) return;
      if (insideLink) return;

      node.properties = node.properties ?? {};
      const props = node.properties;

      // 尊重手動關閉：<img data-no-zoom="true" />
      const rec = getPropsRecord(props);
      const noZoom = rec['data-no-zoom'];
      if (noZoom === true || noZoom === 'true') return;

      setClassList(props, [...getClassList(props), 'zoomable']);
      rec['data-zoomable'] = 'true';
    });
  };
};
