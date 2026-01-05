// src\lib\plugins\rehype-allow-iframe-origins.ts

import { visit } from 'unist-util-visit';
import type { Plugin } from 'unified';
import type { Root, Element, Properties } from 'hast';

export type AllowIframeRule = string | RegExp | ((src: string) => boolean);

function isAllowed(src: string, rules: AllowIframeRule[]): boolean {
  return rules.some((rule) => {
    if (typeof rule === 'string') return src.startsWith(rule);
    if (rule instanceof RegExp) return rule.test(src);
    return rule(src);
  });
}

export function rehypeAllowIframes(
  allowList: AllowIframeRule[]
): Plugin<[], Root> {
  return () => (tree: Root) => {
    visit(tree, 'element', (node, index, parent) => {
      if (!parent || typeof index !== 'number') return;
      if (node.tagName !== 'iframe') return;

      const el = node as Element;
      const props = (el.properties ?? {}) as Properties;

      const src = typeof props.src === 'string' ? props.src.trim() : '';

      // ❌ 沒 src 或不在白名單 → 刪
      if (!src || !isAllowed(src, allowList)) {
        parent.children.splice(index, 1);
        return;
      }

      // ✅ 可選：補強（怕被拿去塞奇怪 iframe）
      if (!props.sandbox) {
        props.sandbox =
          'allow-scripts allow-same-origin allow-forms allow-popups';
      }
      if (!props.referrerpolicy) {
        props.referrerpolicy = 'no-referrer';
      }

      el.properties = props;
    });
  };
}
