import type { MetadataRoute } from 'next';
import { connection } from 'next/server';
import { getDb } from '@/prisma/db';
import { getSiteUrl } from '@/lib/site';

const staticRoutes = [
  { path: '/', priority: 1, changeFrequency: 'weekly' },
  { path: '/shop', priority: 0.9, changeFrequency: 'daily' },
  { path: '/about', priority: 0.5, changeFrequency: 'monthly' },
  { path: '/faq', priority: 0.5, changeFrequency: 'monthly' },
  { path: '/contact', priority: 0.5, changeFrequency: 'monthly' },
  { path: '/legal/privacy', priority: 0.2, changeFrequency: 'yearly' },
  { path: '/legal/shipping', priority: 0.3, changeFrequency: 'monthly' },
  { path: '/legal/terms', priority: 0.2, changeFrequency: 'yearly' },
] as const satisfies readonly {
  path: string;
  priority: number;
  changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'];
}[];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connection();
  const siteUrl = getSiteUrl();
  if (!siteUrl) return [];

  const db = getDb();

  const [categories, products] = await Promise.all([
    db.orm.public.Category.orderBy((category) => category.name.asc()).all(),
    db.orm.public.Product.orderBy((product) => product.createdAt.desc()).all(),
  ]);

  return [
    ...staticRoutes.map((route) => ({
      url: new URL(route.path, siteUrl).toString(),
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...categories.map((category) => ({
      url: new URL(`/category/${encodeURIComponent(category.slug)}`, siteUrl).toString(),
      changeFrequency: 'weekly' as const,
      priority: 0.7,
      lastModified: category.createdAt,
    })),
    ...products.map((product) => ({
      url: new URL(`/product/${encodeURIComponent(product.slug)}`, siteUrl).toString(),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
      lastModified: product.updatedAt,
    })),
  ];
}
