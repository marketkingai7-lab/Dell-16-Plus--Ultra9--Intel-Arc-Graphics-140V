import { PRODUCT_CONFIG, type Language, type ProductPricingConfig } from '../config/product';

export interface DerivedPricing {
  currentPrice: number;
  previousPrice: number;
  savingsAmount: number;
  savingsPercent: number;
  hasDiscount: boolean;
}

export function calculatePricing(pricing: ProductPricingConfig): DerivedPricing {
  const currentPrice = Math.max(0, pricing.currentPrice);
  const previousPrice = Math.max(0, pricing.previousPrice);
  const savingsAmount = previousPrice > currentPrice ? previousPrice - currentPrice : 0;
  const savingsPercent =
    previousPrice > 0 && savingsAmount > 0
      ? Math.round((savingsAmount / previousPrice) * 100)
      : 0;

  return {
    currentPrice,
    previousPrice,
    savingsAmount,
    savingsPercent,
    hasDiscount: savingsAmount > 0,
  };
}

export function formatCurrency(amount: number, lang: Language): string {
  const formattedNumber = new Intl.NumberFormat(lang === 'ar' ? 'en-US' : 'en-US', {
    maximumFractionDigits: 0,
  }).format(amount);
  return lang === 'ar' ? `${formattedNumber} ج.م` : `${formattedNumber} EGP`;
}

export function resolveLanguageFromLocation(
  pathname: string,
  search: string,
  storedLang: string | null,
): Language {
  const normalizedPath = pathname.toLowerCase();
  if (normalizedPath === '/en' || normalizedPath.startsWith('/en/')) {
    return 'en';
  }
  if (normalizedPath === '/ar' || normalizedPath.startsWith('/ar/')) {
    return 'ar';
  }

  const params = new URLSearchParams(search);
  const queryLang = params.get('lang')?.toLowerCase();
  if (queryLang === 'en' || queryLang === 'ar') {
    return queryLang;
  }

  if (storedLang === 'en' || storedLang === 'ar') {
    return storedLang;
  }

  return 'ar';
}

export function getLanguagePath(lang: Language): string {
  return lang === 'en' ? '/en' : '/ar';
}

/**
 * Pure geometry ratio comparison between 16:10 and 16:9 at identical screen width.
 * Never invents physical diagonal dimensions.
 */
export function compareAspectRatiosAtSameWidth(): {
  ratio16x10HeightRelativeTo16x9: number;
  extraVerticalPercent: number;
} {
  const h16x9 = 9 / 16;
  const h16x10 = 10 / 16;
  const ratio = h16x10 / h16x9;
  return {
    ratio16x10HeightRelativeTo16x9: Number(ratio.toFixed(4)),
    extraVerticalPercent: Number(((ratio - 1) * 100).toFixed(1)),
  };
}

export interface ProductJsonLdInput {
  lang: Language;
  name: string;
  description: string;
  origin: string;
}

/**
 * Generates Schema.org Product structured data strictly from verified pricing
 * and specs. Deliberately omits unconfirmed inventory availability, ratings,
 * reviews, OS licenses, or warranty terms.
 */
export function buildProductJsonLd({ lang, name, description, origin }: ProductJsonLdInput) {
  const pricing = calculatePricing(PRODUCT_CONFIG.pricing);
  const cleanOrigin = origin.replace(/\/+$/, '');
  const canonicalUrl = `${cleanOrigin}${getLanguagePath(lang)}`;

  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name,
    sku: PRODUCT_CONFIG.productCode,
    mpn: 'DB16250',
    color: PRODUCT_CONFIG.colorName,
    brand: {
      '@type': 'Brand',
      name: PRODUCT_CONFIG.manufacturer,
    },
    description,
    image: [
      `${cleanOrigin}${PRODUCT_CONFIG.images.front.src}`,
      `${cleanOrigin}${PRODUCT_CONFIG.images.leftSide.src}`,
      `${cleanOrigin}${PRODUCT_CONFIG.images.rightSide.src}`,
      `${cleanOrigin}${PRODUCT_CONFIG.images.lid.src}`,
      `${cleanOrigin}${PRODUCT_CONFIG.images.keyboard.src}`,
      `${cleanOrigin}${PRODUCT_CONFIG.images.badges.src}`,
    ],
    url: canonicalUrl,
    additionalProperty: [
      { '@type': 'PropertyValue', name: 'Processor', value: 'Intel Core Ultra 9 288V' },
      { '@type': 'PropertyValue', name: 'Graphics', value: 'Intel Arc Graphics 140V' },
      { '@type': 'PropertyValue', name: 'NPU AI Performance', value: 'Up to 48 TOPS' },
      { '@type': 'PropertyValue', name: 'Platform AI Performance', value: 'Up to 120 TOPS' },
      { '@type': 'PropertyValue', name: 'Memory', value: '32GB LPDDR5X 8533MT/s (Onboard)' },
      { '@type': 'PropertyValue', name: 'Storage', value: '1TB PCIe Gen 4 NVMe SSD' },
      { '@type': 'PropertyValue', name: 'Display', value: '16-inch FHD+ (1920x1200) 16:10 Touchscreen, 45% NTSC' },
      { '@type': 'PropertyValue', name: 'Battery', value: '4-cell integrated 64Wh' },
    ],
    offers: {
      '@type': 'Offer',
      url: PRODUCT_CONFIG.purchaseUrl,
      price: String(pricing.currentPrice),
      priceCurrency: PRODUCT_CONFIG.pricing.currencyCode,
      seller: {
        '@type': 'Organization',
        name: PRODUCT_CONFIG.brand,
      },
    },
  };
}
