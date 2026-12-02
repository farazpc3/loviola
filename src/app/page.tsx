import { Suspense } from 'react';
import { PackageSearch } from 'lucide-react';
import Link from 'next/link';
import { connection } from 'next/server';
import HomeCategories from '@/components/home/HomeCategories';
import HomeHero from '@/components/home/HomeHero';
import ProductSection from '@/components/home/ProductSection';
import StoreMarquee from '@/components/home/StoreMarquee';
import { db } from '@/prisma/db';
import { createPageMetadata } from '@/lib/site';

const CATEGORY_RAIL_SLUGS = ['dildo', 'vibrator', 'butt-plug', 'bdsm'] as const;
const CATEGORY_RAIL_SIZE = 15;

export const metadata = createPageMetadata({
  title: 'فروشگاه محصولات بزرگسالان',
  description:
    'کاتالوگ محصولات بزرگسالان شاپ هورنی را ببینید. ثبت سفارش فقط از طریق پشتیبانی تلگرام است؛ پرداخت هنگام تحویل و پس از بررسی کالا انجام می‌شود.',
  path: '/',
});

export default function Homepage() {
  return (
    <Suspense fallback={<HomepageFallback />}>
      <HomepageContent />
    </Suspense>
  );
}

async function HomepageContent() {
  await connection();

  const [categories, latestProducts] = await Promise.all([
    db.orm.public.Category.orderBy((category) => category.createdAt.asc()).all(),
    db.orm.public.Product.include('category')
      .orderBy((product) => product.createdAt.desc())
      .limit(24)
      .all(),
  ]);

  const bestsellers = latestProducts.filter((product) => product.isBestseller);

  const categorySections = (
    await Promise.all(
      CATEGORY_RAIL_SLUGS.map(async (slug) => {
        const category = categories.find((item) => item.slug === slug);
        if (!category) return undefined;

        const products = await db.orm.public.Product.where({
          categoryId: category.id,
        })
          .include('category')
          .orderBy((product) => product.createdAt.desc())
          .limit(CATEGORY_RAIL_SIZE)
          .all();

        return { category, products };
      }),
    )
  ).filter(
    (section): section is NonNullable<typeof section> =>
      section !== undefined && section.products.length > 0,
  );

  return (
    <div className="space-y-10 bg-[#FAF9F6] pb-8">
      <HomeHero />
      <HomeCategories categories={categories.slice(0, 8)} />
      <StoreMarquee />

      {bestsellers.length > 0 && (
        <ProductSection
          id="bestsellers"
          title="محبوب‌ترین محصولات"
          href="/shop"
          products={bestsellers.slice(0, 6)}
        />
      )}

      {categorySections.map(({ category, products: categoryProducts }) => (
        <ProductSection
          key={category.id}
          id={category.slug}
          title={category.name}
          href={`/category/${category.slug}`}
          products={categoryProducts}
        />
      ))}

      {latestProducts.length === 0 && (
        <div className="flex min-h-56 flex-col items-center justify-center gap-3 rounded-[1.75rem] border border-stone-100 bg-white px-6 text-center shadow-sm">
          <span className="flex size-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
            <PackageSearch aria-hidden="true" className="size-6" />
          </span>

          <div className="space-y-1">
            <h2 className="text-lg font-black text-stone-900">
              به‌زودی محصولات تازه می‌رسند
            </h2>
            <p className="max-w-sm text-sm leading-6 text-stone-500">
              در حال تکمیل مجموعه فروشگاه هستیم. برای راهنمایی یا ثبت سفارش با
              ما در ارتباط باشید.
            </p>
          </div>
          <Link
            href="/contact"
            className="mt-1 text-sm font-bold text-emerald-800 underline decoration-emerald-300 underline-offset-4 transition hover:text-emerald-950"
          >
            ارتباط با پشتیبانی
          </Link>
        </div>
      )}
    </div>
  );
}

function HomepageFallback() {
  return (
    <div
      aria-label="در حال بارگذاری صفحه فروشگاه"
      aria-busy="true"
      className="animate-pulse space-y-10 bg-[#FAF9F6] pb-8"
    >
      {/* Category skeleton */}
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-5 sm:gap-5">
        {Array.from({ length: 5 }, (_, index) => (
          <div
            key={index}
            className="flex flex-col items-center gap-2 rounded-2xl py-3"
          >
            <div className="size-14 rounded-2xl bg-stone-200" />
            <div className="h-3 w-16 rounded-full bg-stone-200" />
          </div>
        ))}
      </div>

      {/* Product skeleton */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
        {Array.from({ length: 6 }, (_, index) => (
          <div key={index} className="overflow-hidden rounded-2xl bg-white p-2">
            <div className="aspect-square rounded-xl bg-stone-200" />
            <div className="mt-3 h-3 w-3/4 rounded-full bg-stone-200" />
            <div className="mt-2 h-3 w-1/2 rounded-full bg-stone-200" />
          </div>
        ))}
      </div>
    </div>
  );
}
