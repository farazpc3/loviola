import FeatureNotice from '@/components/layout/FeatureNotice';

export default function AccountSettingsPage() {
  return (
    <FeatureNotice
      eyebrow="تنظیمات حساب"
      title="تنظیمات حساب فعال نیست"
      description="حساب مشتری در این نسخه وجود ندارد و اطلاعات شخصی در این صفحه ذخیره نمی‌شود."
      primaryLabel="رفتن به فروشگاه"
      secondaryHref="/contact"
      secondaryLabel="ارتباط با پشتیبانی"
    />
  );
}
