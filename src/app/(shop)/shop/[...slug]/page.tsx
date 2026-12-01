import { Suspense } from 'react';
import { notFound, redirect } from 'next/navigation';

export default function LegacyShopPath({
  params,
}: PageProps<'/shop/[...slug]'>) {
  return (
    <Suspense
      fallback={
        <div
          aria-label="در حال هدایت به دسته‌بندی"
          aria-busy="true"
          className="min-h-72 animate-pulse rounded-3xl bg-white"
        />
      }
    >
      <LegacyShopPathContent params={params} />
    </Suspense>
  );
}

async function LegacyShopPathContent({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  const categoryPath = slug[0] === 'category' ? slug.slice(1) : slug;

  if (categoryPath.length !== 1) return notFound();

  return redirect(`/category/${encodeURIComponent(categoryPath[0])}`);
}
