import type { Metadata } from 'next';
import { BRAND_NAME } from '@/lib/brand';

export function getSiteUrl(): URL | undefined {
  const configuredUrl = process.env.SITE_URL?.trim();
  if (!configuredUrl) return undefined;

  const siteUrl = new URL(configuredUrl);
  const isLocalHost = ['localhost', '127.0.0.1'].includes(siteUrl.hostname);

  if (
    (siteUrl.protocol !== 'https:' && !(isLocalHost && siteUrl.protocol === 'http:')) ||
    siteUrl.username ||
    siteUrl.password ||
    siteUrl.pathname !== '/' ||
    siteUrl.search ||
    siteUrl.hash
  ) {
    throw new Error(
      'SITE_URL must be an HTTPS origin without a path, query, or credentials.',
    );
  }

  return siteUrl;
}

export function absoluteSiteUrl(path: string): string | undefined {
  if (!path.startsWith('/')) {
    throw new Error('Site URLs must use an absolute path starting with "/".');
  }

  const siteUrl = getSiteUrl();
  return siteUrl ? new URL(path, siteUrl).toString() : undefined;
}

export function createPageMetadata({
  title,
  description,
  path,
  robots,
  image,
  keywords,
}: {
  title: string;
  description: string;
  keywords?: string[];
  path?: string;
  robots?: Metadata['robots'];
  image?: string;
}): Metadata {
  const brandedTitle = `${title} | ${BRAND_NAME}`;
  const canonicalUrl = path ? absoluteSiteUrl(path) : undefined;
  const imageUrl = image?.startsWith('/')
    ? absoluteSiteUrl(image)
    : image;

  return {
    title: { absolute: brandedTitle },
    description,
    ...(keywords ? { keywords } : {}),
    ...(canonicalUrl
      ? {
          alternates: { canonical: canonicalUrl },
          openGraph: {
            type: 'website',
            locale: 'fa_IR',
            siteName: BRAND_NAME,
            title: brandedTitle,
            description,
            url: canonicalUrl,
            ...(imageUrl ? { images: [{ url: imageUrl, alt: title }] } : {}),
          },
        }
      : {
          openGraph: {
            type: 'website',
            locale: 'fa_IR',
            siteName: BRAND_NAME,
            title: brandedTitle,
            description,
            ...(imageUrl ? { images: [{ url: imageUrl, alt: title }] } : {}),
          },
        }),
    twitter: {
      card: imageUrl ? 'summary_large_image' : 'summary',
      title: brandedTitle,
      description,
      ...(imageUrl ? { images: [{ url: imageUrl, alt: title }] } : {}),
    },
    ...(robots ? { robots } : {}),
  };
}
