import FeatureNotice from '@/components/layout/FeatureNotice';

export default function AccountPage() {
  return (
    <FeatureNotice
      eyebrow="حساب مشتری"
      title="امکانات حساب کاربری هنوز فعال نیست"
      description="در حال حاضر اطلاعات حساب و سفارش‌های آنلاین در سایت ذخیره نمی‌شوند. برای پیگیری خریدی که با پشتیبانی هماهنگ کرده‌اید، مستقیماً از همان گفت‌وگو استفاده کنید."
      primaryLabel="بازگشت به فروشگاه"
      secondaryHref="/contact"
      secondaryLabel="تماس با ما"
    />
  );
}
