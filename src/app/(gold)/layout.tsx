import type { Metadata } from 'next';
import { GoldCartDrawer } from '@/components/gold/gold-cart-drawer';
import { GoldFooter } from '@/components/gold/gold-footer';
import { GoldHeader } from '@/components/gold/gold-header';
import { GoldPickupDrawer } from '@/components/gold/gold-pickup-drawer';
import { GoldQuickViewModal } from '@/components/gold/gold-quick-view-modal';
import { GoldShortlistDrawer } from '@/components/gold/gold-shortlist-drawer';
import { GoldToast } from '@/components/gold/gold-toast';
import { GoldWaFab } from '@/components/gold/gold-wa-fab';

export const metadata: Metadata = {
  title: 'Abdullah Bhai & Sons — Importers & Stockists | Power Tools & Hardware',
  description:
    'Authorized importers & stockists for INGCO, FIXTEC, TOTAL, and WADFOW tools at Bank Arcade, Serai Road, Karachi. Order via COD, IBFT, Shop Pickup, or WhatsApp.',
};

export default function GoldLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="gold-shell flex min-h-screen flex-col bg-white text-[#0b1f3a]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:rounded focus:bg-[#f5b301] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-[#0b1f3a]"
      >
        Skip to main content
      </a>
      <GoldHeader />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <GoldFooter />
      <GoldCartDrawer />
      <GoldShortlistDrawer />
      <GoldPickupDrawer />
      <GoldQuickViewModal />
      <GoldWaFab />
      <GoldToast />
    </div>
  );
}
