import { Send } from 'lucide-react';
import Link from 'next/link';
import { BRAND_NAME, BRAND_NAME_FA, TELEGRAM_CHANNEL_URL } from '@/lib/brand';

export default function Footer() {
  return (
    <footer className="w-full bg-white border-t border-gray-200 mt-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12">
          <div className="md:col-span-5 flex flex-col gap-4">
            <h3 className="text-lg font-bold text-gray-900">
              فروشگاه آنلاین محصولات بزرگسالان {BRAND_NAME_FA}
            </h3>
            <div className="text-sm text-gray-600 leading-relaxed space-y-3">
              <div className="flex gap-2 items-start">
                <span className="text-rose-500 font-bold mt-0.5">•</span>
                <p>هزینه و زمان ارسال بر اساس مقصد، هنگام هماهنگی سفارش اعلام می‌شود.</p>
              </div>
              <div className="flex gap-2 items-start">
                <span className="text-rose-500 font-bold mt-0.5">•</span>
                <p>
                  بسته‌بندی محرمانه و روش‌های پرداخت پیش از ثبت نهایی سفارش با
                  پشتیبانی هماهنگ می‌شود.
                </p>
              </div>
            </div>
          </div>

          <nav
            aria-label="پیوندهای راهنما"
            className="flex flex-col items-start gap-3 md:col-span-3"
          >
            <h3 className="text-lg font-bold text-gray-900">راهنمای فروشگاه</h3>
            <Link href="/about" className="text-sm text-gray-600 hover:text-emerald-800">
              درباره ما
            </Link>
            <Link href="/faq" className="text-sm text-gray-600 hover:text-emerald-800">
              پرسش‌های پرتکرار
            </Link>
            <Link href="/contact" className="text-sm text-gray-600 hover:text-emerald-800">
              تماس با ما
            </Link>
            <Link
              href="/legal/privacy"
              className="text-sm text-gray-600 hover:text-emerald-800"
            >
              حریم خصوصی
            </Link>
            <Link
              href="/legal/shipping"
              className="text-sm text-gray-600 hover:text-emerald-800"
            >
              ارسال و بسته‌بندی
            </Link>
            <Link
              href="/legal/terms"
              className="text-sm text-gray-600 hover:text-emerald-800"
            >
              شرایط استفاده
            </Link>
          </nav>

          <div className="flex flex-col items-start justify-start gap-4 md:col-span-4 md:items-end">
            <h3 className="text-lg font-bold text-gray-900">
              راهنمای خرید و پشتیبانی
            </h3>
            <a
              href={TELEGRAM_CHANNEL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0088cc] hover:bg-[#0077b3] text-white px-8 py-3 text-sm font-bold transition-colors w-full sm:w-auto shadow-sm"
            >
              <Send className="h-5 w-5" />
              <span>کانال تلگرام {BRAND_NAME_FA}</span>
            </a>
            <p className="text-xs text-gray-400 mt-2 text-left md:text-right">
              پاسخگویی سریع در تمام ایام هفته
            </p>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-gray-100 bg-gray-50 py-4">
        <div className="mx-auto max-w-7xl px-4 text-center text-xs text-gray-500 font-medium">
          © 2026 {BRAND_NAME}. تمامی حقوق محفوظ است.
        </div>
      </div>
    </footer>
  );
}
