import { Check, Film, Info, Minus } from 'lucide-react';
import type { Language } from '../config/product';
import type { TranslationContent } from '../data/translations';
import { BuyButton } from './BuyButton';

interface GraphicsAndXeSSSectionProps {
  lang: Language;
  t: TranslationContent;
}

export function GraphicsAndXeSSSection({ lang, t }: GraphicsAndXeSSSectionProps) {
  return (
    <div id="arc-xess">
      {/* Intel Arc 140V Section */}
      <section className="py-16 sm:py-24 bg-white border-b border-[#DCE4EE]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10 sm:mb-12">
            <p className="text-xs sm:text-sm font-semibold text-[#0068B7] mb-2">
              {t.arcGraphics.kicker}
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#0B172A]">
              {t.arcGraphics.headline}
            </h2>
            <p className="mt-3 text-base sm:text-lg text-[#334155] leading-relaxed">
              {t.arcGraphics.subtitle}
            </p>
          </div>

          <div className="mb-8 rounded-xl border border-[#DCE4EE] bg-[#F4F7FA] px-5 py-4 flex items-start gap-3">
            <Info className="h-5 w-5 text-[#00337C] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-sm font-medium text-[#0B172A] leading-relaxed">
              {t.arcGraphics.integratedNotice}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* CPU + GPU + NPU Platform Visualization */}
            <div className="lg:col-span-6 rounded-2xl border border-[#DCE4EE] bg-[#F4F7FA] p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-bold text-[#0B172A] mb-2">
                  {t.arcGraphics.platformTitle}
                </h3>
                <p className="text-sm text-[#334155] mb-6 leading-relaxed">
                  {t.arcGraphics.platformCaption}
                </p>

                {/* Crisp Architectural Diagram */}
                <div className="rounded-xl bg-white border border-[#DCE4EE] p-5 space-y-4">
                  <div className="text-center pb-3 border-b border-[#EEF3F8]">
                    <span className="font-tech text-xs font-semibold text-[#00337C]">
                      Intel Core Ultra 9 288V SoC · Lunar Lake
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-3 text-center" dir="ltr">
                    <div className="rounded-lg bg-[#00337C] text-white p-3 sm:p-4">
                      <span className="font-tech text-xs text-[#BFDBFE] block">CPU</span>
                      <span className="text-sm sm:text-base font-bold block mt-1">8 Cores</span>
                      <span className="font-tech text-[11px] text-[#CBD5E1] block mt-0.5">5.1GHz</span>
                    </div>
                    <div className="rounded-lg bg-[#0068B7] text-white p-3 sm:p-4">
                      <span className="font-tech text-xs text-[#DBEAFE] block">GPU</span>
                      <span className="text-sm sm:text-base font-bold block mt-1">Arc 140V</span>
                      <span className="font-tech text-[11px] text-[#DBEAFE] block mt-0.5">8 Xe · 67T</span>
                    </div>
                    <div className="rounded-lg bg-[#C8102E] text-white p-3 sm:p-4">
                      <span className="font-tech text-xs text-[#FECACA] block">NPU</span>
                      <span className="text-sm sm:text-base font-bold block mt-1">AI Boost</span>
                      <span className="font-tech text-[11px] text-[#FECACA] block mt-0.5">48 TOPS</span>
                    </div>
                  </div>
                  <div className="rounded-lg border border-dashed border-[#0068B7]/40 bg-[#F4F7FA] py-2.5 px-3 text-center">
                    <span className="font-tech text-xs font-semibold text-[#0B172A]" dir="ltr">
                      32GB LPDDR5X · Dual-Channel · Up to 8533MT/s (Onboard)
                    </span>
                  </div>
                </div>
              </div>

              <p className="mt-6 text-xs text-[#5A6B82] leading-relaxed">
                {t.arcGraphics.limitationsNote}
              </p>
            </div>

            {/* Arc 140V Spec List */}
            <div className="lg:col-span-6 rounded-2xl border border-[#DCE4EE] bg-white p-6 sm:p-8">
              <dl className="divide-y divide-[#EEF3F8]">
                {t.arcGraphics.specs.map((row) => (
                  <div
                    key={row.label}
                    className="py-3.5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4"
                  >
                    <dt className="text-sm font-medium text-[#5A6B82] shrink-0">{row.label}</dt>
                    <dd
                      className="text-sm font-semibold text-[#0B172A] sm:text-end tabular-nums"
                      dir="ltr"
                    >
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Dedicated Intel XeSS Section */}
      <section className="py-16 sm:py-24 bg-[#F4F7FA] border-b border-[#DCE4EE]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-3xl">
              <p className="text-xs sm:text-sm font-semibold text-[#0068B7] mb-2">
                {t.xess.kicker}
              </p>
              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#0B172A]">
                {t.xess.headline}
              </h2>
              <p className="mt-3 text-base sm:text-lg text-[#334155] leading-relaxed">
                {t.xess.subtitle}
              </p>
            </div>
            <p className="text-xs font-semibold text-[#00337C] border-b border-[#00337C]/30 pb-1 self-start lg:self-end shrink-0">
              {t.xess.infoLabel}
            </p>
          </div>

          {/* 3 Separate Technology Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {t.xess.cards.map((card) => (
              <article
                key={card.id}
                className="rounded-2xl border border-[#DCE4EE] bg-white p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="font-tech text-xs font-semibold text-[#0068B7]" dir="ltr">
                    {card.code}
                  </span>
                  <h3 className="mt-2 text-lg font-bold text-[#0B172A]" dir="ltr">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#334155] leading-relaxed">{card.description}</p>
                </div>
                <ul className="mt-5 pt-4 border-t border-[#EEF3F8] space-y-2 text-sm text-[#334155]">
                  {card.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-[#0068B7] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          {/* XeSS 2 Suite Summary + Compatibility Rules */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-6 rounded-2xl bg-[#00337C] text-white p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold mb-2">{t.xess.xess2Title}</h3>
                <p className="text-sm text-[#DBEAFE] mb-5 leading-relaxed">{t.xess.xess2Desc}</p>
                <div className="flex flex-wrap items-center gap-2 text-sm font-semibold" dir="ltr">
                  {t.xess.xess2Formula.map((part, idx) => (
                    <span key={part} className="inline-flex items-center gap-2">
                      <span className="rounded-md bg-white/10 px-3 py-1.5 border border-white/15">
                        {part}
                      </span>
                      {idx < t.xess.xess2Formula.length - 1 && (
                        <span className="text-[#93C5FD]" aria-hidden="true">
                          +
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-6 pt-5 border-t border-white/15">
                <BuyButton label={t.common.buyNow} lang={lang} variant="red" />
              </div>
            </div>

            <div className="lg:col-span-6 rounded-2xl border border-[#DCE4EE] bg-white p-6 sm:p-8">
              <h3 className="text-base font-bold text-[#0B172A] mb-4">
                {t.xess.compatibilityTitle}
              </h3>
              <ul className="space-y-3 text-sm text-[#334155] leading-relaxed">
                {t.xess.compatibilityRules.map((rule) => (
                  <li key={rule} className="flex items-start gap-2.5">
                    <Info className="h-4 w-4 text-[#C8102E] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Media Engine Section */}
      <section className="py-16 sm:py-24 bg-white border-b border-[#DCE4EE]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <p className="text-xs sm:text-sm font-semibold text-[#0068B7] mb-2">
              {t.mediaEngine.kicker}
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#0B172A]">
              {t.mediaEngine.headline}
            </h2>
            <p className="mt-3 text-base sm:text-lg text-[#334155] leading-relaxed">
              {t.mediaEngine.subtitle}
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-[#DCE4EE]">
            <table className="w-full min-w-[600px] text-start border-collapse">
              <thead>
                <tr className="bg-[#F4F7FA] border-b border-[#DCE4EE] text-xs font-semibold text-[#5A6B82]">
                  <th className="py-3.5 px-5 text-start">{t.mediaEngine.tableHeaders.codec}</th>
                  <th className="py-3.5 px-5 text-start">{t.mediaEngine.tableHeaders.decode}</th>
                  <th className="py-3.5 px-5 text-start">{t.mediaEngine.tableHeaders.encode}</th>
                  <th className="py-3.5 px-5 text-start">{t.mediaEngine.tableHeaders.note}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EEF3F8] bg-white text-sm">
                {t.mediaEngine.codecs.map((row) => {
                  const isDecodeOnly = row.codec.includes('H.266');
                  return (
                    <tr key={row.codec}>
                      <td className="py-4 px-5 font-tech font-semibold text-[#0B172A]" dir="ltr">
                        {row.codec}
                      </td>
                      <td className="py-4 px-5 text-[#00337C] font-medium">
                        <span className="inline-flex items-center gap-1.5">
                          <Check className="h-4 w-4 text-[#0068B7]" aria-hidden="true" />
                          {row.decode}
                        </span>
                      </td>
                      <td className="py-4 px-5 font-medium">
                        {isDecodeOnly ? (
                          <span className="inline-flex items-center gap-1.5 text-[#C8102E]">
                            <Minus className="h-4 w-4" aria-hidden="true" />
                            {row.encode}
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 text-[#00337C]">
                            <Check className="h-4 w-4 text-[#0068B7]" aria-hidden="true" />
                            {row.encode}
                          </span>
                        )}
                      </td>
                      <td className="py-4 px-5 text-[#334155]">{row.note}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            <div className="md:col-span-8">
              <h3 className="text-sm font-bold text-[#0B172A] mb-3 flex items-center gap-2">
                <Film className="h-4 w-4 text-[#0068B7]" aria-hidden="true" />
                {t.mediaEngine.benefitsTitle}
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm text-[#334155]">
                {t.mediaEngine.benefits.map((b) => (
                  <li key={b} className="rounded-lg bg-[#F4F7FA] p-4 border border-[#DCE4EE]">
                    {b}
                  </li>
                ))}
              </ul>
            </div>
            <div className="md:col-span-4 rounded-lg border border-[#DCE4EE] bg-white p-4">
              <p className="text-xs text-[#5A6B82] leading-relaxed">{t.mediaEngine.caveat}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
