import { AlertCircle, BatteryCharging, Mic, Volume2, Video } from 'lucide-react';
import { PRODUCT_CONFIG } from '../config/product';
import type { TranslationContent } from '../data/translations';
import { SafeImage } from './SafeImage';

interface ExperienceSectionProps {
  t: TranslationContent;
}

export function ExperienceSection({ t }: ExperienceSectionProps) {
  return (
    <div>
      {/* Keyboard, Touchpad & Security with Genuine Close-Up Photos */}
      <section className="py-16 sm:py-24 bg-[#F4F7FA] border-b border-[#DCE4EE]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10 sm:mb-12">
            <p className="text-xs sm:text-sm font-semibold text-[#0068B7] mb-2">
              {t.keyboardSecurity.kicker}
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#0B172A]">
              {t.keyboardSecurity.headline}
            </h2>
            <p className="mt-3 text-base sm:text-lg text-[#334155] leading-relaxed">
              {t.keyboardSecurity.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-10">
            <div className="lg:col-span-6 overflow-hidden rounded-2xl border border-[#DCE4EE] bg-white">
              <div className="aspect-[4/3] overflow-hidden bg-[#EEF3F8]">
                <SafeImage
                  src={PRODUCT_CONFIG.images.keyboard.src}
                  alt={t.hero.imageAlts.keyboard}
                  className="h-full w-full object-cover"
                />
              </div>
              <p className="px-4 py-3 text-xs text-[#5A6B82]">
                {t.hero.imageLabels.keyboard}
              </p>
            </div>

            <div className="lg:col-span-6 overflow-hidden rounded-2xl border border-[#DCE4EE] bg-white">
              <div className="aspect-[4/3] overflow-hidden bg-[#EEF3F8]">
                <SafeImage
                  src={PRODUCT_CONFIG.images.badges.src}
                  alt={t.hero.imageAlts.badges}
                  className="h-full w-full object-cover"
                />
              </div>
              <p className="px-4 py-3 text-xs text-[#5A6B82]">
                {t.hero.imageLabels.badges}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {t.keyboardSecurity.features.map((feat) => (
              <article
                key={feat.title}
                className="rounded-xl border border-[#DCE4EE] bg-white p-5 flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-base font-bold text-[#0B172A] mb-2">{feat.title}</h3>
                  <p className="text-sm text-[#334155] leading-relaxed">{feat.description}</p>
                </div>
                <p className="mt-4 pt-3 border-t border-[#EEF3F8] text-xs font-medium text-[#0068B7]">
                  {feat.status}
                </p>
              </article>
            ))}
          </div>

          <p className="mt-6 text-xs text-[#5A6B82] leading-relaxed">
            {t.keyboardSecurity.photoNote} · {t.keyboardSecurity.disclaimer}
          </p>
        </div>
      </section>

      {/* Camera, Microphones & Audio (Configuration-Dependent) */}
      <section className="py-16 sm:py-20 bg-white border-b border-[#DCE4EE]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-8">
            <p className="text-xs sm:text-sm font-semibold text-[#0068B7] mb-2">
              {t.audioCamera.kicker}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0B172A]">
              {t.audioCamera.headline}
            </h2>
            <p className="mt-2 text-base text-[#334155] leading-relaxed">
              {t.audioCamera.subtitle}
            </p>
          </div>

          <div className="mb-8 rounded-xl border border-[#DCE4EE] bg-[#F4F7FA] p-4 flex items-start gap-3">
            <AlertCircle className="h-5 w-5 text-[#00337C] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="text-sm font-bold text-[#0B172A]">
                {t.audioCamera.statusBannerTitle}
              </p>
              <p className="text-xs sm:text-sm text-[#334155] mt-0.5 leading-relaxed">
                {t.audioCamera.statusBannerBody}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
            {t.audioCamera.items.map((item, idx) => {
              const Icon = idx === 0 ? Video : idx === 1 ? Mic : Volume2;
              return (
                <div
                  key={item.label}
                  className="rounded-xl border border-[#DCE4EE] bg-white p-5 space-y-2"
                >
                  <Icon className="h-5 w-5 text-[#0068B7]" aria-hidden="true" />
                  <p className="text-xs text-[#5A6B82]">{item.label}</p>
                  <p className="text-sm font-bold text-[#0B172A]" dir="ltr">
                    {item.value}
                  </p>
                  <p className="text-xs text-[#334155] leading-relaxed">{item.description}</p>
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm text-[#334155]">
            <span className="font-bold text-[#0B172A]">{t.audioCamera.usesTitle}</span>
            {t.audioCamera.uses.map((u, idx) => (
              <span key={u} className="inline-flex items-center gap-4">
                <span>{u}</span>
                {idx < t.audioCamera.uses.length - 1 && (
                  <span className="text-[#CBD5E1]" aria-hidden="true">
                    ·
                  </span>
                )}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Design, Build Quality & Battery */}
      <section className="py-16 sm:py-24 bg-[#F4F7FA] border-b border-[#DCE4EE]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Ice Blue Design & Real Lid Photo */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <div>
                <p className="text-xs sm:text-sm font-semibold text-[#0068B7] mb-2">
                  {t.designBattery.designKicker}
                </p>
                <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#0B172A]">
                  {t.designBattery.designHeadline}
                </h2>
                <p className="mt-3 text-base text-[#334155] leading-relaxed">
                  {t.designBattery.designSubtitle}
                </p>
              </div>

              <div className="overflow-hidden rounded-2xl border border-[#DCE4EE] bg-white">
                <div className="aspect-[16/10] overflow-hidden bg-[#EEF3F8]">
                  <SafeImage
                    src={PRODUCT_CONFIG.images.lid.src}
                    alt={t.hero.imageAlts.lid}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Materials, Dimensions & Battery Card */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-6">
              <div className="rounded-2xl border border-[#DCE4EE] bg-white p-6 space-y-5">
                <div>
                  <h3 className="text-base font-bold text-[#0B172A] mb-3">
                    {t.designBattery.materialsTitle}
                  </h3>
                  <ul className="space-y-2 text-sm text-[#334155]">
                    <li className="flex items-start gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00337C]" aria-hidden="true" />
                      <span>{t.designBattery.aluminumPart}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#64748B]" aria-hidden="true" />
                      <span>{t.designBattery.plasticPart}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0068B7]" aria-hidden="true" />
                      <span>{t.designBattery.touchpadPart}</span>
                    </li>
                  </ul>
                </div>

                <dl className="divide-y divide-[#EEF3F8] pt-2 border-t border-[#EEF3F8]">
                  {t.designBattery.dimensions.map((d) => (
                    <div key={d.label} className="py-2.5 flex items-baseline justify-between gap-4">
                      <dt className="text-xs text-[#5A6B82]">{d.label}</dt>
                      <dd className="text-sm font-semibold text-[#0B172A] tabular-nums" dir="ltr">
                        {d.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="rounded-2xl bg-[#00337C] text-white p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#93C5FD]">
                    {t.designBattery.batteryKicker}
                  </span>
                  <BatteryCharging className="h-5 w-5 text-[#93C5FD]" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold">{t.designBattery.batteryHeadline}</h3>
                <dl className="grid grid-cols-3 gap-3 pt-2">
                  {t.designBattery.batterySpecs.map((b) => (
                    <div key={b.label} className="rounded-lg bg-white/10 p-3">
                      <dt className="text-[11px] text-[#BFDBFE]">{b.label}</dt>
                      <dd className="font-tech text-sm sm:text-base font-bold mt-0.5" dir="ltr">
                        {b.value}
                      </dd>
                    </div>
                  ))}
                </dl>
                <p className="text-xs text-[#CBD5E1] leading-relaxed">
                  {t.designBattery.batteryNote}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
