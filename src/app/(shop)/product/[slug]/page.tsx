import { cache, Suspense } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowLeft,
  Banknote,
  LockKeyhole,
  PackageCheck,
  Send,
} from 'lucide-react';
import { connection } from 'next/server';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import TelegramOrderButton from '@/components/cart/TelegramOrderButton';
import ProductCard, {
  type ProductCardData,
} from '@/components/product/ProductCard';
import { db } from '@/prisma/db';
import { BRAND_NAME, TELEGRAM_SUPPORT_URL } from '@/lib/brand';
import { isExternalImageUrl } from '@/lib/image';
import { formatToman } from '@/lib/money';
import { absoluteSiteUrl, createPageMetadata } from '@/lib/site';

const getProductBySlug = cache(async (slug: string) => {
  await connection();
  return db.orm.public.Product.where({ slug }).first();
});

function decodeProductSlug(slug: string) {
  try {
    return decodeURIComponent(slug);
  } catch (error) {
    if (error instanceof URIError) return '';
    throw error;
  }
}

export async function generateMetadata({
  params,
}: PageProps<'/product/[slug]'>): Promise<Metadata> {
  const slug = decodeProductSlug((await params).slug);
  const product = await getProductBySlug(slug);

  if (!product) {
    return {
      title: 'محصول پیدا نشد',
      robots: { index: false, follow: false },
    };
  }

  const description = `خرید ${product.name} از ${BRAND_NAME}. ثبت سفارش فقط از طریق پشتیبانی تلگرام انجام می‌شود؛ پرداخت هنگام تحویل و پس از بررسی کالا است.`;

  return createPageMetadata({
    title: `خرید ${product.name}`,
    description,
    keywords: [`خرید ${product.name}`, product.name],
    path: `/product/${encodeURIComponent(product.slug)}`,
    image: product.image,
  });
}

export default function ProductPage({
  params,
}: PageProps<'/product/[slug]'>) {
  return (
    <Suspense
      fallback={
        <div
          aria-label="در حال بارگذاری محصول"
          aria-busy="true"
          className="min-h-96 animate-pulse rounded-3xl bg-white"
        />
      }
    >
      <ProductContent params={params} />
    </Suspense>
  );
}

async function ProductContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const slug = decodeProductSlug((await params).slug);
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const [category, relatedProducts] = await Promise.all([
    db.orm.public.Category.where({ id: product.categoryId }).first(),
    db.orm.public.Product.where({ categoryId: product.categoryId })
      .orderBy((item) => item.createdAt.desc())
      .limit(5)
      .all(),
  ]);

  const relatedCards: ProductCardData[] = relatedProducts
    .filter((item) => item.id !== product.id)
    .map((item) => ({
      ...item,
      category: category ? { name: category.name } : undefined,
    }));

  const productUrl = absoluteSiteUrl(`/product/${encodeURIComponent(product.slug)}`);
  const imageUrl = isExternalImageUrl(product.image)
    ? product.image
    : absoluteSiteUrl(product.image);
  const productJsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    brand: { '@type': 'Brand', name: BRAND_NAME },
    description: `خرید ${product.name} از ${BRAND_NAME}`,
    ...(productUrl ? { url: productUrl } : {}),
    ...(imageUrl ? { image: imageUrl } : {}),
    ...(category ? { category: category.name } : {}),
  }).replace(/</g, '\\u003c');

  return (
    <div className="space-y-10 pb-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: productJsonLd }}
      />
      <nav aria-label="مسیر صفحه" className="text-sm text-stone-500">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/" className="hover:text-emerald-800">
              خانه
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href="/shop" className="hover:text-emerald-800">
              فروشگاه
            </Link>
          </li>
          {category && (
            <>
              <li aria-hidden="true">/</li>
              <li>
                <Link
                  href={`/category/${category.slug}`}
                  className="hover:text-emerald-800"
                >
                  {category.name}
                </Link>
              </li>
            </>
          )}
        </ol>
      </nav>

      <section className="grid items-start gap-6 lg:grid-cols-2 lg:gap-10">
        <div className="relative aspect-square overflow-hidden rounded-3xl border border-stone-100 bg-white shadow-sm">
          <Image
            src={product.image}
            alt={product.name}
            fill
            preload
            unoptimized={isExternalImageUrl(product.image)}
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-contain p-4 sm:p-8"
          />
          {product.isBestseller && (
            <span className="absolute right-4 top-4 rounded-full bg-emerald-800 px-3 py-1.5 text-xs font-bold text-white">
              محبوب مشتریان
            </span>
          )}
        </div>

        <div className="rounded-3xl border border-stone-100 bg-white p-5 shadow-sm sm:p-8">
          {category && (
            <Link
              href={`/category/${category.slug}`}
              className="text-sm font-bold text-emerald-700 hover:underline"
            >
              {category.name}
            </Link>
          )}
          <h1 className="mt-2 text-2xl font-black leading-relaxed text-stone-950 sm:text-3xl">
            {product.name}
          </h1>

          <div className="mt-5 border-y border-stone-100 py-5">
            <p className="text-xs font-medium text-stone-500">قیمت محصول</p>
            <p className="mt-1 text-xl font-black text-emerald-900">
              {product.price > 0
                ? formatToman(product.price)
                : 'پس از تأیید موجودی در تلگرام اعلام می‌شود'}
            </p>
          </div>

          {product.details && (
            <div className="mt-5 rounded-2xl bg-stone-50 p-4">
              <h2 className="text-sm font-black text-stone-900">
                مشخصات و نکات محصول
              </h2>
              <p className="mt-3 whitespace-pre-line text-sm leading-7 text-stone-700">
                {product.details}
              </p>
            </div>
          )}

          <ul className="mt-5 space-y-3">
            <li className="flex items-center gap-2 text-sm text-stone-700">
              <LockKeyhole className="size-4 text-emerald-700" />
              بسته‌بندی محرمانه
            </li>
            <li className="flex items-center gap-2 text-sm text-stone-700">
              <Banknote className="size-4 text-emerald-700" />
              بدون پیش‌پرداخت؛ پرداخت هنگام تحویل
            </li>
            <li className="flex items-center gap-2 text-sm text-stone-700">
              <PackageCheck className="size-4 text-emerald-700" />
              بررسی و آزمایش کالا پیش از پرداخت
            </li>
            <li className="flex items-center gap-2 text-sm text-stone-700">
              <Send className="size-4 text-emerald-700" />
              ثبت سفارش فقط از طریق پشتیبانی تلگرام
            </li>
          </ul>

          <TelegramOrderButton
            className="mt-7 h-12 w-full rounded-full bg-emerald-800 text-base font-bold hover:bg-emerald-900"
          />
          <a
            href={TELEGRAM_SUPPORT_URL}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full border border-stone-200 text-sm font-bold text-stone-700 transition hover:border-sky-300 hover:bg-sky-50 hover:text-sky-800"
          >
            <Send aria-hidden="true" className="size-4" />
            پرسش و ثبت سفارش از طریق پشتیبانی تلگرام
          </a>
        </div>
      </section>

      {relatedCards.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-end justify-between gap-3">
            <div>
              <p className="text-xs font-bold text-emerald-700">
                برای انتخاب بیشتر
              </p>
              <h2 className="mt-1 text-xl font-black text-stone-900">
                محصولات مرتبط
              </h2>
            </div>
            {category && (
              <Link
                href={`/category/${category.slug}`}
                className="inline-flex items-center gap-1 text-sm font-bold text-emerald-800"
              >
                همه دسته
                <ArrowLeft aria-hidden="true" className="size-4" />
              </Link>
            )}
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {relatedCards.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
