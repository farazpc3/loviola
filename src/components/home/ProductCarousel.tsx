'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

type ProductCarouselProps = {
  id: string;
  title: string;
  children: React.ReactNode;
};

export default function ProductCarousel({
  id,
  title,
  children,
}: ProductCarouselProps) {
  const railRef = useRef<HTMLDivElement>(null);
  const [canScrollPrevious, setCanScrollPrevious] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  const updateScrollState = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;

    const maxScroll = rail.scrollWidth - rail.clientWidth;
    const currentScroll =
      getComputedStyle(rail).direction === 'rtl'
        ? Math.abs(rail.scrollLeft)
        : rail.scrollLeft;

    setCanScrollPrevious(currentScroll > 1);
    setCanScrollNext(currentScroll < maxScroll - 1);
  }, []);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;

    const observer = new ResizeObserver(updateScrollState);
    observer.observe(rail);
    if (rail.firstElementChild) observer.observe(rail.firstElementChild);
    rail.addEventListener('scroll', updateScrollState, { passive: true });

    const frame = requestAnimationFrame(updateScrollState);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      rail.removeEventListener('scroll', updateScrollState);
    };
  }, [updateScrollState]);

  const scroll = (direction: 'previous' | 'next') => {
    const rail = railRef.current;
    if (!rail) return;

    const firstItem = rail.querySelector<HTMLElement>('[data-carousel-item]');
    const gap = Number.parseFloat(getComputedStyle(rail).columnGap) || 0;
    const distance =
      (firstItem?.getBoundingClientRect().width ?? rail.clientWidth * 0.8) +
      gap;
    const rtl = getComputedStyle(rail).direction === 'rtl';
    const forward = direction === 'next';

    rail.scrollBy({
      left: (forward === rtl ? -1 : 1) * distance,
      behavior: 'smooth',
    });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <h3 className="sr-only">{title}؛ محصولات</h3>
        <div
          role="group"
          aria-label={`کنترل پیمایش محصولات ${title}`}
          className="flex items-center gap-2"
        >
          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label={`نمایش محصولات قبلی ${title}`}
            aria-controls={id}
            disabled={!canScrollPrevious}
            className="size-9 rounded-full border-stone-200 bg-white text-stone-700 hover:border-emerald-300 hover:bg-emerald-50 disabled:opacity-40"
            onClick={() => scroll('previous')}
          >
            <ArrowRight aria-hidden="true" className="size-4" />
          </Button>
          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label={`نمایش محصولات بعدی ${title}`}
            aria-controls={id}
            disabled={!canScrollNext}
            className="size-9 rounded-full border-stone-200 bg-white text-stone-700 hover:border-emerald-300 hover:bg-emerald-50 disabled:opacity-40"
            onClick={() => scroll('next')}
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
          </Button>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-stone-500">
            با کشیدن یا فلش‌ها مرور کنید
          </span>
        </div>
      </div>

      <div
        ref={railRef}
        id={id}
        role="region"
        aria-label={`محصولات ${title}`}
        aria-roledescription="carousel"
        tabIndex={0}
        className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-3 scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:-mx-6 sm:gap-4 sm:px-6 lg:-mx-8 lg:px-8"
      >
        {children}
      </div>
    </div>
  );
}
