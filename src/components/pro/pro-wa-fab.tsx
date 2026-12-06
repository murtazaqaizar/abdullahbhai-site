'use client';

import { usePathname } from 'next/navigation';
import { MessageCircle } from 'lucide-react';
import { waLink } from '@/data/business';
import { useStore } from '@/context/store-context';

export function ProWaFab() {
  const pathname = usePathname();
  const { stickyBarVisible } = useStore();

  const pageContext =
    pathname === '/pro'
      ? 'Pro Trade Hub Dashboard'
      : pathname === '/pro/shop'
      ? 'Pro Inventory Matrix'
      : pathname.startsWith('/pro/products/')
      ? `Tool Page (${pathname.replace('/pro/products/', '')})`
      : pathname;

  const msg = `Assalam o Alaikum, I am viewing ${pageContext} on Abdullah Bhai & Sons (Pro Trade Hub) and need assistance.`;

  return (
    <a
      href={waLink(msg)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Abdullah Bhai & Sons on WhatsApp"
      className={`fixed right-5 bottom-5 z-40 inline-flex h-11 items-center gap-2 rounded-full bg-[#15803d] px-4 text-xs font-bold text-white shadow-[0_10px_24px_rgba(22,32,42,0.28)] transition-transform duration-200 [transition-timing-function:var(--ease-out)] hover:bg-[#166534] ${
        stickyBarVisible ? '-translate-y-[74px]' : 'translate-y-0'
      }`}
    >
      <MessageCircle className="h-4 w-4" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
