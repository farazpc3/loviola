import { Suspense } from 'react';
import { connection } from 'next/server';
import { notFound } from 'next/navigation';
import ProductCard from '@/components/product/ProductCard';
import {
  fallbackCategories,
  type HomeCategory,
} from '@/components/home/HomeCategories';
import { db } from '@/prisma/db';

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
  searchParams: Promise<{ sort?: string }>;
}) {
  await connection();
  const [{ slug }, { sort = 'newest' }] = await Promise.all([
    params,
    searchParams,
  ]);
  const category = await db.orm.public.Category.where({ slug }).first();
  const fallbackCategory: HomeCategory | undefined = fallbackCategories.find(
    (item) => item.slug === slug,
  );
  const categoryName = category?.name ?? fallbackCategory?.name;

  if (!categoryName) notFound();

  const products = category
    ? sort === 'price-asc'
      ? await db.orm.public.Product.where({ categoryId: category.id })
          .orderBy((product) => product.price.asc())
          .limit(24)
          .all()
      : sort === 'price-desc'
        ? await db.orm.public.Product.where({ categoryId: category.id })
            .orderBy((product) => product.price.desc())
            .limit(24)
            .all()
        : await db.orm.public.Product.where({ categoryId: category.id })
            .orderBy((product) => product.createdAt.desc())
            .limit(24)
            .all()
    : [];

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
            محصولات منتخب را بررسی و با خیال آسوده انتخاب کنید.
          </p>
        </div>
        {products.length > 0 && (
          <form
            action={`/category/${slug}`}
            className="flex items-center gap-2 text-sm text-stone-600"
          >
            <label htmlFor="sort-products">مرتب‌سازی</label>
            <select
              id="sort-products"
              name="sort"
              defaultValue={
                sort === 'price-asc' || sort === 'price-desc' ? sort : 'newest'
              }
              className="h-10 rounded-xl border border-stone-200 bg-white px-3 font-semibold text-stone-800 outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
            >
              <option value="newest">جدیدترین</option>
              <option value="price-asc">ارزان‌ترین</option>
              <option value="price-desc">گران‌ترین</option>
            </select>
            <button
              type="submit"
              className="h-10 rounded-xl bg-emerald-800 px-3 font-bold text-white hover:bg-emerald-900"
            >
              اعمال
            </button>
          </form>
        )}
      </header>

      {products.length > 0 ? (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="flex min-h-56 flex-col items-center justify-center rounded-2xl border border-dashed border-stone-300 bg-white/70 px-6 text-center">
          <h2 className="text-base font-bold text-stone-900">
            محصولی در این دسته‌بندی موجود نیست
          </h2>
          <p className="mt-2 text-sm leading-6 text-stone-500">
            محصولات این دسته‌بندی به‌زودی اضافه می‌شوند.
          </p>
        </div>
      )}
    </section>
  );
}
