import Link from 'next/link';
import { ArrowLeft, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-80 w-full max-w-2xl flex-col items-center justify-center rounded-3xl border border-stone-100 bg-white px-6 py-10 text-center shadow-sm">
      <p className="text-sm font-bold text-emerald-700">صفحه پیدا نشد</p>
      <h1 className="mt-2 text-2xl font-black text-stone-950">
        این نشانی در فروشگاه موجود نیست
      </h1>
      <p className="mt-3 max-w-lg text-sm leading-7 text-stone-600">
        ممکن است صفحه جابه‌جا شده باشد یا هنوز محتوایی برای آن ثبت نشده باشد.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Button
          className="rounded-full bg-emerald-800 font-bold hover:bg-emerald-900"
          render={<Link href="/shop" />}
        >
          مشاهده فروشگاه
          <ArrowLeft aria-hidden="true" className="size-4" />
        </Button>
        <Button
          variant="outline"
          className="rounded-full"
          render={<Link href="/" />}
        >
          <Home aria-hidden="true" className="size-4" />
          صفحه اصلی
        </Button>
      </div>
    </section>
  );
}
