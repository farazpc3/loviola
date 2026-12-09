import { and } from '@prisma/orm-postgres/orm-client';
import { getDb } from '@/prisma/db';

export const CATALOG_PAGE_SIZE = 12;

export type CatalogSort = 'newest' | 'name';

type CatalogPageOptions = {
  categoryId?: string;
  query?: string;
  page: number;
  sort: CatalogSort;
};

export function getSearchParam(value: string | string[] | undefined) {
  return (Array.isArray(value) ? value[0] : value ?? '').trim().slice(0, 100);
}

export function getCatalogPageNumber(value: string | string[] | undefined) {
  const raw = Array.isArray(value) ? value[0] : value;
  if (!raw) return 1;

  const normalized = raw
    .replace(/[۰-۹]/g, (digit) =>
      String(digit.charCodeAt(0) - '۰'.charCodeAt(0)),
    )
    .replace(/[٠-٩]/g, (digit) =>
      String(digit.charCodeAt(0) - '٠'.charCodeAt(0)),
    );
  const page = Number(normalized);

  return Number.isSafeInteger(page) && page > 0 ? page : 1;
}

export function getCatalogSort(
  value: string | string[] | undefined,
): CatalogSort {
  return getSearchParam(value) === 'name' ? 'name' : 'newest';
}

export async function getCatalogPage({
  categoryId,
  query = '',
  page,
  sort,
}: CatalogPageOptions) {
  const db = getDb();
  const normalizedQuery = query.trim().slice(0, 100);
  const searchPattern = normalizedQuery
    ? `%${normalizedQuery.replace(/[\\%_]/g, (character) => `\\${character}`)}%`
    : undefined;

  const filteredProducts = db.orm.public.Product.where((product) =>
    and(
      categoryId
        ? product.categoryId.eq(categoryId)
        : product.categoryId.isNotNull(),
      searchPattern
        ? product.name.ilike(searchPattern)
        : product.name.isNotNull(),
    ),
  );
  const { total } = await filteredProducts.aggregate((aggregate) => ({
    total: aggregate.count(),
  }));
  const pageCount = Math.ceil(total / CATALOG_PAGE_SIZE);
  const currentPage = Math.min(page, Math.max(pageCount, 1));
  const orderedProducts =
    sort === 'name'
      ? filteredProducts.orderBy([
          (product) => product.name.asc(),
          (product) => product.id.asc(),
        ])
      : filteredProducts.orderBy([
          (product) => product.createdAt.desc(),
          (product) => product.id.desc(),
        ]);
  const products = await orderedProducts
    .limit(CATALOG_PAGE_SIZE)
    .offset((currentPage - 1) * CATALOG_PAGE_SIZE)
    .all();

  return { products, total, page: currentPage, pageCount };
}
