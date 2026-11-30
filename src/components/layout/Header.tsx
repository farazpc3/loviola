'use client';

import { useState, useEffect } from 'react';
import { Search, Menu, Heart, ShoppingBag } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from '@/components/ui/sheet';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  // Listen to scroll events
  useEffect(() => {
    const handleScroll = () => {
      // Trigger the shrink effect after scrolling 40px
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={cn(
        'sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-gray-100 transition-all duration-300',
        // Shrink height and add shadow when scrolling
        isScrolled ? 'h-16 shadow-md' : 'h-20 shadow-sm',
      )}
    >
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 gap-4">
        {/* RIGHT SIDE: Menu Button & Logo */}
        <div className="flex items-center gap-4">
          <Sheet>
            <SheetTrigger className="bg-[#8bc34a] hover:bg-[#7cb342] text-white rounded-full px-5 h-9 sm:h-10 flex items-center gap-2 font-bold shadow-sm transition-colors">
              <Menu className="h-4 w-4 sm:h-5 sm:w-5" />
              <span className="text-sm sm:text-base">منو</span>
            </SheetTrigger>

            <SheetContent
              side="right"
              className="w-[300px] sm:w-[350px] p-0 flex flex-col"
            >
              <div className="flex items-center p-6 border-b border-gray-100">
                <SheetTitle className="text-lg font-bold text-gray-900 m-0">
                  منوی دسته‌بندی
                </SheetTitle>
              </div>
              <nav className="flex flex-col p-4 gap-2 overflow-y-auto">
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
                  وازن مصنوعی
                </Link>
              </nav>
            </SheetContent>
          </Sheet>

          {/* Logo - Shrinks slightly when scrolled */}
          <Link
            href="/"
            className="flex items-center gap-1 transition-all duration-300"
          >
            <span
              className={cn(
                'font-black text-gray-800 tracking-tight transition-all duration-300',
                isScrolled ? 'text-xl' : 'text-2xl',
              )}
            >
              Horny
            </span>
            <span
              className={cn(
                'font-black text-rose-500 tracking-tight transition-all duration-300',
                isScrolled ? 'text-xl' : 'text-2xl',
              )}
            >
              Shop
            </span>
          </Link>
        </div>

        {/* CENTER: Desktop Search Bar */}
        <div className="hidden md:flex flex-1 max-w-xl relative mx-4">
          <div className="relative w-full">
            <Search className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <Input
              type="search"
              placeholder="جستجوی محصولات..."
              className="w-full rounded-full bg-gray-100 border-transparent pr-12 pl-4 focus-visible:ring-rose-500/20"
            />
          </div>
        </div>

        {/* LEFT SIDE: Actions */}
        <div className="flex items-center gap-1 sm:gap-4">
          <Button
            variant="ghost"
            className="hidden sm:flex gap-2 text-gray-600 hover:text-rose-500"
          >
            <Heart className="h-5 w-5" />
            <span className="font-medium">علاقه مندی</span>
          </Button>
          <div className="h-6 w-px bg-gray-200 hidden sm:block"></div>
          <Button
            variant="ghost"
            className="gap-2 text-gray-600 hover:text-rose-500"
          >
            <ShoppingBag className="h-5 w-5" />
            <span className="font-medium hidden sm:inline">سبد خرید</span>
          </Button>
        </div>
      </div>

      {/* MOBILE SEARCH BAR */}
      <div
        className={cn(
          'md:hidden px-4 transition-all duration-300 overflow-hidden',
          isScrolled ? 'max-h-0 opacity-0 pb-0' : 'max-h-20 opacity-100 pb-4',
        )}
      >
        <div className="relative w-full">
          <Search className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
          <Input
            type="search"
            placeholder="جستجوی محصولات..."
            className="w-full rounded-full bg-gray-100 border-transparent pr-12 pl-4 focus-visible:ring-rose-500/20"
          />
        </div>
      </div>
    </header>
  );
}
