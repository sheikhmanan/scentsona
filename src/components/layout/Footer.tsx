'use client';
import Link from 'next/link';
import { wa } from '@/lib/whatsapp';

interface FooterProps {
  minimal?: boolean;
}

export default function Footer({ minimal }: FooterProps) {
  return (
    <footer className="bg-navy pt-16 pb-8 px-6 lg:px-16">
      <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr_1fr_1fr] gap-11 mb-11">
        <div>
          <div className="font-serif text-[26px] font-bold tracking-[2px] uppercase text-white mb-3">
            Scent<span className="text-red">s</span>ona
          </div>
          <p className="text-[13px] text-white/40 leading-[1.75] mb-5 font-light">
            {minimal
              ? "Pakistan's premium impression fragrance brand."
              : "Pakistan's premium impression fragrance brand. Luxury scents, honest prices."}
          </p>
          <div className="flex gap-2">
            {['IG','TK','FB'].map(s => (
              <button key={s} className="w-[34px] h-[34px] rounded-[6px] bg-white/[.07] border-none cursor-pointer text-white/40 font-sans text-[11px] font-bold flex items-center justify-center hover:bg-red hover:text-white transition-all">
                {s}
              </button>
            ))}
            <button
              onClick={() => wa('Hi!')}
              className="w-[34px] h-[34px] rounded-[6px] bg-white/[.07] border-none cursor-pointer text-white/40 font-sans text-[11px] font-bold flex items-center justify-center hover:bg-red hover:text-white transition-all"
            >
              WA
            </button>
          </div>
        </div>

        <div>
          <div className="text-[10px] font-bold tracking-[.16em] uppercase text-white mb-4">Shop</div>
          <ul className="list-none flex flex-col gap-2.5">
            {[["Men's",'/shop/'],["Women's",'/shop/'],['Unisex','/shop/'],['All Scents','/shop/']].map(([label,href]) => (
              <li key={label}>
                <Link href={href} className="font-sans text-[13px] text-white/40 hover:text-red transition-colors no-underline">{label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="text-[10px] font-bold tracking-[.16em] uppercase text-white mb-4">Info</div>
          <ul className="list-none flex flex-col gap-2.5">
            {[['About Us','/about/'],['Contact','/contact/'],['How to Order','/contact/']].map(([label,href]) => (
              <li key={label}>
                <Link href={href} className="font-sans text-[13px] text-white/40 hover:text-red transition-colors no-underline">{label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="text-[10px] font-bold tracking-[.16em] uppercase text-white mb-4">Contact</div>
          <ul className="list-none flex flex-col gap-2.5">
            <li>
              <button onClick={() => wa('Hi!')} className="font-sans text-[13px] text-white/40 hover:text-red transition-colors bg-none border-none cursor-pointer p-0">WhatsApp</button>
            </li>
            <li><span className="font-sans text-[13px] text-white/40">@scentsona.pk</span></li>
            <li><span className="font-sans text-[13px] text-white/40">Islamabad, PK</span></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/[.08] pt-5 flex justify-between items-center text-[11px] text-white/20 flex-wrap gap-2.5">
        <span>© 2025 Scentsona. All rights reserved.</span>
        <span>Pakistan · Impression Fragrances</span>
      </div>
    </footer>
  );
}
