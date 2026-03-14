import type { Metadata } from 'next';
import Eyebrow from '@/components/ui/Eyebrow';
import ShopClient from '@/components/shop/ShopClient';
import Footer from '@/components/layout/Footer';

export const metadata: Metadata = {
  title: 'Shop All Scents — Scentsona',
  description: '15 luxury impression fragrances for men, women and unisex. Starting Rs. 2,199. Nationwide COD.',
};

export default function ShopPage() {
  return (
    <>
      <div className="px-6 lg:px-20 pt-[130px] pb-12 bg-cream border-b border-border">
        <Eyebrow>All Products</Eyebrow>
        <h1 className="font-serif text-[40px] lg:text-[58px] font-bold text-navy mb-2">Shop All Scents</h1>
        <p className="text-[14px] text-muted font-light">15 luxury impression fragrances · 50ml · Cash on Delivery nationwide</p>
      </div>
      <ShopClient />
      <Footer minimal />
    </>
  );
}
