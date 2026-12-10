import type { Crumb } from '@chirag127/layout';
import type { JsonLdObject } from '@chirag127/seo';
import { JsonLd } from '@chirag127/seo';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { Crumbs } from '@/components/shell/Crumbs';
import type { Post } from '@/lib/posts';
import { PostCard } from './PostCard';

interface ListingPageProps {
  readonly title: string;
  readonly description: string;
  readonly crumbs: readonly Crumb[];
  readonly posts: readonly Post[];
  readonly page: number;
  readonly totalPages: number;
  /** Route for page n (1-based). */
  readonly pageHref: (n: number) => string;
  readonly jsonLd: readonly JsonLdObject[];
  readonly children?: ReactNode;
}

/** Category or subcategory listing: pillars first, then newest. Paginated at build time. */
export function ListingPage({
  title,
  description,
  crumbs,
  posts,
  page,
  totalPages,
  pageHref,
  jsonLd,
  children,
}: ListingPageProps) {
  return (
    <div className="mx-auto w-full max-w-3xl">
      <JsonLd data={jsonLd} />
      <Crumbs items={crumbs} />
      <h1 className="text-3xl font-bold tracking-tight">
        {title}
        {page > 1 && <span className="text-muted-foreground"> (page {page})</span>}
      </h1>
      <p className="mt-2 text-lg text-muted-foreground">{description}</p>
      {children}
      {posts.length === 0 ? (
        <p className="mt-8 rounded-lg border border-dashed p-6 text-muted-foreground">
          Guides for this topic are being written. Browse the other topics in the menu.
        </p>
      ) : (
        <div className="mt-8 grid gap-4">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      )}
      {totalPages > 1 && (
        <nav aria-label="Pagination" className="mt-8 flex flex-wrap items-center gap-2">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) =>
            n === page ? (
              <span
                key={n}
                aria-current="page"
                className="grid size-9 place-items-center rounded-md bg-primary text-sm text-primary-foreground"
              >
                {n}
              </span>
            ) : (
              <Link
                key={n}
                href={pageHref(n)}
                className="grid size-9 place-items-center rounded-md border text-sm hover:bg-accent"
              >
                {n}
              </Link>
            ),
          )}
        </nav>
      )}
    </div>
  );
}
