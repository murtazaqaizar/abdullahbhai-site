import type { Metadata } from 'next';
import {
  Barlow_Condensed,
  Inter,
  JetBrains_Mono,
  Outfit,
  Plus_Jakarta_Sans,
  Space_Grotesk,
} from 'next/font/google';
import './globals.css';
import { StoreProvider } from '@/context/store-context';
import { CatalogProvider } from '@/context/catalog-context';
import { getCatalog } from '@/lib/catalog-source';

const barlowCondensed = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  style: ['normal', 'italic'],
  variable: '--font-barlow-condensed',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-space-grotesk',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-plus-jakarta',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['500', '600'],
  variable: '--font-jetbrains-mono',
});

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-outfit',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'Abdullah Bhai & Sons — Industrial Power & Hand Tools, Serai Road Karachi',
  description:
    'Authorized workshop stock across INGCO, WADFOW, TOTAL, and FIXTEC at Bank Arcade, Serai Road, Karachi. Order via COD, Bank IBFT, Shop Pickup, or WhatsApp.',
  icons: {
    icon: '/assets/brand/abs-mark.png',
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const catalog = await getCatalog();
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} ${outfit.variable} ${inter.variable} ${barlowCondensed.variable}`}
    >
      <body className="min-h-screen antialiased">
        <CatalogProvider products={catalog}>
          <StoreProvider>{children}</StoreProvider>
        </CatalogProvider>
      </body>
    </html>
  );
}
