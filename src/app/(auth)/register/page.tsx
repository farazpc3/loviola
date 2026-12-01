import FeatureNotice from '@/components/layout/FeatureNotice';

export default function RegisterPage() {
  return (
    <FeatureNotice
      eyebrow="حساب کاربری"
      title="ثبت‌نام هنوز فعال نیست"
      description="امکان ساخت حساب کاربری در این نسخه فراهم نشده است. برای خرید یا پرسش درباره محصولات نیازی به ایجاد حساب ندارید."
      primaryLabel="رفتن به فروشگاه"
      secondaryHref="/contact"
      secondaryLabel="تماس با پشتیبانی"
    />
  );
}
