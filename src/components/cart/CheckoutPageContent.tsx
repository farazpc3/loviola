'use client';

import Link from 'next/link';
import { ArrowLeft, CheckCircle2, LockKeyhole, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/components/cart/CartProvider';
import { TELEGRAM_CHANNEL_URL } from '@/lib/brand';
import { formatToman } from '@/lib/money';

export default function CheckoutPageContent() {
  const { items, subtotal, isReady } = useCart();

  if (!isReady) {
    return (
      <div
        aria-label="در حال بارگذاری خلاصه سفارش"
        aria-busy="true"
        className="min-h-72 animate-pulse rounded-3xl bg-white"
      />
    );
  }

  if (items.length === 0) {
    return (
      <section className="flex min-h-72 flex-col items-center justify-center rounded-3xl border border-stone-100 bg-white px-6 text-center">
        <h1 className="text-xl font-black text-stone-900">
          هنوز محصولی برای سفارش ندارید
        </h1>
        <Button
          className="mt-5 rounded-full bg-emerald-800 hover:bg-emerald-900"
          render={<Link href="/shop" />}
        >
          مشاهده فروشگاه
          <ArrowLeft className="size-4" />
        </Button>
      </section>
    );
  }

  const allPricesKnown = items.every(({ product }) => product.price > 0);

  return (
    <section className="mx-auto w-full max-w-3xl space-y-6 pb-10">
      <header>
        <p className="text-sm font-bold text-emerald-700">گام پایانی</p>
        <h1 className="mt-1 text-2xl font-black text-stone-950">
          هماهنگی سفارش
        </h1>
      </header>

      <div className="rounded-3xl border border-stone-100 bg-white p-5 shadow-sm sm:p-7">
        <div className="flex items-start gap-3">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-800">
            <CheckCircle2 aria-hidden="true" className="size-6" />
          </span>
          <div>
            <h2 className="font-black text-stone-900">خلاصه سبد شما</h2>
            <p className="mt-1 text-sm leading-6 text-stone-500">
              پیش از نهایی کردن، تعداد و قیمت محصولات را بررسی کنید.
            </p>
          </div>
        </div>

        <ul className="mt-5 divide-y divide-stone-100 border-y border-stone-100">
          {items.map(({ product, quantity }) => (
            <li
              key={product.id}
              className="flex items-center justify-between gap-4 py-3 text-sm"
            >
              <span className="min-w-0">
                <span className="block truncate font-semibold text-stone-800">
                  {product.name}
                </span>
                <span className="text-xs text-stone-500">
                  تعداد: {quantity.toLocaleString('fa-IR')}
                </span>
              </span>
              <span className="shrink-0 font-bold text-stone-900">
                {product.price > 0
                  ? formatToman(product.price * quantity)
                  : 'قیمت در تلگرام تأیید می‌شود'}
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-4 flex items-center justify-between gap-4">
          <span className="font-bold text-stone-700">جمع محصولات</span>
          <span className="text-lg font-black text-emerald-900">
            {allPricesKnown
              ? formatToman(subtotal)
              : 'پس از تأیید قیمت در تلگرام'}
          </span>
        </div>

        <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-4">
          <div className="flex items-center gap-2 font-bold text-amber-950">
            <LockKeyhole aria-hidden="true" className="size-4" />
            ثبت سفارش فقط از طریق پشتیبانی تلگرام
          </div>
          <p className="mt-2 text-sm leading-7 text-amber-900/80">
            این سایت سفارش یا پرداختی ثبت نمی‌کند و سبد خرید فقط برای نگهداری
            انتخاب‌های شماست. از طریق پشتیبانی تلگرام سفارش را هماهنگ کنید؛
            پیش‌پرداخت لازم نیست و می‌توانید کالا را هنگام تحویل، پیش از پرداخت
            بررسی و آزمایش کنید. هزینه ارسال در جمع بالا محاسبه نشده است.
          </p>
        </div>

        <Button
          className="mt-5 h-11 w-full rounded-full bg-[#1688c9] font-bold text-white hover:bg-[#0877b8]"
          render={
            <a href={TELEGRAM_CHANNEL_URL} target="_blank" rel="noreferrer" />
          }
        >
          <Send aria-hidden="true" className="size-4" />
          ورود به تلگرام و ثبت سفارش از پشتیبانی
        </Button>
        <Link
          href="/cart"
          className="mt-4 block text-center text-sm font-semibold text-stone-600 hover:text-stone-900"
        >
          بازگشت به سبد خرید
        </Link>
      </div>
    </section>
  );
}
