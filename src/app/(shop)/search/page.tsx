import { Suspense } from 'react';
import Link from 'next/link';
import { connection } from 'next/server';
import ProductCard from '@/components/product/ProductCard';
import CatalogFilters from '@/components/catalog/CatalogFilters';
import CatalogPagination from '@/components/catalog/CatalogPagination';
import {
  getCatalogPage,
  getCatalogPageNumber,
  getCatalogSort,
  getSearchParam,
} from '@/lib/catalog';
import { createPageMetadata } from '@/lib/site';

export const metadata = createPageMetadata({
  title: 'جستجوی محصولات',
  description: 'جستجوی محصولات در کاتالوگ شاپ هورنی.',
  robots: { index: false, follow: true },
});

export default function SearchPage({
  searchParams,
}: PageProps<'/search'>) {
  return (
    <Suspense
      fallback={
        <div
          aria-label="در حال جستجوی محصولات"
          aria-busy="true"
          className="min-h-72 animate-pulse rounded-3xl bg-white"
        />
      }
    >
      <SearchContent searchParams={searchParams} />
    </Suspense>
  );
}

async function SearchContent({
  searchParams,
}: {
  searchParams: Promise<{
    q?: string | string[];
    sort?: string | string[];
    page?: string | string[];
  }>;
}) {
  await connection();
  const params = await searchParams;
  const query = getSearchParam(params.q);
  const sort = getCatalogSort(params.sort);
  const result = query
    ? await getCatalogPage({
        query,
        page: getCatalogPageNumber(params.page),
        sort,
      })
    : undefined;
  const products = result?.products ?? [];

  return (
    <section className="space-y-5 pb-10">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
        <p className="text-sm font-bold text-emerald-700">جستجوی فروشگاه</p>
        <h1 className="mt-1 text-2xl font-black text-stone-950">
          {query ? `نتایج «${query}»` : 'جستجوی محصول'}
        </h1>
        </div>
        {result && (
          <span className="text-sm text-stone-500">
            {result.total.toLocaleString('fa-IR')} محصول
          </span>
        )}
      </header>

      <CatalogFilters action="/search" query={query} sort={sort} />

      {products.length > 0 ? (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="flex min-h-60 flex-col items-center justify-center rounded-3xl border border-dashed border-stone-300 bg-white px-6 text-center">
          <h2 className="text-lg font-black text-stone-900">
            {query
              ? 'محصولی با این عبارت پیدا نشد'
              : 'عبارت موردنظرتان را جستجو کنید'}
          </h2>
          <p className="mt-2 text-sm leading-7 text-stone-500">
            {query
              ? 'املای واژه را بررسی کنید یا از دسته‌بندی‌های فروشگاه کمک بگیرید.'
              : 'نام محصول را در کادر جستجوی بالای صفحه وارد کنید.'}
          </p>
          <Link
            href="/shop"
            className="mt-4 text-sm font-bold text-emerald-800 hover:underline"
          >
            رفتن به فروشگاه
          </Link>
        </div>
      )}

      {result && (
        <CatalogPagination
          action="/search"
          page={result.page}
          pageCount={result.pageCount}
          query={query}
          sort={sort}
        />
      )}
    </section>
  );
}
