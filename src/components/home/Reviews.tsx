import Eyebrow from '@/components/ui/Eyebrow';

const reviews = [
  { text: "Ordered Sahara Noir — cannot tell the difference from Dior Sauvage. Worth every rupee. Fast delivery to Lahore!", name: 'Ahmed K.', city: 'Lahore', initial: 'A' },
  { text: "Got Neelo for my sister — she thought it was original Black Opium! Packaging was stunning. Scentsona is my gifting brand now.", name: 'Sana M.', city: 'Karachi', initial: 'S' },
  { text: "Ishq smells 90% like Baccarat Rouge 540. I own the original and this is genuinely impressive at Rs. 2,499.", name: 'Usman T.', city: 'Islamabad', initial: 'U' },
];

export default function Reviews() {
  return (
    <section className="px-6 lg:px-20 py-[88px] bg-navy">
      <Eyebrow white>Customer Reviews</Eyebrow>
      <h2 className="font-serif text-[40px] lg:text-[50px] font-bold text-white leading-[1.08] tracking-[-0.5px] mb-11">
        What Pakistan Is Saying
      </h2>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3.5">
        {reviews.map(r => (
          <div key={r.name} className="bg-white/[.05] border border-white/[.08] rounded-lg p-7 hover:bg-white/[.08] transition-colors">
            <span className="font-serif text-[52px] text-red leading-[.75] block mb-3">&ldquo;</span>
            <p className="text-[13px] text-white/70 leading-[1.75] mb-5 font-light">{r.text}</p>
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-red flex items-center justify-center font-bold text-white text-[13px] flex-shrink-0">
                {r.initial}
              </div>
              <div>
                <div className="text-[13px] font-semibold text-white">{r.name}</div>
                <div className="text-[11px] text-white/35">{r.city}</div>
                <div className="text-[11px] text-amber-400">★★★★★</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
