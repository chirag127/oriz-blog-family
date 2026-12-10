// One catch-all route for every page under /blog/family/ except the hub home:
//   /<post-slug>/                       post (flat URL, survives category moves)
//   /<category>/                        category listing, page 1
//   /<category>/page/<n>/               category listing, page n
//   /<category>/<subcategory>/          subcategory listing, page 1
//   /<category>/<subcategory>/page/<n>/ subcategory listing, page n
// Post slugs never equal category slugs (lib/posts.ts throws at build time if they do).
import { AdSlot } from '@chirag127/ads';
import type { JsonLdObject } from '@chirag127/seo';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ListingPage } from '@/components/blog/ListingPage';
import { PostView } from '@/components/blog/PostView';
import { allPosts, getPost, postsIn } from '@/lib/posts';
import { paginate } from '@/lib/related';
import { crumbsJsonLd, pageMetadata } from '@/lib/seo';
import { absoluteUrl, HUB, listingRoute, PAGE_SIZE, publicPath } from '@/lib/site';
import { CATEGORIES, findCategory, findSubcategory } from '@/lib/taxonomy';

type Params = { segments: string[] };

type Resolved =
  | { kind: 'post'; slug: string }
  | { kind: 'listing'; category: string; subcategory?: string; page: number };

function resolve(segments: readonly string[]): Resolved | null {
  const [first, second, third, fourth, ...rest] = segments;
  if (!first || rest.length > 0) return null;
  if (segments.length === 1 && getPost(first)) return { kind: 'post', slug: first };
  if (!findCategory(first)) return null;
  if (segments.length === 1) return { kind: 'listing', category: first, page: 1 };
  if (second === 'page' && third && !fourth) return { kind: 'listing', category: first, page: Number(third) };
  if (!second || !findSubcategory(first, second)) return null;
  if (!third) return { kind: 'listing', category: first, subcategory: second, page: 1 };
  if (third === 'page' && fourth)
    return { kind: 'listing', category: first, subcategory: second, page: Number(fourth) };
  return null;
}

export function generateStaticParams(): Params[] {
  const params: Params[] = allPosts().map((post) => ({ segments: [post.slug] }));
  for (const category of CATEGORIES) {
    params.push({ segments: [category.slug] });
    paginate(postsIn(category.slug), PAGE_SIZE)
      .slice(1)
      .forEach((_, i) => {
        params.push({ segments: [category.slug, 'page', String(i + 2)] });
      });
    for (const sub of category.subcategories) {
      params.push({ segments: [category.slug, sub.slug] });
      paginate(postsIn(category.slug, sub.slug), PAGE_SIZE)
        .slice(1)
        .forEach((_, i) => {
          params.push({ segments: [category.slug, sub.slug, 'page', String(i + 2)] });
        });
    }
  }
  return params;
}

export const dynamicParams = false;

function listingInfo(category: string, subcategory: string | undefined) {
  const cat = findCategory(category);
  const sub = subcategory ? findSubcategory(category, subcategory) : undefined;
  return {
    cat,
    sub,
    title: sub ? sub.title : (cat?.title ?? ''),
    description: sub
      ? `Guides on ${sub.title.toLowerCase()} in the ${cat?.title.toLowerCase()} section of the Oriz family hub.`
      : (cat?.description ?? ''),
  };
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { segments } = await params;
  const resolved = resolve(segments);
  if (!resolved) return {};
  if (resolved.kind === 'post') {
    const post = getPost(resolved.slug);
    if (!post) return {};
    return pageMetadata({
      title: post.title,
      description: post.description,
      path: publicPath(post.slug),
      type: 'article',
      publishedTime: post.published,
      modifiedTime: post.updated,
      authors: [post.author],
      keywords: post.tags,
    });
  }
  const { title, description } = listingInfo(resolved.category, resolved.subcategory);
  const count = postsIn(resolved.category, resolved.subcategory).length;
  const parts = resolved.subcategory ? [resolved.category, resolved.subcategory] : [resolved.category];
  const path = resolved.page > 1 ? publicPath(...parts, 'page', String(resolved.page)) : publicPath(...parts);
  return pageMetadata({
    title: resolved.page > 1 ? `${title} (page ${resolved.page})` : title,
    description,
    path,
    // Empty listings are thin pages: keep them out of search until posts exist.
    noindex: count === 0,
  });
}

export default async function Page({ params }: { params: Promise<Params> }) {
  const { segments } = await params;
  const resolved = resolve(segments);
  if (!resolved) notFound();

  if (resolved.kind === 'post') {
    const post = getPost(resolved.slug);
    if (!post) notFound();
    return <PostView post={post} />;
  }

  const { cat, sub, title, description } = listingInfo(resolved.category, resolved.subcategory);
  if (!cat) notFound();
  const pages = paginate(postsIn(resolved.category, resolved.subcategory), PAGE_SIZE);
  const posts = pages[resolved.page - 1];
  if (!posts) notFound();

  const crumbs = [
    { title: 'Family hub', href: '/' },
    ...(sub
      ? [{ title: cat.title, href: listingRoute(cat.slug) }, { title: sub.title }]
      : [{ title: cat.title }]),
  ];
  const ldCrumbs = [
    { name: 'Blog', url: 'https://oriz.in/blog/' },
    { name: HUB.title, url: absoluteUrl() },
    { name: cat.title, url: absoluteUrl(cat.slug) },
    ...(sub ? [{ name: sub.title, url: absoluteUrl(cat.slug, sub.slug) }] : []),
  ];
  const jsonLd: JsonLdObject[] = [crumbsJsonLd(ldCrumbs)];

  return (
    <>
      <ListingPage
        title={title}
        description={description}
        crumbs={crumbs}
        posts={posts}
        page={resolved.page}
        totalPages={pages.length}
        pageHref={(n) => listingRoute(cat.slug, sub?.slug, n)}
        jsonLd={jsonLd}
      >
        {!sub && (
          <ul className="mt-6 flex list-none flex-wrap gap-2 p-0">
            {cat.subcategories.map((s) => (
              <li key={s.slug}>
                <Link
                  href={listingRoute(cat.slug, s.slug)}
                  className="inline-block rounded-full border px-3 py-1 text-sm hover:bg-accent"
                >
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </ListingPage>
      {posts.length > 0 && (
        <div className="mx-auto w-full max-w-3xl">
          <AdSlot slot={process.env.NEXT_PUBLIC_ADSENSE_SLOT_LISTING ?? ''} />
        </div>
      )}
    </>
  );
}
