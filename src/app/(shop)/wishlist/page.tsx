import WishlistPageContent from '@/components/cart/WishlistPageContent';
import { createPageMetadata } from '@/lib/site';

export const metadata = createPageMetadata({
  title: 'علاقه‌مندی‌ها',
  description: 'محصولات ذخیره‌شده برای مشاهده دوباره در لاویولا.',
  robots: { index: false, follow: true },
});

export default function WishlistPage() {
  return <WishlistPageContent />;
}
