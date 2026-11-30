'use client';

import { useState } from 'react';
import { X } from 'lucide-react';

export default function TopBanner() {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div
      className="relative w-full bg-[#0b132b] text-white py-2.5 px-4 flex items-center justify-center overflow-hidden"
      // Optional: Add a background image if you have one for those red/blue dots
      style={{
        backgroundImage: 'url("/your-banner-bg.jpg")',
        backgroundSize: 'cover',
      }}
    >
      {/* Decorative gradient to mimic the red corner in your screenshot */}
      <div className="absolute top-0 left-0 w-32 h-full bg-gradient-to-r from-red-600/80 to-transparent pointer-events-none" />

      {/* Close Button */}
      <button
        onClick={() => setIsVisible(false)}
        className="absolute left-4 p-1 hover:bg-white/10 rounded-full transition-colors z-10"
        aria-label="بستن"
      >
        <X className="h-5 w-5" />
      </button>

      {/* Banner Text */}
      <a
        href="https://t.me/YOUR_CHANNEL"
        target="_blank"
        rel="noopener noreferrer"
        className="text-sm sm:text-base font-bold tracking-wide hover:text-gray-200 transition-colors z-10"
      >
        کانال تلگرام محصولات
      </a>
    </div>
  );
}
