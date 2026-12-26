import { ArrowUpLeft, ArrowUpRight } from 'lucide-react';
import { PRODUCT_CONFIG, type Language } from '../config/product';

interface BuyButtonProps {
  label: string;
  lang: Language;
  variant?: 'primary' | 'secondary' | 'red' | 'compact';
  className?: string;
}

export function BuyButton({ label, lang, variant = 'primary', className = '' }: BuyButtonProps) {
  const baseStyles =
    'inline-flex items-center justify-center gap-2 font-semibold whitespace-nowrap shrink-0 rounded-lg transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0068B7] focus-visible:ring-offset-2 active:scale-[0.99]';

  const variantStyles: Record<NonNullable<BuyButtonProps['variant']>, string> = {
    primary: 'bg-[#00337C] text-white hover:bg-[#002359] px-6 py-3 text-sm sm:text-base shadow-sm',
    red: 'bg-[#C8102E] text-white hover:bg-[#A50D26] px-6 py-3 text-sm sm:text-base shadow-sm',
    secondary:
      'bg-white text-[#00337C] border border-[#00337C]/25 hover:border-[#00337C] hover:bg-[#F4F7FA] px-5 py-2.5 text-sm',
    compact: 'bg-[#00337C] text-white hover:bg-[#002359] px-4 py-2 text-xs sm:text-sm',
  };

  const Icon = lang === 'ar' ? ArrowUpLeft : ArrowUpRight;

  return (
    <a
      href={PRODUCT_CONFIG.purchaseUrl}
      target="_blank"
      rel="noopener noreferrer"
      data-buy-link="true"
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
    >
      <span>{label}</span>
      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
    </a>
  );
}
