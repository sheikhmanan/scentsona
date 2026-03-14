'use client';
import { wa } from '@/lib/whatsapp';
import WhatsAppIcon from '@/components/ui/WhatsAppIcon';

export default function WAFloat() {
  return (
    <button
      onClick={() => wa('Hi Scentsona! 🌹')}
      title="Order on WhatsApp"
      className="fixed bottom-7 right-7 z-[997] w-14 h-14 rounded-full bg-wagreen border-none cursor-pointer flex items-center justify-center animate-wap hover:scale-110 transition-transform"
    >
      <WhatsAppIcon size={24} />
    </button>
  );
}
