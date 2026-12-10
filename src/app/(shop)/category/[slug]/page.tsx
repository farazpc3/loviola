import { cache, Suspense } from 'react';
import { connection } from 'next/server';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import ProductCard from '@/components/product/ProductCard';
import CatalogFilters from '@/components/catalog/CatalogFilters';
import CatalogPagination from '@/components/catalog/CatalogPagination';
import {
  fallbackCategories,
  type HomeCategory,
} from '@/components/home/HomeCategories';
import {
  getCatalogPage,
  getCatalogPageNumber,
  getCatalogSort,
  getSearchParam,
} from '@/lib/catalog';
import { db } from '@/prisma/db';
import { BRAND_NAME } from '@/lib/brand';
import { createPageMetadata } from '@/lib/site';

const getCategoryBySlug = cache(async (slug: string) => {
  await connection();
  return db.orm.public.Category.where({ slug }).first();
});

export async function generateMetadata({
  params,
}: PageProps<'/category/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);
  const fallbackCategory = fallbackCategories.find((item) => item.slug === slug);
  const categoryName = category?.name ?? fallbackCategory?.name;

  if (!categoryName) {
    return {
      title: 'دسته‌بندی پیدا نشد',
      robots: { index: false, follow: false },
    };
  }

  const description = `خرید ${categoryName} از ${BRAND_NAME}؛ محصولات دسته‌بندی ${categoryName} را ببینید. برای موجودی و ثبت سفارش با پشتیبانی تلگرام هماهنگ کنید.`;

  return createPageMetadata({
    title: `خرید ${categoryName}`,
    description,
    keywords: [`خرید ${categoryName}`, categoryName],
    ...(category
      ? { path: `/category/${encodeURIComponent(category.slug)}` }
      : { robots: { index: false, follow: false } }),
  });
}

export default function CategoryPage({
  params,
  searchParams,
}: PageProps<'/category/[slug]'>) {
  return (
    <Suspense
      fallback={
        <div
          aria-label="در حال بارگذاری محصولات"
          aria-busy="true"
          className="min-h-72 animate-pulse rounded-2xl bg-white"
        />
      }
    >
      <CategoryContent params={params} searchParams={searchParams} />
    </Suspense>
  );
}

async function CategoryContent({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{
    q?: string | string[];
    sort?: string | string[];
    page?: string | string[];
  }>;
}) {
  const [{ slug }, queryParams] = await Promise.all([
    params,
    searchParams,
  ]);
  const category = await getCategoryBySlug(slug);
  const fallbackCategory: HomeCategory | undefined = fallbackCategories.find(
    (item) => item.slug === slug,
  );
  const categoryName = category?.name ?? fallbackCategory?.name;

  if (!categoryName) notFound();

  const query = getSearchParam(queryParams.q);
  const sort = getCatalogSort(queryParams.sort);
  const result = category
    ? await getCatalogPage({
        categoryId: category.id,
        query,
        page: getCatalogPageNumber(queryParams.page),
        sort,
      })
    : { products: [], total: 0, page: 1, pageCount: 0 };
  const products = result.products;

  return (
    <section className="space-y-5 pb-10">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-emerald-700">
            دسته‌بندی محصولات
          </p>
          <h1 className="mt-1 text-2xl font-black text-stone-950">
            {categoryName}
          </h1>
          <p className="mt-2 text-sm text-stone-500">
            {query
              ? `نتایج جستجو برای «${query}»`
              : 'محصولات منتخب را بررسی و با خیال آسوده انتخاب کنید.'}
          </p>
        </div>
        {result.total > 0 && (
          <span className="text-sm text-stone-500">
            {result.total.toLocaleString('fa-IR')} محصول
          </span>
        )}
      </header>

      <CatalogFilters
        action={`/category/${slug}`}
        query={query}
        sort={sort}
      />

      {products.length > 0 ? (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={{ ...product, category: { name: categoryName } }}
            />
          ))}
        </div>
      ) : (
        <div className="flex min-h-56 flex-col items-center justify-center rounded-2xl border border-dashed border-stone-300 bg-white/70 px-6 text-center">
          <h2 className="text-base font-bold text-stone-900">
            {query
              ? 'محصولی با این عبارت در این دسته‌بندی پیدا نشد'
              : 'محصولی در این دسته‌بندی موجود نیست'}
          </h2>
          <p className="mt-2 text-sm leading-6 text-stone-500">
            محصولات این دسته‌بندی به‌زودی اضافه می‌شوند.
          </p>
        </div>
      )}

      {category && (
        <CatalogPagination
          action={`/category/${slug}`}
          page={result.page}
          pageCount={result.pageCount}
          query={query}
          sort={sort}
        />
      )}
    </section>
  );
}
