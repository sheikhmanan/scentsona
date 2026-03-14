interface EyebrowProps {
  children: React.ReactNode;
  white?: boolean;
  className?: string;
}

export default function Eyebrow({ children, white, className = '' }: EyebrowProps) {
  return (
    <div className={`flex items-center gap-3 text-[10px] font-bold tracking-[.2em] uppercase mb-3.5
      ${white ? 'text-white/55' : 'text-red'}
      before:content-[''] before:w-7 before:h-px ${white ? 'before:bg-white/55' : 'before:bg-red'}
      ${className}`}>
      {children}
    </div>
  );
}
