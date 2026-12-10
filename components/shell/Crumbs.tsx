'use client';

import { type Crumb, SiteBreadcrumbs } from '@chirag127/layout';
import Link from 'next/link';

/** Kit breadcrumbs with next/link (a client component cannot receive Link from a server page). */
export function Crumbs({ items }: { readonly items: readonly Crumb[] }) {
  return <SiteBreadcrumbs items={items} linkComponent={Link} className="mb-4" />;
}
