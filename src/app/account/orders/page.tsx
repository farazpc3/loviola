import FeatureNotice from '@/components/layout/FeatureNotice';

export default function AccountOrdersPage() {
  return (
    <FeatureNotice
      eyebrow="سفارش‌های من"
      title="تاریخچه سفارش در سایت فعال نیست"
      description="این نسخه سفارش آنلاین ثبت نمی‌کند. سفارش‌هایی که با پشتیبانی هماهنگ شده‌اند فقط در گفت‌وگوی تلگرام قابل پیگیری هستند."
      primaryLabel="بازگشت به فروشگاه"
      secondaryHref="/contact"
      secondaryLabel="ارتباط با پشتیبانی"
    />
  );
}
