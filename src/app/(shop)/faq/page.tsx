import Link from 'next/link';
import { createPageMetadata } from '@/lib/site';

export const metadata = createPageMetadata({
  title: 'پرسش‌های پرتکرار',
  description:
    'پاسخ پرسش‌های مربوط به ثبت سفارش در تلگرام، پرداخت هنگام تحویل، بررسی کالا و ارسال از شاپ هورنی.',
  path: '/faq',
});

const questions = [
  {
    question: 'چطور سفارش را نهایی کنم؟',
    answer:
      'ثبت سفارش فقط از طریق پشتیبانی تلگرام انجام می‌شود. سبد خرید این سایت برای نگهداری انتخاب‌هاست و به‌تنهایی سفارشی ثبت نمی‌کند.',
  },
  {
    question: 'چه زمانی باید هزینه را پرداخت کنم؟',
    answer:
      'نیازی به پیش‌پرداخت نیست. کالا را در نشانی خود تحویل می‌گیرید و می‌توانید آن را پیش از پرداخت بررسی و آزمایش کنید.',
  },
  {
    question: 'بسته‌بندی سفارش محرمانه است؟',
    answer:
      'بسته‌بندی محرمانه از مزایای فروشگاه است. اگر درباره جزئیات بسته‌بندی پرسشی دارید، قبل از ثبت سفارش با پشتیبانی هماهنگ کنید.',
  },
  {
    question: 'سفارش از طریق همین سایت ثبت می‌شود؟',
    answer:
      'خیر. این سایت پرداخت یا ثبت نهایی سفارش ندارد؛ برای ثبت سفارش باید از طریق پشتیبانی تلگرام اقدام کنید.',
  },
  {
    question: 'هزینه ارسال چطور محاسبه می‌شود؟',
    answer:
      'هزینه و زمان ارسال به مقصد و روش ارسال بستگی دارد و هنگام هماهنگی سفارش اعلام می‌شود.',
  },
];

export default function FaqPage() {
  return (
    <section className="mx-auto w-full max-w-3xl space-y-5 pb-10">
      <header>
        <p className="text-sm font-bold text-emerald-700">پاسخ‌های سریع</p>
        <h1 className="mt-1 text-2xl font-black text-stone-950">
          پرسش‌های پرتکرار
        </h1>
      </header>

      <div className="divide-y divide-stone-100 rounded-3xl border border-stone-100 bg-white px-5 shadow-sm sm:px-7">
        {questions.map(({ question, answer }) => (
          <article key={question} className="py-5">
            <h2 className="font-bold text-stone-900">{question}</h2>
            <p className="mt-2 text-sm leading-7 text-stone-600">{answer}</p>
          </article>
        ))}
      </div>

      <p className="text-sm text-stone-600">
        پاسخ پرسشتان را پیدا نکردید؟{' '}
        <Link
          href="/contact"
          className="font-bold text-emerald-800 hover:underline"
        >
          با پشتیبانی در ارتباط باشید
        </Link>
        .
      </p>
    </section>
  );
}
