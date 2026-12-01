import FeatureNotice from '@/components/layout/FeatureNotice';

export default function OrderSuccessPage() {
  return (
    <FeatureNotice
      eyebrow="وضعیت سفارش"
      title="سفارشی در سایت ثبت نشده است"
      description="این صفحه تأیید پرداخت یا ثبت سفارش نیست؛ خرید آنلاین هنوز فعال نشده و رفتن به تلگرام به‌تنهایی سفارشی ایجاد نمی‌کند."
      primaryHref="/cart"
      primaryLabel="بازگشت به سبد خرید"
      secondaryHref="/shop"
      secondaryLabel="ادامه خرید"
    />
  );
}
