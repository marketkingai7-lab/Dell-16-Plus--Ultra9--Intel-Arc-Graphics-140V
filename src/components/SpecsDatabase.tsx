import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { Language } from '../config/product';
import type { TranslationContent } from '../data/translations';
import { BuyButton } from './BuyButton';

interface SpecsDatabaseProps {
  lang: Language;
  t: TranslationContent;
}

export function SpecsDatabase({ lang, t }: SpecsDatabaseProps) {
  const [openIds, setOpenIds] = useState<string[]>([
    'general',
    'processor',
    'memory',
    'graphics',
    'ai',
  ]);

  const toggleCategory = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const expandAll = () => {
    setOpenIds(t.specsDatabase.categories.map((c) => c.id));
  };

  const collapseAll = () => {
    setOpenIds([]);
  };

  return (
    <section
      id="specifications"
      className="py-16 sm:py-24 bg-[#F4F7FA] border-b border-[#DCE4EE]"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold text-[#0068B7] mb-2">
              {t.specsDatabase.kicker}
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#0B172A]">
              {t.specsDatabase.headline}
            </h2>
            <p className="mt-2 text-base text-[#334155] leading-relaxed">
              {t.specsDatabase.subtitle}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={expandAll}
              className="rounded-lg border border-[#DCE4EE] bg-white px-3.5 py-2 text-xs font-semibold text-[#0B172A] hover:border-[#00337C] transition-colors cursor-pointer whitespace-nowrap"
            >
              {t.specsDatabase.expandAll}
            </button>
            <button
              type="button"
              onClick={collapseAll}
              className="rounded-lg border border-[#DCE4EE] bg-white px-3.5 py-2 text-xs font-semibold text-[#5A6B82] hover:text-[#0B172A] transition-colors cursor-pointer whitespace-nowrap"
            >
              {t.specsDatabase.collapseAll}
            </button>
          </div>
        </div>

        <div className="space-y-3">
          {t.specsDatabase.categories.map((category) => {
            const isOpen = openIds.includes(category.id);
            const panelId = `spec-panel-${category.id}`;
            return (
              <div
                key={category.id}
                className={`overflow-hidden rounded-xl border transition-colors ${
                  category.isOptional
                    ? 'border-[#C8102E]/25 bg-white'
                    : 'border-[#DCE4EE] bg-white'
                }`}
              >
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleCategory(category.id)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-start hover:bg-[#F4F7FA]/60 transition-colors cursor-pointer"
                  >
                    <div>
                      <span
                        className={`text-base font-bold ${
                          category.isOptional ? 'text-[#C8102E]' : 'text-[#0B172A]'
                        }`}
                      >
                        {category.title}
                      </span>
                      {category.subtitle && (
                        <span className="mt-1 block text-xs font-normal text-[#5A6B82]">
                          {category.subtitle}
                        </span>
                      )}
                    </div>
                    <ChevronDown
                      className={`h-5 w-5 text-[#5A6B82] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>

                {isOpen && (
                  <div id={panelId} className="border-t border-[#EEF3F8] px-5 py-2">
                    <dl className="divide-y divide-[#EEF3F8]">
                      {category.rows.map((row) => (
                        <div
                          key={row.label}
                          className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4"
                        >
                          <dt className="sm:col-span-4 text-xs sm:text-sm font-medium text-[#5A6B82]">
                            {row.label}
                          </dt>
                          <dd className="sm:col-span-8 text-sm font-semibold text-[#0B172A] tabular-nums">
                            {row.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl border border-[#DCE4EE] bg-white p-5 sm:p-6">
          <p className="text-sm text-[#334155]">
            {t.common.officialStoreNotice}
          </p>
          <BuyButton label={t.common.buyNow} lang={lang} variant="primary" />
        </div>
      </div>
    </section>
  );
}
