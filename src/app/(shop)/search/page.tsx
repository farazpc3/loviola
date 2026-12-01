import { Suspense } from 'react';
import Link from 'next/link';
import { connection } from 'next/server';
import ProductCard from '@/components/product/ProductCard';
import { db } from '@/prisma/db';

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
  searchParams: Promise<{ q?: string }>;
}) {
  await connection();
  const { q = '' } = await searchParams;
  const query = q.trim();
  const products = query
    ? await db.orm.public.Product.where((product) =>
        product.name.ilike(`%${query}%`),
      )
        .orderBy((product) => product.createdAt.desc())
        .limit(48)
        .all()
    : [];

  return (
    <section className="space-y-5 pb-10">
      <header>
        <p className="text-sm font-bold text-emerald-700">جستجوی فروشگاه</p>
        <h1 className="mt-1 text-2xl font-black text-stone-950">
          {query ? `نتایج «${query}»` : 'جستجوی محصول'}
        </h1>
      </header>

      {products.length > 0 ? (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="flex min-h-60 flex-col items-center justify-center rounded-3xl border border-dashed border-stone-300 bg-white px-6 text-center">
          <h2 className="text-lg font-black text-stone-900">
            {query ? 'محصولی با این عبارت پیدا نشد' : 'عبارت موردنظرتان را جستجو کنید'}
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
    </section>
  );
}
