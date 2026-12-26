import { useState } from 'react';
import { Wifi } from 'lucide-react';
import { PRODUCT_CONFIG } from '../config/product';
import type { TranslationContent } from '../data/translations';
import { SafeImage } from './SafeImage';

interface ConnectivitySectionProps {
  t: TranslationContent;
}

export function ConnectivitySection({ t }: ConnectivitySectionProps) {
  const [side, setSide] = useState<'left' | 'right'>('left');
  const [selectedPortId, setSelectedPortId] = useState<string>('port-tb4');

  const sideHotspots = PRODUCT_CONFIG.portHotspots.filter((p) => p.side === side);
  const activeHotspot =
    sideHotspots.find((p) => p.id === selectedPortId) ?? sideHotspots[0];
  const activeDetail = t.connectivity.ports[activeHotspot.labelKey];
  const photoAsset = side === 'left' ? PRODUCT_CONFIG.images.leftSide : PRODUCT_CONFIG.images.rightSide;

  const handleSwitchSide = (nextSide: 'left' | 'right') => {
    setSide(nextSide);
    const firstOnSide = PRODUCT_CONFIG.portHotspots.find((p) => p.side === nextSide);
    if (firstOnSide) {
      setSelectedPortId(firstOnSide.id);
    }
  };

  return (
    <section className="py-16 sm:py-24 bg-white border-b border-[#DCE4EE]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-3xl">
            <p className="text-xs sm:text-sm font-semibold text-[#0068B7] mb-2">
              {t.connectivity.kicker}
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#0B172A]">
              {t.connectivity.headline}
            </h2>
            <p className="mt-3 text-base text-[#334155] leading-relaxed">
              {t.connectivity.subtitle}
            </p>
          </div>

          {/* Left / Right Side Switcher */}
          <div
            role="tablist"
            aria-label={t.connectivity.kicker}
            className="inline-flex rounded-lg border border-[#DCE4EE] bg-[#F4F7FA] p-1 self-start lg:self-end shrink-0"
          >
            <button
              type="button"
              role="tab"
              aria-selected={side === 'left'}
              onClick={() => handleSwitchSide('left')}
              className={`rounded-md px-4 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                side === 'left'
                  ? 'bg-[#00337C] text-white shadow-xs'
                  : 'text-[#334155] hover:text-[#0B172A]'
              }`}
            >
              {t.connectivity.leftTab}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={side === 'right'}
              onClick={() => handleSwitchSide('right')}
              className={`rounded-md px-4 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                side === 'right'
                  ? 'bg-[#00337C] text-white shadow-xs'
                  : 'text-[#334155] hover:text-[#0B172A]'
              }`}
            >
              {t.connectivity.rightTab}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Interactive Side Photograph with Numbered Port Pins */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-2xl border border-[#DCE4EE] bg-[#EEF3F8] max-w-xl mx-auto">
              <div className="relative aspect-square w-full">
                <SafeImage
                  key={photoAsset.id}
                  src={photoAsset.src}
                  alt={side === 'left' ? t.hero.imageAlts.leftSide : t.hero.imageAlts.rightSide}
                  className="h-full w-full object-cover"
                />

                {/* Clickable hotspot pins positioned directly over the real ports */}
                {sideHotspots.map((pin) => {
                  const isActive = pin.id === activeHotspot.id;
                  const portLabel = t.connectivity.ports[pin.labelKey].label;
                  return (
                    <button
                      key={pin.id}
                      type="button"
                      onClick={() => setSelectedPortId(pin.id)}
                      aria-label={portLabel}
                      aria-pressed={isActive}
                      style={{ left: `${pin.xPercent}%`, top: `${pin.yPercent}%` }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 flex h-6 w-6 sm:h-7 sm:w-7 items-center justify-center rounded-full font-tech text-[11px] font-bold shadow-md transition-transform cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                        isActive
                          ? 'bg-[#C8102E] text-white scale-115 ring-3 ring-white'
                          : 'bg-[#00337C] text-white ring-2 ring-white/90 hover:scale-110'
                      }`}
                    >
                      {pin.indexNumber}
                    </button>
                  );
                })}
              </div>

              <div className="border-t border-[#DCE4EE] bg-white px-4 py-3 text-xs text-[#5A6B82]">
                <p className="font-medium text-[#0B172A]">
                  {side === 'left' ? t.connectivity.leftPhotoNote : t.connectivity.rightPhotoNote}
                </p>
                <p className="mt-0.5">{t.connectivity.photoVerifiedNotice}</p>
              </div>
            </div>
          </div>

          {/* Interactive Port Details & Wireless Info */}
          <div className="lg:col-span-5 space-y-6">
            {/* Active Port Detail Card */}
            <div className="rounded-2xl border border-[#00337C]/25 bg-[#F4F7FA] p-5 sm:p-6">
              <div className="flex items-center gap-2.5 mb-3">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#C8102E] text-white font-tech text-xs font-bold shrink-0">
                  {activeHotspot.indexNumber}
                </span>
                <h3 className="text-lg font-bold text-[#0B172A]" dir="ltr">
                  {activeDetail.label}
                </h3>
              </div>
              <p className="text-sm font-semibold text-[#00337C] mb-2">{activeDetail.spec}</p>
              <p className="text-sm text-[#334155] leading-relaxed">{activeDetail.uses}</p>

              {/* Quick Port Selector List for Current Side */}
              <div className="mt-5 pt-4 border-t border-[#DCE4EE] space-y-1.5">
                {sideHotspots.map((pin) => {
                  const isActive = pin.id === activeHotspot.id;
                  const portInfo = t.connectivity.ports[pin.labelKey];
                  return (
                    <button
                      key={pin.id}
                      type="button"
                      onClick={() => setSelectedPortId(pin.id)}
                      className={`w-full flex items-center justify-between gap-3 rounded-lg px-3 py-2 text-start text-sm transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-white border border-[#00337C]/30 font-semibold text-[#00337C]'
                          : 'border border-transparent text-[#334155] hover:bg-white/70'
                      }`}
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <span
                          className={`inline-flex h-5 w-5 items-center justify-center rounded-full font-tech text-[11px] font-bold shrink-0 ${
                            isActive
                              ? 'bg-[#C8102E] text-white'
                              : 'bg-[#DCE4EE] text-[#00337C]'
                          }`}
                        >
                          {pin.indexNumber}
                        </span>
                        <span dir="ltr">{portInfo.label}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Wireless & Practical Uses */}
            <div className="rounded-2xl border border-[#DCE4EE] bg-white p-5 sm:p-6 space-y-4">
              <div className="flex items-center gap-2">
                <Wifi className="h-5 w-5 text-[#0068B7]" aria-hidden="true" />
                <h3 className="text-base font-bold text-[#0B172A]">
                  {t.connectivity.wirelessTitle}
                </h3>
              </div>
              <dl className="space-y-2.5 text-sm">
                {t.connectivity.wirelessItems.map((item) => (
                  <div key={item.label} className="rounded-lg bg-[#F4F7FA] px-3.5 py-2.5">
                    <dt className="text-xs text-[#5A6B82]">{item.label}</dt>
                    <dd className="font-semibold text-[#0B172A] mt-0.5">{item.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="pt-3 border-t border-[#EEF3F8]">
                <p className="text-xs font-bold text-[#0B172A] mb-2">
                  {t.connectivity.practicalUsesTitle}
                </p>
                <p className="text-xs text-[#334155] leading-relaxed">
                  {t.connectivity.practicalUses.join(' · ')}
                </p>
                <p className="mt-2 text-xs text-[#5A6B82]">{t.connectivity.wirelessCaveat}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
