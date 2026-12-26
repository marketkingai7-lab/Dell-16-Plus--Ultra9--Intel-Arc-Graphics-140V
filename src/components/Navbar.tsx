import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PRODUCT_CONFIG, type Language } from '../config/product';
import type { TranslationContent } from '../data/translations';
import { BuyButton } from './BuyButton';

interface NavbarProps {
  lang: Language;
  t: TranslationContent;
  onChangeLang: (lang: Language) => void;
}

export function Navbar({ lang, t, onChangeLang }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: '#overview', label: t.nav.overview },
    { href: '#processor-ai', label: t.nav.performance },
    { href: '#arc-xess', label: t.nav.aiGraphics },
    { href: '#display-ports', label: t.nav.displayPorts },
    { href: '#specifications', label: t.nav.specs },
    { href: '#faq', label: t.nav.faq },
  ];

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-[#DCE4EE]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:start-2 focus:z-50 focus:rounded-md focus:bg-[#00337C] focus:px-4 focus:py-2 focus:text-sm focus:text-white"
      >
        {t.nav.skipToContent}
      </a>

      <div className="mx-auto flex h-14 sm:h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Authentic MEI Technology logo preserving original proportions */}
        <a
          href="#top"
          className="flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0068B7] rounded-md"
          aria-label="MEI Branch — Dell 16 Plus DB16250"
        >
          <img
            src={PRODUCT_CONFIG.logoSrc}
            alt="MEI Technology Logo"
            referrerPolicy="no-referrer"
            className="h-11 sm:h-13 w-auto object-contain mix-blend-multiply"
          />
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label={lang === 'ar' ? 'التنقل الرئيسي' : 'Primary navigation'}
          className="hidden lg:flex items-center gap-6"
        >
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#334155] hover:text-[#00337C] transition-colors whitespace-nowrap shrink-0"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language Switcher + Primary CTA */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <div
            role="group"
            aria-label={t.nav.langSwitcherAria}
            className="flex items-center rounded-lg border border-[#DCE4EE] bg-[#F4F7FA] p-0.5 text-xs font-semibold shrink-0"
          >
            <button
              type="button"
              onClick={() => onChangeLang('ar')}
              aria-pressed={lang === 'ar'}
              className={`rounded-md px-2.5 py-1.5 transition-colors whitespace-nowrap cursor-pointer ${
                lang === 'ar'
                  ? 'bg-white text-[#00337C] shadow-xs'
                  : 'text-[#5A6B82] hover:text-[#0B172A]'
              }`}
            >
              العربية
            </button>
            <span className="text-[#CBD5E1] select-none px-0.5" aria-hidden="true">
              |
            </span>
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              aria-pressed={lang === 'en'}
              className={`rounded-md px-2.5 py-1.5 transition-colors whitespace-nowrap cursor-pointer ${
                lang === 'en'
                  ? 'bg-white text-[#00337C] shadow-xs'
                  : 'text-[#5A6B82] hover:text-[#0B172A]'
              }`}
            >
              English
            </button>
          </div>

          <span className="hidden md:inline-flex shrink-0">
            <BuyButton label={t.nav.buyNow} lang={lang} variant="compact" />
          </span>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? t.nav.closeMenuLabel : t.nav.menuLabel}
            className="inline-flex lg:hidden h-9 w-9 items-center justify-center rounded-lg border border-[#DCE4EE] text-[#0B172A] hover:bg-[#F4F7FA] shrink-0"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden border-t border-[#DCE4EE] bg-white px-4 py-4 shadow-md"
        >
          <nav className="flex flex-col gap-1" aria-label={lang === 'ar' ? 'قائمة الهاتف' : 'Mobile navigation'}>
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleLinkClick}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#0B172A] hover:bg-[#F4F7FA] transition-colors"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-3 mt-2 border-t border-[#DCE4EE]">
              <BuyButton label={t.nav.buyNow} lang={lang} variant="primary" className="w-full" />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
