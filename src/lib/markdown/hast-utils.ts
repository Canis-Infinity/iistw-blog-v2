// src\lib\markdown\hast-utils.ts

import type {
  Element,
  Parent,
  Properties,
  Text,
  ElementContent,
  Comment,
  Doctype,
} from 'hast';

export type HastNode = Element | Text | Comment | Doctype;
export type HastParent = Parent & { children: ElementContent[] };
export type HastElement = Element & { properties?: Properties };

export const isRecord = (v: unknown): v is Record<string, unknown> =>
  typeof v === 'object' && v !== null;

export const isElement = (n: unknown): n is HastElement =>
  isRecord(n) &&
  (n as { type?: unknown }).type === 'element' &&
  typeof (n as { tagName?: unknown }).tagName === 'string';

export const isParent = (n: unknown): n is HastParent =>
  isRecord(n) && Array.isArray((n as { children?: unknown }).children);

export const isText = (n: unknown): n is Text =>
  isRecord(n) &&
  (n as { type?: unknown }).type === 'text' &&
  typeof (n as { value?: unknown }).value === 'string';

export const extractText = (node: unknown): string => {
  if (isText(node)) return node.value;
  if (isParent(node)) return node.children.map(extractText).join('');
  return '';
};

export const findChildElement = (
  parent: HastParent,
  tagName: string
): HastElement | undefined => {
  for (const c of parent.children) {
    if (isElement(c) && c.tagName === tagName) return c;
  }
  return undefined;
};

export const getNodeText = (node: HastElement): string =>
  extractText(node).trim();

// ---------- 樣式輔助工具 ----------
export const getStyle = (props: Properties | undefined): string => {
  const v = props?.style;
  return typeof v === 'string' ? v : '';
};

export const setStyle = (props: Properties, style: string): void => {
  props.style = style;
};

export const pickCssValue = (style: string, key: string): string => {
  const re = new RegExp(`${key}\\s*:\\s*([^;]+)`, 'i');
  const m = style.match(re);
  return m?.[1]?.trim() ?? '';
};

export const removeCssDecl = (style: string, key: string): string => {
  const lowerKey = key.toLowerCase();
  return style
    .split(';')
    .map((s) => s.trim())
    .filter((s) => s.length > 0)
    .filter((decl) => !decl.toLowerCase().startsWith(`${lowerKey}:`))
    .join('; ');
};

// ---------- class 輔助工具 ----------
export const getClassList = (props: Properties | undefined): string[] => {
  const cn = props?.className;
  if (typeof cn === 'string') return cn.split(' ').filter(Boolean);
  if (Array.isArray(cn))
    return cn.filter((v): v is string => typeof v === 'string');
  return [];
};

export const setClassList = (props: Properties, classes: string[]): void => {
  props.className = Array.from(new Set(classes)).filter(Boolean);
};

export const hasClass = (
  props: Properties | undefined,
  className: string
): boolean => getClassList(props).includes(className);

export const getPropsRecord = (props: Properties): Record<string, unknown> =>
  props as Record<string, unknown>;

export const hasAncestor = (
  ancestors: unknown[],
  cond: (el: HastElement) => boolean
): boolean => {
  for (let i = ancestors.length - 1; i >= 0; i--) {
    const a = ancestors[i];
    if (isElement(a) && cond(a)) return true;
  }
  return false;
};
