import { useState } from 'react';
import { Check, Info } from 'lucide-react';
import type { TranslationContent } from '../data/translations';

interface UseCasesAndAudienceProps {
  t: TranslationContent;
}

export function UseCasesAndAudience({ t }: UseCasesAndAudienceProps) {
  const [selectedId, setSelectedId] = useState(t.audience.profiles[0].id);
  const activeProfile =
    t.audience.profiles.find((p) => p.id === selectedId) ?? t.audience.profiles[0];

  return (
    <div>
      {/* Productivity & Real-World Use Cases */}
      <section className="py-16 sm:py-24 bg-[#F4F7FA] border-b border-[#DCE4EE]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10 sm:mb-12">
            <p className="text-xs sm:text-sm font-semibold text-[#0068B7] mb-2">
              {t.useCases.kicker}
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#0B172A]">
              {t.useCases.headline}
            </h2>
            <p className="mt-3 text-base sm:text-lg text-[#334155] leading-relaxed">
              {t.useCases.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {t.useCases.cards.map((card, idx) => (
              <article
                key={card.id}
                className="rounded-2xl border border-[#DCE4EE] bg-white p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="font-tech text-xs font-medium text-[#64748B]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-2 text-lg font-bold text-[#0B172A] mb-2">{card.title}</h3>
                  <p className="text-sm text-[#334155] leading-relaxed">{card.description}</p>
                </div>
                {card.note && (
                  <p className="mt-4 pt-3 border-t border-[#EEF3F8] text-xs text-[#5A6B82] flex items-start gap-2">
                    <Info className="h-3.5 w-3.5 text-[#C8102E] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{card.note}</span>
                  </p>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Audience Selector */}
      <section className="py-16 sm:py-24 bg-white border-b border-[#DCE4EE]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-8">
            <p className="text-xs sm:text-sm font-semibold text-[#0068B7] mb-2">
              {t.audience.kicker}
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#0B172A]">
              {t.audience.headline}
            </h2>
            <p className="mt-3 text-base text-[#334155] leading-relaxed">
              {t.audience.subtitle}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={t.audience.selectorAria}
            className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2 mb-8"
          >
            {t.audience.profiles.map((profile) => {
              const isSelected = profile.id === activeProfile.id;
              return (
                <button
                  key={profile.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(profile.id)}
                  className={`rounded-lg border px-3 py-2.5 text-xs sm:text-sm font-semibold transition-colors cursor-pointer text-center ${
                    isSelected
                      ? 'bg-[#00337C] text-white border-[#00337C]'
                      : 'bg-[#F4F7FA] text-[#334155] border-[#DCE4EE] hover:border-[#0068B7]'
                  }`}
                >
                  {profile.label}
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            className="rounded-2xl border border-[#DCE4EE] bg-[#F4F7FA] p-6 sm:p-8"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-5">
                <h3 className="text-xl sm:text-2xl font-bold text-[#00337C]">
                  {activeProfile.label}
                </h3>
                <p className="mt-2 text-base text-[#334155] leading-relaxed">
                  {activeProfile.summary}
                </p>
                {activeProfile.note && (
                  <p className="mt-4 text-xs text-[#C8102E] leading-relaxed">
                    {activeProfile.note}
                  </p>
                )}
              </div>

              <div className="lg:col-span-7">
                <h4 className="text-xs font-bold text-[#5A6B82] mb-3">
                  {t.audience.strengthsHeading}
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeProfile.strengths.map((str) => (
                    <li
                      key={str}
                      className="rounded-xl border border-[#DCE4EE] bg-white px-4 py-3 text-sm text-[#0B172A] flex items-start gap-2.5"
                    >
                      <Check className="h-4 w-4 text-[#0068B7] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{str}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
