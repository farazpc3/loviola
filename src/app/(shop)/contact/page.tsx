import Link from 'next/link';
import {
  ArrowLeft,
  Headphones,
  Send,
  ShieldCheck,
  ShoppingBag,
} from 'lucide-react';
import { TELEGRAM_CHANNEL_URL, TELEGRAM_SUPPORT_URL } from '@/lib/brand';
import { createPageMetadata } from '@/lib/site';

export const metadata = createPageMetadata({
  title: 'تماس و پشتیبانی',
  description:
    'محصولات را در کانال تلگرام شاپ هورنی ببینید و برای پرسش یا ثبت سفارش با پشتیبانی در ارتباط باشید.',
  path: '/contact',
});

export default function ContactPage() {
  return (
    <section className="mx-auto w-full max-w-3xl space-y-6 pb-10">
      <header>
        <p className="text-sm font-bold text-emerald-700">در کنارتان هستیم</p>
        <h1 className="mt-1 text-2xl font-black text-stone-950">
          راهنمای خرید و پشتیبانی
        </h1>
      </header>

      <div className="rounded-3xl border border-stone-100 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex size-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-800">
          <Headphones aria-hidden="true" className="size-6" />
        </div>
        <h2 className="mt-4 text-lg font-black text-stone-900">
          ثبت سفارش فقط از طریق پشتیبانی تلگرام
        </h2>
        <p className="mt-2 text-sm leading-7 text-stone-600">
          محصولات را می‌توانید در کانال تلگرام شاپ هورنی ببینید؛ برای پرسش درباره
          موجودی، هماهنگی ارسال و ثبت سفارش مستقیماً به پشتیبانی پیام دهید.
          پیش‌پرداخت لازم نیست؛ کالا را در محل تحویل بگیرید و پیش از پرداخت
          بررسی و آزمایش کنید. اطلاعات سفارش را در کانال عمومی منتشر نکنید.
        </p>

        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <a
            href={TELEGRAM_SUPPORT_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#1688c9] px-5 text-sm font-bold text-white transition hover:bg-[#0877b8] sm:w-auto"
          >
            <Send aria-hidden="true" className="size-4" />
            پیام به پشتیبانی و ثبت سفارش
          </a>
          <a
            href={TELEGRAM_CHANNEL_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full border border-stone-200 px-5 text-sm font-bold text-stone-700 transition hover:border-emerald-300 hover:bg-emerald-50 sm:w-auto"
          >
            <ShoppingBag aria-hidden="true" className="size-4" />
            مشاهده محصولات در کانال
          </a>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border border-stone-100 bg-white p-5">
          <ShieldCheck aria-hidden="true" className="size-5 text-emerald-700" />
          <h2 className="mt-3 font-bold text-stone-900">حریم خصوصی</h2>
          <p className="mt-1 text-sm leading-6 text-stone-600">
            جزئیات بسته‌بندی و ارسال را پیش از نهایی کردن سفارش با پشتیبانی
            هماهنگ کنید.
          </p>
        </div>
        <Link
          href="/faq"
          className="group rounded-2xl border border-stone-100 bg-white p-5 transition hover:border-emerald-200"
        >
          <h2 className="font-bold text-stone-900">پرسش‌های پرتکرار</h2>
          <p className="mt-1 text-sm leading-6 text-stone-600">
            پاسخ‌های مربوط به سفارش، ارسال و پرداخت را ببینید.
          </p>
          <span className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-emerald-800">
            مشاهده پرسش‌ها
            <ArrowLeft
              aria-hidden="true"
              className="size-4 transition-transform group-hover:-translate-x-1"
            />
          </span>
        </Link>
      </div>
    </section>
  );
}
