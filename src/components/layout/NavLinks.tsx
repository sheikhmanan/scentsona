'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { wa } from '@/lib/whatsapp';
import WhatsAppIcon from '@/components/ui/WhatsAppIcon';

const links = [
  { href: '/',         label: 'Home' },
  { href: '/shop/',    label: 'Shop' },
  { href: '/about/',   label: 'About' },
  { href: '/contact/', label: 'Contact' },
];

export default function NavLinks() {
  const pathname = usePathname();

  return (
    <>
      <div className="hidden lg:flex gap-9">
        {links.map(({ href, label }) => {
          const isActive = pathname === href || (href !== '/' && pathname.startsWith(href));
          return (
            <Link
              key={href}
              href={href}
              className={`bg-none border-none cursor-pointer font-sans text-[12px] font-semibold tracking-[.12em] uppercase py-1 border-b-2 transition-colors duration-200 no-underline
                ${isActive ? 'text-red border-red' : 'text-navy border-transparent hover:text-red hover:border-red'}`}
            >
              {label}
            </Link>
          );
        })}
      </div>
      <button
        onClick={() => wa('Hi Scentsona! I want to order 🌹')}
        className="flex items-center gap-2 bg-wagreen text-white border-none cursor-pointer font-sans text-[12px] font-bold tracking-[.08em] uppercase px-[22px] py-[10px] rounded-[6px] hover:opacity-85 transition-opacity"
      >
        <WhatsAppIcon size={14} />
        Order on WhatsApp
      </button>
    </>
  );
}
