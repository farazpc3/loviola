'use client';

import { Send } from 'lucide-react';
import { buttonVariants } from '@/components/ui/button';
import { TELEGRAM_SUPPORT_URL } from '@/lib/brand';

export default function TelegramOrderButton({
  className,
}: {
  className?: string;
}) {
  return (
    <a
      href={TELEGRAM_SUPPORT_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={buttonVariants({ className })}
    >
      <Send aria-hidden="true" className="size-4" />
      سفارش از تلگرام
    </a>
  );
}
