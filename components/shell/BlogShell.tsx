'use client';

import { type SiteFooterProps, type SiteNav, SiteShell } from '@chirag127/layout';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';
import { BASE_PATH as BASE, withBase } from '@/lib/site';

const BRAND_ICON = (
  <span
    className="grid size-7 place-items-center rounded-md bg-primary text-xs font-bold text-primary-foreground"
    aria-hidden="true"
  >
    FAM
  </span>
);

interface BlogShellProps {
  readonly nav: SiteNav;
  readonly footer: Omit<SiteFooterProps, 'linkComponent'>;
  readonly children: ReactNode;
}

/** Client wrapper around the oriz-kit shell: current path, next/link, and base-path-aware Pagefind search. */
export function BlogShell({ nav, footer, children }: BlogShellProps) {
  const pathname = usePathname() ?? '/';
  return (
    <div className="oriz-shell">
      <SiteShell
        brand={{ name: 'Oriz Family', href: '/', icon: BRAND_ICON }}
        nav={nav}
        currentPath={pathname}
        linkComponent={Link}
        footer={footer}
        contentWidth="full"
        search={{
          bundlePath: `${BASE}/pagefind/`,
          placeholder: 'Search family guides...',
          onNavigate: (url) => window.location.assign(withBase(url)),
        }}
      >
        {children}
      </SiteShell>
    </div>
  );
}
