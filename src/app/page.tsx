import { Suspense } from 'react';
import { PackageSearch } from 'lucide-react';
import Link from 'next/link';
import { cacheLife } from 'next/cache';
import { connection } from 'next/server';
import HomeCategories from '@/components/home/HomeCategories';
import HomeHero from '@/components/home/HomeHero';
import ProductSection from '@/components/home/ProductSection';
import StoreMarquee from '@/components/home/StoreMarquee';
import { db } from '@/prisma/db';
import { BRAND_NAME, BRAND_NAME_FA } from '@/lib/brand';
import { createPageMetadata, getSiteUrl } from '@/lib/site';

const CATEGORY_RAIL_SLUGS = ['dildo', 'vibrator', 'butt-plug', 'bdsm'] as const;
const CATEGORY_RAIL_SIZE = 6;
const siteUrl = getSiteUrl();
const websiteJsonLd = siteUrl
  ? JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: BRAND_NAME,
      alternateName: BRAND_NAME_FA,
      url: siteUrl.toString(),
      inLanguage: 'fa-IR',
    }).replace(/</g, '\\u003c')
  : undefined;

export const metadata = createPageMetadata({
  title: 'خرید دیلدو و محصولات بزرگسالان',
  description:
    'خرید دیلدو، ویبراتور، باتم پلاگ و لوازم بزرگسالان از لاویولا. ارسال دیسکریت، ثبت سفارش از طریق پشتیبانی تلگرام و پرداخت هنگام تحویل پس از بررسی کالا.',
  path: '/',
  keywords: ['خرید دیلدو', 'دیلدو', 'فروشگاه دیلدو', 'ویبراتور', 'لوازم بزرگسالان'],
});

export default function Homepage() {
  return (
    <>
      {websiteJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: websiteJsonLd }}
        />
      )}
      <div className="space-y-10 bg-[#FAF9F6] pb-8">
        <HomeHero />
        <Suspense fallback={<HomepageFallback />}>
          <HomepageContent />
        </Suspense>
        <HomeBuyingGuide />
        <HomepageShareLinks />
      </div>
    </>
  );
}

async function HomepageContent() {
  await connection();
  const { categories, latestProducts, categorySections } =
    await getHomepageData();

  const bestsellers = latestProducts.filter((product) => product.isBestseller);

  return (
    <>
      <HomeCategories categories={categories.slice(0, 8)} />
      <StoreMarquee />

      {bestsellers.length > 0 && (
        <ProductSection
          id="bestsellers"
          title="محبوب‌ترین محصولات"
          href="/shop"
          products={bestsellers.slice(0, 6)}
        />
      )}

      {categorySections.map(({ category, products: categoryProducts }) => (
        <ProductSection
          key={category.id}
          id={category.slug}
          title={category.name}
          href={`/category/${category.slug}`}
          products={categoryProducts}
        />
      ))}

      {latestProducts.length === 0 && (
        <div className="flex min-h-56 flex-col items-center justify-center gap-3 rounded-[1.75rem] border border-stone-100 bg-white px-6 text-center shadow-sm">
          <span className="flex size-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
            <PackageSearch aria-hidden="true" className="size-6" />
          </span>

          <div className="space-y-1">
            <h2 className="text-lg font-black text-stone-900">
              به‌زودی محصولات تازه می‌رسند
            </h2>
            <p className="max-w-sm text-sm leading-6 text-stone-500">
              در حال تکمیل مجموعه فروشگاه هستیم. برای راهنمایی یا ثبت سفارش با
              ما در ارتباط باشید.
            </p>
          </div>
          <Link
            href="/contact"
            className="mt-1 text-sm font-bold text-emerald-800 underline decoration-emerald-300 underline-offset-4 transition hover:text-emerald-950"
          >
            ارتباط با پشتیبانی
          </Link>
        </div>
      )}
    </>
  );
}

async function getHomepageData() {
  'use cache';
  cacheLife({ stale: 1, revalidate: 2, expire: 10 });

  const [categories, latestProducts] = await Promise.all([
    db.orm.public.Category.orderBy((category) => category.createdAt.asc()).all(),
    db.orm.public.Product.include('category')
      .orderBy((product) => product.createdAt.desc())
      .limit(24)
      .all(),
  ]);

  const categorySections = (
    await Promise.all(
      CATEGORY_RAIL_SLUGS.map(async (slug) => {
        const category = categories.find((item) => item.slug === slug);
        if (!category) return undefined;

        const products = await db.orm.public.Product.where({
          categoryId: category.id,
        })
          .include('category')
          .orderBy((product) => product.createdAt.desc())
          .limit(CATEGORY_RAIL_SIZE)
          .all();

        return { category, products };
      }),
    )
  ).filter(
    (section): section is NonNullable<typeof section> =>
      section !== undefined && section.products.length > 0,
  );

  return { categories, latestProducts, categorySections };
}

function HomeBuyingGuide() {
  return (
    <section
      aria-labelledby="buying-guide-heading"
      className="space-y-5 rounded-3xl border border-stone-100 bg-white p-5 shadow-sm sm:p-8"
    >
      <header className="max-w-3xl">
        <p className="text-sm font-bold text-emerald-700">راهنمای خرید</p>
        <h2
          id="buying-guide-heading"
          className="mt-1 text-xl font-black text-stone-900 sm:text-2xl"
        >
          راهنمای انتخاب و سفارش محصولات
        </h2>
        <p className="mt-3 text-sm leading-7 text-stone-600">
          لاویولا، فروشگاه محصولات بزرگسالان، تلاش می‌کند اطلاعات روشن و مسیر
          سفارش مشخصی در اختیار شما بگذارد تا بتوانید با خیال آسوده انتخاب
          کنید. ابتدا کاربرد و ترجیح خود را مشخص کنید و سپس دسته‌بندی‌ها،
          تصاویر، نام و اطلاعات درج‌شده در صفحه هر محصول را بخوانید. پیش از
          تصمیم‌گیری نیز می‌توانید برای پرسش درباره مشخصات، قیمت یا موجودی از
          پشتیبانی راهنمایی بگیرید.
        </p>
      </header>

      <div className="grid gap-5 text-sm leading-7 text-stone-600 md:grid-cols-3">
        <article>
          <h3 className="font-bold text-stone-900">انتخاب دسته‌بندی مناسب</h3>
          <p className="mt-2">
            از صفحه{' '}
            <Link
              href="/shop"
              className="font-semibold text-emerald-800 underline underline-offset-4"
            >
              فروشگاه محصولات
            </Link>{' '}
            همه گروه‌ها را مرور کنید یا مستقیماً سراغ{' '}
            <Link
              href="/category/dildo"
              className="font-semibold text-emerald-800 underline underline-offset-4"
            >
              محصولات دیلدو
            </Link>{' '}
            و{' '}
            <Link
              href="/category/vibrator"
              className="font-semibold text-emerald-800 underline underline-offset-4"
            >
              ویبراتور
            </Link>{' '}
            بروید. دسته‌بندی مرتبط کمک می‌کند زودتر به گزینه‌های مناسب برسید.
            نام محصول و توضیحات موجود را با نیاز خود مقایسه کنید و اگر بین چند
            انتخاب مردد هستید، برای راهنمایی بیشتر با پشتیبانی تماس بگیرید.
            برای مقایسه گزینه‌های بیشتر می‌توانید دسته‌های{' '}
            <Link
              href="/category/butt-plug"
              className="font-semibold text-emerald-800 underline underline-offset-4"
            >
              محصولات باسن
            </Link>{' '}
            و{' '}
            <Link
              href="/category/bdsm"
              className="font-semibold text-emerald-800 underline underline-offset-4"
            >
              لوازم بی‌دی‌اس‌ام
            </Link>{' '}
            را هم ببینید.
          </p>
        </article>

        <article>
          <h3 className="font-bold text-stone-900">بررسی مشخصات و قیمت</h3>
          <p className="mt-2">
            در صفحه هر کالا تصاویر، نام و قیمت درج‌شده را بررسی کنید. اگر قیمت
            نمایش داده نمی‌شود یا برای موجودی و ویژگی‌ها توضیح بیشتری لازم
            دارید، پیش از نهایی کردن سفارش از پشتیبانی تلگرام سؤال کنید. قیمت
            نهایی، موجودی، هزینه ارسال و زمان تقریبی تحویل را پیش از تأیید
            سفارش هماهنگ کنید؛ اطلاعاتی را که در صفحه محصول درج نشده، حدس
            نزنید.
          </p>
        </article>

        <article>
          <h3 className="font-bold text-stone-900">ثبت سفارش و دریافت کالا</h3>
          <p className="mt-2">
            ثبت سفارش از طریق{' '}
            <Link
              href="/contact"
              className="font-semibold text-emerald-800 underline underline-offset-4"
            >
              پشتیبانی لاویولا
            </Link>{' '}
            انجام می‌شود؛ دیدن محصول یا افزودن آن به سبد خرید به‌تنهایی سفارش
            نهایی نیست. نام کالا و تعداد موردنظر را برای هماهنگی ارسال اعلام
            کنید. سفارش‌ها با بسته‌بندی محرمانه ارسال می‌شوند و امکان بررسی
            کالا پیش از پرداخت هنگام تحویل فراهم است. پیش از ثبت،{' '}
            <Link
              href="/legal/shipping"
              className="font-semibold text-emerald-800 underline underline-offset-4"
            >
              شرایط ارسال و تحویل
            </Link>{' '}
            و{' '}
            <Link
              href="/faq"
              className="font-semibold text-emerald-800 underline underline-offset-4"
            >
              پاسخ پرسش‌های متداول
            </Link>{' '}
            را هم بخوانید.
          </p>
        </article>
      </div>

      <div className="space-y-5 border-t border-stone-100 pt-5">
        <h3 className="text-base font-black text-stone-900">
          نکاتی برای انتخاب و استفاده آگاهانه
        </h3>
        <div className="grid gap-5 text-sm leading-7 text-stone-600 md:grid-cols-2">
          <article>
            <h4 className="font-bold text-stone-900">
              ویژگی‌ها و اندازه محصول
            </h4>
            <p className="mt-2">
              پیش از انتخاب، توضیحات و تصاویر همان محصول را با دقت بررسی کنید؛
              اندازه، شکل، روش استفاده و قابلیت‌های هر کالا می‌تواند متفاوت
              باشد. اگر ویژگی مهمی در صفحه محصول مشخص نشده است، از روی عکس یا
              نام کالا درباره آن نتیجه‌گیری نکنید و از پشتیبانی سؤال کنید.
              انتخابی را در نظر بگیرید که با ترجیح و تجربه شما متناسب باشد و
              برای بررسی یک گزینه، خود را به خرید فوری مجبور نکنید.
            </p>
          </article>

          <article>
            <h4 className="font-bold text-stone-900">
              جنس، سازگاری و اطلاعات کالا
            </h4>
            <p className="mt-2">
              جنس و مشخصات ساخت را فقط بر اساس اطلاعاتی که برای همان کالا
              ارائه شده بسنجید. اگر حساسیت پوستی دارید یا درباره سازگاری مواد،
              لوازم جانبی یا شیوه استفاده مطمئن نیستید، پیش از سفارش پرس‌وجو
              کنید و دستورالعمل سازنده را بخوانید. ویژگی‌های درج‌نشده را
              فرض‌شده در نظر نگیرید. پرسیدن درباره تفاوت دو محصول یا درخواست
              توضیح بیشتر، راهی ساده برای کم‌کردن ابهام پیش از تصمیم‌گیری است.
            </p>
          </article>

          <article>
            <h4 className="font-bold text-stone-900">بهداشت و نگهداری</h4>
            <p className="mt-2">
              روش تمیزکردن و نگهداری را با راهنمای سازنده و جنس محصول هماهنگ
              کنید؛ همه کالاها را نمی‌توان به یک شیوه شست یا ضدعفونی کرد.
              محصول را پیش و پس از استفاده، مطابق دستورالعمل مربوط تمیز و در
              جای خشک و جدا از وسایل دیگر نگهداری کنید. از شوینده یا وسیله‌ای
              که سازنده توصیه نکرده استفاده نکنید و اگر سطح کالا آسیب دیده،
              استفاده را متوقف کنید. در صورت بروز ناراحتی یا حساسیت، استفاده
              را قطع کرده و در صورت نیاز با متخصص سلامت مشورت کنید.
            </p>
          </article>

          <article>
            <h4 className="font-bold text-stone-900">
              هماهنگی سفارش و تحویل
            </h4>
            <p className="mt-2">
              پیش از نهایی‌کردن سفارش، نام محصول، قیمت تأییدشده، موجودی، هزینه
              ارسال و بازه تحویل را در گفت‌وگو با پشتیبانی هماهنگ کنید.
              سفارش‌ها از طریق تلگرام ثبت می‌شوند و پرداخت هنگام تحویل و پس
              از امکان بررسی کالا انجام می‌شود. برای حفظ حریم خصوصی، فقط
              اطلاعات لازم برای ارسال را در اختیار پشتیبانی بگذارید و اگر
              درباره بسته‌بندی یا روند تحویل پرسشی دارید، آن را پیش از ثبت
              سفارش مطرح کنید.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

function HomepageShareLinks() {
  if (!siteUrl) return null;

  const pageUrl = new URL('/', siteUrl).toString();
  const shareText = 'راهنمای خرید محصولات در لاویولا';
  const telegramShareUrl = new URL('https://t.me/share/url');
  telegramShareUrl.searchParams.set('url', pageUrl);
  telegramShareUrl.searchParams.set('text', shareText);

  const whatsappShareUrl = new URL('https://wa.me/');
  whatsappShareUrl.searchParams.set('text', `${shareText} ${pageUrl}`);

  return (
    <section
      aria-labelledby="share-homepage-heading"
      className="flex flex-col gap-3 rounded-3xl border border-stone-100 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:px-8"
    >
      <div>
        <h2
          id="share-homepage-heading"
          className="font-black text-stone-900"
        >
          این راهنما را به اشتراک بگذارید
        </h2>
        <p className="mt-1 text-sm leading-6 text-stone-600">
          اگر این اطلاعات برایتان مفید بود، آن را برای دیگران بفرستید.
        </p>
      </div>
      <div className="flex flex-wrap gap-3 text-sm font-bold">
        <a
          href={telegramShareUrl.toString()}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-sky-50 px-4 py-2 text-sky-800 transition hover:bg-sky-100"
        >
          اشتراک در تلگرام
        </a>
        <a
          href={whatsappShareUrl.toString()}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-emerald-50 px-4 py-2 text-emerald-800 transition hover:bg-emerald-100"
        >
          اشتراک در واتساپ
        </a>
      </div>
    </section>
  );
}

function HomepageFallback() {
  return (
    <div
      aria-label="در حال بارگذاری صفحه فروشگاه"
      aria-busy="true"
      className="animate-pulse space-y-10 bg-[#FAF9F6] pb-8"
    >
      {/* Category skeleton */}
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-5 sm:gap-5">
        {Array.from({ length: 5 }, (_, index) => (
          <div
            key={index}
            className="flex flex-col items-center gap-2 rounded-2xl py-3"
          >
            <div className="size-14 rounded-2xl bg-stone-200" />
            <div className="h-3 w-16 rounded-full bg-stone-200" />
          </div>
        ))}
      </div>

      {/* Product skeleton */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
        {Array.from({ length: 6 }, (_, index) => (
          <div key={index} className="overflow-hidden rounded-2xl bg-white p-2">
            <div className="aspect-square rounded-xl bg-stone-200" />
            <div className="mt-3 h-3 w-3/4 rounded-full bg-stone-200" />
            <div className="mt-2 h-3 w-1/2 rounded-full bg-stone-200" />
          </div>
        ))}
      </div>
    </div>
  );
}
