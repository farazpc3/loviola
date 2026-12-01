import Link from 'next/link';
import { ArrowLeft, Headphones, Send, ShieldCheck } from 'lucide-react';
import { TELEGRAM_CHANNEL_URL } from '@/lib/brand';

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
          برای موجودی، ارسال و ثبت سفارش پیام دهید
        </h2>
        <p className="mt-2 text-sm leading-7 text-stone-600">
          پشتیبانی از طریق کانال تلگرام شاپ هورنی، راهنمای ثبت سفارش و روش‌های
          هماهنگی را در اختیار شما می‌گذارد. اطلاعات حساس خود را در پیام عمومی
          منتشر نکنید.
        </p>

        <a
          href={TELEGRAM_CHANNEL_URL}
          target="_blank"
          rel="noreferrer"
          className="mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#1688c9] px-5 text-sm font-bold text-white transition hover:bg-[#0877b8] sm:w-auto"
        >
          <Send aria-hidden="true" className="size-4" />
          باز کردن کانال تلگرام
        </a>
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
