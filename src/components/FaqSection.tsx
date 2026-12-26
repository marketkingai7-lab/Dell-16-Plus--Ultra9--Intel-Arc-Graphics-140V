import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { TranslationContent } from '../data/translations';

interface FaqSectionProps {
  t: TranslationContent;
}

export function FaqSection({ t }: FaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>(t.faq.items[0]?.id ?? null);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="py-16 sm:py-24 bg-white border-b border-[#DCE4EE]">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="text-xs sm:text-sm font-semibold text-[#0068B7] mb-2">
            {t.faq.kicker}
          </p>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#0B172A]">
            {t.faq.headline}
          </h2>
          <p className="mt-2 text-base text-[#334155] leading-relaxed">{t.faq.subtitle}</p>
        </div>

        <div className="divide-y divide-[#DCE4EE] rounded-2xl border border-[#DCE4EE] bg-white overflow-hidden">
          {t.faq.items.map((item, idx) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            return (
              <div key={item.id}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggle(item.id)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5 text-start hover:bg-[#F4F7FA]/70 transition-colors cursor-pointer"
                  >
                    <span className="flex items-baseline gap-3 text-sm sm:text-base font-bold text-[#0B172A]">
                      <span className="font-tech text-xs text-[#0068B7] shrink-0">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span>{item.question}</span>
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 text-[#5A6B82] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                {isOpen && (
                  <div
                    id={panelId}
                    className="px-5 pb-5 sm:px-6 sm:pb-6 ps-12 sm:ps-14 text-sm sm:text-base text-[#334155] leading-relaxed"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
