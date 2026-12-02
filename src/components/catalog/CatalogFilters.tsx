import type { HomeCategory } from '@/components/home/HomeCategories';
import type { CatalogSort } from '@/lib/catalog';

type CatalogFiltersProps = {
  action: string;
  query?: string;
  sort: CatalogSort;
  categories?: HomeCategory[];
  selectedCategory?: string;
};

export default function CatalogFilters({
  action,
  query = '',
  sort,
  categories,
  selectedCategory = '',
}: CatalogFiltersProps) {
  return (
    <form
      action={action}
      className="grid gap-3 rounded-2xl border border-stone-200 bg-white p-3 sm:grid-cols-2 lg:grid-cols-[minmax(14rem,1fr)_minmax(11rem,0.65fr)_minmax(10rem,0.55fr)_auto] lg:items-end"
    >
      <div className="space-y-1.5">
        <label
          htmlFor="catalog-search"
          className="text-xs font-bold text-stone-600"
        >
          جستجو
        </label>
        <input
          id="catalog-search"
          type="search"
          name="q"
          defaultValue={query}
          placeholder="نام محصول یا کد آن"
          className="h-10 w-full rounded-xl border border-stone-200 bg-white px-3 text-sm text-stone-900 outline-none placeholder:text-stone-400 focus-visible:ring-2 focus-visible:ring-emerald-500"
        />
      </div>

      {categories && categories.length > 0 && (
        <div className="space-y-1.5">
          <label
            htmlFor="catalog-category"
            className="text-xs font-bold text-stone-600"
          >
            دسته‌بندی
          </label>
          <select
            id="catalog-category"
            name="category"
            defaultValue={selectedCategory}
            className="h-10 w-full rounded-xl border border-stone-200 bg-white px-3 text-sm font-semibold text-stone-800 outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
          >
            <option value="">همه دسته‌بندی‌ها</option>
            {categories.map((category) => (
              <option key={category.id} value={category.slug}>
                {category.name}
              </option>
            ))}
          </select>
        </div>
      )}

      <div className="space-y-1.5">
        <label
          htmlFor="catalog-sort"
          className="text-xs font-bold text-stone-600"
        >
          مرتب‌سازی
        </label>
        <select
          id="catalog-sort"
          name="sort"
          defaultValue={sort}
          className="h-10 w-full rounded-xl border border-stone-200 bg-white px-3 text-sm font-semibold text-stone-800 outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
        >
          <option value="newest">جدیدترین</option>
          <option value="name">نام محصول</option>
        </select>
      </div>

      <button
        type="submit"
        className="h-10 rounded-xl bg-emerald-800 px-5 text-sm font-bold text-white transition hover:bg-emerald-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
      >
        اعمال فیلترها
      </button>
    </form>
  );
}
