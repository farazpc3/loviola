'use client';

import Link from 'next/link';
import { ArrowLeft, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/components/cart/CartProvider';
import ProductCard from '@/components/product/ProductCard';

export default function WishlistPageContent() {
  const { wishlist, isReady } = useCart();

  if (!isReady) {
    return (
      <div
        aria-label="در حال بارگذاری علاقه‌مندی‌ها"
        aria-busy="true"
        className="min-h-72 animate-pulse rounded-3xl bg-white"
      />
    );
  }

  return (
    <section className="space-y-5 pb-10">
      <header>
        <p className="text-sm font-bold text-emerald-700">انتخاب‌های شما</p>
        <h1 className="mt-1 text-2xl font-black text-stone-950">
          علاقه‌مندی‌ها
        </h1>
      </header>

      {wishlist.length > 0 ? (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5">
          {wishlist.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="flex min-h-72 flex-col items-center justify-center rounded-3xl border border-dashed border-stone-300 bg-white px-6 text-center">
          <span className="flex size-14 items-center justify-center rounded-2xl bg-rose-50 text-rose-600">
            <Heart aria-hidden="true" className="size-7" />
          </span>
          <h2 className="mt-4 text-lg font-black text-stone-900">
            هنوز محصولی ذخیره نکرده‌اید
          </h2>
          <p className="mt-2 text-sm leading-7 text-stone-500">
            روی نشان قلب محصولات بزنید تا بعداً راحت‌تر پیدایشان کنید.
          </p>
          <Button
            className="mt-5 rounded-full bg-emerald-800 px-5 hover:bg-emerald-900"
            render={<Link href="/shop" />}
          >
            رفتن به فروشگاه
            <ArrowLeft aria-hidden="true" className="size-4" />
          </Button>
        </div>
      )}
    </section>
  );
}
