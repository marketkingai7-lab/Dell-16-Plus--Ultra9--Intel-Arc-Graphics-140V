import type { Language, ProductImageAsset } from '../config/product';

export interface OverviewCardItem {
  id: string;
  icon:
    | 'cpu'
    | 'sparkles'
    | 'layers'
    | 'gamepad'
    | 'film'
    | 'gauge'
    | 'maximize'
    | 'feather'
    | 'cable'
    | 'shield';
  title: string;
  description: string;
}

export interface AudienceProfile {
  id:
    | 'business'
    | 'programmers'
    | 'developers'
    | 'marketers'
    | 'students'
    | 'creators'
    | 'ai'
    | 'everyday';
  label: string;
  summary: string;
  strengths: string[];
  note?: string;
}

export interface SpecRow {
  label: string;
  value: string;
}

export interface SpecCategory {
  id: string;
  title: string;
  subtitle?: string;
  isOptional?: boolean;
  rows: SpecRow[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface PortDetail {
  label: string;
  spec: string;
  uses: string;
}

export interface TranslationContent {
  meta: {
    title: string;
    description: string;
    ogLocale: string;
    productNameForSchema: string;
  };
  nav: {
    overview: string;
    performance: string;
    aiGraphics: string;
    displayPorts: string;
    specs: string;
    faq: string;
    buyNow: string;
    menuLabel: string;
    closeMenuLabel: string;
    langSwitcherAria: string;
    skipToContent: string;
  };
  common: {
    currentPriceLabel: string;
    previousPriceLabel: string;
    savingsLabel: string;
    productCodeLabel: string;
    buyNow: string;
    orderNow: string;
    exploreFeatures: string;
    officialStoreNotice: string;
    configDependentLabel: string;
    onboardNoticeShort: string;
  };
  hero: {
    kicker: string;
    headline: string;
    subtitle: string;
    highlights: { label: string; value: string }[];
    galleryCaption: string;
    galleryAria: string;
    imageAlts: Record<ProductImageAsset['id'], string>;
    imageLabels: Record<ProductImageAsset['id'], string>;
  };
  stats: {
    heading: string;
    subheading: string;
    disclaimer: string;
    items: { label: string; value: string; unit: string; target?: number; decimals?: number; prefix?: string }[];
  };
  overview: {
    kicker: string;
    headline: string;
    subtitle: string;
    cards: OverviewCardItem[];
    ctaTitle: string;
    ctaSubtitle: string;
  };
  processor: {
    kicker: string;
    headline: string;
    subtitle: string;
    diagramTitle: string;
    diagramSubtitle: string;
    pCoreTitle: string;
    pCoreDesc: string;
    pCoreCount: string;
    eCoreTitle: string;
    eCoreDesc: string;
    eCoreCount: string;
    benefitsTitle: string;
    benefits: string[];
    specs: SpecRow[];
    noFabricatedNote: string;
  };
  aiBoost: {
    kicker: string;
    headline: string;
    subtitle: string;
    pillars: {
      id: 'cpu' | 'gpu' | 'npu';
      tag: string;
      title: string;
      description: string;
      metricLabel: string;
      metricValue: string;
    }[];
    metricsTitle: string;
    metrics: { value: string; label: string; detail: string }[];
    frameworksTitle: string;
    frameworks: string[];
    practicalTitle: string;
    practicalItems: string[];
    importantNoteTitle: string;
    importantNotes: string[];
  };
  arcGraphics: {
    kicker: string;
    headline: string;
    subtitle: string;
    integratedNotice: string;
    platformTitle: string;
    platformCaption: string;
    specs: SpecRow[];
    limitationsNote: string;
  };
  xess: {
    kicker: string;
    headline: string;
    subtitle: string;
    infoLabel: string;
    cards: { id: string; code: string; title: string; description: string; points: string[] }[];
    xess2Title: string;
    xess2Desc: string;
    xess2Formula: string[];
    compatibilityTitle: string;
    compatibilityRules: string[];
  };
  mediaEngine: {
    kicker: string;
    headline: string;
    subtitle: string;
    tableHeaders: { codec: string; decode: string; encode: string; note: string };
    codecs: { codec: string; decode: string; encode: string; note: string }[];
    benefitsTitle: string;
    benefits: string[];
    caveat: string;
  };
  memoryStorage: {
    memoryKicker: string;
    memoryHeadline: string;
    memorySpecs: SpecRow[];
    memoryBenefitsTitle: string;
    memoryBenefits: string[];
    memoryDisclosureTitle: string;
    memoryDisclosureBody: string;
    storageKicker: string;
    storageHeadline: string;
    storageSpecs: SpecRow[];
    storageBenefits: string[];
    storageNote: string;
  };
  display: {
    kicker: string;
    headline: string;
    subtitle: string;
    specs: SpecRow[];
    compareTitle: string;
    compareSubtitle: string;
    ratio16x9Label: string;
    ratio16x10Label: string;
    extraVerticalLabel: string;
    touchNote: string;
    colorDisclosureTitle: string;
    colorDisclosureBody: string;
  };
  audioCamera: {
    kicker: string;
    headline: string;
    subtitle: string;
    statusBannerTitle: string;
    statusBannerBody: string;
    items: { label: string; value: string; description: string }[];
    usesTitle: string;
    uses: string[];
  };
  keyboardSecurity: {
    kicker: string;
    headline: string;
    subtitle: string;
    features: { title: string; description: string; status: string }[];
    photoNote: string;
    disclaimer: string;
  };
  designBattery: {
    designKicker: string;
    designHeadline: string;
    designSubtitle: string;
    materialsTitle: string;
    aluminumPart: string;
    plasticPart: string;
    touchpadPart: string;
    dimensions: SpecRow[];
    batteryKicker: string;
    batteryHeadline: string;
    batterySpecs: SpecRow[];
    batteryNote: string;
  };
  connectivity: {
    kicker: string;
    headline: string;
    subtitle: string;
    leftTab: string;
    rightTab: string;
    photoVerifiedNotice: string;
    leftPhotoNote: string;
    rightPhotoNote: string;
    ports: Record<'hdmi21' | 'usbcGen2' | 'tb4' | 'audioJack' | 'usbaGen1', PortDetail>;
    wirelessTitle: string;
    wirelessItems: SpecRow[];
    practicalUsesTitle: string;
    practicalUses: string[];
    wirelessCaveat: string;
  };
  useCases: {
    kicker: string;
    headline: string;
    subtitle: string;
    cards: { id: string; title: string; description: string; note?: string }[];
  };
  audience: {
    kicker: string;
    headline: string;
    subtitle: string;
    selectorAria: string;
    profiles: AudienceProfile[];
    strengthsHeading: string;
  };
  specsDatabase: {
    kicker: string;
    headline: string;
    subtitle: string;
    expandAll: string;
    collapseAll: string;
    categories: SpecCategory[];
  };
  faq: {
    kicker: string;
    headline: string;
    subtitle: string;
    items: FaqItem[];
  };
  finalCta: {
    kicker: string;
    headline: string;
    subtitle: string;
    highlights: string[];
    preOrderNote: string;
    ctaLabel: string;
  };
  footer: {
    about: string;
    navTitle: string;
    purchaseTitle: string;
    purchaseLinkLabel: string;
    languageLabel: string;
    disclaimer: string;
    copyright: string;
  };
  mobileBar: {
    buyLabel: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationContent> = {
  ar: {
    meta: {
      title: 'Dell 16 Plus DB16250 Ultra 9 | لابتوب من MEI Branch',
      description:
        'اكتشف لابتوب Dell 16 Plus بمعالج Intel Core Ultra 9 288V، ورسوميات Intel Arc 140V، وذاكرة 32GB LPDDR5X، وتخزين 1TB SSD، وشاشة لمس 16 بوصة.',
      ogLocale: 'ar_EG',
      productNameForSchema: 'Dell 16 Plus DB16250 - Intel Core Ultra 9 288V',
    },
    nav: {
      overview: 'نظرة عامة',
      performance: 'الأداء والذكاء',
      aiGraphics: 'الرسوميات وXeSS',
      displayPorts: 'الشاشة والمنافذ',
      specs: 'المواصفات',
      faq: 'الأسئلة الشائعة',
      buyNow: 'اشتري الآن',
      menuLabel: 'فتح القائمة',
      closeMenuLabel: 'إغلاق القائمة',
      langSwitcherAria: 'اختيار لغة الموقع',
      skipToContent: 'الانتقال إلى المحتوى الرئيسي',
    },
    common: {
      currentPriceLabel: 'السعر الحالي',
      previousPriceLabel: 'السعر السابق',
      savingsLabel: 'فرق السعر',
      productCodeLabel: 'كود المنتج',
      buyNow: 'اشتري الآن',
      orderNow: 'اطلب جهازك الآن',
      exploreFeatures: 'اكتشف كل المميزات',
      officialStoreNotice: 'الطلب يتم مباشرة عبر صفحة المنتج الرسمية لدى MEI Branch',
      configDependentLabel: 'حسب التجهيز الفعلي',
      onboardNoticeShort: 'ذاكرة 32GB مدمجة (غير قابلة للترقية)',
    },
    hero: {
      kicker: 'MEI Branch · كود المنتج B250 · لون Ice Blue',
      headline: 'قوة الجيل الجديد. ذكاء يتجاوز التوقعات.',
      subtitle:
        'Dell 16 Plus DB16250 يجمع بين قوة Intel Core Ultra 9 288V، ورسوميات Intel Arc 140V، وتسريع الذكاء الاصطناعي، وذاكرة 32GB فائقة السرعة، ليقدم تجربة متقدمة للعمل والإبداع والإنتاجية.',
      highlights: [
        { label: 'المعالج', value: 'Intel Core Ultra 9 288V' },
        { label: 'أقصى تردد', value: 'Up to 5.1GHz' },
        { label: 'أداء NPU', value: '48 TOPS' },
        { label: 'ذكاء المنصة', value: '120 Platform AI TOPS' },
        { label: 'الرسوميات', value: 'Intel Arc 140V' },
        { label: 'الذاكرة', value: '32GB LPDDR5X' },
        { label: 'التخزين', value: '1TB NVMe SSD' },
        { label: 'الشاشة', value: '16-inch Touchscreen' },
      ],
      galleryCaption: 'صور حقيقية للجهاز المعروض لدى MEI Branch دون تعديل في التصميم أو الألوان أو المنافذ',
      galleryAria: 'معرض صور لابتوب Dell 16 Plus DB16250',
      imageAlts: {
        front: 'الواجهة الأمامية الحقيقية للابتوب Dell 16 Plus DB16250 مفتوحًا مع شاشة 16 بوصة باللمس ولوحة مفاتيح كاملة',
        leftSide: 'الجانب الأيسر الحقيقي للابتوب Dell 16 Plus DB16250 يوضح منفذ HDMI 2.1 ومنفذي USB-C وThunderbolt 4',
        rightSide: 'الجانب الأيمن الحقيقي للابتوب Dell 16 Plus DB16250 يوضح منفذ USB Type-A ومنفذ الصوت 3.5mm',
        lid: 'الغطاء الخلفي الألومنيوم للابتوب Dell 16 Plus DB16250 بلون Ice Blue وشعار Dell',
        keyboard: 'لقطة قريبة حقيقية للوحة المفاتيح العربية/الإنجليزية ولوحة اللمس في Dell 16 Plus DB16250',
        badges: 'لقطة قريبة حقيقية للوحة الأرقام ومفتاح Copilot وزر التشغيل وملصقات Intel Core Ultra 9 وIntel Arc',
      },
      imageLabels: {
        front: 'الواجهة الأمامية',
        leftSide: 'الجانب الأيسر والمنافذ',
        rightSide: 'الجانب الأيمن والمنافذ',
        lid: 'الغطاء الخلفي Ice Blue',
        keyboard: 'لوحة المفاتيح واللمس',
        badges: 'لوحة الأرقام وملصقات Intel',
      },
    },
    stats: {
      heading: 'أرقام المنصة الأساسية في لمحة',
      subheading: 'المواصفات الرسمية المعتمدة لجهاز Dell 16 Plus DB16250 (كود B250)',
      disclaimer:
        'تنويه: كل رقم يمثل مواصفة فنية مستقلة بوحدتها الخاصة، ولا تُعد هذه القيم مقاييس متكافئة أو قابلة للمقارنة المباشرة ببعضها البعض.',
      items: [
        { label: 'أقصى تردد للمعالج', value: '5.1', unit: 'GHz', target: 5.1, decimals: 1 },
        { label: 'أداء وحدة NPU', value: '48', unit: 'TOPS', target: 48 },
        { label: 'إجمالي ذكاء المنصة', value: '120', unit: 'TOPS', target: 120 },
        { label: 'معالج الرسوميات', value: 'Arc 140V', unit: 'Xe2' },
        { label: 'ذكاء الرسوميات GPU AI', value: '67', unit: 'TOPS', target: 67 },
        { label: 'حجم الذاكرة العشوائية', value: '32', unit: 'GB', target: 32 },
        { label: 'سرعة الذاكرة', value: '8533', unit: 'MT/s', target: 8533 },
        { label: 'سعة التخزين', value: '1', unit: 'TB', target: 1 },
        { label: 'قياس الشاشة', value: '16', unit: 'بوصة', target: 16 },
        { label: 'سعة البطارية', value: '64', unit: 'Wh', target: 64 },
      ],
    },
    overview: {
      kicker: 'التجربة الكاملة',
      headline: 'منصة متوازنة تجمع بين القوة والكفاءة والعملية',
      subtitle:
        'عشر ركائز أساسية تجعل Dell 16 Plus DB16250 خيارًا عمليًا للأعمال والبرمجة والإبداع وتطبيقات الذكاء الاصطناعي المتوافقة.',
      cards: [
        {
          id: 'cpu',
          icon: 'cpu',
          title: 'معالجة Intel من الجيل الجديد',
          description: 'معالج Intel Core Ultra 9 288V بمعمارية Lunar Lake وتردد يصل إلى 5.1GHz لإنجاز المهام المتعددة بكفاءة.',
        },
        {
          id: 'ai',
          icon: 'sparkles',
          title: 'حوسبة مدعومة بالذكاء الاصطناعي',
          description: 'وحدة Intel AI Boost NPU مخصصة بقدرة تصل إلى 48 TOPS، وإجمالي أداء منصة يصل إلى 120 TOPS في التطبيقات المتوافقة.',
        },
        {
          id: 'arc',
          icon: 'layers',
          title: 'رسوميات Intel Arc Xe2',
          description: 'بطاقة رسوميات مدمجة Intel Arc 140V بعدد 8 أنوية Xe وقدرة AI تصل إلى 67 TOPS ودعم DirectX 12.2.',
        },
        {
          id: 'xess',
          icon: 'gamepad',
          title: 'تقنيات Intel XeSS للألعاب',
          description: 'تحسين جودة الصورة ومعدل الإطارات وزمن الاستجابة في الألعاب المتوافقة الداعمة لميزات XeSS.',
        },
        {
          id: 'media',
          icon: 'film',
          title: 'محرك وسائط متطور',
          description: 'تسريع عتادي لترميز وفك ترميز H.264 وH.265/HEVC وAV1، وفك ترميز H.266/VVC لتحرير وتشغيل الفيديو بكفاءة.',
        },
        {
          id: 'ram',
          icon: 'gauge',
          title: 'ذاكرة LPDDR5X فائقة السرعة',
          description: 'سعة 32GB مدمجة ثنائية القناة بسرعة تصل إلى 8533MT/s تمنحك استجابة عالية مع تعدد البرامج والمشاريع الكبيرة.',
        },
        {
          id: 'display',
          icon: 'maximize',
          title: 'مساحة عرض 16 بوصة باللمس',
          description: 'شاشة FHD+ بدقة 1920 × 1200 ونسبة عرض 16:10 ودعم اللمس وتقنية ComfortView لإنتاجية يومية أوضح.',
        },
        {
          id: 'design',
          icon: 'feather',
          title: 'تصميم أنيق سهل الحمل',
          description: 'لون Ice Blue بغطاء وقاعدة من الألومنيوم وسمك 16.99mm ووزن ابتدائي تقريبي 1.87kg مع بطارية 64Wh.',
        },
        {
          id: 'ports',
          icon: 'cable',
          title: 'اتصال حديث عالي السرعة',
          description: 'Thunderbolt 4 بسرعة حتى 40Gbps وUSB-C Gen 2 وHDMI 2.1 وUSB-A مع دعم Wi-Fi 7 حسب التجهيز.',
        },
        {
          id: 'security',
          icon: 'shield',
          title: 'مزايا إنتاجية وأمان عملية',
          description: 'لوحة مفاتيح كاملة بلوحة أرقام ومفتاح Copilot وإضاءة خلفية وبصمة مدمجة بزر التشغيل (حسب تأكيد التجهيز الفعلي).',
        },
      ],
      ctaTitle: 'جاهز للانتقال إلى الجيل الجديد من الحوسبة؟',
      ctaSubtitle: 'تصفح تفاصيل السعر الحالي وأكمل طلبك مباشرة عبر صفحة MEI Branch الرسمية.',
    },
    processor: {
      kicker: 'Intel Core Ultra Series 2',
      headline: 'قوة Intel Core Ultra 9 — أداء متطور لكل مهمة.',
      subtitle:
        'معمارية Lunar Lake المصنّعة بدقة TSMC N3B توزع الأحمال بذكاء عبر Intel Thread Director بين الأداء العالي والكفاءة في استهلاك الطاقة.',
      diagramTitle: 'هندسة الأنوية الهجينة: 8 أنوية · 8 خيوط معالجة',
      diagramSubtitle: 'توزيع متوازن للمهام اليومية والثقيلة',
      pCoreTitle: 'أنوية الأداء (Performance-cores)',
      pCoreDesc:
        'مصممة لإنجاز المهام الثقيلة والاستجابة السريعة مثل تجميع الأكواد، وتحرير الوسائط، ومعالجة الملفات الضخمة بتردد يصل إلى 5.1GHz.',
      pCoreCount: '4 P-Cores',
      eCoreTitle: 'أنوية الكفاءة منخفضة الطاقة (Low Power Efficient-cores)',
      eCoreDesc:
        'تتولى المهام الخلفية، والتصفح، والاجتماعات، والعمل اليومي بهدوء وكفاءة طاقة عالية بتردد يصل إلى 3.7GHz.',
      eCoreCount: '4 LPE-Cores',
      benefitsTitle: 'ماذا يعني هذا عمليًا لك؟',
      benefits: [
        'تعدد مهام كثيف دون تباطؤ بين عشرات علامات التبويب والبرامج المكتبية.',
        'بيئة مناسبة لتطوير البرمجيات وتشغيل أدوات البناء والمحاكاة.',
        'إنتاجية أعمال مستمرة في جداول البيانات والعروض التقديمية والاجتماعات.',
        'معالجة محتوى وملفات وسائط بكفاءة مدعومة بذاكرة 32GB سريعة.',
        'تنفيذ أحمال الذكاء الاصطناعي المتوافقة عبر CPU وGPU وNPU معًا.',
      ],
      specs: [
        { label: 'اسم المعالج', value: 'Intel Core Ultra 9 288V' },
        { label: 'العائلة والمعمارية', value: 'Intel Core Ultra Series 2 · Lunar Lake' },
        { label: 'الأنوية والخيوط', value: '8 CPU Cores / 8 Threads (4 P + 4 LPE)' },
        { label: 'أقصى تردد Turbo', value: '5.1GHz' },
        { label: 'أقصى تردد لأنوية الكفاءة', value: '3.7GHz' },
        { label: 'الذاكرة المخبئية', value: '12MB Intel Smart Cache' },
        { label: 'طاقة المعالج الأساسية', value: '30W Base Power' },
        { label: 'أقصى طاقة Turbo', value: '37W Max Turbo Power' },
        { label: 'دقة التصنيع', value: 'TSMC N3B' },
        { label: 'تقنيات Intel المدعومة', value: 'Turbo Boost Max 3.0 · Thread Director · Deep Learning Boost' },
      ],
      noFabricatedNote:
        'نلتزم بعرض المواصفات الرسمية للمعالج فقط دون أرقام اختبارات أداء (Benchmarks) غير موثقة أو مصطنعة.',
    },
    aiBoost: {
      kicker: 'Intel AI Boost',
      headline: 'الذكاء الاصطناعي لم يعد مجرد برنامج. أصبح جزءًا من قوة جهازك.',
      subtitle:
        'تجمع منصة Intel Core Ultra 9 288V بين ثلاثة محركات حوسبة تعمل بالتكامل لتشغيل تطبيقات الذكاء الاصطناعي المتوافقة بكفاءة أعلى.',
      pillars: [
        {
          id: 'cpu',
          tag: 'CPU',
          title: 'وحدة المعالجة المركزية',
          description: 'مثالية للمعالجة العامة ومهام الذكاء الاصطناعي التي تتطلب استجابة فورية ومرونة عالية.',
          metricLabel: 'أقصى تردد',
          metricValue: '5.1GHz',
        },
        {
          id: 'gpu',
          tag: 'GPU',
          title: 'وحدة الرسوميات Intel Arc 140V',
          description: 'مصممة للمهام المتوازية الثقيلة ومعالجة الصور والفيديو وأحمال الذكاء الاصطناعي الرسومية.',
          metricLabel: 'ذروة ذكاء GPU',
          metricValue: '67 TOPS',
        },
        {
          id: 'npu',
          tag: 'NPU',
          title: 'وحدة Intel AI Boost المخصصة',
          description: 'محرك مخصص لتسريع الذكاء الاصطناعي باستهلاك طاقة منخفض للمهام المستمرة مثل مؤثرات المكالمات.',
          metricLabel: 'أداء NPU المخصص',
          metricValue: '48 TOPS',
        },
      ],
      metricsTitle: 'الفرق الدقيق بين أرقام الـ TOPS',
      metrics: [
        {
          value: '48 TOPS',
          label: 'أداء Intel AI Boost NPU المخصص',
          detail: 'يمثل القدرة القصوى لوحدة المعالجة العصبية NPU وحدها للمهام منخفضة الطاقة.',
        },
        {
          value: '67 TOPS',
          label: 'ذروة أداء الذكاء الاصطناعي للرسوميات',
          detail: 'يمثل القدرة القصوى لوحدة Intel Arc 140V GPU المدمجة عبر محركات XMX.',
        },
        {
          value: '120 TOPS',
          label: 'إجمالي ذروة أداء الذكاء الاصطناعي للمنصة',
          detail: 'يمثل الأداء المجمع للمنصة كاملة (CPU + GPU + NPU) في أحمال العمل المتوافقة.',
        },
      ],
      frameworksTitle: 'أطر العمل والتكامل المدعومة',
      frameworks: ['OpenVINO', 'Windows ML', 'DirectML', 'ONNX Runtime', 'WebNN', 'Intel Deep Learning Boost'],
      practicalTitle: 'تطبيقات عملية متوافقة',
      practicalItems: [
        'التطبيقات الإنتاجية المدعومة بالذكاء الاصطناعي.',
        'مؤثرات الخلفية والعزل الذكي في مكالمات الفيديو عبر Windows Studio Effects.',
        'تحسينات الكاميرا والصوت المدعومة على مستوى النظام.',
        'تشغيل نماذج استدلال الذكاء الاصطناعي محليًا (Local Inference) في الأطر المتوافقة.',
        'تسريع سير العمل الإبداعي في البرامج الداعمة لتسريع Intel AI.',
      ],
      importantNoteTitle: 'ملاحظات مهمة حول التوافق',
      importantNotes: [
        'لا تعمل جميع تطبيقات الذكاء الاصطناعي محليًا بالكامل أو عبر وحدة NPU تلقائيًا؛ يعتمد ذلك على دعم كل تطبيق.',
        'ميزات Copilot+ PC تعتمد على نسخة Windows مدعومة وتحديثات النظام وتوفر الميزات إقليميًا.',
        'لا يُضمن تضمين ترخيص Windows إلا بعد التأكيد الرسمي من MEI Branch على التجهيز المبيع.',
      ],
    },
    arcGraphics: {
      kicker: 'Intel Xe2 Architecture',
      headline: 'Intel Arc 140V — رسوميات Xe2 بقدرات متقدمة.',
      subtitle:
        'رسوميات مدمجة من الجيل التالي مبنية على معمارية Xe2 لتقديم توازن قوي بين الأداء الرسومي، وتسريع الذكاء الاصطناعي، ومعالجة الفيديو.',
      integratedNotice:
        'تنويه شفاف: Intel Arc 140V هي وحدة رسوميات مدمجة (Integrated GPU) ضمن منصة المعالج، وليست كارت شاشة منفصلًا (Discrete) من NVIDIA أو AMD.',
      platformTitle: 'بنية المنصة المتكاملة: CPU + GPU + NPU',
      platformCaption: 'ذاكرة 32GB LPDDR5X مشتركة عالية السرعة تغذي المحركات الثلاثة بكفاءة مباشرة على نفس المنصة.',
      specs: [
        { label: 'اسم الرسوميات', value: 'Intel Arc Graphics 140V (Integrated)' },
        { label: 'المعمارية', value: 'Intel Xe2 Graphics Architecture' },
        { label: 'عدد الأنوية', value: '8 Xe-cores' },
        { label: 'التردد الأساسي / الأقصى', value: '400MHz Base · Up to 2.05GHz Max' },
        { label: 'ذروة أداء AI للرسوميات', value: 'Up to 67 GPU TOPS (XMX)' },
        { label: 'دعم تتبع الأشعة', value: 'Ray Tracing Hardware (في التطبيقات المتوافقة)' },
        { label: 'واجهات البرمجة', value: 'DirectX 12.2 · OpenGL 4.6 · OpenCL 3.0' },
        { label: 'الوسائط', value: 'Hardware-Accelerated Media Engine' },
      ],
      limitationsNote:
        'تُعد مناسبة للأعمال اليومية والتصميم الخفيف والمتوسط والألعاب المتوافقة بإعدادات مناسبة، لكنها ليست بديلًا لأجهزة الرندر ثلاثي الأبعاد الثقيل أو لابتوبات الألعاب ذات الكروت المنفصلة العليا.',
    },
    xess: {
      kicker: 'Intel XeSS Ecosystem',
      headline: 'Intel XeSS — ذكاء اصطناعي يجعل الألعاب أكثر سلاسة.',
      subtitle:
        'مجموعة تقنيات برمجية مدعومة بالذكاء الاصطناعي ضمن منظومة رسوميات Intel Arc لتحسين تجربة اللعب في العناوين الداعمة.',
      infoLabel: 'اكتشف الألعاب المتوافقة مع Intel XeSS',
      cards: [
        {
          id: 'sr',
          code: 'XeSS-SR',
          title: 'XeSS Super Resolution',
          description:
            'تقنية ترقية دقة الصورة بالذكاء الاصطناعي؛ تعيد بناء صورة بدقة أعلى انطلاقًا من دقة رندر أقل.',
          points: [
            'تحسين وضوح وتفاصيل الصورة.',
            'فرص أفضل لرفع معدل الإطارات في الألعاب الداعمة.',
            'استغلال أكثر كفاءة لموارد وحدة الرسوميات.',
          ],
        },
        {
          id: 'fg',
          code: 'XeSS-FG',
          title: 'XeSS Frame Generation',
          description:
            'توليد إطارات إضافية بالذكاء الاصطناعي بين الإطارات الفعلية لتعزيز سلاسة الحركة في الألعاب المتوافقة.',
          points: [
            'سلاسة بصرية أعلى في المشاهد السريعة.',
            'تعتمد على دعم اللعبة ومتطلبات العتاد.',
            'تتأثر توفرها بنسخة التعريفات وتطبيق المطور.',
          ],
        },
        {
          id: 'xell',
          code: 'XeLL',
          title: 'Xe Low Latency',
          description:
            'تقنية مصممة لتقليل زمن الاستجابة (Latency) وتحسين تفاعل التحكم في الألعاب المتوافقة.',
          points: [
            'استجابة أدق لإدخال المستخدم.',
            'تحسين التزامن بين المعالج والرسوميات.',
            'متاحة في العناوين التي تدعم التقنية فقط.',
          ],
        },
      ],
      xess2Title: 'منظومة XeSS 2 المتكاملة',
      xess2Desc: 'تجمع XeSS 2 التقنيات الثلاث معًا لتوفير تجربة لعب محسّنة في الألعاب التي تدعمها:',
      xess2Formula: ['XeSS Super Resolution', 'XeSS Frame Generation', 'Xe Low Latency'],
      compatibilityTitle: 'شروط وضوابط التوافق',
      compatibilityRules: [
        'XeSS هي تقنية برمجية وليست بطاقة رسوميات فعلية منفصلة.',
        'لا تدعم جميع الألعاب تقنيات XeSS؛ يجب أن تدعم اللعبة الميزة المطلوبة رسميًا.',
        'قد يؤثر إصدار تعريفات الرسوميات وتنفيذ اللعبة على توفر الميزات.',
        'لا نعد بنسب زيادة محددة في عدد الإطارات (FPS) ولا ندّعي دعم جميع ميزات XeSS 3 على Intel Arc 140V.',
      ],
    },
    mediaEngine: {
      kicker: 'Intel Media Engine',
      headline: 'معالجة فيديو أكثر كفاءة مع Intel Media Engine.',
      subtitle:
        'تسريع عتادي متكامل عبر Intel Quick Sync Video لصناع المحتوى ومحرري الفيديو ومنصات البث المتوافقة.',
      tableHeaders: {
        codec: 'الصيغة (Codec)',
        decode: 'فك الترميز (Decode)',
        encode: 'الترميز (Encode)',
        note: 'الاستخدام العملي',
      },
      codecs: [
        {
          codec: 'H.264 / AVC',
          decode: 'دعم عتادي',
          encode: 'دعم عتادي',
          note: 'توافق واسع في التسجيل والمونتاج والبث المباشر.',
        },
        {
          codec: 'H.265 / HEVC',
          decode: 'دعم عتادي',
          encode: 'دعم عتادي',
          note: 'تحرير وتصدير مقاطع عالية الدقة بكفاءة ضغط ممتازة.',
        },
        {
          codec: 'AV1',
          decode: 'دعم عتادي',
          encode: 'دعم عتادي',
          note: 'معيار حديث للفيديو عالي الجودة بحجم ملفات أصغر.',
        },
        {
          codec: 'H.266 / VVC',
          decode: 'فك ترميز فقط',
          encode: 'غير مدعوم للترميز',
          note: 'تشغيل وفك ترميز المحتوى المتوافق فقط (Decode-only).',
        },
      ],
      benefitsTitle: 'فوائد مباشرة لسير عمل الفيديو',
      benefits: [
        'تحرير الفيديو وتسريع المعاينة في التطبيقات المتوافقة.',
        'ترميز وتحويل صيغ الوسائط بكفاءة أعلى مع Intel Quick Sync Video.',
        'دعم سير عمل البث وتشغيل الفيديو عالي الدقة.',
      ],
      caveat: 'قد يختلف الأداء الفعلي بين برنامج وآخر حسب دعم كل تطبيق لتسريع العتاد وطبيعة المشروع.',
    },
    memoryStorage: {
      memoryKicker: 'الذاكرة العشوائية',
      memoryHeadline: '32GB LPDDR5X — سرعة عالية ومساحة لتعدد المهام.',
      memorySpecs: [
        { label: 'السعة', value: '32GB' },
        { label: 'النوع', value: 'LPDDR5X Dual-Channel' },
        { label: 'السرعة القصوى', value: 'Up to 8533MT/s' },
        { label: 'التصميم', value: 'مدمجة على اللوحة (Onboard)' },
        { label: 'قابلية الترقية', value: 'غير قابلة للترقية من المستخدم' },
      ],
      memoryBenefitsTitle: 'مثالية للأعمال المتطلبة للذاكرة',
      memoryBenefits: [
        'البرمجة وتشغيل بيئات التطوير المتعددة.',
        'فتح العديد من البرامج وعلامات التبويب في وقت واحد.',
        'العمل على المشاريع الكبيرة وجداول البيانات الضخمة.',
        'تشغيل سير العمل المعزز بالذكاء الاصطناعي والإنتاجية الاحترافية.',
      ],
      memoryDisclosureTitle: 'إفصاح مهم قبل الشراء',
      memoryDisclosureBody:
        'الذاكرة بحجم 32GB LPDDR5X مدمجة على اللوحة الأم (Onboard) وغير قابلة للترقية مستقبلًا. تأكد من أن سعة 32GB تناسب احتياجاتك الحالية والمستقبلية قبل إتمام الشراء.',
      storageKicker: 'وحدة التخزين',
      storageHeadline: '1TB SSD — سرعة وصول ومساحة أكبر لمشروعاتك.',
      storageSpecs: [
        { label: 'السعة', value: '1TB' },
        { label: 'النوع والواجهة', value: 'NVMe SSD · PCIe Gen 4' },
      ],
      storageBenefits: [
        'إقلاع أسرع للنظام وتحميل سلس للبرامج.',
        'وصول فوري وسريع للملفات والمشروعات الكبيرة.',
        'مساحة رحبة لتخزين الوسائط والأعمال والمكتبات البرمجية.',
      ],
      storageNote: 'لا ندّعي سرعات قراءة/كتابة تسلسلية غير موثقة أو وجود منافذ تخزين إضافية.',
    },
    display: {
      kicker: '16-Inch Touchscreen',
      headline: 'شاشة 16 بوصة باللمس — مساحة أكبر وإنتاجية أعلى.',
      subtitle:
        'نسبة العرض 16:10 تمنحك مساحة رأسية أكبر لقراءة المستندات وكتابة الأكواد وتصفح الجداول مقارنة بشاشات 16:9 التقليدية.',
      specs: [
        { label: 'الحجم', value: '16-inch' },
        { label: 'الدقة', value: 'FHD+ (1920 × 1200)' },
        { label: 'نسبة العرض', value: '16:10' },
        { label: 'السطوع', value: '300 nits' },
        { label: 'معدل التحديث', value: '60Hz' },
        { label: 'التغطية اللونية', value: '45% NTSC' },
        { label: 'راحة العين', value: 'ComfortView' },
        { label: 'اللمس', value: 'Touch Support (شاشة تعمل باللمس)' },
      ],
      compareTitle: 'مقارنة نسبة المساحة: 16:10 مقابل 16:9',
      compareSubtitle: 'عند تساوي العرض، تمنحك شاشة 16:10 ارتفاعًا إضافيًا بنسبة +11.1% لعرض المزيد من المحتوى.',
      ratio16x9Label: '16:9 التقليدية',
      ratio16x10Label: '16:10 في Dell 16 Plus',
      extraVerticalLabel: '+11.1% مساحة رأسية إضافية',
      touchNote: 'دعم اللمس يسهّل التمرير والتنقل السريع والتفاعل المباشر مع العروض والمستندات.',
      colorDisclosureTitle: 'وضوح مواصفات الألوان',
      colorDisclosureBody:
        'تأتي هذه النسخة بلوحة FHD+ بنسبة ألوان 45% NTSC، لذا نوضح بدقة أنها ليست شاشة احترافية معايرة لدقة الألوان (وليست نسخة QHD+ أو OLED أو Mini-LED).',
    },
    audioCamera: {
      kicker: 'التجربة السمعية والبصرية',
      headline: 'صوت وصورة للاجتماعات والتواصل اليومي.',
      subtitle: 'تجهيزات الكاميرا والميكروفونات ومكبرات الصوت تخضع للمطابقة مع الوحدة الفعلية المتاحة لدى MEI Branch.',
      statusBannerTitle: 'ملاحظة تحقق من التجهيز الفعلي',
      statusBannerBody:
        'تُدرج المواصفات التالية ضمن خيارات فئة DB16250، ويجب التحقق من توافرها وتأكيدها على النسخة الفعلية المباعة قبل اعتبارها مضمونة.',
      items: [
        { label: 'الكاميرا', value: '1080p @ 30fps FHD Webcam', description: 'لاقتناص صورة واضحة في مكالمات الفيديو والتعلم عن بُعد.' },
        { label: 'الميكروفونات', value: 'Dual-array Microphones', description: 'التقاط أوضح للصوت أثناء الاجتماعات والمحادثات.' },
        { label: 'مكبرات الصوت', value: 'Dual Speakers (2.5W each)', description: 'صوت ستيريو عملي للوسائط والاجتماعات اليومية.' },
        { label: 'معالجة الصوت', value: 'Waves MaxxAudio Pro · Dolby Atmos Cores', description: 'تحسين وضوح الحوار والوسائط في الأنظمة الداعمة.' },
      ],
      usesTitle: 'مناسبة لـ:',
      uses: ['اجتماعات الفيديو والعمل الهجين', 'التعليم والدورات عبر الإنترنت', 'المحادثات الصوتية', 'الوسائط والترفيه اليومي'],
    },
    keyboardSecurity: {
      kicker: 'لوحة المفاتيح والأمان',
      headline: 'تفاصيل مصممة لراحة الكتابة وسرعة الإنجاز.',
      subtitle: 'صور مقربة حقيقية للوحة المفاتيح ومنطقة الراحة وملصقات Intel Core Ultra 9 وIntel Arc على الجهاز المعروض.',
      features: [
        {
          title: 'إضاءة خلفية (Backlit Keyboard)',
          description: 'كتابة مريحة في الإضاءة المنخفضة وساعات العمل المسائية.',
          status: 'حسب تأكيد التجهيز',
        },
        {
          title: 'لوحة أرقام كاملة (Numeric Keypad)',
          description: 'تظهر بوضوح في الصور الحقيقية لتسريع إدخال الأرقام والبيانات المالية.',
          status: 'ظاهرة في صور الجهاز',
        },
        {
          title: 'مفتاح Copilot مخصص',
          description: 'وصول سريع لمساعد الذكاء الاصطناعي عند دعم نسخة Windows لذلك.',
          status: 'ظاهر في صور الجهاز',
        },
        {
          title: 'قارئ بصمة مدمج بزر التشغيل',
          description: 'تسجيل دخول عملي وأكثر سلاسة مع إعداد Windows Hello المتوافق.',
          status: 'يُؤكد على الوحدة الفعلية',
        },
        {
          title: 'لوحة لمس دقيقة (Precision Touchpad)',
          description: 'مساحة واسعة وملمس سلس للتنقل اليومي والإيماءات المتعددة.',
          status: 'ظاهرة في صور الجهاز',
        },
        {
          title: 'تخطيط المفاتيح ومظهر Ice Blue',
          description: 'الصور المرفقة للجهاز المعروض توضح تخطيطًا ثنائي اللغة (عربي/إنجليزي)، ويُرجى التأكد من التخطيط للوحدة عند الطلب.',
          status: 'حسب الوحدة المتوفرة',
        },
      ],
      photoNote: 'الصور المعروضة هي تصوير حقيقي للوحدة المعروضة لدى MEI Branch.',
      disclaimer:
        'لا نؤكد توافر البصمة أو نوع الإضاءة الخلفية كضمان شامل لجميع الوحدات إلا بعد مطابقة كود التجهيز الفعلي لدى MEI Branch.',
    },
    designBattery: {
      designKicker: 'التصميم وجودة البناء',
      designHeadline: 'تصميم Ice Blue يجمع بين الأناقة والعملية.',
      designSubtitle: 'مظهر عصري متزن مع توزيع واضح للمواد بين الألومنيوم والخامات البلاستيكية العملية.',
      materialsTitle: 'توزيع الخامات الحقيقي (بكل شفافية)',
      aluminumPart: 'غطاء الشاشة (LCD Cover) والقاعدة السفلية: ألومنيوم.',
      plasticPart: 'إطار الشاشة (Bezel) ومنطقة راحة اليد (Palmrest): بلاستيك عملي.',
      touchpadPart: 'لوحة اللمس: سطح Mylar (حسب التجهيز).',
      dimensions: [
        { label: 'اللون', value: 'Ice Blue' },
        { label: 'الوزن الابتدائي التقريبي', value: '1.87kg' },
        { label: 'الارتفاع (السمك)', value: '16.99mm' },
        { label: 'العرض', value: '356.78mm' },
        { label: 'العمق', value: '250.60mm' },
      ],
      batteryKicker: 'البطارية وسهولة التنقل',
      batteryHeadline: 'قدرات متقدمة في تصميم يسهل التنقل به.',
      batterySpecs: [
        { label: 'نوع البطارية', value: 'Integrated 4-cell' },
        { label: 'السعة', value: '64Wh' },
        { label: 'الوزن الابتدائي', value: '~1.87kg' },
      ],
      batteryNote:
        'نوضح سعة البطارية الرسمية (64Wh) دون اختراع عدد ساعات تشغيل محددة أو الادعاء بوجود تقنيات شحن سريع مثل ExpressCharge ما لم يتم تأكيدها لهذه النسخة.',
    },
    connectivity: {
      kicker: 'الاتصال والمنافذ الحديثة',
      headline: 'منافذ حقيقية موثقة بالصور من الجانبين.',
      subtitle:
        'بدّل بين صورتَي الجانب الأيسر والأيمن الحقيقيتين وانقر على كل نقطة تفاعلية للتعرف على نوع المنفذ وقدراته.',
      leftTab: 'الجانب الأيسر (صورة حقيقية)',
      rightTab: 'الجانب الأيمن (صورة حقيقية)',
      photoVerifiedNotice: 'تم تحديد مواقع المنافذ مباشرة من الصور الجانبية الحقيقية المرفقة للجهاز.',
      leftPhotoNote: 'من المفصلة نحو الأمام: HDMI 2.1، ثم USB 3.2 Gen 2 Type-C، ثم Thunderbolt 4.',
      rightPhotoNote: 'من الأمام نحو المفصلة: USB 3.2 Gen 1 Type-A، ثم Universal Audio Jack 3.5mm.',
      ports: {
        hdmi21: {
          label: '1 × HDMI 2.1',
          spec: 'إخراج فيديو مباشر للشاشات الخارجية وأجهزة العرض.',
          uses: 'توصيل شاشة مكتب خارجية أو شاشة عرض اجتماعات بدون محول.',
        },
        usbcGen2: {
          label: '1 × USB 3.2 Gen 2 Type-C',
          spec: 'سرعة نقل حتى 10Gbps · دعم DisplayPort 1.4 · دعم Power Delivery.',
          uses: 'نقل البيانات السريع، توصيل شاشة إضافية، أو شحن الجهاز المتوافق.',
        },
        tb4: {
          label: '1 × Thunderbolt 4',
          spec: 'نطاق ترددي حتى 40Gbps · دعم DisplayPort 2.1 · دعم Power Delivery.',
          uses: 'توصيل محطات الإرساء الاحترافية (Docking Stations) والشاشات عالية الدقة ووحدات التخزين السريعة.',
        },
        usbaGen1: {
          label: '1 × USB 3.2 Gen 1 Type-A',
          spec: 'سرعة نقل حتى 5Gbps.',
          uses: 'توصيل الماوس ولوحة المفاتيح والفلاشات والملحقات التقليدية مباشرة.',
        },
        audioJack: {
          label: '1 × Universal Audio Jack',
          spec: 'منفذ سماعات وميكروفون مدمج 3.5mm.',
          uses: 'توصيل سماعات الرأس السلكية لاجتماعات الفيديو والاستماع الخاص.',
        },
      },
      wirelessTitle: 'الاتصال اللاسلكي',
      wirelessItems: [
        { label: 'Wi-Fi', value: 'Intel Wi-Fi 7 BE201 (2x2) — حسب التجهيز المثبّت' },
        { label: 'Bluetooth', value: 'دعم لاسلكي (الإصدار يخضع للتجهيز الفعلي)' },
      ],
      practicalUsesTitle: 'استخدامات عملية للمنافذ',
      practicalUses: ['توصيل شاشات خارجية متعددة', 'نقل بيانات عالي السرعة', 'محطات الإرساء المتوافقة', 'الملحقات السلكية واللاسلكية'],
      wirelessCaveat: 'لا نضيف أي منافذ USB غير موجودة، وتفاصيل Wi-Fi 7 وإصدار Bluetooth تخضع للوحدة اللاسلكية المثبّتة فعليًا.',
    },
    useCases: {
      kicker: 'استخدامات العالم الحقيقي',
      headline: 'مصمم لإنجاز أعمالك بذكاء أكبر.',
      subtitle: 'توازن عملي بين المعالجة والذاكرة والشاشة والتنقل يخدم شرائح متعددة من المستخدمين.',
      cards: [
        {
          id: 'business',
          title: 'محترفو الأعمال',
          description: 'تطبيقات الأوفيس، جداول البيانات، العروض التقديمية، تعدد المهام، والتواصل والاجتماعات اليومية.',
        },
        {
          id: 'programmers',
          title: 'المبرمجون والمطورون',
          description: 'بيئات التطوير المتكاملة، تشغيل أدوات متعددة وبيئات افتراضية، وأدوات الذكاء الاصطناعي المحلية المتوافقة.',
        },
        {
          id: 'creators',
          title: 'صناع المحتوى',
          description: 'تحرير الفيديو، الترميز المدعوم عتاديًا، إنتاج المحتوى ومعالجة الوسائط في التطبيقات المتوافقة.',
          note: 'الشاشة بتغطية 45% NTSC وليست معايرة لأعمال الألوان السينمائية المتخصصة.',
        },
        {
          id: 'students',
          title: 'الطلاب والباحثون',
          description: 'البحث الأكاديمي، الكتابة، إعداد المستندات والعروض التقديمية، والتعلم الرقمي المريح عبر شاشة 16 بوصة.',
        },
        {
          id: 'ai',
          title: 'مهتمو الذكاء الاصطناعي',
          description: 'تجربة التطبيقات المدعومة بالذكاء الاصطناعي وأطر الاستدلال المتوافقة مع CPU وGPU وNPU.',
        },
        {
          id: 'gaming',
          title: 'الألعاب الخفيفة والمتوافقة',
          description: 'تشغيل الألعاب المتوافقة بإعدادات رسومية مناسبة مع الاستفادة من Intel XeSS عند دعم اللعبة.',
          note: 'ليس بديلًا للابتوبات الألعاب المجهزة ببطاقات رسوميات منفصلة عالية الأداء.',
        },
      ],
    },
    audience: {
      kicker: 'من يناسبه هذا الجهاز؟',
      headline: 'اختر مجالك واكتشف نقاط القوة المناسبة لك',
      subtitle: 'تفاعل مع الفئات التالية للاطلاع على المزايا الموثقة التي تخدم طبيعة عملك مباشرة.',
      selectorAria: 'اختر فئة المستخدم',
      strengthsHeading: 'نقاط القوة الموثقة لهذه الفئة',
      profiles: [
        {
          id: 'business',
          label: 'أصحاب الأعمال',
          summary: 'منصة موثوقة للإدارة اليومية والاجتماعات والتقارير والتنقل العملي.',
          strengths: ['معالج Intel Core Ultra 9 288V للاستجابة السريعة.', 'ذاكرة 32GB لإبقاء الملفات والأنظمة مفتوحة بسلاسة.', 'شاشة 16:10 واسعة ولوحة أرقام لتسريع الأعمال المالية.', 'منفذ HDMI 2.1 وThunderbolt 4 للاجتماعات والشاشات الخارجية.'],
        },
        {
          id: 'programmers',
          label: 'المبرمجون',
          summary: 'ذاكرة 32GB فائقة السرعة ومساحة 1TB SSD تمنحانك بيئة عمل مريحة للمشاريع البرمجية.',
          strengths: ['32GB LPDDR5X بسرعة حتى 8533MT/s لتعدد الحاويات والأدوات.', 'شاشة 16:10 تعرض أسطرًا إضافية من الشيفرة البرمجية.', 'تخزين 1TB PCIe Gen 4 NVMe SSD لفتح المشاريع بسرعة.', 'دعم تشغيل أدوات الذكاء الاصطناعي المحلية المتوافقة.'],
        },
        {
          id: 'developers',
          label: 'المطورون',
          summary: 'معمارية Lunar Lake مع 8 أنوية هجينة وIntel Thread Director لإدارة المهام المتعددة.',
          strengths: ['تردد يصل إلى 5.1GHz و12MB Intel Smart Cache.', 'دعم OpenVINO وONNX Runtime وDirectML وWebNN.', 'اتصال Thunderbolt 4 حتى 40Gbps لمحطات العمل والملحقات.', 'تصميم Ice Blue بوزن ابتدائي تقريبي 1.87kg.'],
        },
        {
          id: 'marketers',
          label: 'المسوقون الرقميون',
          summary: 'مثالي لإدارة الحملات وتحليل البيانات وإعداد المحتوى والعروض التقديمية.',
          strengths: ['مساحة عرض 16 بوصة باللمس لتتبع لوحات الأداء.', 'ذاكرة 32GB لفتح المتصفح وأدوات التصميم والتحليل معًا.', 'دعم ترميز AV1 وHEVC لتسريع تجهيز مقاطع الفيديو التسويقية.', 'ميزة ComfortView لراحة العين خلال ساعات العمل الطويلة.'],
        },
        {
          id: 'students',
          label: 'طلاب الجامعات',
          summary: 'جهاز متكامل للدراسة والبحث والمشاريع الجماعية والعروض التقديمية.',
          strengths: ['شاشة 16 بوصة باللمس لقراءة المراجع والمستندات.', 'بطارية 64Wh ووزن ابتدائي تقريبي 1.87kg للتنقل.', 'مساحة تخزين 1TB لتجميع الملفات والمحاضرات.', 'ذاكرة 32GB تساعد في استخدامات الدراسة والبرمجة معًا.'],
        },
        {
          id: 'creators',
          label: 'صناع المحتوى',
          summary: 'يستفيد من Intel Media Engine وQuick Sync Video لمعالجة الفيديو بكفاءة في البرامج المتوافقة.',
          strengths: ['تسريع عتادي لترميز وفك ترميز H.264 وH.265/HEVC وAV1.', 'فك ترميز H.266/VVC للمحتوى المتوافق.', 'ذاكرة 32GB وتخزين 1TB لمشاريع الوسائط.', 'منفذ Thunderbolt 4 لنقل الملفات الكبيرة سريعًا.'],
          note: 'تأتي الشاشة بتغطية 45% NTSC وليست موجهة لأعمال تصحيح الألوان الاحترافية الدقيقة.',
        },
        {
          id: 'ai',
          label: 'مهتمو الذكاء الاصطناعي',
          summary: 'بنية ثلاثية المحركات CPU + GPU + NPU بإجمالي ذروة منصة يصل إلى 120 TOPS.',
          strengths: ['وحدة Intel AI Boost NPU بقدرة تصل إلى 48 TOPS.', 'وحدة Intel Arc 140V بقدرة ذروة AI تصل إلى 67 TOPS.', 'دعم OpenVINO وWindows ML وDirectML وONNX Runtime وWebNN.', 'ذاكرة 32GB LPDDR5X سريعة لدعم التطبيقات المتوافقة.'],
        },
        {
          id: 'everyday',
          label: 'الإنتاجية اليومية',
          summary: 'استجابة سلسة وشاشة كبيرة مريحة ومنافذ شاملة دون الحاجة لمحولات إضافية دائمًا.',
          strengths: ['شاشة لمس 16 بوصة مع تقنية ComfortView.', 'لوحة مفاتيح كاملة بلوحة أرقام ولوحة لمس دقيقة.', 'منافذ USB-A وUSB-C وHDMI 2.1 ومنفذ سماعة 3.5mm.', 'تصميم Ice Blue أنيق ومرتب.'],
        },
      ],
    },
    specsDatabase: {
      kicker: 'قاعدة المواصفات الكاملة',
      headline: 'المواصفات الفنية التفصيلية',
      subtitle: 'كافة البيانات الفنية المصنّفة مع فصل واضح للعناصر الاختيارية المعتمدة على التجهيز الفعلي.',
      expandAll: 'توسيع الكل',
      collapseAll: 'طي الكل',
      categories: [
        {
          id: 'general',
          title: 'معلومات عامة',
          rows: [
            { label: 'العلامة التجارية', value: 'Dell' },
            { label: 'الطراز', value: 'Dell 16 Plus DB16250' },
            { label: 'كود المنتج', value: 'B250' },
            { label: 'اللون', value: 'Ice Blue' },
          ],
        },
        {
          id: 'processor',
          title: 'المعالج (Processor)',
          rows: [
            { label: 'المعالج', value: 'Intel Core Ultra 9 288V' },
            { label: 'السلسلة والمعمارية', value: 'Intel Core Ultra Series 2 · Lunar Lake' },
            { label: 'الأنوية والخيوط', value: '8 Cores / 8 Threads' },
            { label: 'أنوية الأداء (P-cores)', value: '4 Performance-cores' },
            { label: 'أنوية الكفاءة (LPE-cores)', value: '4 Low Power Efficient-cores' },
            { label: 'أقصى تردد Turbo', value: '5.1GHz' },
            { label: 'أقصى تردد LPE', value: '3.7GHz' },
            { label: 'الذاكرة المخبئية', value: '12MB Intel Smart Cache' },
            { label: 'الطاقة الأساسية / القصوى', value: '30W Base / 37W Max Turbo Power' },
            { label: 'عملية التصنيع', value: 'TSMC N3B' },
            { label: 'التقنيات المدعومة', value: 'Intel Thread Director · Intel Deep Learning Boost · Intel Turbo Boost Max 3.0' },
          ],
        },
        {
          id: 'memory',
          title: 'الذاكرة العشوائية (Memory)',
          rows: [
            { label: 'السعة والنوع', value: '32GB LPDDR5X' },
            { label: 'السرعة القصوى', value: 'Up to 8533MT/s' },
            { label: 'القنوات', value: 'Dual-channel' },
            { label: 'التصميم وقابلية الترقية', value: 'Onboard — غير قابلة للترقية من المستخدم' },
          ],
        },
        {
          id: 'storage',
          title: 'التخزين (Storage)',
          rows: [
            { label: 'السعة والنوع', value: '1TB NVMe SSD' },
            { label: 'الواجهة', value: 'PCIe Gen 4' },
          ],
        },
        {
          id: 'graphics',
          title: 'الرسوميات (Graphics)',
          rows: [
            { label: 'المعالج الرسومي', value: 'Intel Arc Graphics 140V (Integrated)' },
            { label: 'المعمارية', value: 'Intel Xe2' },
            { label: 'عدد أنوية Xe', value: '8 Xe-cores' },
            { label: 'التردد الأساسي / الأقصى', value: '400MHz / Up to 2.05GHz' },
            { label: 'ذروة ذكاء GPU', value: 'Up to 67 GPU TOPS (XMX)' },
            { label: 'تتبع الأشعة', value: 'Ray tracing hardware in compatible applications' },
            { label: 'الواجهات الرسومية', value: 'DirectX 12.2 · OpenGL 4.6 · OpenCL 3.0' },
          ],
        },
        {
          id: 'ai',
          title: 'الذكاء الاصطناعي (AI)',
          rows: [
            { label: 'وحدة المعالجة العصبية', value: 'Intel AI Boost NPU' },
            { label: 'أداء NPU المخصص', value: 'Up to 48 TOPS' },
            { label: 'إجمالي ذكاء المنصة', value: 'Up to 120 TOPS' },
            { label: 'المؤثرات المدعومة', value: 'Windows Studio Effects support' },
            { label: 'أطر العمل', value: 'OpenVINO · Windows ML · DirectML · ONNX Runtime · WebNN' },
          ],
        },
        {
          id: 'media',
          title: 'محرك الوسائط (Media Engine)',
          rows: [
            { label: 'التسريع', value: 'Intel Quick Sync Video' },
            { label: 'H.264 / AVC', value: 'Hardware Encode / Decode' },
            { label: 'H.265 / HEVC', value: 'Hardware Encode / Decode' },
            { label: 'AV1', value: 'Hardware Encode / Decode' },
            { label: 'H.266 / VVC', value: 'Hardware Decode-only' },
          ],
        },
        {
          id: 'display',
          title: 'الشاشة (Display)',
          rows: [
            { label: 'المقاس والنوع', value: '16-inch FHD+ Touchscreen' },
            { label: 'الدقة ونسبة العرض', value: '1920 × 1200 · 16:10' },
            { label: 'السطوع والتحديث', value: '300 nits · 60Hz' },
            { label: 'التغطية اللونية', value: '45% NTSC' },
            { label: 'المزايا', value: 'ComfortView · Touch support' },
          ],
        },
        {
          id: 'connectivity',
          title: 'المنافذ والاتصال (Connectivity)',
          rows: [
            { label: 'Thunderbolt 4', value: 'Up to 40Gbps · DisplayPort 2.1 · Power Delivery (الجانب الأيسر)' },
            { label: 'USB-C Gen 2', value: '10Gbps · DisplayPort 1.4 · Power Delivery (الجانب الأيسر)' },
            { label: 'HDMI', value: 'HDMI 2.1 (الجانب الأيسر)' },
            { label: 'USB-A Gen 1', value: '5Gbps (الجانب الأيمن)' },
            { label: 'الصوت', value: 'Universal Audio Jack 3.5mm (الجانب الأيمن)' },
            { label: 'Wi-Fi / Bluetooth', value: 'Intel Wi-Fi 7 (حسب التجهيز) · Bluetooth (الإصدار حسب التجهيز)' },
          ],
        },
        {
          id: 'battery',
          title: 'البطارية (Battery)',
          rows: [
            { label: 'النوع والسعة', value: 'Integrated 4-cell · 64Wh' },
          ],
        },
        {
          id: 'design',
          title: 'التصميم والأبعاد (Design)',
          rows: [
            { label: 'اللون', value: 'Ice Blue' },
            { label: 'الخامات', value: 'Aluminum LCD cover & base · Plastic bezel & palmrest' },
            { label: 'لوحة اللمس', value: 'Mylar touchpad (where applicable)' },
            { label: 'الوزن الابتدائي', value: '1.87kg (تقريبي)' },
            { label: 'الأبعاد (الارتفاع × العرض × العمق)', value: '16.99mm × 356.78mm × 250.60mm' },
          ],
        },
        {
          id: 'optional',
          title: 'تجهيزات اختيارية تخضع للتحقق من الوحدة الفعلية',
          subtitle:
            'تُؤكد هذه العناصر بعد التحقق من نسخة MEI Branch الفعلية، ولا يُفترض تضمين نظام التشغيل أو Office أو الضمان أو المحولات.',
          isOptional: true,
          rows: [
            { label: 'لوحة المفاتيح', value: 'Backlit keyboard · Copilot key · Numeric keypad' },
            { label: 'الأمان', value: 'Fingerprint reader (مدمج بزر التشغيل عند التجهيز)' },
            { label: 'الكاميرا والميكروفونات', value: '1080p webcam at 30fps · Dual-array microphones' },
            { label: 'الصوت', value: 'Dual speakers 2.5W each · Waves MaxxAudio Pro · Dolby Atmos Cores' },
            { label: 'اللاسلكي', value: 'Intel Wi-Fi 7 BE201 2x2' },
          ],
        },
      ],
    },
    faq: {
      kicker: 'الأسئلة الشائعة',
      headline: 'إجابات واضحة ومباشرة قبل اتخاذ قرار الشراء',
      subtitle: 'كافة المعلومات الفنية والعملية بأسلوب شفاف دون مبالغة.',
      items: [
        {
          id: 'gpu',
          question: 'هل كارت الشاشة منفصل؟',
          answer: 'لا. الجهاز مزوّد بوحدة رسوميات مدمجة Intel Arc 140V ضمن منصة المعالج Intel Core Ultra 9 288V.',
        },
        {
          id: 'ram',
          question: 'هل الرام قابلة للترقية؟',
          answer: 'لا. ذاكرة 32GB LPDDR5X مدمجة على اللوحة الأم (Onboard) وغير قابلة للترقية من المستخدم.',
        },
        {
          id: 'xess',
          question: 'هل يدعم Intel XeSS؟',
          answer: 'تدعم منظومة رسوميات Intel Arc تقنيات Intel XeSS في الألعاب المتوافقة، ويعتمد توفر الميزات المحددة على اللعبة والعتاد وإصدار التعريفات.',
        },
        {
          id: 'tops',
          question: 'ما الفرق بين 48 و120 TOPS؟',
          answer: '48 TOPS تمثل أداء وحدة المعالجة العصبية NPU المخصصة وحدها، بينما 120 TOPS تمثل إجمالي ذروة أداء الذكاء الاصطناعي للمنصة كاملة (CPU + GPU + NPU).',
        },
        {
          id: 'touch',
          question: 'هل الشاشة تعمل باللمس؟',
          answer: 'نعم. يأتي الجهاز بشاشة 16 بوصة بدقة FHD+ (1920 × 1200) تدعم اللمس.',
        },
        {
          id: 'coding',
          question: 'هل يناسب البرمجة؟',
          answer: 'بفضل معالج Core Ultra 9 288V، وذاكرة 32GB LPDDR5X، وتخزين 1TB SSD، يُعد مناسبًا للعديد من مسارات التطوير وتعدد المهام البرمجية.',
        },
        {
          id: 'editing',
          question: 'هل يناسب المونتاج؟',
          answer: 'يدعم التسريع العتادي لصيغ الفيديو الحديثة والتطبيقات الإبداعية المتوافقة، ويعتمد الأداء الفعلي على طبيعة المشروع ودقته.',
        },
        {
          id: 'gaming',
          question: 'هل يناسب الألعاب؟',
          answer: 'يمكنه تشغيل الألعاب المتوافقة بإعدادات مناسبة مع الاستفادة من Intel XeSS في العناوين الداعمة، لكنه ليس بديلًا للابتوبات الألعاب المجهزة بكروت شاشة منفصلة عالية الأداء.',
        },
        {
          id: 'ramSpeed',
          question: 'ما سرعة الذاكرة؟',
          answer: 'تصل سرعة ذاكرة LPDDR5X إلى 8533MT/s.',
        },
        {
          id: 'wifi7',
          question: 'هل يدعم Wi-Fi 7؟',
          answer: 'تُدرج مواصفات المنتج دعم Wi-Fi 7، ويخضع ذلك لوحدة الاتصال اللاسلكي المثبّتة في التجهيز الفعلي.',
        },
        {
          id: 'extDisplay',
          question: 'هل يمكن توصيل شاشة خارجية؟',
          answer: 'نعم، عبر منافذ HDMI 2.1 وUSB-C (DisplayPort 1.4) وThunderbolt 4 (DisplayPort 2.1).',
        },
        {
          id: 'buy',
          question: 'كيف يمكن شراء الجهاز؟',
          answer: 'انقر على زر "اشتري الآن" للانتقال مباشرة إلى صفحة الطلب الرسمية لدى MEI Branch.',
        },
      ],
    },
    finalCta: {
      kicker: 'MEI Branch · العرض الرسمي',
      headline: 'استثمر في قوة مستقبلية تجمع بين الأداء والذكاء.',
      subtitle: 'اطلب Dell 16 Plus DB16250 (كود B250) مباشرة من صفحة MEI Branch الرسمية.',
      highlights: [
        'Intel Core Ultra 9 288V',
        'Intel Arc 140V',
        '32GB LPDDR5X (Onboard)',
        '1TB NVMe SSD',
        '16-inch FHD+ Touchscreen',
      ],
      preOrderNote: 'تأكد من مواصفات الذاكرة المدمجة غير القابلة للترقية ومراجعة تفاصيل التجهيز على صفحة MEI Branch قبل تأكيد الطلب.',
      ctaLabel: 'اطلب جهازك الآن',
    },
    footer: {
      about: 'صفحة المنتج الرسمية لـ Dell 16 Plus DB16250 المقدّمة من MEI Branch باللغتين العربية والإنجليزية.',
      navTitle: 'الأقسام',
      purchaseTitle: 'الطلب الرسمي',
      purchaseLinkLabel: 'صفحة شراء Dell 16 Plus DB16250',
      languageLabel: 'اللغة',
      disclaimer:
        'لا يتضمن هذا الموقع أي تقييمات مصطنعة أو شهادات أو شروط ضمان غير مؤكدة. جميع الأسعار والمواصفات قابلة للتحقق المباشر على صفحة MEI Branch الرسمية.',
      copyright: '© 2026 MEI Branch. جميع الحقوق محفوظة.',
    },
    mobileBar: {
      buyLabel: 'اشتري الآن',
    },
  },
  en: {
    meta: {
      title: 'Dell 16 Plus DB16250 Ultra 9 Laptop | MEI Branch',
      description:
        'Discover the Dell 16 Plus DB16250 featuring Intel Core Ultra 9 288V, Intel Arc 140V graphics, 32GB LPDDR5X, 1TB NVMe storage, and a 16-inch touchscreen.',
      ogLocale: 'en_US',
      productNameForSchema: 'Dell 16 Plus DB16250 - Intel Core Ultra 9 288V',
    },
    nav: {
      overview: 'Overview',
      performance: 'CPU & AI',
      aiGraphics: 'Arc & XeSS',
      displayPorts: 'Display & Ports',
      specs: 'Specifications',
      faq: 'FAQ',
      buyNow: 'Buy Now',
      menuLabel: 'Open menu',
      closeMenuLabel: 'Close menu',
      langSwitcherAria: 'Select website language',
      skipToContent: 'Skip to main content',
    },
    common: {
      currentPriceLabel: 'Current Price',
      previousPriceLabel: 'Previous Price',
      savingsLabel: 'Price Difference',
      productCodeLabel: 'Product Code',
      buyNow: 'Buy Now',
      orderNow: 'Order Your Laptop Now',
      exploreFeatures: 'Explore All Features',
      officialStoreNotice: 'Orders are completed directly on the official MEI Branch product page',
      configDependentLabel: 'Configuration-dependent',
      onboardNoticeShort: '32GB onboard RAM (not user-upgradeable)',
    },
    hero: {
      kicker: 'MEI Branch · Product Code B250 · Ice Blue',
      headline: 'Next-Generation Power. Intelligence Beyond Limits.',
      subtitle:
        'Discover the Dell 16 Plus DB16250, powered by Intel Core Ultra 9 288V, Intel Arc 140V graphics, dedicated AI acceleration, and 32GB high-speed memory. A versatile platform for productivity, creativity, development, and modern AI workflows.',
      highlights: [
        { label: 'Processor', value: 'Intel Core Ultra 9 288V' },
        { label: 'Max Turbo', value: 'Up to 5.1GHz' },
        { label: 'NPU Engine', value: '48 TOPS' },
        { label: 'Platform AI', value: '120 Platform AI TOPS' },
        { label: 'Graphics', value: 'Intel Arc 140V' },
        { label: 'Memory', value: '32GB LPDDR5X' },
        { label: 'Storage', value: '1TB NVMe SSD' },
        { label: 'Display', value: '16-inch Touchscreen' },
      ],
      galleryCaption: 'Authentic photographs of the actual Dell 16 Plus DB16250 unit at MEI Branch',
      galleryAria: 'Dell 16 Plus DB16250 photo gallery',
      imageAlts: {
        front: 'Authentic front view of the open Dell 16 Plus DB16250 with 16-inch touchscreen and full keyboard',
        leftSide: 'Authentic left-side profile of Dell 16 Plus DB16250 showing HDMI 2.1, USB-C Gen 2, and Thunderbolt 4 ports',
        rightSide: 'Authentic right-side profile of Dell 16 Plus DB16250 showing USB Type-A and Universal Audio Jack',
        lid: 'Clean Ice Blue aluminum LCD cover of Dell 16 Plus DB16250 featuring the Dell logo',
        keyboard: 'Close-up photograph of the keyboard and precision touchpad on Dell 16 Plus DB16250',
        badges: 'Close-up photograph of numeric keypad, Copilot key, power button, and Intel Core Ultra 9 / Arc badges',
      },
      imageLabels: {
        front: 'Front View',
        leftSide: 'Left Side Ports',
        rightSide: 'Right Side Ports',
        lid: 'Ice Blue Cover',
        keyboard: 'Keyboard & Touchpad',
        badges: 'Numpad & Intel Badges',
      },
    },
    stats: {
      heading: 'Platform Specifications at a Glance',
      subheading: 'Official specifications for Dell 16 Plus DB16250 (Code B250)',
      disclaimer:
        'Note: Each figure represents an independent hardware specification in its own unit. These values are not directly comparable metrics.',
      items: [
        { label: 'CPU Max Turbo', value: '5.1', unit: 'GHz', target: 5.1, decimals: 1 },
        { label: 'NPU Performance', value: '48', unit: 'TOPS', target: 48 },
        { label: 'Total AI Platform', value: '120', unit: 'TOPS', target: 120 },
        { label: 'Graphics Engine', value: 'Arc 140V', unit: 'Xe2' },
        { label: 'GPU AI Peak', value: '67', unit: 'TOPS', target: 67 },
        { label: 'Memory Capacity', value: '32', unit: 'GB', target: 32 },
        { label: 'Memory Speed', value: '8533', unit: 'MT/s', target: 8533 },
        { label: 'Storage Capacity', value: '1', unit: 'TB', target: 1 },
        { label: 'Display Size', value: '16', unit: 'inches', target: 16 },
        { label: 'Battery Capacity', value: '64', unit: 'Wh', target: 64 },
      ],
    },
    overview: {
      kicker: 'The Complete Experience',
      headline: 'Built around ten practical hardware pillars',
      subtitle:
        'From next-gen Intel silicon and AI acceleration to fast memory and a spacious 16-inch touchscreen.',
      cards: [
        {
          id: 'cpu',
          icon: 'cpu',
          title: 'Next-Generation Intel Processing',
          description: 'Intel Core Ultra 9 288V built on Lunar Lake architecture with speeds up to 5.1GHz for responsive multitasking.',
        },
        {
          id: 'ai',
          icon: 'sparkles',
          title: 'AI-Accelerated Computing',
          description: 'Dedicated Intel AI Boost NPU up to 48 TOPS and up to 120 combined platform TOPS for compatible AI workflows.',
        },
        {
          id: 'arc',
          icon: 'layers',
          title: 'Intel Arc Xe2 Graphics',
          description: 'Integrated Intel Arc 140V with 8 Xe-cores, up to 67 GPU AI TOPS, and DirectX 12.2 support.',
        },
        {
          id: 'xess',
          icon: 'gamepad',
          title: 'Intel XeSS Gaming Technologies',
          description: 'AI-powered upscaling, frame generation, and low latency technologies in supported titles.',
        },
        {
          id: 'media',
          icon: 'film',
          title: 'Advanced Media Processing',
          description: 'Hardware encode/decode for H.264, H.265/HEVC, and AV1, plus H.266/VVC decode-only acceleration.',
        },
        {
          id: 'ram',
          icon: 'gauge',
          title: 'Ultra-Fast LPDDR5X Memory',
          description: '32GB dual-channel onboard memory running up to 8533MT/s for heavy multitasking and large projects.',
        },
        {
          id: 'display',
          icon: 'maximize',
          title: 'Large Touchscreen Workspace',
          description: '16-inch FHD+ (1920 × 1200) 16:10 touch display with ComfortView for everyday productivity.',
        },
        {
          id: 'design',
          icon: 'feather',
          title: 'Premium Portable Design',
          description: 'Ice Blue finish with aluminum LCD cover and base, 16.99mm slim profile, 1.87kg starting weight, and 64Wh battery.',
        },
        {
          id: 'ports',
          icon: 'cable',
          title: 'Modern High-Speed Connectivity',
          description: 'Thunderbolt 4 (40Gbps), USB-C Gen 2, HDMI 2.1, USB-A, and configuration-dependent Wi-Fi 7.',
        },
        {
          id: 'security',
          icon: 'shield',
          title: 'Integrated Security & Productivity',
          description: 'Numeric keypad, Copilot key, backlit keys, and power-button fingerprint reader where confirmed on the unit.',
        },
      ],
      ctaTitle: 'Ready to upgrade your daily workflow?',
      ctaSubtitle: 'Review the live listing price and order directly through MEI Branch.',
    },
    processor: {
      kicker: 'Intel Core Ultra Series 2',
      headline: 'Intel Core Ultra 9 — Advanced Performance for Every Task.',
      subtitle:
        'Built on the TSMC N3B process with Lunar Lake architecture, Intel Thread Director routes tasks between Performance-cores and Low Power Efficient-cores.',
      diagramTitle: 'Hybrid Core Architecture: 8 Cores · 8 Threads',
      diagramSubtitle: 'Purpose-built balance of peak speed and power efficiency',
      pCoreTitle: 'Performance-cores',
      pCoreDesc:
        'Engineered for demanding, foreground tasks like compiling code, heavy multitasking, and media processing up to 5.1GHz.',
      pCoreCount: '4 P-Cores',
      eCoreTitle: 'Low Power Efficient-cores',
      eCoreDesc:
        'Handle background activity, browsing, calls, and everyday tasks efficiently at frequencies up to 3.7GHz.',
      eCoreCount: '4 LPE-Cores',
      benefitsTitle: 'Practical Benefits',
      benefits: [
        'Heavy multitasking across productivity tools and browser tabs.',
        'Smooth workflows for software development and virtual environments.',
        'Responsive business productivity for spreadsheets and presentations.',
        'Efficient content processing paired with 32GB high-speed RAM.',
        'Coordinated execution across CPU, GPU, and NPU for compatible AI workloads.',
      ],
      specs: [
        { label: 'Processor', value: 'Intel Core Ultra 9 288V' },
        { label: 'Series & Architecture', value: 'Intel Core Ultra Series 2 · Lunar Lake' },
        { label: 'Cores & Threads', value: '8 CPU Cores / 8 Threads (4 P + 4 LPE)' },
        { label: 'Max Turbo Frequency', value: '5.1GHz' },
        { label: 'LPE-core Max Frequency', value: '3.7GHz' },
        { label: 'Cache', value: '12MB Intel Smart Cache' },
        { label: 'Base Power', value: '30W' },
        { label: 'Maximum Turbo Power', value: '37W' },
        { label: 'Manufacturing Process', value: 'TSMC N3B' },
        { label: 'Key Technologies', value: 'Turbo Boost Max 3.0 · Thread Director · Deep Learning Boost' },
      ],
      noFabricatedNote: 'Only verified manufacturer specifications are presented — no fabricated benchmark scores.',
    },
    aiBoost: {
      kicker: 'Intel AI Boost',
      headline: "AI Is No Longer Just Software. It's Built Into Your PC.",
      subtitle:
        'The Intel Core Ultra 9 288V platform integrates three specialized compute engines to accelerate compatible AI workloads.',
      pillars: [
        {
          id: 'cpu',
          tag: 'CPU',
          title: 'Central Processing Unit',
          description: 'Handles general computing and low-latency, responsive AI tasks.',
          metricLabel: 'Max Turbo',
          metricValue: '5.1GHz',
        },
        {
          id: 'gpu',
          tag: 'GPU',
          title: 'Intel Arc 140V Graphics',
          description: 'Built for parallel graphics, media processing, and XMX AI-accelerated workloads.',
          metricLabel: 'GPU Peak AI',
          metricValue: '67 TOPS',
        },
        {
          id: 'npu',
          tag: 'NPU',
          title: 'Intel AI Boost Engine',
          description: 'Dedicated low-power AI acceleration for sustained tasks like camera and audio effects.',
          metricLabel: 'Dedicated NPU',
          metricValue: '48 TOPS',
        },
      ],
      metricsTitle: 'Clearly Distinguishing 48, 67, and 120 TOPS',
      metrics: [
        {
          value: '48 TOPS',
          label: 'Dedicated Intel AI Boost NPU',
          detail: 'Peak AI throughput of the dedicated Neural Processing Unit alone for power-efficient workloads.',
        },
        {
          value: '67 TOPS',
          label: 'Intel Arc 140V GPU Peak AI',
          detail: 'Peak AI throughput delivered by the integrated GPU via XMX acceleration architecture.',
        },
        {
          value: '120 TOPS',
          label: 'Combined Platform Peak AI',
          detail: 'Combined peak AI throughput across the entire platform (CPU + GPU + NPU) in compatible workloads.',
        },
      ],
      frameworksTitle: 'Supported AI Frameworks & Standards',
      frameworks: ['OpenVINO', 'Windows ML', 'DirectML', 'ONNX Runtime', 'WebNN', 'Intel Deep Learning Boost'],
      practicalTitle: 'Practical Compatible Capabilities',
      practicalItems: [
        'AI-assisted productivity and utility applications.',
        'Video-call background effects via Windows Studio Effects.',
        'Supported camera framing and audio enhancement features.',
        'Local AI inference inside compatible runtimes.',
        'AI-enhanced creative workflows in supported applications.',
      ],
      importantNoteTitle: 'Important Compatibility Notes',
      importantNotes: [
        'Not every AI application runs completely offline or automatically utilizes the NPU.',
        'Copilot+ PC features depend on a supported Windows installation, updates, and regional availability.',
        'A Windows license is not assumed included unless explicitly confirmed by MEI Branch.',
      ],
    },
    arcGraphics: {
      kicker: 'Intel Xe2 Architecture',
      headline: 'Intel Arc 140V — Advanced Graphics Powered by Xe2.',
      subtitle:
        'An integrated GPU built on Intel Xe2 architecture delivering balanced graphics, XMX AI acceleration, and hardware media processing.',
      integratedNotice:
        'Transparency note: Intel Arc 140V is an integrated GPU built into the processor platform — it is not a dedicated NVIDIA or AMD discrete graphics card.',
      platformTitle: 'Integrated Platform: CPU + GPU + NPU',
      platformCaption: 'Unified 32GB LPDDR5X high-speed memory feeds all three compute engines directly on the same platform.',
      specs: [
        { label: 'Graphics Engine', value: 'Intel Arc Graphics 140V (Integrated)' },
        { label: 'Architecture', value: 'Intel Xe2 Graphics Architecture' },
        { label: 'Xe-cores', value: '8 Xe-cores' },
        { label: 'Base / Max Frequency', value: '400MHz Base · Up to 2.05GHz Max' },
        { label: 'GPU Peak AI Performance', value: 'Up to 67 TOPS (XMX)' },
        { label: 'Ray Tracing', value: 'Hardware support in compatible applications' },
        { label: 'API Support', value: 'DirectX 12.2 · OpenGL 4.6 · OpenCL 3.0' },
        { label: 'Media Engine', value: 'Hardware-Accelerated Media Engine' },
      ],
      limitationsNote:
        'Capable for everyday design, media tasks, and compatible gaming at suitable settings, without replacing dedicated discrete-GPU workstations or high-end gaming laptops.',
    },
    xess: {
      kicker: 'Intel XeSS Ecosystem',
      headline: 'Intel XeSS — AI-Powered Gaming Enhancements.',
      subtitle:
        'A suite of software-based AI technologies within the Intel Arc graphics ecosystem designed to enhance visual clarity and smoothness in supported titles.',
      infoLabel: 'Discover Intel XeSS-Compatible Games',
      cards: [
        {
          id: 'sr',
          code: 'XeSS-SR',
          title: 'XeSS Super Resolution',
          description:
            'AI-based image upscaling that reconstructs a higher-resolution frame from a lower-resolution rendered image.',
          points: [
            'Improved perceived image quality.',
            'Potential frame-rate gains in supported games.',
            'More efficient graphics rendering.',
          ],
        },
        {
          id: 'fg',
          code: 'XeSS-FG',
          title: 'XeSS Frame Generation',
          description:
            'AI-assisted generation of intermediate frames in supported titles to improve visual smoothness.',
          points: [
            'Smoother motion in compatible scenes.',
            'Depends on game integration and hardware support.',
            'Driver versions can affect feature availability.',
          ],
        },
        {
          id: 'xell',
          code: 'XeLL',
          title: 'Xe Low Latency',
          description:
            'Designed to reduce system latency and sharpen responsiveness in compatible games.',
          points: [
            'More responsive input feel.',
            'Tighter CPU-to-GPU pacing.',
            'Available only in games that implement XeLL.',
          ],
        },
      ],
      xess2Title: 'XeSS 2 Combined Suite',
      xess2Desc: 'XeSS 2 brings all three complementary technologies together in supported games:',
      xess2Formula: ['XeSS Super Resolution', 'XeSS Frame Generation', 'Xe Low Latency'],
      compatibilityTitle: 'Important Compatibility Rules',
      compatibilityRules: [
        'XeSS is a software enhancement technology — not a physical graphics card.',
        'Not all games support XeSS; the title must specifically implement the relevant feature.',
        'Driver versions and game implementation can affect feature availability.',
        'No specific FPS uplift is promised, and not every XeSS 3 feature is claimed for Intel Arc 140V.',
      ],
    },
    mediaEngine: {
      kicker: 'Intel Media Engine',
      headline: 'More Efficient Video Workflows with Intel Media Engine.',
      subtitle:
        'Hardware-accelerated video processing powered by Intel Quick Sync Video for creators, editors, and streaming workflows.',
      tableHeaders: {
        codec: 'Codec / Format',
        decode: 'Hardware Decode',
        encode: 'Hardware Encode',
        note: 'Typical Workflow',
      },
      codecs: [
        {
          codec: 'H.264 / AVC',
          decode: 'Supported',
          encode: 'Supported',
          note: 'Broad compatibility for editing, capture, and streaming.',
        },
        {
          codec: 'H.265 / HEVC',
          decode: 'Supported',
          encode: 'Supported',
          note: 'Efficient high-resolution footage playback and export.',
        },
        {
          codec: 'AV1',
          decode: 'Supported',
          encode: 'Supported',
          note: 'Modern high-efficiency video encoding and playback.',
        },
        {
          codec: 'H.266 / VVC',
          decode: 'Decode-only',
          encode: 'Not supported',
          note: 'Hardware playback decoding only (no hardware encode).',
        },
      ],
      benefitsTitle: 'Workflow Benefits',
      benefits: [
        'Hardware-accelerated video editing and timeline playback in supported apps.',
        'Efficient video encoding and media conversion with Intel Quick Sync Video.',
        'Smooth high-resolution video playback and streaming workflows.',
      ],
      caveat: 'Actual speed varies across creative applications depending on hardware acceleration support and project complexity.',
    },
    memoryStorage: {
      memoryKicker: 'Memory',
      memoryHeadline: '32GB LPDDR5X — High-Speed Multitasking.',
      memorySpecs: [
        { label: 'Capacity', value: '32GB' },
        { label: 'Type', value: 'LPDDR5X Dual-Channel' },
        { label: 'Speed', value: 'Up to 8533MT/s' },
        { label: 'Layout', value: 'Onboard memory' },
        { label: 'Upgradeability', value: 'Not user-upgradeable' },
      ],
      memoryBenefitsTitle: 'Designed For',
      memoryBenefits: [
        'Programming and local development environments.',
        'Running multiple demanding applications simultaneously.',
        'Large spreadsheets, decks, and project files.',
        'Compatible AI-assisted workflows and professional productivity.',
      ],
      memoryDisclosureTitle: 'Important Upgrade Disclosure',
      memoryDisclosureBody:
        'The 32GB LPDDR5X memory is soldered onboard and cannot be upgraded by the user. Please verify 32GB fits your long-term needs before purchasing.',
      storageKicker: 'Storage',
      storageHeadline: '1TB NVMe SSD — Fast Access and Room for Your Work.',
      storageSpecs: [
        { label: 'Capacity', value: '1TB' },
        { label: 'Interface', value: 'NVMe SSD · PCIe Gen 4' },
      ],
      storageBenefits: [
        'Fast boot times and quick application launches.',
        'Responsive access to large project directories.',
        'Ample space for documents, codebases, and media.',
      ],
      storageNote: 'No unverified sequential read/write speeds or extra storage slots are claimed.',
    },
    display: {
      kicker: '16-Inch Touchscreen',
      headline: '16-Inch Touchscreen — More Space. More Productivity.',
      subtitle:
        'A 16:10 aspect ratio gives you extra vertical workspace for code, documents, and web browsing compared with conventional 16:9 screens.',
      specs: [
        { label: 'Size', value: '16-inch' },
        { label: 'Resolution', value: 'FHD+ (1920 × 1200)' },
        { label: 'Aspect Ratio', value: '16:10' },
        { label: 'Brightness', value: '300 nits' },
        { label: 'Refresh Rate', value: '60Hz' },
        { label: 'Color Coverage', value: '45% NTSC' },
        { label: 'Eye Comfort', value: 'ComfortView' },
        { label: 'Interaction', value: 'Touch support' },
      ],
      compareTitle: '16:10 vs 16:9 Workspace Ratio',
      compareSubtitle: 'At equal screen width, a 16:10 panel delivers +11.1% more vertical height for content.',
      ratio16x9Label: 'Conventional 16:9',
      ratio16x10Label: 'Dell 16 Plus 16:10',
      extraVerticalLabel: '+11.1% vertical height',
      touchNote: 'Touch support enables natural scrolling, zooming, and direct interaction with documents and presentations.',
      colorDisclosureTitle: 'Color Coverage Disclosure',
      colorDisclosureBody:
        'This configuration uses a 45% NTSC FHD+ panel. It is not a professional color-calibrated display, and differs from QHD+, OLED, or Mini-LED DB16250 variants.',
    },
    audioCamera: {
      kicker: 'Camera & Audio',
      headline: 'Practical audiovisual features for everyday calls and media.',
      subtitle: 'Camera, microphone, and speaker items below depend on confirmation for the exact physical MEI Branch unit.',
      statusBannerTitle: 'Configuration Verification Notice',
      statusBannerBody:
        'These specifications are part of the DB16250 platform family and should be confirmed against the exact physical stock unit before being relied on as guaranteed.',
      items: [
        { label: 'Webcam', value: '1080p @ 30fps FHD Webcam', description: 'Clear framing for video meetings and online classes.' },
        { label: 'Microphones', value: 'Dual-array Microphones', description: 'Focused voice pickup for online calls.' },
        { label: 'Speakers', value: 'Dual Speakers (2.5W each)', description: 'Stereo output for meetings and everyday entertainment.' },
        { label: 'Audio Tuning', value: 'Waves MaxxAudio Pro · Dolby Atmos Cores', description: 'Enhanced clarity where equipped and supported.' },
      ],
      usesTitle: 'Ideal For',
      uses: ['Video meetings & remote work', 'Online learning', 'Voice communication', 'Multimedia & everyday entertainment'],
    },
    keyboardSecurity: {
      kicker: 'Keyboard, Touchpad & Security',
      headline: 'Comfort and speed captured from the real unit.',
      subtitle: 'Close-up photographs of the actual keyboard, numeric keypad, touchpad, and Intel badges.',
      features: [
        {
          title: 'Backlit Keyboard',
          description: 'Comfortable typing in dimly lit environments.',
          status: 'Confirm on unit',
        },
        {
          title: 'Numeric Keypad',
          description: 'Visible on the real photos for faster numeric data entry.',
          status: 'Visible on photo',
        },
        {
          title: 'Dedicated Copilot Key',
          description: 'Convenient AI assistant access when supported by Windows.',
          status: 'Visible on photo',
        },
        {
          title: 'Power-Button Fingerprint Reader',
          description: 'Convenient sign-in with compatible Windows Hello configuration.',
          status: 'Confirm on unit',
        },
        {
          title: 'Precision Touchpad',
          description: 'Generous surface area for accurate multi-finger gestures.',
          status: 'Visible on photo',
        },
        {
          title: 'Ice Blue Appearance & Layout',
          description: 'Photos of the showcased unit display a bilingual Arabic/English keyboard; confirm exact layout when ordering.',
          status: 'Unit-dependent',
        },
      ],
      photoNote: 'Photographs shown are genuine close-ups of the actual device at MEI Branch.',
      disclaimer: 'Fingerprint reader presence and backlighting should always be confirmed against the specific unit being ordered.',
    },
    designBattery: {
      designKicker: 'Design & Build Quality',
      designHeadline: 'Ice Blue Design. Modern Style. Practical Portability.',
      designSubtitle: 'Clean styling with clear honesty about which exterior surfaces are aluminum versus plastic.',
      materialsTitle: 'Transparent Materials Breakdown',
      aluminumPart: 'LCD Cover & Base: Aluminum.',
      plasticPart: 'Display Bezel & Palmrest: Plastic.',
      touchpadPart: 'Touchpad Surface: Mylar (where applicable).',
      dimensions: [
        { label: 'Color', value: 'Ice Blue' },
        { label: 'Starting Weight', value: '1.87kg (approx.)' },
        { label: 'Height', value: '16.99mm' },
        { label: 'Width', value: '356.78mm' },
        { label: 'Depth', value: '250.60mm' },
      ],
      batteryKicker: 'Battery & Portability',
      batteryHeadline: 'Advanced Capabilities in a Portable Design.',
      batterySpecs: [
        { label: 'Battery Type', value: 'Integrated 4-cell' },
        { label: 'Capacity', value: '64Wh' },
        { label: 'Starting Weight', value: '~1.87kg' },
      ],
      batteryNote:
        'Battery capacity is 64Wh. No specific runtime hours or ExpressCharge technology claims are made without configuration-specific verification.',
    },
    connectivity: {
      kicker: 'Modern Connectivity',
      headline: 'Interactive ports verified directly on the real side photos.',
      subtitle:
        'Switch between the genuine Left and Right side photos and select each port pin to inspect its bandwidth and display support.',
      leftTab: 'Left Side (Real Photo)',
      rightTab: 'Right Side (Real Photo)',
      photoVerifiedNotice: 'Port positions are mapped directly from the uploaded photographs of the actual Dell 16 Plus DB16250.',
      leftPhotoNote: 'Hinge to front: HDMI 2.1, USB 3.2 Gen 2 Type-C, and Thunderbolt 4.',
      rightPhotoNote: 'Front to hinge: USB 3.2 Gen 1 Type-A and Universal Audio Jack (3.5mm).',
      ports: {
        hdmi21: {
          label: '1 × HDMI 2.1',
          spec: 'Direct video output for external monitors and projectors.',
          uses: 'Connect desktop displays or meeting room screens without adapters.',
        },
        usbcGen2: {
          label: '1 × USB 3.2 Gen 2 Type-C',
          spec: 'Up to 10Gbps · DisplayPort 1.4 · Power Delivery.',
          uses: 'Fast data transfers, external monitors, or compatible USB-C charging.',
        },
        tb4: {
          label: '1 × Thunderbolt 4',
          spec: 'Up to 40Gbps bandwidth · DisplayPort 2.1 · Power Delivery.',
          uses: 'Compatible docking stations, high-resolution displays, and ultra-fast external drives.',
        },
        usbaGen1: {
          label: '1 × USB 3.2 Gen 1 Type-A',
          spec: 'Up to 5Gbps data transfer.',
          uses: 'Direct connection for mice, keyboards, flash drives, and legacy peripherals.',
        },
        audioJack: {
          label: '1 × Universal Audio Jack',
          spec: '3.5mm combo headphone / microphone jack.',
          uses: 'Wired headsets for calls, editing review, or private listening.',
        },
      },
      wirelessTitle: 'Wireless Connectivity',
      wirelessItems: [
        { label: 'Wi-Fi', value: 'Intel Wi-Fi 7 BE201 (2x2) — where equipped' },
        { label: 'Bluetooth', value: 'Bluetooth wireless (version subject to configuration)' },
      ],
      practicalUsesTitle: 'Practical Uses',
      practicalUses: ['External displays', 'Fast data transfer', 'Compatible docking stations', 'Wired & wireless accessories'],
      wirelessCaveat: 'No additional USB ports are invented. Exact Wi-Fi and Bluetooth versions reflect the installed wireless module.',
    },
    useCases: {
      kicker: 'Real-World Use Cases',
      headline: 'Designed to Help You Accomplish More.',
      subtitle: 'Practical performance aligned honestly with each workload.',
      cards: [
        {
          id: 'business',
          title: 'Business Professionals',
          description: 'Office apps, spreadsheets, presentations, multitasking, and everyday communication.',
        },
        {
          id: 'programmers',
          title: 'Programmers & Developers',
          description: 'IDEs, multiple tools, coding workflows, virtual environments, and compatible local AI utilities.',
        },
        {
          id: 'creators',
          title: 'Content Creators',
          description: 'Hardware-accelerated video editing, encoding, and media workflows in compatible creative software.',
          note: 'Panel color coverage is 45% NTSC; not a professional color-grading display.',
        },
        {
          id: 'students',
          title: 'Students & Researchers',
          description: 'Research, writing, documents, presentations, and comfortable learning on a 16-inch screen.',
        },
        {
          id: 'ai',
          title: 'AI Enthusiasts',
          description: 'Compatible AI applications and accelerated workflows across CPU, GPU, and NPU.',
        },
        {
          id: 'gaming',
          title: 'Casual Gaming',
          description: 'Compatible games at suitable graphics settings with Intel XeSS support where available.',
          note: 'Not a replacement for a high-end discrete GPU gaming laptop.',
        },
      ],
    },
    audience: {
      kicker: 'Who Should Buy This Device?',
      headline: 'Select your role to see matching verified strengths',
      subtitle: 'Interactive guide highlighting the specific hardware traits relevant to your daily work.',
      selectorAria: 'Select audience role',
      strengthsHeading: 'Relevant Verified Strengths',
      profiles: [
        {
          id: 'business',
          label: 'Business Owners',
          summary: 'A dependable everyday machine for leadership workflows, reports, and meetings.',
          strengths: ['Intel Core Ultra 9 288V for brisk responsiveness.', '32GB RAM to keep tools and documents open simultaneously.', '16:10 display and numeric keypad for spreadsheets.', 'HDMI 2.1 and Thunderbolt 4 for boardroom displays.'],
        },
        {
          id: 'programmers',
          label: 'Programmers',
          summary: 'Fast 32GB memory and 1TB NVMe storage create a smooth local coding environment.',
          strengths: ['32GB LPDDR5X up to 8533MT/s for containers and IDEs.', '16:10 aspect ratio displays more lines of code.', '1TB PCIe Gen 4 SSD for rapid repository access.', 'Compatible local AI tool acceleration.'],
        },
        {
          id: 'developers',
          label: 'Developers',
          summary: 'Lunar Lake hybrid cores paired with Intel Thread Director balance parallel builds and background services.',
          strengths: ['Up to 5.1GHz turbo and 12MB Intel Smart Cache.', 'OpenVINO, ONNX Runtime, DirectML, and WebNN support.', 'Thunderbolt 4 up to 40Gbps for external workstation docks.', 'Slim Ice Blue chassis (~1.87kg starting weight).'],
        },
        {
          id: 'marketers',
          label: 'Digital Marketers',
          summary: 'Well suited for campaign management, analytics dashboards, and daily content prep.',
          strengths: ['16-inch touchscreen for easy review of dashboards.', '32GB RAM keeps browsers, decks, and light design tools active.', 'AV1 and HEVC hardware media encoding for social video assets.', 'ComfortView for longer sessions.'],
        },
        {
          id: 'students',
          label: 'University Students',
          summary: 'One balanced device for lectures, research, writing, and technical coursework.',
          strengths: ['16-inch FHD+ touchscreen for reading and annotation.', '64Wh integrated battery and ~1.87kg starting weight.', '1TB NVMe SSD for coursework and project files.', '32GB RAM for STEM and coding classes.'],
        },
        {
          id: 'creators',
          label: 'Content Creators',
          summary: 'Quick Sync Video and Intel Media Engine accelerate supported video workflows.',
          strengths: ['Hardware encode/decode for H.264, H.265/HEVC, and AV1.', 'Hardware decode-only support for H.266/VVC.', '32GB RAM + 1TB SSD for project media.', 'Thunderbolt 4 for fast external drive transfers.'],
          note: '45% NTSC color coverage — not intended as a color-critical grading reference monitor.',
        },
        {
          id: 'ai',
          label: 'AI Enthusiasts',
          summary: 'Three-engine platform combining CPU, GPU, and NPU for up to 120 combined platform AI TOPS.',
          strengths: ['Intel AI Boost NPU up to 48 TOPS.', 'Intel Arc 140V GPU peak AI up to 67 TOPS.', 'OpenVINO, Windows ML, DirectML, ONNX Runtime, and WebNN.', '32GB LPDDR5X high-bandwidth memory.'],
        },
        {
          id: 'everyday',
          label: 'Everyday Productivity',
          summary: 'Fast, roomy, and well connected for daily work without dongle clutter.',
          strengths: ['16-inch touchscreen with ComfortView.', 'Numeric keypad and precision touchpad.', 'USB-A, USB-C, HDMI 2.1, and 3.5mm audio jack.', 'Clean Ice Blue finish.'],
        },
      ],
    },
    specsDatabase: {
      kicker: 'Complete Specification Database',
      headline: 'Full Technical Specifications',
      subtitle: 'All verified categories separated clearly from configuration-dependent optional hardware.',
      expandAll: 'Expand All',
      collapseAll: 'Collapse All',
      categories: [
        {
          id: 'general',
          title: 'General',
          rows: [
            { label: 'Brand', value: 'Dell' },
            { label: 'Model', value: 'Dell 16 Plus DB16250' },
            { label: 'Product Code', value: 'B250' },
            { label: 'Color', value: 'Ice Blue' },
          ],
        },
        {
          id: 'processor',
          title: 'Processor',
          rows: [
            { label: 'Model', value: 'Intel Core Ultra 9 288V' },
            { label: 'Series & Architecture', value: 'Intel Core Ultra Series 2 · Lunar Lake' },
            { label: 'Cores / Threads', value: '8 Cores / 8 Threads' },
            { label: 'Performance-cores', value: '4 Performance-cores' },
            { label: 'Low Power Efficient-cores', value: '4 Low Power Efficient-cores' },
            { label: 'Max Turbo Frequency', value: '5.1GHz' },
            { label: 'LPE-core Max Frequency', value: '3.7GHz' },
            { label: 'Cache', value: '12MB Intel Smart Cache' },
            { label: 'Base / Max Turbo Power', value: '30W Base / 37W Max Turbo Power' },
            { label: 'Process Node', value: 'TSMC N3B' },
            { label: 'Technologies', value: 'Intel Thread Director · Intel Deep Learning Boost · Intel Turbo Boost Max 3.0' },
          ],
        },
        {
          id: 'memory',
          title: 'Memory',
          rows: [
            { label: 'Capacity & Type', value: '32GB LPDDR5X' },
            { label: 'Speed', value: 'Up to 8533MT/s' },
            { label: 'Channels', value: 'Dual-channel' },
            { label: 'Upgradeability', value: 'Onboard — Not user-upgradeable' },
          ],
        },
        {
          id: 'storage',
          title: 'Storage',
          rows: [
            { label: 'Capacity & Type', value: '1TB NVMe SSD' },
            { label: 'Interface', value: 'PCIe Gen 4' },
          ],
        },
        {
          id: 'graphics',
          title: 'Graphics',
          rows: [
            { label: 'GPU', value: 'Intel Arc Graphics 140V (Integrated)' },
            { label: 'Architecture', value: 'Intel Xe2' },
            { label: 'Xe-cores', value: '8 Xe-cores' },
            { label: 'Base / Max Frequency', value: '400MHz / Up to 2.05GHz' },
            { label: 'GPU Peak AI', value: 'Up to 67 GPU TOPS (XMX)' },
            { label: 'Ray Tracing', value: 'Hardware support in compatible applications' },
            { label: 'APIs', value: 'DirectX 12.2 · OpenGL 4.6 · OpenCL 3.0' },
          ],
        },
        {
          id: 'ai',
          title: 'AI',
          rows: [
            { label: 'NPU Engine', value: 'Intel AI Boost NPU' },
            { label: 'Dedicated NPU', value: 'Up to 48 TOPS' },
            { label: 'Combined Platform AI', value: 'Up to 120 TOPS' },
            { label: 'System Effects', value: 'Windows Studio Effects support' },
            { label: 'Frameworks', value: 'OpenVINO · Windows ML · DirectML · ONNX Runtime · WebNN' },
          ],
        },
        {
          id: 'media',
          title: 'Media',
          rows: [
            { label: 'Acceleration', value: 'Intel Quick Sync Video' },
            { label: 'H.264', value: 'Hardware Encode / Decode' },
            { label: 'H.265 / HEVC', value: 'Hardware Encode / Decode' },
            { label: 'AV1', value: 'Hardware Encode / Decode' },
            { label: 'H.266 / VVC', value: 'Decode-only' },
          ],
        },
        {
          id: 'display',
          title: 'Display',
          rows: [
            { label: 'Panel', value: '16-inch FHD+ Touchscreen' },
            { label: 'Resolution & Ratio', value: '1920 × 1200 · 16:10' },
            { label: 'Brightness & Refresh', value: '300 nits · 60Hz' },
            { label: 'Color Coverage', value: '45% NTSC' },
            { label: 'Features', value: 'ComfortView · Touch support' },
          ],
        },
        {
          id: 'connectivity',
          title: 'Connectivity',
          rows: [
            { label: 'Thunderbolt 4', value: 'Up to 40Gbps · DisplayPort 2.1 · Power Delivery (Left side)' },
            { label: 'USB-C Gen 2', value: '10Gbps · DisplayPort 1.4 · Power Delivery (Left side)' },
            { label: 'HDMI', value: 'HDMI 2.1 (Left side)' },
            { label: 'USB-A Gen 1', value: '5Gbps (Right side)' },
            { label: 'Audio', value: 'Universal Audio Jack 3.5mm (Right side)' },
            { label: 'Wi-Fi / Bluetooth', value: 'Intel Wi-Fi 7 (configuration-dependent) · Bluetooth (version subject to configuration)' },
          ],
        },
        {
          id: 'battery',
          title: 'Battery',
          rows: [
            { label: 'Configuration', value: 'Integrated 4-cell · 64Wh' },
          ],
        },
        {
          id: 'design',
          title: 'Design',
          rows: [
            { label: 'Color', value: 'Ice Blue' },
            { label: 'Materials', value: 'Aluminum LCD cover & base · Plastic bezel & palmrest' },
            { label: 'Touchpad', value: 'Mylar touchpad (where applicable)' },
            { label: 'Starting Weight', value: '1.87kg' },
            { label: 'Dimensions (H × W × D)', value: '16.99mm × 356.78mm × 250.60mm' },
          ],
        },
        {
          id: 'optional',
          title: 'Optional Configuration-Dependent Hardware',
          subtitle:
            'Confirm these items against the exact MEI Branch unit. Operating system, Office license, warranty, adapters, and accessories are not fabricated or assumed.',
          isOptional: true,
          rows: [
            { label: 'Keyboard', value: 'Backlit keyboard · Copilot key · Numeric keypad' },
            { label: 'Security', value: 'Fingerprint reader (where equipped)' },
            { label: 'Camera & Mics', value: '1080p webcam at 30fps · Dual-array microphones' },
            { label: 'Audio', value: 'Dual speakers 2.5W each · Waves MaxxAudio Pro · Dolby Atmos Cores' },
            { label: 'Wireless', value: 'Wi-Fi 7 BE201 2x2' },
          ],
        },
      ],
    },
    faq: {
      kicker: 'Frequently Asked Questions',
      headline: 'Clear, verified answers before you buy',
      subtitle: 'Straightforward technical details with no exaggerated claims.',
      items: [
        {
          id: 'gpu',
          question: 'Is the graphics card dedicated?',
          answer: 'No. It is an integrated Intel Arc 140V GPU built into the Intel Core Ultra 9 288V processor platform.',
        },
        {
          id: 'ram',
          question: 'Is the RAM upgradeable?',
          answer: 'No. The 32GB LPDDR5X memory is onboard and not user-upgradeable.',
        },
        {
          id: 'xess',
          question: 'Does it support Intel XeSS?',
          answer: 'The Intel Arc graphics ecosystem supports XeSS technologies in compatible games. Specific features depend on the game, hardware, and driver support.',
        },
        {
          id: 'tops',
          question: 'What is the difference between 48 and 120 TOPS?',
          answer: '48 TOPS is dedicated NPU performance, whereas 120 TOPS represents combined peak platform AI performance across CPU, GPU, and NPU.',
        },
        {
          id: 'touch',
          question: 'Is the display touchscreen-enabled?',
          answer: 'Yes. It features a 16-inch FHD+ (1920 × 1200) touchscreen.',
        },
        {
          id: 'coding',
          question: 'Is it suitable for programming?',
          answer: 'Its Ultra 9 processor, 32GB memory, and 1TB SSD make it suitable for many development and multitasking workflows.',
        },
        {
          id: 'editing',
          question: 'Is it suitable for video editing?',
          answer: 'It supports hardware-accelerated media formats and compatible creative applications. Actual editing performance depends on the workload.',
        },
        {
          id: 'gaming',
          question: 'Is it suitable for gaming?',
          answer: 'It can handle compatible games, and Intel XeSS technologies can assist in supported titles. It is not a replacement for a high-end discrete GPU gaming laptop.',
        },
        {
          id: 'ramSpeed',
          question: 'What is the memory speed?',
          answer: 'Up to 8533MT/s.',
        },
        {
          id: 'wifi7',
          question: 'Does it support Wi-Fi 7?',
          answer: 'The product specifications list Wi-Fi 7, subject to the installed wireless configuration.',
        },
        {
          id: 'extDisplay',
          question: 'Can I connect external displays?',
          answer: 'Yes, through the HDMI 2.1, USB-C DisplayPort 1.4, and Thunderbolt 4 (DisplayPort 2.1) connections.',
        },
        {
          id: 'buy',
          question: 'How can I purchase the laptop?',
          answer: 'Click Buy Now to reach the official MEI Branch order page.',
        },
      ],
    },
    finalCta: {
      kicker: 'MEI Branch · Official Listing',
      headline: 'Invest in Next-Generation Performance and Intelligence.',
      subtitle: 'Order the Dell 16 Plus DB16250 (Code B250) directly from the official MEI Branch product page.',
      highlights: [
        'Intel Core Ultra 9 288V',
        'Intel Arc 140V',
        '32GB LPDDR5X (Onboard)',
        '1TB NVMe SSD',
        '16-inch FHD+ Touchscreen',
      ],
      preOrderNote: 'Review the onboard non-upgradeable 32GB RAM disclosure and verify final configuration details on MEI Branch before completing checkout.',
      ctaLabel: 'Order Your Laptop Now',
    },
    footer: {
      about: 'Official bilingual product showcase for the Dell 16 Plus DB16250 presented by MEI Branch.',
      navTitle: 'Sections',
      purchaseTitle: 'Official Order',
      purchaseLinkLabel: 'Dell 16 Plus DB16250 Product Page',
      languageLabel: 'Language',
      disclaimer:
        'No fabricated testimonials, star ratings, or unconfirmed warranty guarantees are included. Verify live pricing and stock details on the official MEI Branch page.',
      copyright: '© 2026 MEI Branch. All rights reserved.',
    },
    mobileBar: {
      buyLabel: 'Buy Now',
    },
  },
};
