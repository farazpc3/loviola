'use client';

import { useEffect, useState } from 'react';

export default function TelegramPopup() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check if the user has already seen the popup in this session
    const hasSeenPopup = sessionStorage.getItem('hasSeenTelegramPopup');

    if (!hasSeenPopup) {
      setIsVisible(true);
      sessionStorage.setItem('hasSeenTelegramPopup', 'true');
    }
  }, []);

  const handleClose = () => {
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    // Overlay: fixed, full screen, dark background with blur
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      {/* Popup Container */}
      <div
        className="relative w-full max-w-[400px] rounded-[20px] bg-[#0f172a] p-8 pt-10 text-center shadow-2xl border border-white/5 font-sans"
        dir="rtl"
      >
        {/* Close Button */}
        <button
          onClick={handleClose}
          aria-label="بستن"
          className="absolute left-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white/70 transition-colors hover:bg-white/20 hover:text-white"
        >
          ✕
        </button>

        {/* Icon Strip */}
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-[14px] bg-[#1e293b] border border-[#334155]">
          <div className="h-8 w-8">
            {/* SVG from your snippet */}
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="#5ea0d1"
              strokeWidth="1.6"
            >
              <path
                d="M12 2v6M8 8h8l1.5 12.5a1.5 1.5 0 0 1-1.5 1.5H10a1.5 1.5 0 0 1-1.5-1.5L10 8z"
                strokeLinecap="round"
                strokeLinejoin="round"
              ></path>
            </svg>
          </div>
        </div>

        {/* Content */}
        <div className="flex flex-col items-center">
          <span className="mb-2 text-sm font-medium text-[#5ea0d1]">
            سفارش و اطلاع‌رسانی سریع
          </span>

          <h2 className="mb-4 text-xl font-bold text-white leading-relaxed">
            تهران و حومه <span className="text-white">پرداخت درب منزل</span>!
          </h2>

          <p className="mb-8 text-sm leading-7 text-slate-400">
            عضو کانال تلگرام شو تا از آخرین محصولات، موجودی کالاها و تخفیف‌های
            هفتگی جا نمونی.
          </p>

          {/* Telegram CTA Link */}
          <a
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#5ea0d1] px-6 py-3 text-base font-bold text-white transition-opacity hover:opacity-90"
            href="https://t.me/Xdildos" // Replace with your actual link
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="h-5 w-5">
              {/* Telegram SVG from your snippet */}
              <svg viewBox="0 0 24 24" fill="none">
                <path
                  d="M21.05 3.34L2.7 10.6c-1.2.48-1.19 1.16-.22 1.46l4.7 1.47 1.8 5.6c.22.62.37.87.75.87.3 0 .43-.14.6-.3l2.55-2.45 4.78 3.53c.88.49 1.5.24 1.72-.81l3.1-14.6c.32-1.28-.34-1.83-1.43-1.43z"
                  fill="#fff"
                ></path>
              </svg>
            </div>
            عضویت در کانال تلگرام
          </a>
        </div>
      </div>
    </div>
  );
}
