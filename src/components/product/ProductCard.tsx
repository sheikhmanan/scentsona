'use client';
import Image from 'next/image';
import type { Product } from '@/types';
import { order } from '@/lib/whatsapp';
import WhatsAppIcon from '@/components/ui/WhatsAppIcon';

function getBadge(p: Product): { cls: string; label: string } {
  if (p.mid) return { cls: 'bg-[#6B46C1]', label: 'Premium' };
  if (p.gen === 'men')   return { cls: 'bg-navy',  label: "Men's" };
  if (p.gen === 'women') return { cls: 'bg-red',   label: "Women's" };
  return { cls: 'bg-gold', label: 'Unisex' };
}

function getGenderLabel(p: Product): string {
  if (p.gen === 'men')   return "Men's";
  if (p.gen === 'women') return "Women's";
  return 'Unisex';
}

export default function ProductCard({ product }: { product: Product }) {
  const { cls, label } = getBadge(product);
  return (
    <div className="border border-border rounded-lg overflow-hidden bg-white cursor-pointer transition-all duration-[250ms] hover:-translate-y-1.5 hover:shadow-[0_20px_50px_rgba(3,21,39,.1)] group">
      <div className="h-[230px] bg-cream flex items-center justify-center relative overflow-hidden">
        <Image
          src={product.img}
          alt={product.name}
          width={160}
          height={190}
          className="h-[190px] w-auto object-contain transition-transform duration-[400ms] group-hover:scale-[1.06]"
          unoptimized
        />
        <span className={`absolute top-3 left-3 text-[9px] font-bold tracking-[.1em] uppercase px-2.5 py-1 rounded text-white ${cls}`}>
          {label}
        </span>
      </div>
      <div className="p-4">
        <div className="text-[10px] font-semibold tracking-[.12em] uppercase text-muted mb-0.5">{getGenderLabel(product)}</div>
        <div className="font-serif text-[21px] font-bold text-navy mb-0.5">{product.name}</div>
        <div className="text-[11px] text-muted italic mb-2">{product.orig} impression</div>
        <div className="text-[11px] text-muted tracking-[.04em] mb-3 leading-[1.5]">{product.notes}</div>
        <div className="flex items-center justify-between">
          <div>
            <div className="text-[17px] font-bold text-red">Rs. {product.price.toLocaleString()}</div>
            <div className="text-[10px] text-muted">50ml · EDP</div>
          </div>
          <button
            onClick={() => order(product.name, product.price)}
            title="Order on WhatsApp"
            className="w-9 h-9 bg-wagreen border-none rounded-[6px] cursor-pointer flex items-center justify-center hover:opacity-85 transition-opacity flex-shrink-0"
          >
            <WhatsAppIcon size={17} />
          </button>
        </div>
      </div>
    </div>
  );
}
