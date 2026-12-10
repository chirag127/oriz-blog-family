// SEO helpers backed by @chirag127/seo.
import {
  articleJsonLd,
  type BreadcrumbItem,
  breadcrumbListJsonLd,
  buildMetadata,
  type FaqItem,
  faqPageJsonLd,
  type JsonLdObject,
  type PageInput,
  type SiteConfig,
  webSiteJsonLd,
} from '@chirag127/seo';
import type { Metadata } from 'next';
import { BASE_PATH, HUB, ORIGIN, publicPath } from './site';

export const SEO_SITE: SiteConfig = {
  name: HUB.name,
  url: `${ORIGIN}${BASE_PATH}/`,
  tagline: HUB.tagline,
  description: HUB.tagline,
  locale: HUB.locale,
  defaultOgImage: 'og-default.png',
  logoPath: 'favicon.svg',
  icons: {
    icon: [{ url: `${BASE_PATH}/favicon.svg`, type: 'image/svg+xml' }],
  },
  manifest: false,
};

export function pageMetadata(page?: PageInput): Metadata {
  return buildMetadata({ site: SEO_SITE, page });
}

export function hubWebSiteJsonLd(): JsonLdObject {
  return webSiteJsonLd({
    name: HUB.name,
    url: `${ORIGIN}${BASE_PATH}/`,
    description: HUB.tagline,
    inLanguage: 'en-IN',
  });
}

export function postArticleJsonLd(post: {
  readonly title: string;
  readonly description: string;
  readonly slug: string;
  readonly published: string;
  readonly updated: string;
  readonly author: string;
}): JsonLdObject {
  return articleJsonLd({
    headline: post.title,
    description: post.description,
    url: `${ORIGIN}${publicPath(post.slug)}`,
    datePublished: post.published,
    dateModified: post.updated,
    authorName: post.author,
    publisherName: 'Oriz',
    image: `${ORIGIN}${BASE_PATH}/og-default.png`,
  });
}

export function crumbsJsonLd(items: readonly BreadcrumbItem[]): JsonLdObject {
  return breadcrumbListJsonLd(items, ORIGIN);
}

export function faqsJsonLd(items: readonly FaqItem[]): JsonLdObject | null {
  return items.length > 0 ? faqPageJsonLd(items) : null;
}
