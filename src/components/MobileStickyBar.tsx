import { PRODUCT_CONFIG, type Language } from '../config/product';
import type { TranslationContent } from '../data/translations';
import { calculatePricing, formatCurrency } from '../utils/productLogic';
import { BuyButton } from './BuyButton';

interface MobileStickyBarProps {
  lang: Language;
  t: TranslationContent;
}

export function MobileStickyBar({ lang, t }: MobileStickyBarProps) {
  const pricing = calculatePricing(PRODUCT_CONFIG.pricing);

  return (
    <div
      data-testid="mobile-sticky-bar"
      className="fixed bottom-0 inset-x-0 z-40 sm:hidden h-[60px] bg-white/95 backdrop-blur-md border-t border-[#DCE4EE] px-4 flex items-center justify-between gap-3 shadow-[0_-4px_16px_rgba(0,0,0,0.06)]"
    >
      <div className="min-w-0">
        <p className="text-xs font-bold text-[#0B172A] truncate" dir="ltr">
          {PRODUCT_CONFIG.shortModel}
        </p>
        <p className="text-sm font-bold text-[#00337C] tabular-nums leading-tight">
          {formatCurrency(pricing.currentPrice, lang)}
        </p>
      </div>
      <BuyButton label={t.mobileBar.buyLabel} lang={lang} variant="red" className="px-4 py-2 text-xs" />
    </div>
  );
}
