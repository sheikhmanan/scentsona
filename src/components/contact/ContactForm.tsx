'use client';
import { useState } from 'react';
import { wa } from '@/lib/whatsapp';

const scents = [
  'Sahara Noir (Dior Sauvage) — Rs. 2,199',
  'Neel Royale (Bleu de Chanel) — Rs. 2,199',
  'Junoon (Versace Eros) — Rs. 2,199',
  'Raat Ka Raja (Club de Nuit) — Rs. 2,199',
  'Shola (Stronger With You) — Rs. 2,199',
  'Shab-e-Itr (Afnan 9PM) — Rs. 2,199',
  'Neelo (Black Opium) — Rs. 2,199',
  'Rani (Good Girl) — Rs. 2,199',
  'Bahar (Gucci Bloom) — Rs. 2,199',
  'Gulbahar (Bombshell VS) — Rs. 2,199',
  'Amaan (Lattafa Khamrah) — Rs. 2,199',
  'Rooh (Angel Share) — Rs. 2,199',
  'Taj (Creed Aventus) — Rs. 2,499',
  'Noor (Miss Dior) — Rs. 2,499',
  'Ishq (Baccarat Rouge 540) — Rs. 2,499',
  'Multiple / Gift Set',
];

const inputCls = 'w-full px-3.5 py-2.5 border-[1.5px] border-border rounded-[6px] text-[14px] font-sans text-navy bg-white outline-none transition-colors focus:border-navy';

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', phone: '', city: '', scent: '', message: '' });

  function handle(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function submit() {
    wa(`Hi Scentsona! 🌹\n\nName: ${form.name || 'Customer'}\nPhone: ${form.phone}\nCity: ${form.city}\nInterested in: ${form.scent || 'Not specified'}\n\n${form.message}`);
  }

  return (
    <div className="bg-cream rounded-[10px] p-10">
      <h3 className="font-serif text-[26px] font-bold text-navy mb-6">Send Us a Message</h3>

      <div className="grid grid-cols-2 gap-3 mb-3.5">
        <div>
          <label className="block text-[10px] font-bold tracking-[.1em] uppercase text-navy mb-1.5">Your Name</label>
          <input name="name" type="text" placeholder="e.g. Ahmed Khan" value={form.name} onChange={handle} className={inputCls} />
        </div>
        <div>
          <label className="block text-[10px] font-bold tracking-[.1em] uppercase text-navy mb-1.5">WhatsApp No.</label>
          <input name="phone" type="tel" placeholder="03XX-XXXXXXX" value={form.phone} onChange={handle} className={inputCls} />
        </div>
      </div>

      <div className="mb-3.5">
        <label className="block text-[10px] font-bold tracking-[.1em] uppercase text-navy mb-1.5">City</label>
        <input name="city" type="text" placeholder="e.g. Lahore, Karachi, Islamabad" value={form.city} onChange={handle} className={inputCls} />
      </div>

      <div className="mb-3.5">
        <label className="block text-[10px] font-bold tracking-[.1em] uppercase text-navy mb-1.5">Interested In</label>
        <select name="scent" value={form.scent} onChange={handle} className={inputCls}>
          <option value="">Select a scent...</option>
          {scents.map(s => <option key={s}>{s}</option>)}
        </select>
      </div>

      <div className="mb-3.5">
        <label className="block text-[10px] font-bold tracking-[.1em] uppercase text-navy mb-1.5">Message</label>
        <textarea name="message" placeholder="Tell us your order, questions, or anything..." value={form.message} onChange={handle} className={`${inputCls} h-[100px] resize-y`} />
      </div>

      <button
        onClick={submit}
        className="w-full bg-red text-white border-none cursor-pointer font-sans text-[12px] font-bold tracking-[.1em] uppercase py-3.5 rounded-[6px] hover:opacity-90 transition-opacity mt-1"
      >
        Send via WhatsApp →
      </button>
    </div>
  );
}
