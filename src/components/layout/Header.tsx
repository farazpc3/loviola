'use client';

import { useState, useEffect } from 'react';
import { Search, Menu, Heart, XIcon } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
  SheetHeader,
  SheetClose,
} from '@/components/ui/sheet';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import Logo from '@/components/Logo';
import ThemeToggle from '@/components/theme/ThemeToggle';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={cn(
        'sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-gray-100 transition-all duration-300',
        isScrolled ? 'shadow-md' : 'shadow-sm',
      )}
    >
      <div className={cn(
        'mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 gap-4 transition-[height] duration-300',
        isScrolled ? 'h-16' : 'h-20',
      )}>
        <div className="flex items-center gap-4">
          <Sheet>
            <SheetTrigger aria-label="باز کردن منوی دسته‌بندی" className="bg-[#8bc34a] hover:bg-[#7cb342] text-white rounded-full px-5 h-9 sm:h-10 flex items-center gap-2 font-bold shadow-sm transition-colors shrink-0">
              <Menu aria-hidden="true" className="h-4 w-4 sm:h-5 sm:w-5" />
              <span className="text-sm sm:text-base hidden sm:inline">منو</span>
            </SheetTrigger>

            <SheetContent
              side="right"
              className="w-[300px] sm:w-[350px] p-0 flex flex-col"
            >
              <SheetHeader className="flex flex-row items-center justify-between py-5">
                <SheetTitle className="m-0">منوی دسته‌بندی</SheetTitle>

                <SheetClose
                  render={
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 rounded-full text-gray-500 hover:bg-gray-100 hover:text-gray-900 transition-colors"
                    />
                  }
                >
                  <XIcon className="h-5 w-5" />
                  <span className="sr-only">بستن منو</span>
                </SheetClose>
              </SheetHeader>

              <nav className="flex flex-col p-4 gap-2 overflow-y-auto">
                <Link
                  href="/shop"
                  className="px-4 py-3 rounded-xl text-base font-bold text-emerald-800 hover:bg-emerald-50 transition-colors"
                >
                  همه محصولات فروشگاه
                </Link>
                <Link
                  href="/category/dildo"
                  className="px-4 py-3 rounded-xl text-base font-medium text-gray-700 hover:bg-[#8bc34a]/10 hover:text-[#7cb342] transition-colors"
                >
                  دیلدو
                </Link>
                <Link
                  href="/category/vibrator"
                  className="px-4 py-3 rounded-xl text-base font-medium text-gray-700 hover:bg-[#8bc34a]/10 hover:text-[#7cb342] transition-colors"
                >
                  ویبراتور
                </Link>
                <Link
                  href="/category/bdsm"
                  className="px-4 py-3 rounded-xl text-base font-medium text-gray-700 hover:bg-[#8bc34a]/10 hover:text-[#7cb342] transition-colors"
                >
                  Bdsm
                </Link>
                <Link
                  href="/category/butt-plug"
                  className="px-4 py-3 rounded-xl text-base font-medium text-gray-700 hover:bg-[#8bc34a]/10 hover:text-[#7cb342] transition-colors"
                >
                  بات پلاگ
                </Link>
                <Link
                  href="/category/wearable"
                  className="px-4 py-3 rounded-xl text-base font-medium text-gray-700 hover:bg-[#8bc34a]/10 hover:text-[#7cb342] transition-colors"
                >
                  واژن مصنوعی
                </Link>
              </nav>
            </SheetContent>
          </Sheet>

          <Link
            href="/"
            className="flex items-center transition-all duration-300"
          >
            <Logo
              className={cn(
                'transition-all duration-300 w-auto',
                isScrolled ? 'h-11' : 'h-14',
              )}
            />
          </Link>
        </div>

        <div className="hidden md:flex flex-1 max-w-xl relative mx-4">
          <form action="/search" className="relative w-full">
            <Search className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <Input
              type="search"
              name="q"
              aria-label="جستجوی محصولات"
              placeholder="جستجوی محصولات..."
              className="w-full rounded-full bg-gray-100 border-transparent pr-12 pl-4 focus-visible:ring-rose-500/20"
            />
          </form>
        </div>

        <div className="flex items-center gap-1 sm:gap-4">
          <ThemeToggle />
          <Button
            variant="ghost"
            className="hidden sm:flex gap-2 text-gray-600 hover:text-rose-500"
            render={<Link href="/wishlist" />}
          >
            <Heart className="h-5 w-5" />
            <span className="font-medium">علاقه مندی</span>
          </Button>
        </div>
      </div>

      <div
        className={cn(
          'md:hidden px-4 transition-all duration-300 overflow-hidden',
          isScrolled ? 'hidden' : 'max-h-20 opacity-100 pb-4',
        )}
      >
        <form action="/search" className="relative w-full">
          <Search className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
          <Input
            type="search"
            name="q"
            aria-label="جستجوی محصولات"
            placeholder="جستجوی محصولات..."
            className="w-full rounded-full bg-gray-100 border-transparent pr-12 pl-4 focus-visible:ring-rose-500/20"
          />
        </form>
      </div>
    </header>
  );
}
