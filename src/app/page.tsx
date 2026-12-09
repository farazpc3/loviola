import { Suspense } from 'react';
import { PackageSearch } from 'lucide-react';
import Link from 'next/link';
import { cacheLife } from 'next/cache';
import { connection } from 'next/server';
import HomeCategories from '@/components/home/HomeCategories';
import HomeHero from '@/components/home/HomeHero';
import ProductSection from '@/components/home/ProductSection';
import StoreMarquee from '@/components/home/StoreMarquee';
import { getDb } from '@/prisma/db';
import { BRAND_NAME, BRAND_NAME_FA } from '@/lib/brand';
import { createPageMetadata, getSiteUrl } from '@/lib/site';

const CATEGORY_RAIL_SLUGS = ['dildo', 'vibrator', 'butt-plug', 'bdsm'] as const;
const CATEGORY_RAIL_SIZE = 6;
const siteUrl = getSiteUrl();
const websiteJsonLd = siteUrl
  ? JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: BRAND_NAME,
      alternateName: BRAND_NAME_FA,
      url: siteUrl.toString(),
      inLanguage: 'fa-IR',
    }).replace(/</g, '\\u003c')
  : undefined;

export const metadata = createPageMetadata({
  title: 'فروشگاه محصولات بزرگسالان',
  description:
    'کاتالوگ محصولات بزرگسالان شاپ هورنی را ببینید. ثبت سفارش فقط از طریق پشتیبانی تلگرام است؛ پرداخت هنگام تحویل و پس از بررسی کالا انجام می‌شود.',
  path: '/',
});

export default function Homepage() {
  return (
    <>
      {websiteJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: websiteJsonLd }}
        />
      )}
      <div className="space-y-10 bg-[#FAF9F6] pb-8">
        <HomeHero />
        <HomeBuyingGuide />
        <Suspense fallback={<HomepageFallback />}>
          <HomepageContent />
        </Suspense>
      </div>
    </>
  );
}

async function HomepageContent() {
  await connection();
  const { categories, latestProducts, categorySections } =
    await getHomepageData();

  const bestsellers = latestProducts.filter((product) => product.isBestseller);

  return (
    <>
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
    </>
  );
}

async function getHomepageData() {
  'use cache';
  cacheLife({ stale: 1, revalidate: 2, expire: 10 });

  const db = getDb();

  const [categories, latestProducts] = await Promise.all([
    db.orm.public.Category.orderBy((category) => category.createdAt.asc()).all(),
    db.orm.public.Product.include('category')
      .orderBy((product) => product.createdAt.desc())
      .limit(24)
      .all(),
  ]);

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

  return { categories, latestProducts, categorySections };
}

function HomeBuyingGuide() {
  return (
    <section
      aria-labelledby="buying-guide-heading"
      className="space-y-5 rounded-3xl border border-stone-100 bg-white p-5 shadow-sm sm:p-8"
    >
      <header className="max-w-3xl">
        <p className="text-sm font-bold text-emerald-700">راهنمای خرید</p>
        <h2
          id="buying-guide-heading"
          className="mt-1 text-xl font-black text-stone-900 sm:text-2xl"
        >
          راهنمای انتخاب و سفارش محصولات
        </h2>
        <p className="mt-3 text-sm leading-7 text-stone-600">
          برای انتخاب آگاهانه، ابتدا کاربرد و ترجیح خود را مشخص کنید و سپس
          دسته‌بندی‌ها، تصاویر، نام و اطلاعات درج‌شده در صفحه هر محصول را
          بخوانید. در شاپ هورنی می‌توانید محصولات بزرگسالان را آنلاین بررسی
          کنید و پیش از تصمیم‌گیری برای پرسش درباره مشخصات، قیمت یا موجودی از
          پشتیبانی راهنمایی بگیرید.
        </p>
      </header>

      <div className="grid gap-5 text-sm leading-7 text-stone-600 md:grid-cols-3">
        <article>
          <h3 className="font-bold text-stone-900">انتخاب دسته‌بندی مناسب</h3>
          <p className="mt-2">
            از صفحه{' '}
            <Link
              href="/shop"
              className="font-semibold text-emerald-800 underline underline-offset-4"
            >
              فروشگاه محصولات
            </Link>{' '}
            همه گروه‌ها را مرور کنید یا مستقیماً سراغ{' '}
            <Link
              href="/category/dildo"
              className="font-semibold text-emerald-800 underline underline-offset-4"
            >
              محصولات دیلدو
            </Link>{' '}
            و{' '}
            <Link
              href="/category/vibrator"
              className="font-semibold text-emerald-800 underline underline-offset-4"
            >
              ویبراتور
            </Link>{' '}
            بروید. دسته‌بندی مرتبط کمک می‌کند زودتر به گزینه‌های مناسب برسید.
            نام محصول و توضیحات موجود را با نیاز خود مقایسه کنید و اگر بین چند
            انتخاب مردد هستید، برای راهنمایی بیشتر با پشتیبانی تماس بگیرید.
          </p>
        </article>

        <article>
          <h3 className="font-bold text-stone-900">بررسی مشخصات و قیمت</h3>
          <p className="mt-2">
            در صفحه هر کالا تصاویر، نام و قیمت درج‌شده را بررسی کنید. اگر قیمت
            نمایش داده نمی‌شود یا برای موجودی و ویژگی‌ها توضیح بیشتری لازم
            دارید، پیش از نهایی کردن سفارش از پشتیبانی تلگرام سؤال کنید. قیمت
            نهایی، موجودی، هزینه ارسال و زمان تقریبی تحویل را پیش از تأیید
            سفارش هماهنگ کنید؛ اطلاعاتی را که در صفحه محصول درج نشده، حدس
            نزنید.
          </p>
        </article>

        <article>
          <h3 className="font-bold text-stone-900">ثبت سفارش و دریافت کالا</h3>
          <p className="mt-2">
            ثبت سفارش از طریق{' '}
            <Link
              href="/contact"
              className="font-semibold text-emerald-800 underline underline-offset-4"
            >
              پشتیبانی شاپ هورنی
            </Link>{' '}
            انجام می‌شود؛ دیدن محصول یا افزودن آن به سبد خرید به‌تنهایی سفارش
            نهایی نیست. نام کالا و تعداد موردنظر را برای هماهنگی ارسال اعلام
            کنید. سفارش‌ها با بسته‌بندی محرمانه ارسال می‌شوند و امکان بررسی
            کالا پیش از پرداخت هنگام تحویل فراهم است. پیش از ثبت،{' '}
            <Link
              href="/legal/shipping"
              className="font-semibold text-emerald-800 underline underline-offset-4"
            >
              شرایط ارسال و تحویل
            </Link>{' '}
            و{' '}
            <Link
              href="/faq"
              className="font-semibold text-emerald-800 underline underline-offset-4"
            >
              پاسخ پرسش‌های متداول
            </Link>{' '}
            را هم بخوانید.
          </p>
        </article>
      </div>
    </section>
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
