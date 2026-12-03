import type { Metadata } from 'next';
import './globals.css';
import { Vazirmatn } from 'next/font/google';
import FloatingContact from '@/components/layout/FloatingContact';
import ScrollToTop from '@/components/layout/ScrollToTop';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import TopBanner from '@/components/layout/TopBanner';
import { CartProvider } from '@/components/cart/CartProvider';
import { BRAND_NAME } from '@/lib/brand';
import { getSiteUrl } from '@/lib/site';
import { ThemeProvider } from 'next-themes';

const siteUrl = getSiteUrl();
const siteDescription =
  'محصولات شاپ هورنی را در سایت یا کانال تلگرام ببینید؛ برای پرسش و ثبت سفارش با پشتیبانی تلگرام هماهنگ کنید.';

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: siteUrl } : {}),
  title: {
    default: `${BRAND_NAME} | فروشگاه محصولات بزرگسالان`,
    template: `%s | ${BRAND_NAME}`,
  },
  description: siteDescription,
  applicationName: BRAND_NAME,
  openGraph: {
    type: 'website',
    locale: 'fa_IR',
    siteName: BRAND_NAME,
    title: `${BRAND_NAME} | فروشگاه محصولات بزرگسالان`,
    description: siteDescription,
  },
  twitter: {
    card: 'summary',
    title: `${BRAND_NAME} | فروشگاه محصولات بزرگسالان`,
    description: siteDescription,
  },
  robots: {
    index: true,
    follow: true,
  },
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
    <html
      lang="fa"
      dir="rtl"
      className={`${vazirmatn.variable}`}
      suppressHydrationWarning
    >
      <body className="font-sans antialiased min-h-screen flex flex-col bg-background text-foreground">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <CartProvider>
            <TopBanner />
            <Header />

            <main className="flex-1 w-full mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-8">
              {children}
            </main>

            <Footer />
            <ScrollToTop />
            <FloatingContact />
          </CartProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
