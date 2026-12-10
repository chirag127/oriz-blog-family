// Post index built from the fumadocs-mdx collection at build time. Everything here runs on the server
// during `next build`; nothing ships to the browser except what pages render.
import { blog } from './collection';
import { relatedPosts } from './related';
import { CATEGORIES, findCategory, findSubcategory } from './taxonomy';

export type BlogEntry = (typeof blog.entries)[number];

export interface Post {
  readonly entry: BlogEntry;
  readonly slug: string;
  readonly title: string;
  readonly description: string;
  readonly category: string;
  readonly subcategory: string;
  readonly tags: readonly string[];
  readonly type: 'pillar' | 'supporting';
  readonly tldr: string;
  readonly author: string;
  readonly published: string;
  readonly updated: string;
  readonly lastChecked: string;
  readonly sources: readonly string[];
  readonly ymyl: boolean;
  readonly sensitive: boolean;
}

function toPost(entry: BlogEntry): Post {
  return {
    entry,
    slug: entry.slug,
    title: entry.title,
    description: entry.description,
    category: entry.category,
    subcategory: entry.subcategory,
    tags: entry.tags,
    type: entry.type,
    tldr: entry.tldr,
    author: entry.author,
    published: entry.published,
    updated: entry.updated,
    lastChecked: entry.lastChecked,
    sources: entry.sources,
    ymyl: entry.ymyl,
    sensitive: entry.sensitive,
  };
}

/** Pillars first, then newest update, then title. */
function byListingOrder(a: Post, b: Post): number {
  if (a.type !== b.type) return a.type === 'pillar' ? -1 : 1;
  return b.updated.localeCompare(a.updated) || a.title.localeCompare(b.title);
}

let cache: Post[] | null = null;

export function allPosts(): Post[] {
  if (cache) return cache;
  const posts = blog.entries.map(toPost);
  const seen = new Set<string>();
  for (const post of posts) {
    if (seen.has(post.slug)) throw new Error(`Duplicate post slug: ${post.slug}`);
    seen.add(post.slug);
    if (findCategory(post.slug)) throw new Error(`Post slug ${post.slug} collides with a category slug`);
    if (!findSubcategory(post.category, post.subcategory)) {
      throw new Error(
        `Post ${post.slug} has unknown category/subcategory ${post.category}/${post.subcategory}`,
      );
    }
  }
  cache = posts.sort(byListingOrder);
  return cache;
}

export function getPost(slug: string): Post | undefined {
  return allPosts().find((post) => post.slug === slug);
}

export function postsIn(category: string, subcategory?: string): Post[] {
  return allPosts().filter(
    (post) => post.category === category && (subcategory === undefined || post.subcategory === subcategory),
  );
}

export function newestPosts(limit: number): Post[] {
  return [...allPosts()]
    .sort((a, b) => b.published.localeCompare(a.published) || a.title.localeCompare(b.title))
    .slice(0, limit);
}

export function relatedFor(post: Post, limit = 4): Post[] {
  return relatedPosts(post, allPosts(), limit);
}

export function categoryCounts(): Map<string, number> {
  const counts = new Map<string, number>();
  for (const post of allPosts()) {
    counts.set(post.category, (counts.get(post.category) ?? 0) + 1);
    const key = `${post.category}/${post.subcategory}`;
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  return counts;
}

export { CATEGORIES };
