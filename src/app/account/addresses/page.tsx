import FeatureNotice from '@/components/layout/FeatureNotice';

export default function AccountAddressesPage() {
  return (
    <FeatureNotice
      eyebrow="نشانی‌های ارسال"
      title="ذخیره نشانی در سایت فعال نیست"
      description="نشانی ارسال را در این صفحه وارد نکنید؛ سفارش آنلاین و دفترچه نشانی هنوز راه‌اندازی نشده است."
      primaryLabel="مشاهده فروشگاه"
      secondaryHref="/contact"
      secondaryLabel="هماهنگی ارسال"
    />
  );
}
