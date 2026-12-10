import { Suspense } from 'react';
import Link from 'next/link';
import { ArrowLeft, PackageSearch } from 'lucide-react';
import { connection } from 'next/server';
import ProductCard, {
  type ProductCardData,
} from '@/components/product/ProductCard';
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
import { createPageMetadata } from '@/lib/site';

export const metadata = createPageMetadata({
  title: 'خرید دیلدو، ویبراتور و لوازم بزرگسالان',
  description:
    'خرید دیلدو و دسته‌بندی‌های محصولات بزرگسالان لاویولا را مرور کنید. برای ثبت سفارش با پشتیبانی تلگرام هماهنگ کنید.',
  path: '/shop',
  keywords: ['خرید دیلدو', 'فروشگاه دیلدو', 'ویبراتور', 'باتم پلاگ'],
});

export default function ShopPage({
  searchParams,
}: PageProps<'/shop'>) {
  return (
    <div className="space-y-5 pb-10">
      <header>
        <p className="text-sm font-bold text-emerald-700">انتخاب مطمئن شما</p>
        <h1 className="mt-1 text-2xl font-black text-stone-950">
          فروشگاه محصولات
        </h1>
        <p className="mt-2 text-sm text-stone-500">
          محصولات را جستجو و بر اساس دسته‌بندی مرتب کنید.
        </p>
      </header>
      <h2
        id="shop-results-heading"
        className="text-lg font-bold text-stone-900"
      >
        دسته‌بندی‌ها و محصولات
      </h2>
      <Suspense
        fallback={
          <div
            aria-label="در حال بارگذاری فروشگاه"
            aria-busy="true"
            className="min-h-96 animate-pulse rounded-3xl bg-white"
          />
        }
      >
        <ShopContent searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function ShopContent({
  searchParams,
}: {
  searchParams: Promise<{
    q?: string | string[];
    category?: string | string[];
    sort?: string | string[];
    page?: string | string[];
  }>;
}) {
  await connection();
  const params = await searchParams;
  const [categories] = await Promise.all([
    db.orm.public.Category.orderBy((category) => category.name.asc()).all(),
  ]);
  const query = getSearchParam(params.q);
  const selectedCategorySlug = getSearchParam(params.category);
  const selectedCategory = categories.find(
    (category) => category.slug === selectedCategorySlug,
  );
  const sort = getCatalogSort(params.sort);
  const result = await getCatalogPage({
    categoryId: selectedCategory?.id,
    query,
    page: getCatalogPageNumber(params.page),
    sort,
  });
  const { products } = result;
  const visibleCategories: HomeCategory[] = categories.length
    ? categories
    : fallbackCategories;
  const categoryNames = new Map(
    categories.map((category) => [category.id, category.name]),
  );
  const productCards: ProductCardData[] = products.map((product) => {
    const categoryName = categoryNames.get(product.categoryId);
    return {
      ...product,
      category: categoryName ? { name: categoryName } : undefined,
    };
  });

  return (
    <section
      aria-labelledby="shop-results-heading"
      className="space-y-6 pb-10"
    >
      <p className="text-sm text-stone-500">
        {result.total.toLocaleString('fa-IR')} محصول
      </p>

      <CatalogFilters
        action="/shop"
        query={query}
        sort={sort}
        categories={visibleCategories}
        selectedCategory={selectedCategory?.slug}
      />

      <nav
        aria-label="فیلتر دسته‌بندی محصولات"
        className="flex gap-2 overflow-x-auto pb-2"
      >
        {visibleCategories.map((category) => (
          <Link
            key={category.id}
            href={`/category/${category.slug}`}
            className="shrink-0 rounded-full border border-stone-200 bg-white px-4 py-2 text-sm font-semibold text-stone-700 transition hover:border-emerald-300 hover:text-emerald-800"
          >
            {category.name}
          </Link>
        ))}
      </nav>

      {productCards.length > 0 ? (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5">
          {productCards.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="flex min-h-72 flex-col items-center justify-center rounded-3xl border border-dashed border-stone-300 bg-white px-6 text-center">
          <span className="flex size-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-800">
            <PackageSearch aria-hidden="true" className="size-7" />
          </span>
          <h2 className="mt-4 text-lg font-black text-stone-900">
            {query || selectedCategory
              ? 'محصولی با این فیلترها پیدا نشد'
              : 'محصولات فروشگاه به‌زودی اضافه می‌شوند'}
          </h2>
          <p className="mt-2 max-w-md text-sm leading-7 text-stone-500">
            {query || selectedCategory
              ? 'عبارت جستجو یا دسته‌بندی را تغییر دهید و دوباره امتحان کنید.'
              : 'هنوز محصولی در کاتالوگ ثبت نشده است. برای راهنمایی خرید یا اطلاع از موجودی جدید با ما در ارتباط باشید.'}
          </p>
          <Link
            href="/contact"
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-emerald-800 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-emerald-900"
          >
            راهنمای خرید
            <ArrowLeft aria-hidden="true" className="size-4" />
          </Link>
        </div>
      )}

      <CatalogPagination
        action="/shop"
        page={result.page}
        pageCount={result.pageCount}
        query={query}
        category={selectedCategory?.slug}
        sort={sort}
      />
    </section>
  );
}
