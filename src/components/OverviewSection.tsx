import {
  Cable,
  Cpu,
  Feather,
  Film,
  Gamepad2,
  Gauge,
  Layers,
  Maximize2,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import type { Language } from '../config/product';
import type { OverviewCardItem, TranslationContent } from '../data/translations';
import { BuyButton } from './BuyButton';

interface OverviewSectionProps {
  lang: Language;
  t: TranslationContent;
}

const ICON_MAP: Record<OverviewCardItem['icon'], typeof Cpu> = {
  cpu: Cpu,
  sparkles: Sparkles,
  layers: Layers,
  gamepad: Gamepad2,
  film: Film,
  gauge: Gauge,
  maximize: Maximize2,
  feather: Feather,
  cable: Cable,
  shield: ShieldCheck,
};

export function OverviewSection({ lang, t }: OverviewSectionProps) {
  return (
    <section id="overview" className="py-16 sm:py-24 bg-white border-b border-[#DCE4EE]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10 sm:mb-14">
          <p className="text-xs sm:text-sm font-semibold text-[#0068B7] mb-2">
            {t.overview.kicker}
          </p>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#0B172A]">
            {t.overview.headline}
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#334155] leading-relaxed">
            {t.overview.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-5">
          {t.overview.cards.map((card, index) => {
            const Icon = ICON_MAP[card.icon];
            const num = String(index + 1).padStart(2, '0');
            return (
              <article
                key={card.id}
                className="flex flex-col rounded-xl border border-[#DCE4EE] bg-[#F4F7FA]/60 p-5 transition-colors hover:bg-white hover:border-[#0068B7]/40"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#00337C]/8 text-[#00337C]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="font-tech text-xs font-medium text-[#64748B]">{num}</span>
                </div>
                <h3 className="text-base font-bold text-[#0B172A] mb-2 leading-snug">
                  {card.title}
                </h3>
                <p className="text-sm text-[#334155] leading-relaxed">{card.description}</p>
              </article>
            );
          })}
        </div>

        {/* Overview Conversion Band */}
        <div className="mt-12 rounded-xl border border-[#DCE4EE] bg-[#F4F7FA] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1">
            <h3 className="text-lg sm:text-xl font-bold text-[#0B172A]">
              {t.overview.ctaTitle}
            </h3>
            <p className="text-sm text-[#334155]">{t.overview.ctaSubtitle}</p>
          </div>
          <BuyButton label={t.common.buyNow} lang={lang} variant="primary" />
        </div>
      </div>
    </section>
  );
}
