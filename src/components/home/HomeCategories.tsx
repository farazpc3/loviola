import Link from 'next/link';
import {
  ArrowLeft,
  Heart,
  PackageOpen,
  Radio,
  Sparkles,
  WandSparkles,
  type LucideIcon,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

export type HomeCategory = {
  id: string;
  name: string;
  slug: string;
};

const categoryStyles: {
  slug: string;
  name: string;
  icon: LucideIcon;
  tone: string;
}[] = [
  {
    slug: 'dildo',
    name: 'دیلدو',
    icon: WandSparkles,
    tone: 'bg-rose-50 text-rose-500',
  },
  {
    slug: 'vibrator',
    name: 'ویبراتور',
    icon: Radio,
    tone: 'bg-violet-50 text-violet-500',
  },
  {
    slug: 'wearable',
    name: 'واژن مصنوعی',
    icon: Heart,
    tone: 'bg-pink-50 text-pink-500',
  },
  {
    slug: 'butt-plug',
    name: 'بات پلاگ',
    icon: Sparkles,
    tone: 'bg-sky-50 text-sky-500',
  },
  {
    slug: 'bdsm',
    name: 'BDSM',
    icon: PackageOpen,
    tone: 'bg-orange-50 text-orange-500',
  },
];

export const fallbackCategories: HomeCategory[] = categoryStyles.map(
  (category) => ({
    id: category.slug,
    name: category.name,
    slug: category.slug,
  }),
);

export default function HomeCategories({
  categories,
}: {
  categories: HomeCategory[];
}) {
  const visibleCategories = categories.length ? categories : fallbackCategories;

  return (
    <section id="categories" className="space-y-5">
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
          const Icon = style?.icon ?? Sparkles;

          return (
            <Button
              key={category.id}
              variant="ghost"
              className="group h-auto min-h-28 min-w-0 flex-col gap-3 rounded-2xl border border-stone-100 bg-white px-2 py-4 text-foreground shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-100 hover:bg-white hover:shadow-md sm:min-h-32"
              render={<Link href={`/category/${category.slug}`} />}
            >
              <span
                className={`flex size-12 items-center justify-center rounded-2xl transition-transform group-hover:scale-105 sm:size-14 ${
                  style?.tone ?? 'bg-emerald-50 text-emerald-600'
                }`}
              >
                <Icon
                  aria-hidden="true"
                  className="size-6 sm:size-7"
                  strokeWidth={1.7}
                />
              </span>
              <span className="max-w-full truncate text-xs font-semibold sm:text-sm">
                {category.name}
              </span>
            </Button>
          );
        })}
      </nav>
    </section>
  );
}
