'use client';

import { Send } from 'lucide-react';
import { TELEGRAM_CHANNEL_URL } from '@/lib/brand';

export default function FloatingContact() {
  return (
    <a
      href={TELEGRAM_CHANNEL_URL}
      target="_blank"
      rel="noreferrer"
      aria-label="ارتباط با پشتیبانی تلگرام شاپ هورنی"
      className="fixed bottom-6 right-6 z-50 flex size-14 items-center justify-center rounded-full bg-[#1688c9] text-white shadow-lg shadow-sky-900/20 transition hover:-translate-y-1 hover:bg-[#0877b8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2"
    >
      <Send aria-hidden="true" className="size-6" />
    </a>
  );
}
