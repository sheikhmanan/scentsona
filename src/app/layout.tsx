import type { Metadata } from 'next';
import { Cormorant_Garamond, Jost } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import WAFloat from '@/components/layout/WAFloat';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
});

const jost = Jost({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-jost',
});

export const metadata: Metadata = {
  title: 'Scentsona — Your Scent, Your Persona',
  description: "Pakistan's premium impression fragrances. Luxury scents, honest prices. 50ml from Rs. 2,199. Nationwide COD.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jost.variable}`}>
      <body className="font-sans bg-white text-navy overflow-x-hidden">
        <Navbar />
        <main>{children}</main>
        <WAFloat />
      </body>
    </html>
  );
}
