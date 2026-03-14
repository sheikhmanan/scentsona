'use client';
import Eyebrow from '@/components/ui/Eyebrow';
import ContactForm from '@/components/contact/ContactForm';
import Footer from '@/components/layout/Footer';
import { wa } from '@/lib/whatsapp';

export default function ContactPage() {
  return (
    <>
      <div className="px-6 lg:px-20 pt-[130px] pb-24">
        <Eyebrow>Get In Touch</Eyebrow>
        <h1 className="font-serif text-[40px] lg:text-[50px] font-bold text-navy leading-[1.08] tracking-[-0.5px]">
          We&apos;re Here for You
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-16 mt-14">
          {/* Left — contact info */}
          <div>
            <h3 className="font-serif text-[34px] font-bold text-navy mb-4">Order. Ask. Connect.</h3>
            <p className="text-[14px] text-muted leading-[1.8] mb-7 font-light">
              The easiest way to order from Scentsona is WhatsApp — message us and we&apos;ll guide you through everything. Online 7 days a week.
            </p>

            <div className="flex items-start gap-3.5 mb-5">
              <div className="w-[42px] h-[42px] rounded-[6px] bg-[#E8FAF0] flex items-center justify-center flex-shrink-0">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="#25D366"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a2.678 2.678 0 00-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              </div>
              <div>
                <div className="text-[10px] font-bold tracking-[.1em] uppercase text-muted mb-0.5">WhatsApp</div>
                <div className="text-[14px] font-semibold text-navy">+92 306 476 8198</div>
              </div>
            </div>

            <div className="flex items-start gap-3.5 mb-5">
              <div className="w-[42px] h-[42px] rounded-[6px] bg-[#FFF0F1] flex items-center justify-center flex-shrink-0">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#DA0018" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
              </div>
              <div>
                <div className="text-[10px] font-bold tracking-[.1em] uppercase text-muted mb-0.5">Instagram</div>
                <div className="text-[14px] font-semibold text-navy">@scentsona.pk</div>
              </div>
            </div>

            <div className="flex items-start gap-3.5 mb-7">
              <div className="w-[42px] h-[42px] rounded-[6px] bg-[#EEF2FF] flex items-center justify-center flex-shrink-0">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
              </div>
              <div>
                <div className="text-[10px] font-bold tracking-[.1em] uppercase text-muted mb-0.5">Location</div>
                <div className="text-[14px] font-semibold text-navy">Islamabad, Pakistan</div>
              </div>
            </div>

            <button
              onClick={() => wa('Hi Scentsona! I want to place an order 🌹')}
              className="inline-flex items-center gap-2 bg-red text-white border-none cursor-pointer font-sans text-[12px] font-bold tracking-[.1em] uppercase px-[30px] py-[14px] rounded-[6px] hover:opacity-90 hover:-translate-y-0.5 transition-all"
            >
              Order Now on WhatsApp →
            </button>
          </div>

          {/* Right — form */}
          <ContactForm />
        </div>
      </div>
      <Footer minimal />
    </>
  );
}
