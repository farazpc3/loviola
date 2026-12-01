import FeatureNotice from '@/components/layout/FeatureNotice';

export default function AccountOrderPage() {
  return (
    <FeatureNotice
      eyebrow="جزئیات سفارش"
      title="جزئیات سفارش در سایت موجود نیست"
      description="هیچ سفارش آنلاینی در سایت ثبت نشده است. برای بررسی سفارش هماهنگ‌شده، با پشتیبانی در همان گفت‌وگو تماس بگیرید."
      primaryLabel="مشاهده محصولات"
      secondaryHref="/contact"
      secondaryLabel="تماس با پشتیبانی"
    />
  );
}
