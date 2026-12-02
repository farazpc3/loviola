import { Banknote, Package, PackageCheck, Send } from 'lucide-react';

export default function TrustBadges() {
  return (
    <div className="w-full grid grid-cols-2 md:grid-cols-4 gap-4 bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
      <div className="flex items-center justify-center gap-2 text-sm text-gray-600 font-medium">
        <Send className="h-5 w-5 text-rose-400" />
        <span>ثبت سفارش فقط در تلگرام</span>
      </div>
      <div className="flex items-center justify-center gap-2 text-sm text-gray-600 font-medium">
        <Package className="h-5 w-5 text-rose-400" />
        <span>بسته‌بندی محرمانه</span>
      </div>
      <div className="flex items-center justify-center gap-2 text-sm text-gray-600 font-medium">
        <Banknote className="h-5 w-5 text-rose-400" />
        <span>پرداخت هنگام تحویل</span>
      </div>
      <div className="flex items-center justify-center gap-2 text-sm text-gray-600 font-medium">
        <PackageCheck className="h-5 w-5 text-rose-400" />
        <span>بررسی کالا پیش از پرداخت</span>
      </div>
    </div>
  );
}
