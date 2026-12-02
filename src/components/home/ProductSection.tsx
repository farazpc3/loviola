import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ProductCard, { type ProductCardData } from '@/components/product/ProductCard';
import ProductCarousel from '@/components/home/ProductCarousel';

type ProductSectionProps = {
  id: string;
  title: string;
  href: string;
  products: ProductCardData[];
};

export default function ProductSection({
  id,
  title,
  href,
  products,
}: ProductSectionProps) {
  if (products.length === 0) return null;

  return (
    <section aria-labelledby={`${id}-heading`} className="space-y-4">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-bold text-emerald-700">منتخب برای شما</p>
          <h2
            id={`${id}-heading`}
            className="mt-1 text-lg font-black text-stone-900 sm:text-xl"
          >
            {title}
          </h2>
          <p className="mt-1 text-xs text-stone-500">
            {products.length.toLocaleString('fa-IR')} محصول
          </p>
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

      <ProductCarousel id={`${id}-products`} title={title}>
        {products.map((product, index) => (
          <div
            key={product.id}
            data-carousel-item
            role="group"
            aria-roledescription="اسلاید"
            aria-label={`${(index + 1).toLocaleString('fa-IR')} از ${products.length.toLocaleString('fa-IR')}`}
            className="w-[72%] max-w-64 shrink-0 snap-start sm:w-[calc((100%-2rem)/3)] sm:max-w-none lg:w-[calc((100%-5rem)/5.5)]"
          >
            <ProductCard product={product} />
          </div>
        ))}
      </ProductCarousel>

      <div className="h-px bg-stone-200" />
    </section>
  );
}
