'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/components/cart/CartProvider';
import { isExternalImageUrl } from '@/lib/image';
import { formatToman } from '@/lib/money';

export default function CartPageContent() {
  const {
    items,
    itemCount,
    subtotal,
    isReady,
    storageIssue,
    setQuantity,
    removeItem,
  } = useCart();

  if (!isReady) {
    return (
      <div
        aria-label="در حال بارگذاری سبد خرید"
        aria-busy="true"
        className="min-h-72 animate-pulse rounded-3xl bg-white"
      />
    );
  }

  const allPricesKnown = items.every(({ product }) => product.price > 0);

  return (
    <section className="space-y-6 pb-10">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-sm font-bold text-emerald-700">خرید شما</p>
          <h1 className="mt-1 text-2xl font-black text-stone-950">سبد خرید</h1>
        </div>
        {items.length > 0 && (
          <span className="text-sm text-stone-500">
            {itemCount.toLocaleString('fa-IR')} عدد محصول
          </span>
        )}
      </header>

      {storageIssue && (
        <p
          role="alert"
          className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900"
        >
          {storageIssue}
        </p>
      )}

      {items.length === 0 ? (
        <div className="flex min-h-72 flex-col items-center justify-center rounded-3xl border border-dashed border-stone-300 bg-white px-6 text-center">
          <span className="flex size-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
            <ShoppingBag aria-hidden="true" className="size-7" />
          </span>
          <h2 className="mt-4 text-lg font-black text-stone-900">
            سبد خرید شما خالی است
          </h2>
          <p className="mt-2 max-w-md text-sm leading-7 text-stone-500">
            از بین دسته‌بندی‌ها محصول موردنظرتان را پیدا کنید و به سبد اضافه کنید.
          </p>
          <Button
            className="mt-5 rounded-full bg-emerald-800 px-5 hover:bg-emerald-900"
            render={<Link href="/shop" />}
          >
            رفتن به فروشگاه
            <ArrowLeft aria-hidden="true" className="size-4" />
          </Button>
        </div>
      ) : (
        <div className="grid items-start gap-5 lg:grid-cols-[1fr_21rem]">
          <div className="space-y-3">
            {items.map(({ product, quantity }) => (
              <article
                key={product.id}
                className="flex min-w-0 gap-3 rounded-2xl border border-stone-100 bg-white p-3 shadow-sm sm:gap-4 sm:p-4"
              >
                <Link
                  href={`/product/${product.slug}`}
                  className="relative size-24 shrink-0 overflow-hidden rounded-xl bg-stone-100 sm:size-28"
                >
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    unoptimized={isExternalImageUrl(product.image)}
                    sizes="112px"
                    className="object-cover"
                  />
                </Link>

                <div className="flex min-w-0 flex-1 flex-col justify-between gap-3 sm:flex-row sm:items-center">
                  <div className="min-w-0">
                    {product.category && (
                      <p className="truncate text-xs text-stone-500">
                        {product.category.name}
                      </p>
                    )}
                    <Link
                      href={`/product/${product.slug}`}
                      className="mt-1 block line-clamp-2 text-sm font-bold leading-6 text-stone-900 hover:text-emerald-800"
                    >
                      {product.name}
                    </Link>
                    <p className="mt-1 text-sm font-black text-emerald-900">
                      {product.price > 0
                        ? formatToman(product.price)
                        : 'قیمت نیازمند استعلام'}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-3 sm:flex-col sm:items-end">
                    <div className="flex items-center gap-1 rounded-full border border-stone-200 p-1">
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-sm"
                        aria-label={`افزایش تعداد ${product.name}`}
                        onClick={() => setQuantity(product.id, quantity + 1)}
                      >
                        <Plus className="size-4" />
                      </Button>
                      <span className="min-w-7 text-center text-sm font-bold">
                        {quantity.toLocaleString('fa-IR')}
                      </span>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-sm"
                        aria-label={`کاهش تعداد ${product.name}`}
                        disabled={quantity <= 1}
                        onClick={() => setQuantity(product.id, quantity - 1)}
                      >
                        <Minus className="size-4" />
                      </Button>
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="text-rose-700 hover:bg-rose-50 hover:text-rose-800"
                      onClick={() => removeItem(product.id)}
                    >
                      <Trash2 aria-hidden="true" className="size-4" />
                      حذف
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <aside className="space-y-4 rounded-2xl border border-stone-100 bg-white p-5 shadow-sm lg:sticky lg:top-24">
            <h2 className="text-base font-black text-stone-900">
              خلاصه سفارش
            </h2>
            <p className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs leading-6 text-amber-950">
              این سبد سفارش نهایی نیست؛ ثبت سفارش فقط در تلگرام انجام می‌شود.
              پیش‌پرداخت ندارید و کالا را پیش از پرداخت بررسی می‌کنید.
            </p>
            <div className="flex justify-between gap-3 text-sm text-stone-600">
              <span>جمع محصولات</span>
              <span className="font-bold text-stone-900">
                {allPricesKnown
                  ? formatToman(subtotal)
                  : 'پس از تأیید در تلگرام'}
              </span>
            </div>
            <p className="border-t border-dashed border-stone-200 pt-3 text-xs leading-6 text-stone-500">
              هزینه ارسال و هماهنگی نهایی سفارش هنگام ثبت با پشتیبانی انجام می‌شود.
            </p>
            <Button
              className="h-11 w-full rounded-full bg-emerald-800 font-bold hover:bg-emerald-900"
              render={<Link href="/checkout" />}
            >
              ادامه ثبت سفارش
              <ArrowLeft aria-hidden="true" className="size-4" />
            </Button>
            <Link
              href="/shop"
              className="block text-center text-xs font-semibold text-emerald-800 hover:underline"
            >
              بازگشت به فروشگاه
            </Link>
          </aside>
        </div>
      )}
    </section>
  );
}
