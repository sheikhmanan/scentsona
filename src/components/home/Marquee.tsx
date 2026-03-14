'use client';
import { products } from '@/data/products';

export default function Marquee() {
  const names = products.map(p => p.name);
  const doubled = [...names, ...names];

  return (
    <div className="bg-navy py-3 overflow-hidden">
      <div className="inline-flex whitespace-nowrap animate-mq">
        {doubled.map((name, i) => (
          <span key={i} className="inline-flex items-center gap-3.5 px-6 text-[10px] font-semibold tracking-[.16em] uppercase text-white/40">
            <span className="w-1 h-1 bg-red rounded-full flex-shrink-0" />
            {name}
          </span>
        ))}
      </div>
    </div>
  );
}
