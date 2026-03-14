import Eyebrow from '@/components/ui/Eyebrow';

const steps = [
  { n: '01', title: 'Choose Your Scent',      desc: 'Browse 15 iconic fragrance impressions — for men, women and unisex lovers of every mood.' },
  { n: '02', title: 'Order via WhatsApp',     desc: 'Message us on WhatsApp. We confirm within minutes. Cash on delivery, nationwide.' },
  { n: '03', title: 'Delivered to Your Door', desc: 'Beautifully packaged 50ml bottle arrives in 2–4 days anywhere in Pakistan.' },
];

export default function HowItWorks() {
  return (
    <section className="px-6 lg:px-20 py-[88px] bg-cream">
      <Eyebrow>Simple Process</Eyebrow>
      <h2 className="font-serif text-[40px] lg:text-[50px] font-bold leading-[1.08] tracking-[-0.5px] text-navy mb-12">
        Luxury Scent,<br/>Honest Price
      </h2>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-0.5">
        {steps.map(step => (
          <div key={step.n} className="bg-white p-11 border border-border relative overflow-hidden group hover:-translate-y-1 transition-transform duration-[250ms] after:content-[''] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[3px] after:bg-red after:scale-x-0 after:origin-left after:transition-transform after:duration-300 hover:after:scale-x-100">
            <div className="font-serif text-[68px] font-bold text-border leading-none mb-4">{step.n}</div>
            <div className="text-[17px] font-semibold text-navy mb-2.5">{step.title}</div>
            <div className="text-[14px] text-muted leading-[1.75] font-light">{step.desc}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
