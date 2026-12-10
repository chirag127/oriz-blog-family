import type { MetadataRoute } from 'next';
import { allPosts, postsIn } from '@/lib/posts';
import { paginate } from '@/lib/related';
import { absoluteUrl, PAGE_SIZE } from '@/lib/site';
import { CATEGORIES } from '@/lib/taxonomy';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = allPosts();
  const newest =
    posts
      .map((p) => p.updated)
      .sort()
      .at(-1) ?? '2026-12-11';
  const entries: MetadataRoute.Sitemap = [{ url: absoluteUrl(), lastModified: newest }];
  for (const category of CATEGORIES) {
    const inCategory = postsIn(category.slug);
    // Empty listings are noindex, so they stay out of the sitemap.
    if (inCategory.length === 0) continue;
    entries.push({ url: absoluteUrl(category.slug), lastModified: newest });
    for (const sub of category.subcategories) {
      if (postsIn(category.slug, sub.slug).length > 0) {
        entries.push({ url: absoluteUrl(category.slug, sub.slug), lastModified: newest });
      }
    }
    paginate(inCategory, PAGE_SIZE)
      .slice(1)
      .forEach((_, i) => {
        entries.push({ url: absoluteUrl(category.slug, 'page', String(i + 2)), lastModified: newest });
      });
  }
  for (const post of posts) entries.push({ url: absoluteUrl(post.slug), lastModified: post.updated });
  return entries;
}
