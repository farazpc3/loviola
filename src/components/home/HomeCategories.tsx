import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

export type HomeCategory = {
  id: string;
  name: string;
  slug: string;
};

const categoryStyles = [
  {
    slug: 'dildo',
    image: '/category-images/strapon-dildo.webp',
  },
  {
    slug: 'vibrator',
    image: '/category-images/vibrator.jpg',
  },
  {
    slug: 'wearable',
    image: '/category-images/vagina.jpg',
  },
  {
    slug: 'butt-plug',
    image: '/category-images/butt-plug.jpg',
  },
  {
    slug: 'bdsm',
    image: '/category-images/bdsm.jpg',
  },
  {
    slug: 'other',
    image: '/category-images/extra.jpg',
  },
];

export const fallbackCategories: HomeCategory[] = [
  { id: 'dildo', name: 'دیلدو', slug: 'dildo' },
  { id: 'vibrator', name: 'ویبراتور', slug: 'vibrator' },
  { id: 'wearable', name: 'واژن مصنوعی', slug: 'wearable' },
  { id: 'butt-plug', name: 'بات پلاگ', slug: 'butt-plug' },
  { id: 'bdsm', name: 'BDSM', slug: 'bdsm' },
];

export default function HomeCategories({
  categories,
}: {
  categories: HomeCategory[];
}) {
  const visibleCategories = categories.length ? categories : fallbackCategories;

  return (
    <section id="categories" className="scroll-mt-36 space-y-5 md:scroll-mt-24">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold tracking-wide text-emerald-700">
            انتخاب بر اساس سلیقه شما
          </p>
          <h2 className="mt-1 text-xl font-black text-stone-900 sm:text-2xl">
            دسته‌بندی محصولات
          </h2>
        </div>

        <Button
          variant="ghost"
          size="sm"
          className="shrink-0 rounded-full text-emerald-800 hover:bg-emerald-50"
          render={<Link href="/shop" />}
        >
          همه محصولات
          <ArrowLeft aria-hidden="true" className="size-4" />
        </Button>
      </div>

      <nav
        aria-label="دسته‌بندی محصولات"
        className="grid grid-cols-3 gap-2 sm:grid-cols-5 sm:gap-3"
      >
        {visibleCategories.map((category) => {
          const style = categoryStyles.find(
            (item) => item.slug === category.slug,
          );

          return (
            <Button
              key={category.id}
              variant="ghost"
              className="group relative h-auto min-h-32 min-w-0 overflow-hidden rounded-2xl border border-stone-200 bg-stone-100 p-0 text-white shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-200 hover:bg-stone-100 hover:shadow-md sm:min-h-40"
              render={<Link href={`/category/${category.slug}`} />}
            >
              {style && (
                <Image
                  src={style.image}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 33vw, 20vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
              )}

              {/* Dark gradient for readable text */}
              <span className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

              {/* Category name */}
              <span className="absolute inset-x-0 bottom-0 z-10 truncate px-2 py-3 text-center text-xs font-extrabold text-white drop-shadow-md sm:px-3 sm:py-4 sm:text-sm">
                {category.name}
              </span>
            </Button>
          );
        })}
      </nav>
    </section>
  );
}
