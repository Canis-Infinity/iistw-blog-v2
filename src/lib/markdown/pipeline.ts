// src/lib/markdown/pipeline.ts

import { remark } from 'remark';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import remarkRehype from 'remark-rehype';
import rehypeStringify from 'rehype-stringify';
import rehypeSanitize from 'rehype-sanitize';

import { rehypePipeline } from '@/configs/markdownConfig';

export async function markdownToHtml(markdown: string): Promise<string> {
  const processor = remark().use(remarkParse).use(remarkGfm).use(remarkRehype, {
    allowDangerousHtml: true,
    clobber: [],
    clobberPrefix: '',
  });

  for (const step of rehypePipeline) {
    switch (step.kind) {
      case 'plugin':
        processor.use(step.plugin);
        break;

      case 'plugin-with-options':
        processor.use(step.plugin, step.options);
        break;

      case 'sanitize':
        processor.use(rehypeSanitize, step.schema);
        break;
    }
  }

  processor.use(rehypeStringify, { allowDangerousHtml: true });

  const file = await processor.process(markdown);
  return String(file);
}
