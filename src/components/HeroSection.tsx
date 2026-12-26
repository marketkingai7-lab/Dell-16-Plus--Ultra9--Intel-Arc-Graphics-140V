import { useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { GALLERY_ORDER, PRODUCT_CONFIG, type Language, type ProductImageAsset } from '../config/product';
import type { TranslationContent } from '../data/translations';
import { calculatePricing, formatCurrency } from '../utils/productLogic';
import { BuyButton } from './BuyButton';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  lang: Language;
  t: TranslationContent;
}

export function HeroSection({ lang, t }: HeroSectionProps) {
  const [activeImageId, setActiveImageId] = useState<ProductImageAsset['id']>('front');
  const pricing = calculatePricing(PRODUCT_CONFIG.pricing);
  const activeAsset = PRODUCT_CONFIG.images[activeImageId];

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-b from-[#F4F7FA] via-white to-white border-b border-[#DCE4EE]"
    >
      <div className="mei-grid-pattern pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-6 pb-10 sm:pt-8 sm:pb-12 lg:pt-10 lg:pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Copy & Conversion Column */}
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs sm:text-sm font-semibold text-[#0068B7] tracking-wide">
              {t.hero.kicker}
            </p>

            <div className="space-y-4">
              <h1 className="text-[clamp(2rem,4vw,3.4rem)] font-bold leading-[1.15] tracking-tight text-[#0B172A]">
                {t.hero.headline}
              </h1>
              <p className="text-base sm:text-lg leading-relaxed text-[#334155] max-w-2xl">
                {t.hero.subtitle}
              </p>
            </div>

            {/* Centralized Pricing Block */}
            <div className="rounded-xl border border-[#DCE4EE] bg-white p-4 sm:p-5 shadow-xs">
              <div className="flex flex-wrap items-baseline justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-[#5A6B82] mb-1">
                    {t.common.currentPriceLabel}
                  </p>
                  <p className="text-2xl sm:text-3xl font-bold text-[#00337C] tabular-nums">
                    {formatCurrency(pricing.currentPrice, lang)}
                  </p>
                </div>

                {pricing.hasDiscount && (
                  <div className="flex flex-wrap items-baseline gap-5">
                    <div>
                      <p className="text-xs font-medium text-[#5A6B82] mb-1">
                        {t.common.previousPriceLabel}
                      </p>
                      <p className="text-base sm:text-lg font-medium text-[#64748B] line-through tabular-nums">
                        {formatCurrency(pricing.previousPrice, lang)}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-[#C8102E] mb-1">
                        {t.common.savingsLabel}
                      </p>
                      <p className="text-base sm:text-lg font-bold text-[#C8102E] tabular-nums">
                        {formatCurrency(pricing.savingsAmount, lang)}
                      </p>
                    </div>
                  </div>
                )}
              </div>
              <p className="mt-3 pt-3 border-t border-[#EEF3F8] text-xs text-[#5A6B82]">
                {t.common.onboardNoticeShort}
                <span className="mx-2 text-[#CBD5E1]" aria-hidden="true">
                  ·
                </span>
                {t.common.productCodeLabel}: <span className="font-tech font-semibold text-[#0B172A]">{PRODUCT_CONFIG.productCode}</span>
              </p>
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3">
              <BuyButton label={t.common.buyNow} lang={lang} variant="red" />
              <a
                href="#overview"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#DCE4EE] bg-white px-5 py-3 text-sm sm:text-base font-semibold text-[#0B172A] hover:border-[#00337C] hover:text-[#00337C] transition-colors whitespace-nowrap"
              >
                <span>{t.common.exploreFeatures}</span>
                <ArrowDown className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
            <p className="text-xs text-[#5A6B82]">{t.common.officialStoreNotice}</p>
          </div>

          {/* Authentic Product Gallery Column */}
          <div className="lg:col-span-6" aria-label={t.hero.galleryAria}>
            <div className="mx-auto max-w-[500px]">
              <div className="overflow-hidden rounded-2xl border border-[#DCE4EE] bg-[#EEF3F8] shadow-sm">
                <div className="relative aspect-square w-full overflow-hidden bg-[#F8FAFC]">
                  <SafeImage
                    key={activeAsset.id}
                    src={activeAsset.src}
                    alt={t.hero.imageAlts[activeAsset.id]}
                    loading="eager"
                    decoding="sync"
                    className="h-full w-full object-cover transition-transform duration-300"
                  />
                </div>

              <div className="flex items-center justify-between gap-3 border-t border-[#DCE4EE] bg-white px-4 py-2.5 text-xs text-[#5A6B82]">
                <span className="font-semibold text-[#0B172A]">
                  {t.hero.imageLabels[activeAsset.id]}
                </span>
                <span className="truncate">{t.hero.galleryCaption}</span>
              </div>
            </div>

            {/* Clickable Thumbnails */}
            <div className="mt-3 grid grid-cols-6 gap-2">
              {GALLERY_ORDER.map((imgId) => {
                const asset = PRODUCT_CONFIG.images[imgId];
                const isSelected = activeImageId === imgId;
                return (
                  <button
                    key={imgId}
                    type="button"
                    onClick={() => setActiveImageId(imgId)}
                    aria-pressed={isSelected}
                    aria-label={t.hero.imageLabels[imgId]}
                    className={`group relative aspect-square overflow-hidden rounded-lg border-2 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0068B7] ${
                      isSelected
                        ? 'border-[#00337C] shadow-xs'
                        : 'border-[#DCE4EE] opacity-80 hover:opacity-100 hover:border-[#0068B7]'
                    }`}
                  >
                    <SafeImage
                      src={asset.src}
                      alt={t.hero.imageLabels[imgId]}
                      loading="eager"
                      className="h-full w-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
            </div>
          </div>
        </div>

        {/* Full-Width Key Specification Highlights Strip */}
        <div className="mt-8 sm:mt-10 pt-6 border-t border-[#DCE4EE]">
          <dl className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-x-4 gap-y-5">
            {t.hero.highlights.map((item) => (
              <div key={item.label} className="space-y-1">
                <dt className="text-xs font-medium text-[#5A6B82]">{item.label}</dt>
                <dd className="text-sm font-bold text-[#0B172A] leading-snug tabular-nums" dir="ltr">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
