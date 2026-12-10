// Global MDX options for fumadocs-mdx (16.x macro API). The collection itself is in lib/collection.ts.
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { defineConfig } from 'fumadocs-mdx/config';
import { remarkGlossary } from './lib/remark-glossary';
import { remarkHubLinks, remarkMermaid } from './lib/remark-links';

function postSlugs(dir: string): string[] {
  const found: string[] = [];
  const walk = (current: string) => {
    for (const entry of readdirSync(current, { withFileTypes: true })) {
      const full = join(current, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (entry.name.endsWith('.mdx')) {
        const slug = /^slug:\s*["']?([a-z0-9-]+)/m.exec(readFileSync(full, 'utf8'))?.[1];
        if (slug) found.push(slug);
      }
    }
  };
  walk(dir);
  return found;
}

export default defineConfig({
  mdxOptions: {
    remarkPlugins: (defaults) => [
      remarkMermaid,
      ...defaults,
      [remarkHubLinks, { hub: 'family', postSlugs: postSlugs(join(process.cwd(), 'content')) }],
      remarkGlossary,
    ],
  },
});
