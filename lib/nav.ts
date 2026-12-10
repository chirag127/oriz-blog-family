import type { NavGroup, SiteFooterProps, SiteNav } from '@chirag127/layout';
import { categoryCounts } from './posts';
import { listingRoute, route } from './site';
import { CATEGORIES } from './taxonomy';

/** Left sidebar: this hub's categories (collapsible groups) and their subcategories. */
export function hubNav(): SiteNav {
  const counts = categoryCounts();
  const groups: NavGroup[] = CATEGORIES.map((category) => ({
    title: category.title,
    items: category.subcategories.map((sub) => {
      const count = counts.get(`${category.slug}/${sub.slug}`) ?? 0;
      return {
        title: sub.title,
        href: listingRoute(category.slug, sub.slug),
        ...(count > 0 ? { badge: count } : {}),
      };
    }),
    hub: { title: `All in ${category.title.toLowerCase()}`, href: listingRoute(category.slug) },
  }));
  return {
    label: 'Family hub',
    items: [{ title: 'Family hub home', href: route() }],
    groups,
    bottomItems: [{ title: 'All oriz.in blogs', href: 'https://oriz.in/blog/' }],
  };
}

export function hubFooter(): Omit<SiteFooterProps, 'linkComponent'> {
  const year = new Date().getFullYear();
  const half = Math.ceil(CATEGORIES.length / 2);
  return {
    brandName: 'Oriz Family',
    tagline:
      'Plain guides to family money, paperwork, parenting, weddings, relationships, senior care and pets in India.',
    columns: [
      {
        title: 'Topics',
        items: CATEGORIES.slice(0, half).map((c) => ({ title: c.title, href: listingRoute(c.slug) })),
      },
      {
        title: 'More topics',
        items: CATEGORIES.slice(half).map((c) => ({ title: c.title, href: listingRoute(c.slug) })),
      },
      {
        title: 'Oriz',
        items: [
          { title: 'All blogs', href: 'https://oriz.in/blog/' },
          { title: 'Free tools', href: 'https://oriz.in/tools/' },
          { title: 'Privacy policy', href: 'https://oriz.in/legal/privacy/' },
          { title: 'Source code (MIT)', href: 'https://github.com/chirag127/oriz-blog-family' },
        ],
      },
    ],
    bottom: `© ${year} Oriz by Chirag Singhal. General information, not legal, tax, medical or financial advice.`,
  };
}
