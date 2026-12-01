import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ProductCard, { type ProductCardData } from '@/components/product/ProductCard';

type ProductSectionProps = {
  title: string;
  href: string;
  products: ProductCardData[];
};

export default function ProductSection({
  title,
  href,
  products,
}: ProductSectionProps) {
  if (products.length === 0) return null;

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-bold text-emerald-700">منتخب برای شما</p>
          <h2 className="mt-1 text-lg font-black text-stone-900 sm:text-xl">
            {title}
          </h2>
        </div>
        <Button
          variant="outline"
          size="sm"
          className="shrink-0 rounded-full border-stone-200 bg-white px-4 text-stone-700 hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-800"
          render={<Link href={href} />}
        >
          همه محصولات
          <ArrowLeft aria-hidden="true" className="size-4" />
        </Button>
      </div>

      <div
        aria-label={title}
        className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-3 scroll-smooth sm:-mx-6 sm:gap-4 sm:px-6 lg:-mx-8 lg:px-8"
      >
        {products.map((product) => (
          <div
            key={product.id}
            className="w-[72%] max-w-64 shrink-0 snap-start sm:w-[calc((100%-2rem)/3)] sm:max-w-none lg:w-[calc((100%-5rem)/5.5)]"
          >
            <ProductCard product={product} />
          </div>
        ))}
      </div>

      <div className="h-px bg-stone-200" />
    </section>
  );
}
