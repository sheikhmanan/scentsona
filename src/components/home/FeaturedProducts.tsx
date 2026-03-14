import Link from 'next/link';
import Eyebrow from '@/components/ui/Eyebrow';
import ProductCard from '@/components/product/ProductCard';
import { featuredProducts } from '@/data/products';

export default function FeaturedProducts() {
  return (
    <section className="px-6 lg:px-20 py-[88px]">
      <div className="flex justify-between items-end mb-11 flex-wrap gap-3.5">
        <div>
          <Eyebrow>Bestsellers</Eyebrow>
          <h2 className="font-serif text-[40px] lg:text-[50px] font-bold leading-[1.08] tracking-[-0.5px] text-navy">Featured Scents</h2>
        </div>
        <Link href="/shop/" className="font-sans text-[12px] font-bold tracking-[.1em] uppercase text-red flex items-center gap-2 hover:gap-3.5 transition-all no-underline">
          View All 15 →
        </Link>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {featuredProducts.map(p => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}
