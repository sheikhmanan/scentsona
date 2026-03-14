'use client';
import Link from 'next/link';
import Image from 'next/image';
import { wa } from '@/lib/whatsapp';
import Eyebrow from '@/components/ui/Eyebrow';

const heroProducts = [
  { name: 'Taj',         price: 2499, img: '/images/taj.png' },
  { name: 'Sahara Noir', price: 2199, img: '/images/sahara-noir.png' },
  { name: 'Noor',        price: 2499, img: '/images/noor.png' },
  { name: 'Junoon',      price: 2199, img: '/images/junoon.png' },
];

export default function Hero() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 min-h-screen pt-[68px]">
      {/* Left */}
      <div className="flex flex-col justify-center px-6 py-20 lg:px-[60px] lg:pl-20">
        <Eyebrow>Pakistan&apos;s Premium Impression Fragrances</Eyebrow>
        <h1 className="font-serif text-[50px] lg:text-[80px] font-bold leading-[.97] tracking-[-2px] text-navy mb-6">
          Your Scent,<br/><em className="not-italic text-red">Your Persona.</em>
        </h1>
        <p className="text-[15px] text-muted leading-[1.85] max-w-[440px] mb-10 font-light">
          Luxury fragrance impressions of the world&apos;s most iconic perfumes — handcrafted, long-lasting, priced for everyone. 50ml bottles from Rs.&nbsp;2,199.
        </p>
        <div className="flex gap-3 flex-wrap mb-12">
          <Link href="/shop/" className="inline-flex items-center gap-2 bg-red text-white border-none cursor-pointer font-sans text-[12px] font-bold tracking-[.1em] uppercase px-[30px] py-[14px] rounded-[6px] hover:opacity-90 hover:-translate-y-0.5 transition-all no-underline">
            Shop Collection →
          </Link>
          <button
            onClick={() => wa('Hi Scentsona! I want to learn more.')}
            className="inline-flex items-center gap-2 bg-transparent text-navy border-[1.5px] border-border cursor-pointer font-sans text-[12px] font-bold tracking-[.1em] uppercase px-7 py-[14px] rounded-[6px] hover:border-navy hover:-translate-y-0.5 transition-all"
          >
            WhatsApp Us
          </button>
        </div>
        <div className="flex gap-11 pt-9 border-t border-border">
          {[
            { n: '15+',   l: 'Scents' },
            { n: '50ml',  l: 'Per Bottle' },
            { n: '2,199', l: 'Starting Rs.' },
            { n: 'COD',   l: 'Nationwide' },
          ].map(({ n, l }) => (
            <div key={l}>
              <div className="font-serif text-[36px] font-bold text-navy leading-none">
                {n.includes(',') ? <>Rs.&nbsp;<span className="text-red">{n}</span></> : <>{n}<span className="text-red"></span></>}
              </div>
              <div className="text-[10px] text-muted mt-0.5 tracking-[.06em] uppercase">{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Right — product preview grid */}
      <div className="hidden lg:flex items-center justify-center bg-cream overflow-hidden">
        <div className="grid grid-cols-2 gap-3.5 p-10 max-w-[400px]">
          {heroProducts.map((p, i) => (
            <Link
              key={p.name}
              href="/shop/"
              className={`bg-white rounded-[10px] p-4 text-center shadow-[0_4px_24px_rgba(3,21,39,.07)] cursor-pointer transition-all duration-[250ms] hover:-translate-y-1.5 hover:shadow-[0_14px_40px_rgba(3,21,39,.13)] no-underline
                ${i === 1 ? 'mt-8' : ''} ${i === 2 ? '-mt-4' : ''}`}
            >
              <Image src={p.img} alt={p.name} width={80} height={96} className="w-20 h-24 object-contain mx-auto mb-2.5" unoptimized />
              <div className="font-serif text-[15px] font-bold text-navy">{p.name}</div>
              <div className="text-[12px] text-red font-semibold mt-0.5">Rs. {p.price.toLocaleString()}</div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
