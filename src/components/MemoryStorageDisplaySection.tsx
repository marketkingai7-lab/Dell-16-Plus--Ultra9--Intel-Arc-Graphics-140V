import { AlertCircle, Check } from 'lucide-react';
import { PRODUCT_CONFIG } from '../config/product';
import type { TranslationContent } from '../data/translations';
import { compareAspectRatiosAtSameWidth } from '../utils/productLogic';
import { SafeImage } from './SafeImage';

interface MemoryStorageDisplaySectionProps {
  t: TranslationContent;
}

export function MemoryStorageDisplaySection({ t }: MemoryStorageDisplaySectionProps) {
  const ratioMath = compareAspectRatiosAtSameWidth();

  return (
    <div id="display-ports">
      {/* Memory & Storage */}
      <section className="py-16 sm:py-24 bg-[#F4F7FA] border-b border-[#DCE4EE]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* 32GB LPDDR5X */}
            <article className="lg:col-span-7 rounded-2xl border border-[#DCE4EE] bg-white p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <p className="text-xs sm:text-sm font-semibold text-[#0068B7] mb-2">
                  {t.memoryStorage.memoryKicker}
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0B172A] mb-6">
                  {t.memoryStorage.memoryHeadline}
                </h2>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                  {t.memoryStorage.memorySpecs.map((spec) => (
                    <div
                      key={spec.label}
                      className="rounded-lg bg-[#F4F7FA] border border-[#DCE4EE] px-4 py-3"
                    >
                      <dt className="text-xs text-[#5A6B82]">{spec.label}</dt>
                      <dd className="text-sm font-bold text-[#0B172A] mt-0.5 tabular-nums">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <h3 className="text-sm font-bold text-[#0B172A] mb-3">
                  {t.memoryStorage.memoryBenefitsTitle}
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#334155] mb-6">
                  {t.memoryStorage.memoryBenefits.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-[#0068B7] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Prominent Onboard Non-Upgradeable Disclosure */}
              <div className="rounded-xl border border-[#C8102E]/30 bg-[#C8102E]/[0.04] p-4 flex items-start gap-3">
                <AlertCircle className="h-5 w-5 text-[#C8102E] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-sm font-bold text-[#C8102E]">
                    {t.memoryStorage.memoryDisclosureTitle}
                  </p>
                  <p className="text-xs sm:text-sm text-[#334155] mt-1 leading-relaxed">
                    {t.memoryStorage.memoryDisclosureBody}
                  </p>
                </div>
              </div>
            </article>

            {/* 1TB PCIe Gen 4 NVMe SSD */}
            <article className="lg:col-span-5 rounded-2xl border border-[#DCE4EE] bg-white p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <p className="text-xs sm:text-sm font-semibold text-[#0068B7] mb-2">
                  {t.memoryStorage.storageKicker}
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0B172A] mb-6">
                  {t.memoryStorage.storageHeadline}
                </h2>

                <dl className="space-y-3 mb-6">
                  {t.memoryStorage.storageSpecs.map((spec) => (
                    <div
                      key={spec.label}
                      className="rounded-lg bg-[#00337C] text-white px-4 py-3.5 flex items-baseline justify-between gap-4"
                    >
                      <dt className="text-xs text-[#BFDBFE]">{spec.label}</dt>
                      <dd className="font-tech text-base font-bold" dir="ltr">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <ul className="space-y-3 text-sm text-[#334155]">
                  {t.memoryStorage.storageBenefits.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="h-4 w-4 text-[#0068B7] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="mt-6 pt-4 border-t border-[#EEF3F8] text-xs text-[#5A6B82]">
                {t.memoryStorage.storageNote}
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Display Section */}
      <section className="py-16 sm:py-24 bg-white border-b border-[#DCE4EE]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10 sm:mb-12">
            <p className="text-xs sm:text-sm font-semibold text-[#0068B7] mb-2">
              {t.display.kicker}
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#0B172A]">
              {t.display.headline}
            </h2>
            <p className="mt-3 text-base sm:text-lg text-[#334155] leading-relaxed">
              {t.display.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Real Screen Photo */}
            <div className="lg:col-span-6 space-y-4">
              <div className="overflow-hidden rounded-2xl border border-[#DCE4EE] bg-[#EEF3F8] aspect-[4/3]">
                <SafeImage
                  src={PRODUCT_CONFIG.images.front.src}
                  alt={t.hero.imageAlts.front}
                  className="h-full w-full object-cover"
                />
              </div>
              <p className="text-xs text-[#5A6B82]">{t.display.touchNote}</p>
            </div>

            {/* Specs + 16:10 vs 16:9 Comparison */}
            <div className="lg:col-span-6 flex flex-col justify-between gap-6">
              <dl className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {t.display.specs.map((row) => (
                  <div
                    key={row.label}
                    className="rounded-xl border border-[#DCE4EE] bg-[#F4F7FA] p-3.5"
                  >
                    <dt className="text-xs text-[#5A6B82]">{row.label}</dt>
                    <dd className="text-sm font-bold text-[#0B172A] mt-1 tabular-nums">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>

              {/* Geometric 16:10 vs 16:9 Visual Comparison */}
              <div className="rounded-2xl border border-[#DCE4EE] bg-[#F4F7FA] p-5 sm:p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
                  <h3 className="text-base font-bold text-[#0B172A]">{t.display.compareTitle}</h3>
                  <span className="font-tech text-xs font-semibold text-[#00337C]" dir="ltr">
                    +{ratioMath.extraVerticalPercent}% Height
                  </span>
                </div>

                <div className="relative mx-auto max-w-md pt-1 pb-2" aria-hidden="true">
                  {/* Outer 16:10 frame */}
                  <div
                    className="relative w-full rounded-lg border-2 border-[#00337C] bg-[#0068B7]/12 overflow-hidden"
                    style={{ aspectRatio: '16 / 10' }}
                  >
                    {/* Inner 16:9 area aligned to top */}
                    <div
                      className="w-full bg-white border-b-2 border-dashed border-[#64748B] flex items-center justify-center"
                      style={{ height: '90%' }}
                    >
                      <span className="font-tech text-xs font-semibold text-[#5A6B82]">
                        {t.display.ratio16x9Label} (16:9)
                      </span>
                    </div>
                    <div className="h-[10%] flex items-center justify-center bg-[#00337C] text-white">
                      <span className="text-[10px] font-semibold">
                        {t.display.extraVerticalLabel}
                      </span>
                    </div>
                  </div>
                  <div className="mt-2 flex items-center justify-between text-xs text-[#5A6B82]">
                    <span>{t.display.ratio16x10Label}</span>
                    <span className="font-tech" dir="ltr">1920 × 1200</span>
                  </div>
                </div>
                <p className="mt-3 text-xs text-[#334155] leading-relaxed">
                  {t.display.compareSubtitle}
                </p>
              </div>

              {/* 45% NTSC Disclosure */}
              <div className="rounded-xl border border-[#DCE4EE] bg-white p-4 flex items-start gap-3">
                <AlertCircle className="h-4 w-4 text-[#C8102E] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs font-bold text-[#0B172A]">
                    {t.display.colorDisclosureTitle}
                  </p>
                  <p className="text-xs text-[#5A6B82] mt-1 leading-relaxed">
                    {t.display.colorDisclosureBody}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
