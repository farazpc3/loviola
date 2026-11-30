import { ShieldCheck, Truck, Package, Headphones } from 'lucide-react';

export default function TrustBadges() {
  return (
    <div className="w-full grid grid-cols-2 md:grid-cols-4 gap-4 bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
      <div className="flex items-center justify-center gap-2 text-sm text-gray-600 font-medium">
        <Headphones className="h-5 w-5 text-rose-400" />
        <span>پشتیبانی ۲۴/۷</span>
      </div>
      <div className="flex items-center justify-center gap-2 text-sm text-gray-600 font-medium">
        <Package className="h-5 w-5 text-rose-400" />
        <span>بسته‌بندی محرمانه</span>
      </div>
      <div className="flex items-center justify-center gap-2 text-sm text-gray-600 font-medium">
        <ShieldCheck className="h-5 w-5 text-rose-400" />
        <span>تضمین اصالت کالا</span>
      </div>
      <div className="flex items-center justify-center gap-2 text-sm text-gray-600 font-medium">
        <Truck className="h-5 w-5 text-rose-400" />
        <span>ارسال سریع</span>
      </div>
    </div>
  );
}
