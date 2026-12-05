import { unified } from '@astrojs/markdown-remark';
import mdx from '@astrojs/mdx';
import tailwind from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

import rehypeKatex from 'rehype-katex';
import remarkMath from 'remark-math';

export default defineConfig({
  devToolbar: { enabled: false },
  integrations: [mdx()],
  markdown: { processor: unified({ remarkPlugins: [remarkMath], rehypePlugins: [rehypeKatex] }) },
  vite: { plugins: [tailwind()] },
});
