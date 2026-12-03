import FeatureNotice from '@/components/layout/FeatureNotice';
import { TELEGRAM_SUPPORT_URL } from '@/lib/brand';

export default function OrderSuccessPage() {
  return (
    <FeatureNotice
      eyebrow="وضعیت سفارش"
      title="سفارشی در سایت ثبت نشده است"
      description="این صفحه تأیید سفارش یا پرداخت نیست. سفارش فقط با هماهنگی پشتیبانی تلگرام ثبت می‌شود؛ بازکردن تلگرام یا افزودن کالا به سبد به‌تنهایی سفارشی ایجاد نمی‌کند."
      primaryHref="/cart"
      primaryLabel="بازگشت به سبد خرید"
      secondaryHref={TELEGRAM_SUPPORT_URL}
      secondaryLabel="ثبت سفارش از طریق پشتیبانی تلگرام"
    />
  );
}
