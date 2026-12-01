'use client';

import { Heart } from 'lucide-react';
import { useCart } from '@/components/cart/CartProvider';
import type { ProductCardData } from '@/components/product/ProductCard';

export default function WishlistButton({
  product,
}: {
  product: ProductCardData;
}) {
  const { isReady, wishlist, toggleWishlist } = useCart();
  const isSaved = wishlist.some((item) => item.id === product.id);

  return (
    <button
      type="button"
      disabled={!isReady}
      aria-label={
        isSaved
          ? `حذف ${product.name} از علاقه‌مندی‌ها`
          : `افزودن ${product.name} به علاقه‌مندی‌ها`
      }
      aria-pressed={isSaved}
      onClick={() => toggleWishlist(product)}
      className="absolute right-3 top-3 z-10 flex size-9 items-center justify-center rounded-full bg-white/95 text-stone-600 shadow-sm transition hover:scale-105 hover:text-rose-600 disabled:opacity-50"
    >
      <Heart
        aria-hidden="true"
        className={`size-4 ${isSaved ? 'fill-rose-500 text-rose-500' : ''}`}
      />
    </button>
  );
}
