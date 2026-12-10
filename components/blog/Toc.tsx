import type { ReactNode } from 'react';

export interface TocItem {
  readonly title: ReactNode;
  readonly url: string;
  readonly depth: number;
}

/** Plain list of links to the post's headings. Static HTML, no JavaScript. */
export function TocList({ items }: { readonly items: readonly TocItem[] }) {
  const shown = items.filter((item) => item.depth >= 2 && item.depth <= 3);
  return (
    <ul className="m-0 grid list-none gap-1 p-0 text-sm">
      {shown.map((item) => (
        <li key={item.url} className={item.depth === 3 ? 'pl-3' : undefined}>
          <a
            href={item.url}
            className="block rounded px-1 py-0.5 text-muted-foreground no-underline hover:bg-accent hover:text-foreground"
          >
            {item.title}
          </a>
        </li>
      ))}
    </ul>
  );
}

/** Collapsible table of contents shown inside the article (all widths). */
export function InlineToc({ items }: { readonly items: readonly TocItem[] }) {
  if (items.length === 0) return null;
  return (
    <details className="not-prose my-6 rounded-lg border bg-card p-4" open>
      <summary className="cursor-pointer font-semibold">On this page</summary>
      <div className="mt-3">
        <TocList items={items} />
      </div>
    </details>
  );
}

/** Right sidebar table of contents, shown from 1280px. Not sticky (house rule: nothing sticky). */
export function SideToc({ items }: { readonly items: readonly TocItem[] }) {
  if (items.length === 0) return null;
  return (
    <aside
      aria-label="Table of contents"
      data-pagefind-ignore="all"
      className="hidden w-60 shrink-0 xl:block"
    >
      <p className="mb-2 text-sm font-semibold">On this page</p>
      <TocList items={items} />
    </aside>
  );
}
