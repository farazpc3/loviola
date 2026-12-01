import FeatureNotice from '@/components/layout/FeatureNotice';

export default function ForgotPasswordPage() {
  return (
    <FeatureNotice
      eyebrow="حساب کاربری"
      title="بازیابی رمز عبور در دسترس نیست"
      description="این فروشگاه هنوز حساب کاربری و سامانه ورود ندارد؛ بنابراین رمزی برای بازیابی ثبت نشده است."
      primaryLabel="مشاهده محصولات"
      secondaryHref="/contact"
      secondaryLabel="ارتباط با پشتیبانی"
    />
  );
}
