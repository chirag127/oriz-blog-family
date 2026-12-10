import Link from 'next/link';
import type { Post } from '@/lib/posts';
import { postRoute } from '@/lib/site';
import { findSubcategory } from '@/lib/taxonomy';

export function PostCard({ post }: { readonly post: Post }) {
  const sub = findSubcategory(post.category, post.subcategory);
  return (
    <article className="rounded-lg border bg-card p-4 text-card-foreground transition-colors hover:bg-accent/50">
      <p className="m-0 text-xs font-medium text-muted-foreground">
        {post.type === 'pillar' ? 'Complete guide' : 'Guide'}
        {sub ? ` · ${sub.title}` : ''}
      </p>
      <h3 className="mt-1 mb-0 text-lg font-semibold leading-snug">
        <Link href={postRoute(post.slug)} className="hover:underline">
          {post.title}
        </Link>
      </h3>
      <p className="mt-2 mb-0 text-sm text-muted-foreground">{post.description}</p>
      <p className="mt-2 mb-0 text-xs text-muted-foreground">
        Updated <time dateTime={post.updated}>{post.updated}</time>
      </p>
    </article>
  );
}
