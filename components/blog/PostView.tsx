// Article page: breadcrumbs, metadata, build-time TL;DR, in-content TOC, MDX body, right-sidebar TOC,
// primary sources, related posts (build-time), JSON-LD (Article + BreadcrumbList + FAQPage), and a
// gated ad slot that stays off whenever frontmatter `sensitive: true`.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { AdSlot } from '@chirag127/ads';
import { JsonLd, type JsonLdObject } from '@chirag127/seo';
import { mdxComponents } from '@/components/mdx/mdx-components';
import { Crumbs } from '@/components/shell/Crumbs';
import { extractFaqsFromMdx } from '@/lib/faq';
import { type Post, relatedFor } from '@/lib/posts';
import { crumbsJsonLd, faqsJsonLd, postArticleJsonLd } from '@/lib/seo';
import { absoluteUrl, HUB, listingRoute } from '@/lib/site';
import { findCategory, findSubcategory } from '@/lib/taxonomy';
import { PostCard } from './PostCard';
import { InlineToc, SideToc, type TocItem } from './Toc';

function readRawMdx(post: Post): string {
  const path = join(process.cwd(), 'content', post.category, post.subcategory, `${post.slug}.mdx`);
  try {
    return readFileSync(path, 'utf8');
  } catch {
    return '';
  }
}

function sourceHost(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}

export function PostView({ post }: { readonly post: Post }) {
  const cat = findCategory(post.category);
  const sub = findSubcategory(post.category, post.subcategory);
  const Body = post.entry.body;
  const toc: readonly TocItem[] = post.entry.toc ?? [];
  const related = relatedFor(post, 4);
  const faqs = extractFaqsFromMdx(readRawMdx(post));

  const crumbs = [
    { title: 'Family hub', href: '/' },
    ...(cat ? [{ title: cat.title, href: listingRoute(cat.slug) }] : []),
    ...(cat && sub ? [{ title: sub.title, href: listingRoute(cat.slug, sub.slug) }] : []),
    { title: post.title },
  ];

  const ldCrumbs = [
    { name: 'Blog', url: 'https://oriz.in/blog/' },
    { name: HUB.title, url: absoluteUrl() },
    ...(cat ? [{ name: cat.title, url: absoluteUrl(cat.slug) }] : []),
    ...(cat && sub ? [{ name: sub.title, url: absoluteUrl(cat.slug, sub.slug) }] : []),
    { name: post.title, url: absoluteUrl(post.slug) },
  ];

  const jsonLd: JsonLdObject[] = [postArticleJsonLd(post), crumbsJsonLd(ldCrumbs)];
  const faqNode = faqsJsonLd(faqs);
  if (faqNode) jsonLd.push(faqNode);

  return (
    <div className="mx-auto flex w-full max-w-6xl items-start gap-10">
      <JsonLd data={jsonLd} />
      <article className="min-w-0 flex-1 max-w-3xl" data-pagefind-body="">
        <Crumbs items={crumbs} />

        <p className="text-xs font-medium text-muted-foreground">
          {post.type === 'pillar' ? 'Complete guide' : 'Guide'}
          {post.ymyl ? ' · Reviewed against primary Indian sources' : ''}
        </p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight sm:text-4xl">{post.title}</h1>
        <p className="mt-3 text-lg text-muted-foreground">{post.description}</p>

        <dl className="mt-4 flex flex-wrap gap-x-5 gap-y-1 border-y py-3 text-xs text-muted-foreground">
          <div className="flex gap-1">
            <dt className="font-medium text-foreground">Author:</dt>
            <dd>{post.author}</dd>
          </div>
          <div className="flex gap-1">
            <dt className="font-medium text-foreground">Published:</dt>
            <dd>
              <time dateTime={post.published}>{post.published}</time>
            </dd>
          </div>
          <div className="flex gap-1">
            <dt className="font-medium text-foreground">Updated:</dt>
            <dd>
              <time dateTime={post.updated}>{post.updated}</time>
            </dd>
          </div>
          <div className="flex gap-1">
            <dt className="font-medium text-foreground">Last checked:</dt>
            <dd>
              <time dateTime={post.lastChecked}>{post.lastChecked}</time>
            </dd>
          </div>
        </dl>

        <section
          aria-labelledby="tldr-heading"
          className="my-6 rounded-lg border bg-muted/40 p-4 text-sm leading-relaxed"
        >
          <h2
            id="tldr-heading"
            className="m-0 text-sm font-semibold uppercase tracking-wide text-muted-foreground"
          >
            TL;DR
          </h2>
          <p className="mt-2 mb-0">{post.tldr}</p>
        </section>

        <InlineToc items={toc} />

        <div className="prose prose-neutral dark:prose-invert max-w-none">
          <Body components={mdxComponents} />
        </div>

        {post.sources.length > 0 && (
          <section aria-labelledby="sources-heading" className="mt-10 border-t pt-6">
            <h2 id="sources-heading" className="text-lg font-semibold">
              Primary sources
            </h2>
            <ol className="mt-3 grid gap-1.5 pl-5 text-sm text-muted-foreground">
              {post.sources.map((url) => (
                <li key={url} className="break-all">
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4 hover:text-foreground"
                  >
                    {sourceHost(url)}
                  </a>{' '}
                  <span className="text-xs">({url})</span>
                </li>
              ))}
            </ol>
          </section>
        )}

        {/* Ads are off whenever frontmatter sets sensitive: true (policy protection). */}
        {!post.sensitive && <AdSlot slot={process.env.NEXT_PUBLIC_ADSENSE_SLOT_POST ?? ''} />}

        {related.length > 0 && (
          <section
            aria-labelledby="related-heading"
            data-pagefind-ignore="all"
            className="mt-10 border-t pt-6"
          >
            <h2 id="related-heading" className="text-lg font-semibold">
              Related guides
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {related.map((item) => (
                <PostCard key={item.slug} post={item} />
              ))}
            </div>
          </section>
        )}
      </article>

      <SideToc items={toc} />
    </div>
  );
}
