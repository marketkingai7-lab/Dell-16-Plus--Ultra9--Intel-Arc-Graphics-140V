import { useEffect, useState } from 'react';
import { PRODUCT_CONFIG, type Language } from './config/product';
import { TRANSLATIONS } from './data/translations';
import {
  buildProductJsonLd,
  getLanguagePath,
  resolveLanguageFromLocation,
} from './utils/productLogic';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { StatsShowcase } from './components/StatsShowcase';
import { OverviewSection } from './components/OverviewSection';
import { ProcessorAndAISection } from './components/ProcessorAndAISection';
import { GraphicsAndXeSSSection } from './components/GraphicsAndXeSSSection';
import { MemoryStorageDisplaySection } from './components/MemoryStorageDisplaySection';
import { ExperienceSection } from './components/ExperienceSection';
import { ConnectivitySection } from './components/ConnectivitySection';
import { UseCasesAndAudience } from './components/UseCasesAndAudience';
import { SpecsDatabase } from './components/SpecsDatabase';
import { FaqSection } from './components/FaqSection';
import { FinalCtaAndFooter } from './components/FinalCtaAndFooter';
import { MobileStickyBar } from './components/MobileStickyBar';

const LANG_STORAGE_KEY = 'mei_db16250_lang';

function setMetaTag(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setLinkTag(rel: string, href: string, hreflang?: string) {
  const selector = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`;
  let el = document.querySelector(selector);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    if (hreflang) el.setAttribute('hreflang', hreflang);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    if (typeof window === 'undefined') return 'ar';
    let stored: string | null = null;
    try {
      stored = window.localStorage.getItem(LANG_STORAGE_KEY);
    } catch {
      stored = null;
    }
    return resolveLanguageFromLocation(
      window.location.pathname,
      window.location.search,
      stored,
    );
  });

  const t = TRANSLATIONS[lang];

  const handleChangeLang = (nextLang: Language) => {
    if (nextLang === lang) return;
    setLang(nextLang);
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, nextLang);
    } catch {
      // Ignore storage errors in restricted environments
    }
    const targetPath = getLanguagePath(nextLang);
    const hash = window.location.hash || '';
    if (window.location.pathname !== targetPath) {
      window.history.pushState({ lang: nextLang }, '', `${targetPath}${hash}`);
    }
  };

  // Sync browser back/forward navigation between /ar and /en
  useEffect(() => {
    const onPopState = () => {
      const next = resolveLanguageFromLocation(
        window.location.pathname,
        window.location.search,
        null,
      );
      setLang(next);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Synchronize HTML lang/dir, SEO tags, hreflang, canonical, and verified Product JSON-LD
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = t.meta.title;

    const origin = window.location.origin;
    const canonicalUrl = `${origin}${getLanguagePath(lang)}`;
    const ogImageUrl = `${origin}${PRODUCT_CONFIG.images.front.src}`;

    setMetaTag('name', 'description', t.meta.description);
    setMetaTag('property', 'og:title', t.meta.title);
    setMetaTag('property', 'og:description', t.meta.description);
    setMetaTag('property', 'og:locale', t.meta.ogLocale);
    setMetaTag('property', 'og:url', canonicalUrl);
    setMetaTag('property', 'og:image', ogImageUrl);
    setMetaTag('name', 'twitter:title', t.meta.title);
    setMetaTag('name', 'twitter:description', t.meta.description);
    setMetaTag('name', 'twitter:image', ogImageUrl);

    setLinkTag('canonical', canonicalUrl);
    setLinkTag('alternate', `${origin}/ar`, 'ar');
    setLinkTag('alternate', `${origin}/en`, 'en');
    setLinkTag('alternate', `${origin}/ar`, 'x-default');

    const schemaId = 'product-json-ld';
    let scriptEl = document.getElementById(schemaId) as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = schemaId;
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = JSON.stringify(
      buildProductJsonLd({
        lang,
        name: t.meta.productNameForSchema,
        description: t.meta.description,
        origin,
      }),
    );
  }, [lang, t]);

  return (
    <div className="min-h-screen bg-white text-[#0B172A]">
      <Navbar lang={lang} t={t} onChangeLang={handleChangeLang} />

      <main id="main-content">
        <HeroSection lang={lang} t={t} />
        <StatsShowcase t={t} />
        <OverviewSection lang={lang} t={t} />
        <ProcessorAndAISection lang={lang} t={t} />
        <GraphicsAndXeSSSection lang={lang} t={t} />
        <MemoryStorageDisplaySection t={t} />
        <ExperienceSection t={t} />
        <ConnectivitySection t={t} />
        <UseCasesAndAudience t={t} />
        <SpecsDatabase lang={lang} t={t} />
        <FaqSection t={t} />
      </main>

      <FinalCtaAndFooter lang={lang} t={t} onChangeLang={handleChangeLang} />
      <MobileStickyBar lang={lang} t={t} />
    </div>
  );
}
