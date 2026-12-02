import type { MetadataRoute } from 'next';
import { connection } from 'next/server';
import { absoluteSiteUrl } from '@/lib/site';

export default async function robots(): Promise<MetadataRoute.Robots> {
  await connection();
  const sitemapUrl = absoluteSiteUrl('/sitemap.xml');

  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    ...(sitemapUrl ? { sitemap: sitemapUrl } : {}),
  };
}
