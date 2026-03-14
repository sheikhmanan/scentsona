'use client';
import Link from 'next/link';
import { wa } from '@/lib/whatsapp';

export default function CTASection() {
  return (
    <section className="px-6 lg:px-20 py-[88px] bg-red text-center">
      <h2 className="font-serif text-[40px] lg:text-[56px] font-bold text-white mb-4 leading-[1.08]">
        Ready to Find<br/>Your Scent?
      </h2>
      <p className="text-[15px] text-white/70 max-w-[420px] mx-auto mb-10 font-light">
        15 luxury impressions. Nationwide COD. Starting from Rs.&nbsp;2,199.
      </p>
      <Link href="/shop/" className="inline-flex items-center gap-2 bg-white text-red border-none cursor-pointer font-sans text-[12px] font-bold tracking-[.1em] uppercase px-[30px] py-[14px] rounded-[6px] hover:opacity-92 hover:-translate-y-0.5 transition-all mx-2 no-underline">
        Shop Now →
      </Link>
      <button
        onClick={() => wa('Hi! I want to order from Scentsona 🌹')}
        className="inline-flex items-center gap-2 bg-transparent text-white border-2 border-white/40 cursor-pointer font-sans text-[12px] font-bold tracking-[.1em] uppercase px-7 py-[14px] rounded-[6px] hover:border-white hover:-translate-y-0.5 transition-all mx-2"
      >
        Order on WhatsApp
      </button>
    </section>
  );
}
