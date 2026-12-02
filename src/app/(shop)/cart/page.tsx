import CartPageContent from '@/components/cart/CartPageContent';
import { createPageMetadata } from '@/lib/site';

export const metadata = createPageMetadata({
  title: 'سبد خرید',
  description: 'سبد خرید شما در شاپ هورنی؛ سفارش نهایی فقط از طریق تلگرام ثبت می‌شود.',
  robots: { index: false, follow: true },
});

export default function CartPage() {
  return <CartPageContent />;
}
