import type { Metadata } from 'next';
import './globals.css';
import { Vazirmatn } from 'next/font/google';
import FloatingContact from '@/components/layout/FloatingContact';
import ScrollToTop from '@/components/layout/ScrollToTop';
import Header from '@/components/layout/Header';
import TrustBadges from '@/components/layout/TrustBadges';
import Footer from '@/components/layout/Footer';
import TopBanner from '@/components/layout/TopBanner';
import { CartProvider } from '@/components/cart/CartProvider';
import { BRAND_NAME } from '@/lib/brand';

export const metadata: Metadata = {
  title: `${BRAND_NAME} | فروشگاه محصولات بزرگسالان`,
  description: 'خرید آنلاین محصولات جنسی با ارسال سریع و بسته‌بندی محرمانه',
};

const vazirmatn = Vazirmatn({
  subsets: ['arabic', 'latin'],
  weight: ['400', '500', '700', '900'],
  variable: '--font-vazirmatn',
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fa" dir="rtl" className={`${vazirmatn.variable}`}>
      <body className="font-sans antialiased min-h-screen flex flex-col bg-[#f8f9fa] text-gray-800">
        <CartProvider>
          <TopBanner />
          <Header />

          <main className="flex-1 w-full mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-8">
            <TrustBadges />
            {children}
          </main>

          <Footer />
          <ScrollToTop />
          <FloatingContact />
        </CartProvider>
      </body>
    </html>
  );
}
