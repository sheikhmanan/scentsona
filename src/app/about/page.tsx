import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Eyebrow from '@/components/ui/Eyebrow';
import Footer from '@/components/layout/Footer';

export const metadata: Metadata = {
  title: 'About Us — Scentsona',
  description: "Born in Pakistan, scented for the world. Learn the story behind Scentsona's luxury impression fragrances.",
};

const values = [
  {
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#DA0018" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
    title: 'Uncompromising Quality',
    desc: 'Certified, premium-grade fragrance oils only. Every batch tested before bottling. No shortcuts, ever.',
  },
  {
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#DA0018" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>,
    title: 'Radical Transparency',
    desc: "We're impression fragrances — and we say it proudly. Our customers know exactly what they're buying.",
  },
  {
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#DA0018" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>,
    title: 'Made for Pakistan',
    desc: 'Urdu names, COD ordering, WhatsApp support — everything designed with the Pakistani customer at heart.',
  },
];

const stats = [
  { n: '15+',    l: 'Luxury impression scents at launch' },
  { n: '50ml',   l: 'Premium glass bottle, every product' },
  { n: 'COD',    l: 'Cash on delivery across all of Pakistan' },
  { n: '7 Days', l: 'Customer support via WhatsApp' },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <div className="px-6 lg:px-20 pt-[130px] pb-[72px] grid grid-cols-1 lg:grid-cols-2 gap-[72px] items-center">
        <div>
          <Eyebrow>Our Story</Eyebrow>
          <h1 className="font-serif text-[40px] lg:text-[58px] font-bold text-navy leading-[1.06] mb-5">
            Born in Pakistan,<br/><em className="not-italic text-red">Scented for the World.</em>
          </h1>
          <p className="text-[14px] text-muted leading-[1.85] mb-3.5 font-light">
            Scentsona was born from a simple belief — that everyone deserves to smell extraordinary. Luxury fragrance shouldn&apos;t be a privilege reserved for those who can afford Rs. 20,000+ bottles.
          </p>
          <p className="text-[14px] text-muted leading-[1.85] mb-3.5 font-light">
            We source the finest fragrance oils and craft premium impression perfumes that capture the soul of the world&apos;s most iconic scents — at a price that makes sense for Pakistan.
          </p>
          <p className="text-[14px] text-muted leading-[1.85] mb-5 font-light">
            Every Scentsona bottle is handcrafted, quality-tested, and beautifully packaged — ready to be gifted, worn, and remembered.
          </p>
          <Link href="/shop/" className="inline-flex items-center gap-2 bg-red text-white border-none cursor-pointer font-sans text-[12px] font-bold tracking-[.1em] uppercase px-[30px] py-[14px] rounded-[6px] hover:opacity-90 hover:-translate-y-0.5 transition-all no-underline">
            Explore Collection →
          </Link>
        </div>
        <div className="bg-cream rounded-[10px] p-10 flex flex-col gap-5">
          {stats.map(s => (
            <div key={s.n} className="pb-5 border-b border-border last:border-0 last:pb-0">
              <div className="font-serif text-[42px] font-bold text-red leading-none">{s.n}</div>
              <div className="text-[13px] text-muted mt-1">{s.l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Values */}
      <section className="px-6 lg:px-20 py-[88px] bg-cream">
        <Eyebrow>What We Stand For</Eyebrow>
        <h2 className="font-serif text-[40px] lg:text-[50px] font-bold text-navy leading-[1.08] tracking-[-0.5px] mb-12">Our Values</h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-0.5">
          {values.map(v => (
            <div key={v.title} className="bg-white p-9">
              <div className="w-11 h-11 bg-[#FFF0F1] rounded-[6px] flex items-center justify-center mb-4">{v.icon}</div>
              <div className="text-[16px] font-semibold text-navy mb-2">{v.title}</div>
              <div className="text-[13px] text-muted leading-[1.75]">{v.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Story */}
      <section className="px-6 lg:px-20 py-[88px]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[72px] items-center">
          <div className="bg-cream rounded-[10px] h-[400px] flex items-center justify-center overflow-hidden">
            <Image src="/images/taj.png" alt="Taj" width={200} height={340} className="h-[340px] w-auto object-contain" unoptimized />
          </div>
          <div>
            <div className="text-[10px] font-bold tracking-[.14em] uppercase text-red mb-3 flex items-center gap-2.5 before:content-[''] before:w-6 before:h-px before:bg-red">
              Crafted With Care
            </div>
            <h2 className="font-serif text-[42px] font-bold text-navy leading-[1.1] mb-4">Every Bottle<br/>Tells a Story</h2>
            <p className="text-[14px] text-muted leading-[1.85] mb-3 font-light">
              Each Scentsona fragrance carries a name rooted in Urdu poetry — Junoon (obsession), Rooh (soul), Taj (crown), Noor (light). We don&apos;t just sell perfume. We sell persona.
            </p>
            <p className="text-[14px] text-muted leading-[1.85] mb-3 font-light">
              Our bottles are elegant 50ml glass vessels with a signature white ball stopper — minimal, premium, and instantly recognizable.
            </p>
            <p className="text-[14px] text-muted leading-[1.85] mb-6 font-light">
              Whether a gift for Eid, a treat for yourself, or your daily signature scent — Scentsona is here to make every moment fragrant.
            </p>
          </div>
        </div>
      </section>

      <Footer minimal />
    </>
  );
}
