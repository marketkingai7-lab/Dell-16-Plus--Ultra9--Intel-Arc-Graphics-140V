export type Language = 'ar' | 'en';

export interface ProductPricingConfig {
  currentPrice: number;
  previousPrice: number;
  currencyCode: 'EGP';
}

export interface ProductImageAsset {
  id: 'front' | 'leftSide' | 'rightSide' | 'lid' | 'keyboard' | 'badges';
  src: string;
  aspectClass?: string;
  objectPosition?: string;
}

export interface PortHotspot {
  id: string;
  side: 'left' | 'right';
  xPercent: number;
  yPercent: number;
  labelKey: 'hdmi21' | 'usbcGen2' | 'tb4' | 'audioJack' | 'usbaGen1';
  indexNumber: number;
}

/**
 * SINGLE CENTRAL EDITABLE CONFIGURATION
 * Update prices, product code, or the official purchase URL here
 * and every section, mobile bar, footer, and JSON-LD tag updates automatically.
 */
export const PRODUCT_CONFIG = {
  brand: 'MEI Branch',
  manufacturer: 'Dell',
  model: 'Dell 16 Plus DB16250',
  shortModel: 'Dell 16 Plus',
  productCode: 'B250',
  colorName: 'Ice Blue',
  purchaseUrl: 'https://meibranch.myeasyorders.com/products/Dell-16-DB16250',
  pricing: {
    currentPrice: 85000,
    previousPrice: 117000,
    currencyCode: 'EGP',
  } satisfies ProductPricingConfig,
  palette: {
    navy: '#00337C',
    blue: '#0068B7',
    red: '#C8102E',
    iceBlue: '#9AB4C8',
  },
  logoSrc: '/assets/aistudio/830393180_122261896208310230_709761960010821563_n_f7e9de8f.jpg',
  images: {
    front: {
      id: 'front',
      src: '/assets/aistudio/1796123543696784843_df40f221.jpg',
      objectPosition: 'center center',
    },
    leftSide: {
      id: 'leftSide',
      src: '/assets/aistudio/1796123543861932045_54e3c51f.jpg',
      objectPosition: 'center center',
    },
    rightSide: {
      id: 'rightSide',
      src: '/assets/aistudio/1796123544396072014_10d2d791.jpg',
      objectPosition: 'center center',
    },
    lid: {
      id: 'lid',
      src: '/assets/aistudio/1796123544325864792_6616d050.jpg',
      objectPosition: 'center center',
    },
    keyboard: {
      id: 'keyboard',
      src: '/assets/aistudio/1796123544429052804_c05d513f.jpg',
      objectPosition: 'center center',
    },
    badges: {
      id: 'badges',
      src: '/assets/aistudio/1796123544447970536_0cacdae9.jpg',
      objectPosition: 'center center',
    },
  } satisfies Record<ProductImageAsset['id'], ProductImageAsset>,
  // Accurate port positions verified directly against the uploaded side photographs
  // Photo 54e3c51f shows the LEFT side (screen hinge on left, front lip on right): HDMI, USB-C, Thunderbolt 4
  // Photo 10d2d791 shows the RIGHT side (front lip on left, screen hinge on right): USB-A, Universal Audio Jack
  portHotspots: [
    {
      id: 'port-hdmi',
      side: 'left',
      xPercent: 20.5,
      yPercent: 56.5,
      labelKey: 'hdmi21',
      indexNumber: 1,
    },
    {
      id: 'port-usbc-gen2',
      side: 'left',
      xPercent: 27.6,
      yPercent: 58.8,
      labelKey: 'usbcGen2',
      indexNumber: 2,
    },
    {
      id: 'port-tb4',
      side: 'left',
      xPercent: 34.0,
      yPercent: 61.0,
      labelKey: 'tb4',
      indexNumber: 3,
    },
    {
      id: 'port-usba',
      side: 'right',
      xPercent: 76.2,
      yPercent: 64.8,
      labelKey: 'usbaGen1',
      indexNumber: 1,
    },
    {
      id: 'port-audio',
      side: 'right',
      xPercent: 81.8,
      yPercent: 62.6,
      labelKey: 'audioJack',
      indexNumber: 2,
    },
  ] satisfies PortHotspot[],
} as const;

export const GALLERY_ORDER: ProductImageAsset['id'][] = [
  'front',
  'leftSide',
  'rightSide',
  'lid',
  'keyboard',
  'badges',
];
