import { Cpu, Layers, Sparkles } from 'lucide-react';
import type { Language } from '../config/product';
import type { TranslationContent } from '../data/translations';
import { BuyButton } from './BuyButton';

interface ProcessorAndAISectionProps {
  lang: Language;
  t: TranslationContent;
}

export function ProcessorAndAISection({ lang, t }: ProcessorAndAISectionProps) {
  return (
    <div id="processor-ai">
      {/* Intel Core Ultra 9 288V Processor Section */}
      <section className="py-16 sm:py-24 bg-[#F4F7FA] border-b border-[#DCE4EE]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10 sm:mb-14">
            <p className="text-xs sm:text-sm font-semibold text-[#0068B7] mb-2">
              {t.processor.kicker}
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#0B172A]">
              {t.processor.headline}
            </h2>
            <p className="mt-3 text-base sm:text-lg text-[#334155] leading-relaxed">
              {t.processor.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Hybrid Architecture Visual */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <div className="rounded-2xl border border-[#DCE4EE] bg-white p-6 sm:p-8 flex-1">
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-6">
                  <div>
                    <h3 className="text-lg font-bold text-[#0B172A]">
                      {t.processor.diagramTitle}
                    </h3>
                    <p className="text-sm text-[#5A6B82]">{t.processor.diagramSubtitle}</p>
                  </div>
                  <span className="font-tech text-xs font-semibold text-[#00337C]" dir="ltr">
                    TSMC N3B · Lunar Lake
                  </span>
                </div>

                {/* Visual Core Blocks */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-[#00337C]">
                        {t.processor.pCoreTitle}
                      </span>
                      <span className="font-tech text-xs font-semibold text-[#00337C]" dir="ltr">
                        {t.processor.pCoreCount}
                      </span>
                    </div>
                    <div className="grid grid-cols-4 gap-2" aria-hidden="true">
                      {[1, 2, 3, 4].map((idx) => (
                        <div
                          key={idx}
                          className="rounded-lg bg-[#00337C] text-white py-3 text-center"
                        >
                          <span className="font-tech text-xs font-semibold block">P{idx}</span>
                          <span className="font-tech text-[10px] text-[#BFDBFE] block">5.1G</span>
                        </div>
                      ))}
                    </div>
                    <p className="text-sm text-[#334155] leading-relaxed">
                      {t.processor.pCoreDesc}
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-[#0068B7]">
                        {t.processor.eCoreTitle}
                      </span>
                      <span className="font-tech text-xs font-semibold text-[#0068B7]" dir="ltr">
                        {t.processor.eCoreCount}
                      </span>
                    </div>
                    <div className="grid grid-cols-4 gap-2" aria-hidden="true">
                      {[1, 2, 3, 4].map((idx) => (
                        <div
                          key={idx}
                          className="rounded-lg bg-[#0068B7]/12 border border-[#0068B7]/30 text-[#00337C] py-3 text-center"
                        >
                          <span className="font-tech text-xs font-semibold block">E{idx}</span>
                          <span className="font-tech text-[10px] text-[#0068B7] block">3.7G</span>
                        </div>
                      ))}
                    </div>
                    <p className="text-sm text-[#334155] leading-relaxed">
                      {t.processor.eCoreDesc}
                    </p>
                  </div>
                </div>

                {/* Benefits */}
                <div className="mt-8 pt-6 border-t border-[#EEF3F8]">
                  <h4 className="text-sm font-bold text-[#0B172A] mb-3">
                    {t.processor.benefitsTitle}
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm text-[#334155]">
                    {t.processor.benefits.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0068B7]" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Full Processor Specification Table */}
            <div className="lg:col-span-5 rounded-2xl border border-[#DCE4EE] bg-white p-6 flex flex-col justify-between">
              <dl className="divide-y divide-[#EEF3F8]">
                {t.processor.specs.map((row) => (
                  <div
                    key={row.label}
                    className="py-3 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4"
                  >
                    <dt className="text-xs font-medium text-[#5A6B82] shrink-0">{row.label}</dt>
                    <dd
                      className="text-sm font-semibold text-[#0B172A] sm:text-end tabular-nums"
                      dir="ltr"
                    >
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 pt-3 border-t border-[#DCE4EE] text-xs text-[#5A6B82]">
                {t.processor.noFabricatedNote}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Intel AI Boost Section */}
      <section className="py-16 sm:py-24 bg-[#0B172A] text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <p className="text-xs sm:text-sm font-semibold text-[#60A5FA] mb-2">
              {t.aiBoost.kicker}
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white">
              {t.aiBoost.headline}
            </h2>
            <p className="mt-3 text-base sm:text-lg text-[#CBD5E1] leading-relaxed">
              {t.aiBoost.subtitle}
            </p>
          </div>

          {/* 3 AI Engines: CPU / GPU / NPU */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12">
            {t.aiBoost.pillars.map((pillar) => {
              const Icon = pillar.id === 'cpu' ? Cpu : pillar.id === 'gpu' ? Layers : Sparkles;
              const isNpu = pillar.id === 'npu';
              return (
                <div
                  key={pillar.id}
                  className={`rounded-2xl border p-6 flex flex-col justify-between ${
                    isNpu
                      ? 'bg-[#00337C]/70 border-[#3B82F6]/60'
                      : 'bg-white/5 border-white/15'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-tech text-xs font-semibold text-[#93C5FD]">
                        {pillar.tag}
                      </span>
                      <Icon className="h-5 w-5 text-[#60A5FA]" aria-hidden="true" />
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2">{pillar.title}</h3>
                    <p className="text-sm text-[#CBD5E1] leading-relaxed">{pillar.description}</p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-white/15 flex items-baseline justify-between">
                    <span className="text-xs text-[#CBD5E1]">{pillar.metricLabel}</span>
                    <span className="font-tech text-xl font-bold text-white" dir="ltr">
                      {pillar.metricValue}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Distinguishing 48 vs 67 vs 120 TOPS */}
          <div className="rounded-2xl border border-white/15 bg-white/[0.04] p-6 sm:p-8 mb-10">
            <h3 className="text-lg font-bold text-white mb-6">{t.aiBoost.metricsTitle}</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {t.aiBoost.metrics.map((metric) => (
                <div key={metric.value} className="space-y-2">
                  <p className="font-tech text-3xl sm:text-4xl font-bold text-[#60A5FA]" dir="ltr">
                    {metric.value}
                  </p>
                  <p className="text-sm font-semibold text-white">{metric.label}</p>
                  <p className="text-sm text-[#CBD5E1] leading-relaxed">{metric.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Frameworks, Practical Uses & Important Caveats */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-6">
              <div>
                <h3 className="text-sm font-bold text-white mb-3">{t.aiBoost.frameworksTitle}</h3>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-tech text-[#93C5FD]" dir="ltr">
                  {t.aiBoost.frameworks.map((fw, idx) => (
                    <span key={fw} className="inline-flex items-center gap-4">
                      <span>{fw}</span>
                      {idx < t.aiBoost.frameworks.length - 1 && (
                        <span className="text-white/25" aria-hidden="true">
                          ·
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-sm font-bold text-white mb-3">{t.aiBoost.practicalTitle}</h3>
                <ul className="space-y-2 text-sm text-[#CBD5E1]">
                  {t.aiBoost.practicalItems.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#60A5FA]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-xl border border-white/15 bg-white/5 p-5 sm:p-6 space-y-4">
              <h3 className="text-sm font-bold text-white">{t.aiBoost.importantNoteTitle}</h3>
              <ul className="space-y-2 text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
                {t.aiBoost.importantNotes.map((note) => (
                  <li key={note} className="flex items-start gap-2">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#F87171]" aria-hidden="true" />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-2">
                <BuyButton label={t.common.buyNow} lang={lang} variant="red" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
