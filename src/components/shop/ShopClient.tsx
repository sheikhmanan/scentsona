'use client';
import { useState } from 'react';
import type { FilterKey } from '@/types';
import { products } from '@/data/products';
import ProductCard from '@/components/product/ProductCard';

const filters: { key: FilterKey; label: string }[] = [
  { key: 'all',    label: 'All (15)' },
  { key: 'men',    label: 'Men (6)' },
  { key: 'women',  label: 'Women (4)' },
  { key: 'unisex', label: 'Unisex (2)' },
  { key: 'mid',    label: 'Rs. 2,499 Tier (3)' },
];

function getFiltered(key: FilterKey) {
  if (key === 'men')    return products.filter(p => p.gen === 'men');
  if (key === 'women')  return products.filter(p => p.gen === 'women');
  if (key === 'unisex') return products.filter(p => p.gen === 'unisex');
  if (key === 'mid')    return products.filter(p => p.mid);
  return products;
}

export default function ShopClient() {
  const [active, setActive] = useState<FilterKey>('all');
  const filtered = getFiltered(active);

  return (
    <div className="px-6 lg:px-20 py-10 pb-24">
      {/* Filter bar */}
      <div className="flex gap-2 mb-8 pb-5 border-b border-border flex-wrap">
        {filters.map(f => (
          <button
            key={f.key}
            onClick={() => setActive(f.key)}
            className={`px-4 py-2 rounded-full border-[1.5px] text-[11px] font-semibold tracking-[.08em] uppercase cursor-pointer font-sans transition-all duration-200
              ${active === f.key
                ? 'bg-navy border-navy text-white'
                : 'bg-transparent border-border text-muted hover:bg-navy hover:border-navy hover:text-white'}`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Product grid */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(p => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
