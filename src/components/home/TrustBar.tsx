const items = [
  {
    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#DA0018" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
    title: 'Premium Oils Only',
    desc: 'Certified fragrance compounds from trusted suppliers.',
  },
  {
    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#DA0018" strokeWidth="2"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>,
    title: 'Nationwide COD',
    desc: 'Cash on delivery everywhere in Pakistan.',
  },
  {
    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#DA0018" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>,
    title: 'Gift-Ready Packaging',
    desc: 'Perfect for Eid, weddings, and birthdays.',
  },
  {
    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#DA0018" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>,
    title: '7-Day WA Support',
    desc: 'Real human support on WhatsApp, always.',
  },
];

export default function TrustBar() {
  return (
    <section className="px-6 lg:px-20 py-[52px] border-t border-b border-border">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-7">
        {items.map(item => (
          <div key={item.title} className="flex items-start gap-3.5">
            <div className="w-[42px] h-[42px] bg-[#FFF0F1] rounded-[6px] flex items-center justify-center flex-shrink-0">
              {item.icon}
            </div>
            <div>
              <div className="text-[14px] font-semibold text-navy mb-0.5">{item.title}</div>
              <div className="text-[12px] text-muted leading-[1.6]">{item.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
