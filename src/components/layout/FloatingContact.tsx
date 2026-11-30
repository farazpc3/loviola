'use client';

import { useState, useEffect } from 'react';
import { X, MessageCircle, Send, MessageSquare } from 'lucide-react';
import { cn } from '@/lib/utils';

const CONTACTS = [
  {
    id: 'whatsapp',
    label: 'واتساپ',
    icon: MessageCircle,
    href: 'https://wa.me/YOUR_NUMBER',
    color: 'bg-[#25D366]',
    iconColor: 'text-white',
  },
  {
    id: 'telegram',
    label: 'تلگرام',
    icon: Send,
    href: 'https://t.me/YOUR_USERNAME',
    color: 'bg-[#0088cc]',
    iconColor: 'text-white',
  },
  {
    id: 'telegram-channel',
    label: 'کانال تلگرام',
    icon: MessageSquare,
    href: 'https://t.me/YOUR_CHANNEL',
    color: 'bg-black',
    iconColor: 'text-white',
  },
];

export default function FloatingContact() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (isOpen) return;

    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % CONTACTS.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [isOpen]);

  const ActiveIcon = CONTACTS[activeIndex].icon;

  return (
    <div
      // ADDED dir="ltr" HERE to force the browser to respect the physical right side
      dir="ltr"
      className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-4 font-sans"
    >
      {/* The Expanded Menu */}
      <div
        className={cn(
          'flex flex-col gap-3 transition-all duration-300 origin-bottom',
          isOpen
            ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 scale-95 translate-y-4 pointer-events-none',
        )}
      >
        {/* ADDED dir="rtl" here so the text inside the menu still reads correctly in Persian */}
        <div
          dir="rtl"
          className="bg-white rounded-2xl shadow-xl border border-gray-100 p-3 flex flex-col gap-2 min-w-[200px]"
        >
          {CONTACTS.map((contact) => {
            const Icon = contact.icon;
            return (
              <a
                key={contact.id}
                href={contact.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-2 rounded-xl hover:bg-gray-50 transition-colors group"
              >
                <span className="text-sm font-bold text-gray-700 group-hover:text-gray-900 pr-2">
                  {contact.label}
                </span>
                <div
                  className={cn(
                    'w-10 h-10 rounded-full flex items-center justify-center shadow-sm',
                    contact.color,
                  )}
                >
                  <Icon className={cn('w-5 h-5', contact.iconColor)} />
                </div>
              </a>
            );
          })}
        </div>
      </div>

      {/* The Main Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          'relative flex items-center justify-center w-16 h-16 rounded-full shadow-lg transition-all duration-300',
          isOpen ? 'bg-rose-500 rotate-90' : 'bg-[#1a8f56] hover:bg-[#157a48]',
          !isOpen && 'animate-glow',
        )}
      >
        <div className="absolute inset-0 flex items-center justify-center">
          {!isOpen ? (
            <ActiveIcon className="w-7 h-7 text-white transition-all duration-300 animate-in fade-in zoom-in" />
          ) : (
            <X className="w-7 h-7 text-white" />
          )}
        </div>

        {!isOpen && (
          <span className="absolute top-0 right-0 w-4 h-4 bg-[#8bc34a] border-2 border-white rounded-full animate-pulse" />
        )}
      </button>
    </div>
  );
}
