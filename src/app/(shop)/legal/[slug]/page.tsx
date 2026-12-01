import { Suspense } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';

const documents: Record<
  string,
  { title: string; introduction: string; sections: string[] }
> = {
  privacy: {
    title: 'حریم خصوصی',
    introduction:
      'این نسخه برای نمایش کاتالوگ از حساب کاربری استفاده نمی‌کند و سفارش آنلاین ثبت نمی‌کند.',
    sections: [
      'سبد خرید و علاقه‌مندی‌ها در حافظه محلی مرورگر شما نگهداری می‌شوند و با پاک کردن داده‌های مرورگر حذف خواهند شد.',
      'برای هماهنگی خرید، اطلاعاتی را فقط در گفت‌وگوی پشتیبانی که خودتان آغاز می‌کنید ارسال کنید. پیام‌های تلگرام تابع سیاست‌های خود تلگرام هستند.',
      'اطلاعات پرداخت یا نشانی ارسال را در این وب‌سایت وارد نکنید؛ فرم ثبت سفارش آنلاین در دسترس نیست.',
    ],
  },
  shipping: {
    title: 'ارسال و بسته‌بندی',
    introduction:
      'روش، هزینه و زمان ارسال به مقصد و شرایط هر سفارش بستگی دارد.',
    sections: [
      'پیش از هماهنگی خرید، هزینه و زمان تقریبی ارسال را از پشتیبانی استعلام کنید.',
      'برای پرسش درباره محرمانگی بسته‌بندی، پیش از ثبت سفارش با پشتیبانی هماهنگ کنید.',
      'هیچ مبلغ ارسال یا زمان تحویلی در جمع سبد خرید محاسبه یا تضمین نمی‌شود.',
    ],
  },
  terms: {
    title: 'شرایط استفاده و خرید',
    introduction:
      'اطلاعات سایت برای آشنایی با محصولات است؛ قیمت، موجودی و جزئیات خرید باید پیش از سفارش تأیید شوند.',
    sections: [
      'قیمت یا موجودی نمایش‌داده‌شده ممکن است نیاز به تأیید پشتیبانی داشته باشد.',
      'افزودن محصول به سبد یا رفتن به تلگرام به معنی ثبت سفارش یا پرداخت نیست.',
      'در این نسخه پرداخت آنلاین، ثبت سفارش و پیگیری سفارش در حساب کاربری فعال نیست.',
    ],
  },
};

export default function LegalPage({
  params,
}: PageProps<'/legal/[slug]'>) {
  return (
    <Suspense
      fallback={
        <div
          aria-label="در حال بارگذاری اطلاعات فروشگاه"
          aria-busy="true"
          className="min-h-72 animate-pulse rounded-3xl bg-white"
        />
      }
    >
      <LegalContent params={params} />
    </Suspense>
  );
}

async function LegalContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const document = documents[slug];
  if (!document) notFound();

  return (
    <article className="mx-auto w-full max-w-3xl space-y-5 pb-10">
      <header>
        <p className="text-sm font-bold text-emerald-700">اطلاعات فروشگاه</p>
        <h1 className="mt-1 text-2xl font-black text-stone-950">
          {document.title}
        </h1>
      </header>
      <p className="rounded-2xl border border-stone-100 bg-white p-5 text-sm leading-7 text-stone-700 shadow-sm">
        {document.introduction}
      </p>
      <ul className="space-y-3">
        {document.sections.map((section) => (
          <li
            key={section}
            className="rounded-2xl border border-stone-100 bg-white p-5 text-sm leading-7 text-stone-700 shadow-sm"
          >
            {section}
          </li>
        ))}
      </ul>
      <Link
        href="/contact"
        className="inline-flex rounded-full bg-emerald-800 px-5 py-3 text-sm font-bold text-white transition hover:bg-emerald-900"
      >
        پرسش از پشتیبانی
      </Link>
    </article>
  );
}
