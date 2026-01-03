// src\types\rehype-figure.d.ts

declare module 'rehype-figure' {
  import type { Plugin } from 'unified';
  import type { Root } from 'hast';

  const rehypeFigure: Plugin<[], Root>;
  export default rehypeFigure;
}
