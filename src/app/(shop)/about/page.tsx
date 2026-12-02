import Link from 'next/link';
import { LockKeyhole, MessageCircle, PackageCheck } from 'lucide-react';
import { createPageMetadata } from '@/lib/site';

export const metadata = createPageMetadata({
  title: 'درباره شاپ هورنی',
  description:
    'با فروشگاه فارسی شاپ هورنی و نحوه انتخاب، هماهنگی سفارش در تلگرام و پرداخت هنگام تحویل آشنا شوید.',
  path: '/about',
});

const values = [
  {
    icon: LockKeyhole,
    title: 'حریم خصوصی',
    description:
      'برای پرسش درباره بسته‌بندی و جزئیات ارسال، پیش از هماهنگی سفارش با پشتیبانی صحبت کنید.',
  },
  {
    icon: PackageCheck,
    title: 'اطلاعات روشن',
    description:
      'موجودی و هزینه ارسال را پیش از سفارش تأیید کنید؛ پرداخت پس از تحویل و بررسی کالا انجام می‌شود.',
  },
  {
    icon: MessageCircle,
    title: 'پشتیبانی مستقیم',
    description:
      'برای راهنمایی انتخاب محصول یا هماهنگی خرید، از راه ارتباطی رسمی فروشگاه استفاده کنید.',
  },
];

export default function AboutPage() {
  return (
    <section className="mx-auto w-full max-w-4xl space-y-8 pb-10">
      <header className="rounded-3xl bg-emerald-950 px-6 py-10 text-white sm:px-10">
        <p className="text-sm font-bold text-emerald-200">درباره شاپ هورنی</p>
        <h1 className="mt-2 text-3xl font-black">انتخاب آگاهانه، خرید راحت‌تر</h1>
        <p className="mt-4 max-w-2xl text-sm leading-8 text-emerald-50/90">
          شاپ هورنی یک ویترین فارسی برای آشنایی و جست‌وجوی محصولات بزرگسالان
          است. هدف این نسخه، ارائه کاتالوگی ساده و دسترس‌پذیر و فراهم کردن
          راهی روشن برای پرسش درباره محصولات است.
        </p>
      </header>

      <div className="grid gap-3 sm:grid-cols-3">
        {values.map(({ icon: Icon, title, description }) => (
          <article
            key={title}
            className="rounded-2xl border border-stone-100 bg-white p-5 shadow-sm"
          >
            <Icon aria-hidden="true" className="size-6 text-emerald-700" />
            <h2 className="mt-3 font-black text-stone-900">{title}</h2>
            <p className="mt-2 text-sm leading-7 text-stone-600">
              {description}
            </p>
          </article>
        ))}
      </div>

      <p className="rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm leading-7 text-amber-950">
        سفارش فقط از طریق پشتیبانی تلگرام ثبت می‌شود و این سایت پرداخت یا ثبت
        نهایی سفارش ندارد. پیش‌پرداخت لازم نیست؛ کالا را هنگام تحویل در نشانی
        خود دریافت و پیش از پرداخت بررسی و آزمایش کنید.
      </p>

      <Link
        href="/shop"
        className="inline-flex items-center rounded-full bg-emerald-800 px-5 py-3 text-sm font-bold text-white transition hover:bg-emerald-900"
      >
        مشاهده فروشگاه
      </Link>
    </section>
  );
}
