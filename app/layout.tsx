import { AdsProvider, adsInitScript } from '@chirag127/ads';
import { Analytics, ConsentBanner } from '@chirag127/consent';
import { themeInitScript } from '@chirag127/layout';
import type { Viewport } from 'next';
import type { ReactNode } from 'react';
import { BlogShell } from '@/components/shell/BlogShell';
import { hubFooter, hubNav } from '@/lib/nav';
import { pageMetadata } from '@/lib/seo';
import './globals.css';

export const metadata = pageMetadata();

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0a0a' },
  ],
  colorScheme: 'light dark',
};

export default function RootLayout({ children }: { readonly children: ReactNode }) {
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <head>
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: tiny theme init script from the kit prevents a flash */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: kit script marks ads off before paint when the visitor opted out */}
        <script dangerouslySetInnerHTML={{ __html: adsInitScript }} />
      </head>
      <body className="min-h-svh antialiased">
        {/* autoAds off: the AdSense script loads only for a visible slot, so pages without slots
            (sensitive posts, listings) never load it. */}
        <AdsProvider
          enabled={process.env.NEXT_PUBLIC_ADS_ENABLED}
          client={process.env.NEXT_PUBLIC_ADSENSE_CLIENT}
          autoAds={false}
        >
          <BlogShell nav={hubNav()} footer={hubFooter()}>
            {children}
          </BlogShell>
        </AdsProvider>
        <ConsentBanner privacyHref="https://oriz.in/legal/privacy/" />
        <Analytics
          cloudflareToken={process.env.NEXT_PUBLIC_CF_BEACON_TOKEN}
          ga4Id={process.env.NEXT_PUBLIC_GA4_ID}
          clarityId={process.env.NEXT_PUBLIC_CLARITY_ID}
        />
      </body>
    </html>
  );
}
