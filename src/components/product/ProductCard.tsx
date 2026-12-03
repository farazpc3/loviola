import Image from 'next/image';
import Link from 'next/link';
import TelegramOrderButton from '@/components/cart/TelegramOrderButton';
import WishlistButton from '@/components/cart/WishlistButton';
import { isExternalImageUrl } from '@/lib/image';
import { formatToman } from '@/lib/money';

export type ProductCardData = {
  id: string;
  name: string;
  slug: string;
  price: number;
  image: string;
  isBestseller: boolean;
  category?: {
    name: string;
  };
};

export default function ProductCard({ product }: { product: ProductCardData }) {
  return (
    <article className="group relative flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-stone-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-emerald-100 hover:shadow-lg hover:shadow-stone-900/5">
      <WishlistButton product={product} />
      <Link
        href={`/product/${product.slug}`}
        className="block flex-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
      >
        <div className="relative aspect-[4/3] overflow-hidden bg-[#f2eee9]">
          <Image
            src={product.image}
            alt={product.name}
            fill
            unoptimized={isExternalImageUrl(product.image)}
            sizes="(min-width: 1280px) 18vw, (min-width: 640px) 30vw, 46vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
          {product.isBestseller && (
            <span className="absolute right-3 top-3 rounded-full bg-white/95 px-3 py-1.5 text-[10px] font-bold text-emerald-800 shadow-sm">
              محبوب مشتریان
            </span>
          )}
        </div>

        <div className="space-y-2.5 p-3.5 text-right sm:p-4">
          {product.category && (
            <p className="truncate text-[11px] font-medium text-stone-500">
              {product.category.name}
            </p>
          )}
          <h3 className="line-clamp-2 min-h-10 text-sm font-bold leading-6 text-stone-800">
            {product.name}
          </h3>
          <div className="flex items-end justify-between gap-2 border-t border-stone-100 pt-3">
            <span className="text-[11px] font-medium text-stone-500">
              {product.price > 0 ? 'قیمت نهایی' : 'قیمت محصول'}
            </span>
            <p className="text-left text-xs font-black text-stone-900 sm:text-sm">
              {product.price > 0
                ? formatToman(product.price)
                : 'استعلام در تلگرام'}
            </p>
          </div>
        </div>
      </Link>
      <div className="px-3.5 pb-3.5 sm:px-4 sm:pb-4">
        <TelegramOrderButton
          className="h-9 w-full rounded-full bg-emerald-800 text-xs font-bold hover:bg-emerald-900"
        />
      </div>
    </article>
  );
}
