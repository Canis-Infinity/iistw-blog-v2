// src\lib\plugins\rehype-code-wrap-inherit-pre-bg.ts

import { visit } from 'unist-util-visit';
import type { Plugin } from 'unified';
import type { Root, Properties } from 'hast';
import {
  isElement,
  isParent,
  getStyle,
  setStyle,
  pickCssValue,
  removeCssDecl,
} from '../markdown/hast-utils';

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

      const wrap = node;

      const figure = wrap.children.find(
        (c): c is typeof node => isElement(c) && c.tagName === 'figure'
      );
      if (!figure || !isParent(figure)) return;

      const pre = figure.children.find(
        (c): c is typeof node => isElement(c) && c.tagName === 'pre'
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
