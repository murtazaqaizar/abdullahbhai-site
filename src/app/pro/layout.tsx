import type { Metadata } from 'next';
import { ProCartDrawer } from '@/components/pro/pro-cart-drawer';
import { ProFooter } from '@/components/pro/pro-footer';
import { ProHeader } from '@/components/pro/pro-header';
import { ProPickupDrawer } from '@/components/pro/pro-pickup-drawer';
import { ProQuickViewModal } from '@/components/pro/pro-quick-view-modal';
import { ProShortlistDrawer } from '@/components/pro/pro-shortlist-drawer';
import { ProToast } from '@/components/pro/pro-toast';
import { ProWaFab } from '@/components/pro/pro-wa-fab';

export const metadata: Metadata = {
  title: 'Abdullah Bhai & Sons | Power & Workshop Tools Store — Serai Road, Karachi',
  description:
    'Shop INGCO, WADFOW, TOTAL, and FIXTEC power tools, hand tools, kits, and heavy machinery at Bank Arcade, Serai Road, Karachi. Order via Cash on Delivery, IBFT, Shop Pickup, or WhatsApp.',
};

export default function ProLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="pro-shell flex min-h-screen flex-col bg-[#f6f7f9] text-[#16202a]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:rounded focus:bg-[#d91419] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>
      <ProHeader />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <ProFooter />
      <ProCartDrawer />
      <ProShortlistDrawer />
      <ProPickupDrawer />
      <ProQuickViewModal />
      <ProWaFab />
      <ProToast />
    </div>
  );
}
