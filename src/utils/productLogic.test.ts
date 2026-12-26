import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildProductJsonLd,
  calculatePricing,
  compareAspectRatiosAtSameWidth,
  formatCurrency,
  getLanguagePath,
  resolveLanguageFromLocation,
} from './productLogic';
import { PRODUCT_CONFIG } from '../config/product';
import { TRANSLATIONS } from '../data/translations';

test('calculatePricing computes exact savings from centralized config', () => {
  const result = calculatePricing(PRODUCT_CONFIG.pricing);
  assert.equal(result.currentPrice, 85000);
  assert.equal(result.previousPrice, 117000);
  assert.equal(result.savingsAmount, 32000);
  assert.equal(result.savingsPercent, 27);
  assert.equal(result.hasDiscount, true);
});

test('calculatePricing handles zero discount gracefully', () => {
  const result = calculatePricing({ currentPrice: 90000, previousPrice: 90000, currencyCode: 'EGP' });
  assert.equal(result.savingsAmount, 0);
  assert.equal(result.savingsPercent, 0);
  assert.equal(result.hasDiscount, false);
});

test('formatCurrency localizes Arabic and English currency presentation', () => {
  assert.equal(formatCurrency(85000, 'ar'), '85,000 ج.م');
  assert.equal(formatCurrency(85000, 'en'), '85,000 EGP');
});

test('resolveLanguageFromLocation defaults to Arabic and respects URL path, query, and storage', () => {
  assert.equal(resolveLanguageFromLocation('/', '', null), 'ar');
  assert.equal(resolveLanguageFromLocation('/en', '', null), 'en');
  assert.equal(resolveLanguageFromLocation('/ar', '', 'en'), 'ar');
  assert.equal(resolveLanguageFromLocation('/', '?lang=en', null), 'en');
  assert.equal(resolveLanguageFromLocation('/', '', 'en'), 'en');
  assert.equal(getLanguagePath('ar'), '/ar');
  assert.equal(getLanguagePath('en'), '/en');
});

test('compareAspectRatiosAtSameWidth gives exact +11.1% vertical gain', () => {
  const ratio = compareAspectRatiosAtSameWidth();
  assert.equal(ratio.extraVerticalPercent, 11.1);
});

test('buildProductJsonLd uses verified pricing and omits unconfirmed availability/warranty/ratings', () => {
  const schema = buildProductJsonLd({
    lang: 'en',
    name: TRANSLATIONS.en.meta.productNameForSchema,
    description: TRANSLATIONS.en.meta.description,
    origin: 'https://example.com',
  });
  assert.equal(schema.offers.price, '85000');
  assert.equal(schema.offers.priceCurrency, 'EGP');
  assert.equal(schema.offers.url, 'https://meibranch.myeasyorders.com/products/Dell-16-DB16250');
  assert.equal('availability' in schema.offers, false);
  assert.equal('aggregateRating' in schema, false);
  assert.equal('warranty' in schema, false);
});

test('Arabic and English translations maintain complete structural parity', () => {
  assert.equal(TRANSLATIONS.ar.overview.cards.length, TRANSLATIONS.en.overview.cards.length);
  assert.equal(TRANSLATIONS.ar.faq.items.length, 12);
  assert.equal(TRANSLATIONS.en.faq.items.length, 12);
  assert.equal(TRANSLATIONS.ar.specsDatabase.categories.length, TRANSLATIONS.en.specsDatabase.categories.length);
  assert.equal(TRANSLATIONS.ar.audience.profiles.length, 8);
  assert.equal(TRANSLATIONS.en.audience.profiles.length, 8);
  assert.equal(TRANSLATIONS.ar.useCases.cards.length, 6);
  assert.equal(TRANSLATIONS.en.useCases.cards.length, 6);
});

test('port hotspots stay mapped strictly to authentic left and right side photos', () => {
  const left = PRODUCT_CONFIG.portHotspots.filter((p) => p.side === 'left').map((p) => p.labelKey);
  const right = PRODUCT_CONFIG.portHotspots.filter((p) => p.side === 'right').map((p) => p.labelKey);
  assert.deepEqual(left, ['hdmi21', 'usbcGen2', 'tb4']);
  assert.deepEqual(right, ['usbaGen1', 'audioJack']);
});
