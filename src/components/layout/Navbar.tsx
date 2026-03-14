import Link from 'next/link';
import NavLinks from './NavLinks';

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-[999] h-[68px] px-4 lg:px-16 flex items-center justify-between bg-white/97 border-b border-border backdrop-blur-sm">
      <Link href="/" className="font-serif text-[26px] font-bold tracking-[3px] uppercase text-navy no-underline">
        Scent<span className="text-red">s</span>ona
      </Link>
      <NavLinks />
    </nav>
  );
}
