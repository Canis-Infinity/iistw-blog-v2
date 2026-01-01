// src\lib\rehype-lcp-image.ts

import { visit } from 'unist-util-visit';
import type { Root, Element } from 'hast';
import type { Plugin } from 'unified';

export const rehypeLcpImage: Plugin<[], Root> = () => {
  return (tree) => {
    let done = false;

    visit(tree, 'element', (node: Element) => {
      if (done) return;
      if (node.tagName !== 'img') return;

      node.properties = node.properties ?? {};
      node.properties.loading = 'eager';
      node.properties.fetchPriority = 'high'; // 會輸出成 fetchpriority="high"

      done = true;
    });
  };
};
