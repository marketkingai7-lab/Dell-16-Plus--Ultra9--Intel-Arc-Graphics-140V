import { useEffect, useRef, useState } from 'react';
import type { TranslationContent } from '../data/translations';

interface StatsShowcaseProps {
  t: TranslationContent;
}

function AnimatedStatValue({
  target,
  fallback,
  decimals = 0,
  active,
}: {
  target?: number;
  fallback: string;
  decimals?: number;
  active: boolean;
}) {
  const [display, setDisplay] = useState(target !== undefined ? fallback : fallback);

  useEffect(() => {
    if (target === undefined || !active) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplay(decimals > 0 ? target.toFixed(decimals) : String(target));
      return;
    }

    const duration = 650;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;
      setDisplay(decimals > 0 ? current.toFixed(decimals) : String(Math.round(current)));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setDisplay(decimals > 0 ? target.toFixed(decimals) : String(target));
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [active, decimals, target]);

  return <span className="tabular-nums">{display}</span>;
}

export function StatsShowcase({ t }: StatsShowcaseProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="stats-heading"
      className="bg-[#002359] text-white py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2 id="stats-heading" className="text-2xl sm:text-3xl font-bold tracking-tight">
              {t.stats.heading}
            </h2>
            <p className="mt-1 text-sm text-[#CBD5E1]">{t.stats.subheading}</p>
          </div>
          <p className="text-xs text-[#CBD5E1] max-w-md leading-relaxed">
            {t.stats.disclaimer}
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-px bg-white/15 rounded-xl overflow-hidden border border-white/15">
          {t.stats.items.map((stat) => (
            <div
              key={stat.label}
              className="bg-[#002D72]/80 px-4 py-5 sm:px-5 sm:py-6 flex flex-col justify-between"
            >
              <span className="text-xs font-medium text-[#CBD5E1]">{stat.label}</span>
              <div className="mt-2 flex items-baseline gap-1.5" dir="ltr">
                <span className="font-tech text-2xl sm:text-3xl font-semibold text-white">
                  <AnimatedStatValue
                    target={stat.target}
                    fallback={stat.value}
                    decimals={stat.decimals}
                    active={isVisible}
                  />
                </span>
                <span className="text-xs font-medium text-[#93C5FD]">{stat.unit}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
