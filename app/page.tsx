import { JsonLd } from '@chirag127/seo';
import Link from 'next/link';
import { PostCard } from '@/components/blog/PostCard';
import { allPosts, categoryCounts, newestPosts } from '@/lib/posts';
import { crumbsJsonLd, hubWebSiteJsonLd, pageMetadata } from '@/lib/seo';
import { absoluteUrl, HUB, listingRoute } from '@/lib/site';
import { CATEGORIES } from '@/lib/taxonomy';

export const metadata = pageMetadata({
  title: HUB.name,
  description: HUB.tagline,
  path: '/blog/family/',
});

export default function HubHome() {
  const counts = categoryCounts();
  const pillars = allPosts().filter((post) => post.type === 'pillar');
  const newest = newestPosts(6);
  return (
    <div className="mx-auto w-full max-w-4xl">
      <JsonLd
        data={[
          hubWebSiteJsonLd(),
          crumbsJsonLd([
            { name: 'Blog', url: 'https://oriz.in/blog/' },
            { name: HUB.title, url: absoluteUrl() },
          ]),
        ]}
      />
      <p className="text-sm font-medium text-muted-foreground">oriz.in blog</p>
      <h1 className="mt-1 text-3xl font-bold tracking-tight sm:text-4xl">{HUB.title}</h1>
      <p className="mt-3 max-w-2xl text-lg text-muted-foreground">{HUB.tagline}</p>

      {pillars.length > 0 && (
        <section aria-labelledby="pillars" className="mt-10">
          <h2 id="pillars" className="text-xl font-semibold">
            Complete guides
          </h2>
          <div className="mt-4 grid gap-4">
            {pillars.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        </section>
      )}

      <section aria-labelledby="topics" className="mt-10">
        <h2 id="topics" className="text-xl font-semibold">
          Topics
        </h2>
        <ul className="mt-4 grid list-none gap-3 p-0 sm:grid-cols-2">
          {CATEGORIES.map((category) => {
            const count = counts.get(category.slug) ?? 0;
            return (
              <li key={category.slug}>
                <Link
                  href={listingRoute(category.slug)}
                  className="block h-full rounded-lg border bg-card p-4 text-card-foreground transition-colors hover:bg-accent"
                >
                  <span className="block font-semibold">{category.title}</span>
                  <span className="mt-1 block text-sm text-muted-foreground">{category.description}</span>
                  <span className="mt-2 block text-xs text-muted-foreground">
                    {count === 0 ? 'Guides coming soon' : `${count} guide${count === 1 ? '' : 's'}`}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section aria-labelledby="newest" className="mt-10">
        <h2 id="newest" className="text-xl font-semibold">
          Newest guides
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {newest.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </section>
    </div>
  );
}
