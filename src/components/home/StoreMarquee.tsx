import { Banknote, PackageCheck, Send, ShieldCheck } from 'lucide-react';
import './StoreMarquee.css';

const items = [
  {
    icon: Send,
    text: 'ثبت سفارش فقط از طریق پشتیبانی تلگرام',
  },
  {
    icon: Banknote,
    text: 'بدون پیش‌پرداخت؛ پرداخت هنگام تحویل',
  },
  {
    icon: PackageCheck,
    text: 'بررسی و آزمایش کالا پیش از پرداخت',
  },
  {
    icon: ShieldCheck,
    text: 'بسته‌بندی محرمانه',
  },
];

function MarqueeItems() {
  return (
    <>
      {items.map(({ icon: Icon, text }) => (
        <div key={text} className="flex shrink-0 items-center gap-3 px-6">
          <Icon
            aria-hidden="true"
            className="size-5 shrink-0 text-rose-500"
            strokeWidth={1.8}
          />
          <span className="whitespace-nowrap text-sm font-medium">{text}</span>
        </div>
      ))}
    </>
  );
}

export default function StoreMarquee() {
  return (
    <section
      aria-label="مزایای خرید از فروشگاه"
      className="overflow-hidden border-y border-stone-200 bg-white py-3 text-stone-700"
    >
      <div className="store-marquee">
        <div className="store-marquee-track">
          <div className="store-marquee-group" dir="rtl">
            <MarqueeItems />
          </div>

          <div className="store-marquee-group" dir="rtl" aria-hidden="true">
            <MarqueeItems />
          </div>
        </div>
      </div>
    </section>
  );
}
