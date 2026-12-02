import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';

type CatalogPaginationProps = {
  action: string;
  page: number;
  pageCount: number;
  query?: string;
  category?: string;
  sort: string;
};

export default function CatalogPagination({
  action,
  page,
  pageCount,
  query,
  category,
  sort,
}: CatalogPaginationProps) {
  if (pageCount <= 1) return null;

  const start = Math.max(1, Math.min(page - 2, pageCount - 4));
  const end = Math.min(pageCount, start + 4);
  const pages = Array.from({ length: end - start + 1 }, (_, index) =>
    start + index,
  );

  function getHref(targetPage: number) {
    const params = new URLSearchParams();
    if (query) params.set('q', query);
    if (category) params.set('category', category);
    if (sort !== 'newest') params.set('sort', sort);
    params.set('page', String(targetPage));
    return `${action}?${params.toString()}`;
  }

  return (
    <nav aria-label="صفحه‌بندی محصولات" className="flex justify-center pt-2">
      <ul className="flex items-center gap-1.5">
        <li>
          {page > 1 ? (
            <Link
              href={getHref(page - 1)}
              aria-label="صفحه قبلی"
              className="inline-flex h-10 items-center gap-1 rounded-xl border border-stone-200 bg-white px-3 text-sm font-bold text-stone-700 transition hover:border-emerald-300 hover:text-emerald-800"
            >
              <ArrowRight aria-hidden="true" className="size-4" />
              <span className="hidden sm:inline">قبلی</span>
            </Link>
          ) : (
            <span className="inline-flex h-10 items-center gap-1 rounded-xl border border-stone-100 bg-stone-50 px-3 text-sm font-bold text-stone-300">
              <ArrowRight aria-hidden="true" className="size-4" />
              <span className="hidden sm:inline">قبلی</span>
            </span>
          )}
        </li>

        {pages.map((pageNumber) => (
          <li key={pageNumber}>
            <Link
              href={getHref(pageNumber)}
              aria-label={`صفحه ${pageNumber.toLocaleString('fa-IR')}`}
              aria-current={pageNumber === page ? 'page' : undefined}
              className={`inline-flex size-10 items-center justify-center rounded-xl border text-sm font-bold transition ${
                pageNumber === page
                  ? 'border-emerald-800 bg-emerald-800 text-white'
                  : 'border-stone-200 bg-white text-stone-700 hover:border-emerald-300 hover:text-emerald-800'
              }`}
            >
              {pageNumber.toLocaleString('fa-IR')}
            </Link>
          </li>
        ))}

        <li>
          {page < pageCount ? (
            <Link
              href={getHref(page + 1)}
              aria-label="صفحه بعدی"
              className="inline-flex h-10 items-center gap-1 rounded-xl border border-stone-200 bg-white px-3 text-sm font-bold text-stone-700 transition hover:border-emerald-300 hover:text-emerald-800"
            >
              <span className="hidden sm:inline">بعدی</span>
              <ArrowLeft aria-hidden="true" className="size-4" />
            </Link>
          ) : (
            <span className="inline-flex h-10 items-center gap-1 rounded-xl border border-stone-100 bg-stone-50 px-3 text-sm font-bold text-stone-300">
              <span className="hidden sm:inline">بعدی</span>
              <ArrowLeft aria-hidden="true" className="size-4" />
            </span>
          )}
        </li>
      </ul>
    </nav>
  );
}
