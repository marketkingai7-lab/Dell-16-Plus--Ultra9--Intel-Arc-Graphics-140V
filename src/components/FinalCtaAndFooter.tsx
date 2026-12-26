import { ExternalLink } from 'lucide-react';
import { PRODUCT_CONFIG, type Language } from '../config/product';
import type { TranslationContent } from '../data/translations';
import { calculatePricing, formatCurrency } from '../utils/productLogic';
import { BuyButton } from './BuyButton';
import { SafeImage } from './SafeImage';

interface FinalCtaAndFooterProps {
  lang: Language;
  t: TranslationContent;
  onChangeLang: (lang: Language) => void;
}

export function FinalCtaAndFooter({ lang, t, onChangeLang }: FinalCtaAndFooterProps) {
  const pricing = calculatePricing(PRODUCT_CONFIG.pricing);

  const navLinks = [
    { href: '#overview', label: t.nav.overview },
    { href: '#processor-ai', label: t.nav.performance },
    { href: '#arc-xess', label: t.nav.aiGraphics },
    { href: '#display-ports', label: t.nav.displayPorts },
    { href: '#specifications', label: t.nav.specs },
    { href: '#faq', label: t.nav.faq },
  ];

  return (
    <>
      {/* Final Conversion Section */}
      <section className="py-16 sm:py-24 bg-gradient-to-br from-[#002359] via-[#00337C] to-[#002B66] text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs sm:text-sm font-semibold text-[#93C5FD]">
                {t.finalCta.kicker}
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-[1.15] tracking-tight">
                {t.finalCta.headline}
              </h2>
              <p className="text-base sm:text-lg text-[#DBEAFE] leading-relaxed">
                {t.finalCta.subtitle}
              </p>

              <ul className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-white/95" dir="ltr">
                {t.finalCta.highlights.map((item, idx) => (
                  <li key={item} className="inline-flex items-center gap-4">
                    <span className="font-semibold">{item}</span>
                    {idx < t.finalCta.highlights.length - 1 && (
                      <span className="text-white/35" aria-hidden="true">
                        ·
                      </span>
                    )}
                  </li>
                ))}
              </ul>

              <div className="rounded-xl bg-white/10 border border-white/20 p-5 flex flex-wrap items-baseline gap-x-8 gap-y-3">
                <div>
                  <p className="text-xs text-[#BFDBFE] mb-0.5">{t.common.currentPriceLabel}</p>
                  <p className="text-3xl font-bold text-white tabular-nums">
                    {formatCurrency(pricing.currentPrice, lang)}
                  </p>
                </div>
                {pricing.hasDiscount && (
                  <>
                    <div>
                      <p className="text-xs text-[#BFDBFE] mb-0.5">{t.common.previousPriceLabel}</p>
                      <p className="text-lg text-white/70 line-through tabular-nums">
                        {formatCurrency(pricing.previousPrice, lang)}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-[#FCA5A5] mb-0.5">{t.common.savingsLabel}</p>
                      <p className="text-lg font-bold text-[#FCA5A5] tabular-nums">
                        {formatCurrency(pricing.savingsAmount, lang)}
                      </p>
                    </div>
                  </>
                )}
              </div>

              <div className="space-y-3">
                <BuyButton label={t.finalCta.ctaLabel} lang={lang} variant="red" className="w-full sm:w-auto px-8 py-3.5" />
                <p className="text-xs text-[#CBD5E1] leading-relaxed max-w-xl">
                  {t.finalCta.preOrderNote}
                </p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-white/20 bg-white/5 shadow-xl">
                <div className="aspect-[4/3] overflow-hidden">
                  <SafeImage
                    src={PRODUCT_CONFIG.images.front.src}
                    alt={t.hero.imageAlts.front}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Footer */}
      <footer className="bg-white border-t border-[#DCE4EE] pt-12 pb-24 sm:pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#EEF3F8]">
            <div className="md:col-span-5 space-y-4">
              <img
                src={PRODUCT_CONFIG.logoSrc}
                alt="MEI Technology Logo"
                referrerPolicy="no-referrer"
                className="h-12 w-auto object-contain mix-blend-multiply"
              />
              <p className="text-sm font-bold text-[#0B172A]">
                {PRODUCT_CONFIG.brand} · {PRODUCT_CONFIG.model}
              </p>
              <p className="text-sm text-[#5A6B82] leading-relaxed max-w-md">
                {t.footer.about}
              </p>
            </div>

            <div className="md:col-span-3 space-y-3">
              <h3 className="text-xs font-bold text-[#0B172A]">{t.footer.navTitle}</h3>
              <ul className="space-y-2 text-sm text-[#5A6B82]">
                {navLinks.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="hover:text-[#00337C] transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4 space-y-4">
              <h3 className="text-xs font-bold text-[#0B172A]">{t.footer.purchaseTitle}</h3>
              <a
                href={PRODUCT_CONFIG.purchaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#00337C] hover:text-[#C8102E] transition-colors"
              >
                <span>{t.footer.purchaseLinkLabel}</span>
                <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <div className="pt-2">
                <p className="text-xs font-bold text-[#0B172A] mb-2">{t.footer.languageLabel}</p>
                <div className="inline-flex items-center rounded-lg border border-[#DCE4EE] bg-[#F4F7FA] p-0.5 text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => onChangeLang('ar')}
                    aria-pressed={lang === 'ar'}
                    className={`rounded-md px-3 py-1.5 transition-colors cursor-pointer ${
                      lang === 'ar'
                        ? 'bg-white text-[#00337C] shadow-xs'
                        : 'text-[#5A6B82] hover:text-[#0B172A]'
                    }`}
                  >
                    العربية
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeLang('en')}
                    aria-pressed={lang === 'en'}
                    className={`rounded-md px-3 py-1.5 transition-colors cursor-pointer ${
                      lang === 'en'
                        ? 'bg-white text-[#00337C] shadow-xs'
                        : 'text-[#5A6B82] hover:text-[#0B172A]'
                    }`}
                  >
                    English
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#5A6B82]">
            <p className="max-w-2xl leading-relaxed">{t.footer.disclaimer}</p>
            <p className="shrink-0 font-medium">{t.footer.copyright}</p>
          </div>
        </div>
      </footer>
    </>
  );
}
