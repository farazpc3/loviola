import { Send } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="w-full bg-white border-t border-gray-200 mt-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12">
          {/* Shipping Info */}
          <div className="md:col-span-7 flex flex-col gap-4">
            <h3 className="text-lg font-bold text-gray-900">
              فروشگاه آنلاین محصولات جنسی هورنی شاپ
            </h3>
            <div className="text-sm text-gray-600 leading-relaxed space-y-3">
              <div className="flex gap-2 items-start">
                <span className="text-rose-500 font-bold mt-0.5">•</span>
                <p>
                  هزینه پیک داخل محدوده شهر تهران بدون محدودیت کرایه پیک و تغییر
                  آدرس توسط مشتری بین ۱۲۰ تا ۱۵۰ هزارتومان نسبت به مسیر طی شده
                  توسط پیک می باشد.
                </p>
              </div>
              <div className="flex gap-2 items-start">
                <span className="text-rose-500 font-bold mt-0.5">•</span>
                <p>
                  هزینه پیک برای کرج، حومه و شهرهای اطراف تهران (پردیس، جاجرود،
                  اسلامشهر، چهاردانگه، شهریار، رباط کریم، فردیس، ملارد، شهرقدس،
                  اندیشه، پاکدشت، قرچک، باقرشهر، لواسانات، خاورشهر، ملارد،
                  محمدشهر، گرمدره و...) از ۲۵۰ تا ۳۰۰ هزارتومان نسبت به فاصله
                  مقصد از مبدا می باشد.
                </p>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="md:col-span-5 flex flex-col items-start md:items-end justify-start gap-4">
            <h3 className="text-lg font-bold text-gray-900">
              جهت سفارش پیام دهید
            </h3>
            <a
              href="https://t.me/Xdildos" // Replace with your actual link
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0088cc] hover:bg-[#0077b3] text-white px-8 py-3 text-sm font-bold transition-colors w-full sm:w-auto shadow-sm"
            >
              <Send className="h-5 w-5" />
              <span>ارتباط در تلگرام</span>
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
          © 2024 - 2025 Horny Shop. تمامی حقوق محفوظ است.
        </div>
      </div>
    </footer>
  );
}
