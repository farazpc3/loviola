import FeatureNotice from '@/components/layout/FeatureNotice';

export default function LoginPage() {
  return (
    <FeatureNotice
      eyebrow="حساب کاربری"
      title="ورود کاربران هنوز فعال نیست"
      description="در حال حاضر خرید آنلاین با حساب کاربری یا رمز عبور انجام نمی‌شود. محصولات را در فروشگاه ببینید یا برای راهنمایی با پشتیبانی هماهنگ کنید."
      primaryLabel="مشاهده محصولات"
      secondaryHref="/contact"
      secondaryLabel="صفحه تماس با ما"
    />
  );
}
