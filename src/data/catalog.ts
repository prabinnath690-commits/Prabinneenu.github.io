export type Language = 'ml' | 'en';
export type PriceTier = 'retail' | 'wholesale';
export type ProductCategory = 'all' | 'grains' | 'spices' | 'oils' | 'tea' | 'bundles';

export interface ProductVariant {
  id: string;
  label: Record<Language, string>;
  weightKg: number;
  retailPrice: number;
  wholesalePrice: number;
}

export interface Product {
  id: string;
  sku: string;
  category: Exclude<ProductCategory, 'all'>;
  categoryLabel: Record<Language, string>;
  name: Record<Language, string>;
  origin: Record<Language, string>;
  description: Record<Language, string>;
  stockLabel: Record<Language, string>;
  inStock: boolean;
  image: string; // URL path or 'crate-svg'
  minWholesaleUnits: number;
  specs: Record<Language, string[]>;
  variants: ProductVariant[];
}

export interface CartItem {
  productId: string;
  variantId: string;
  quantity: number;
}

export interface PlacedOrder {
  id: string;
  createdAt: string;
  customerName: string;
  phone: string;
  address: string;
  pinCode: string;
  paymentMethod: 'cod' | 'upi';
  priceTier: PriceTier;
  items: Array<{
    productId: string;
    productName: Record<Language, string>;
    variantLabel: Record<Language, string>;
    unitPrice: number;
    quantity: number;
  }>;
  subtotal: number;
  deliveryFee: number;
  total: number;
  status: 'confirmed';
}

export const HERO_IMAGE = '/src/assets/images/hero_kerala_traders_1795803213932.jpg';

export const FREE_DELIVERY_THRESHOLD = 1500;
export const STANDARD_DELIVERY_FEE = 80;

export const PRODUCTS: Product[] = [
  {
    id: 'palakkadan-matta-rice',
    sku: 'PNV-GR-101',
    category: 'grains',
    categoryLabel: { ml: 'ധാന്യങ്ങൾ', en: 'Grains & Rice' },
    name: {
      ml: 'പാലക്കാടൻ മട്ട അരി',
      en: 'Palakkadan Matta Red Rice',
    },
    origin: { ml: 'പാലക്കാട്', en: 'Palakkad Harvest' },
    description: {
      ml: 'പാരമ്പര്യ രീതിയിൽ പുഴുങ്ങിയെടുത്ത പോഷകസമൃദ്ധമായ ഉണ്ട മട്ട അരി. ദിവസേനയുള്ള ചോറിനും സദ്യക്കും ഉത്തമം.',
      en: 'Single-origin parboiled red Matta rice milled from Palakkad paddy fields. Rich bran layer, firm grain texture, and earthy aroma.',
    },
    stockLabel: { ml: 'സ്റ്റോക്കുണ്ട്', en: 'In Stock' },
    inStock: true,
    image: '/src/assets/images/product_matta_rice_1795803213815.jpg',
    minWholesaleUnits: 5,
    specs: {
      ml: ['പഴയ വിളവ് (Aged 12 Months)', 'കല്ലും പൊടിയും ഇല്ലാത്തത്', 'കൈക്കുത്തരി ഗുണമേന്മ'],
      en: ['12-Month Aged Paddy', 'Sortex Cleaned & Stone-Free', 'Unpolished Nutrient Bran'],
    },
    variants: [
      { id: '1kg', label: { ml: '1 കിലോ', en: '1 kg' }, weightKg: 1, retailPrice: 78, wholesalePrice: 64 },
      { id: '5kg', label: { ml: '5 കിലോ', en: '5 kg' }, weightKg: 5, retailPrice: 375, wholesalePrice: 310 },
      { id: '25kg', label: { ml: '25 കിലോ ചാക്ക്', en: '25 kg Sack' }, weightKg: 25, retailPrice: 1790, wholesalePrice: 1490 },
    ],
  },
  {
    id: 'idukki-cardamom-pepper',
    sku: 'PNV-SP-204',
    category: 'spices',
    categoryLabel: { ml: 'സുഗന്ധവ്യഞ്ജനങ്ങൾ', en: 'Highland Spices' },
    name: {
      ml: 'ഇടുക്കി ഏലക്കയും കുരുമുളകും',
      en: 'Idukki Green Cardamom & Black Pepper',
    },
    origin: { ml: 'കട്ടപ്പന, ഇടുക്കി', en: 'Kattappana, Idukki' },
    description: {
      ml: '8mm വലിപ്പമുള്ള പച്ച ഏലക്കയും തലശ്ശേരി ഇനം കറുത്ത കുരുമുളകും നേരിട്ട് കർഷകരിൽ നിന്നും ശേഖരിച്ചത്.',
      en: 'Bold 8mm export-grade green cardamom pods paired with sun-dried Tellicherry black peppercorns harvested directly from Idukki estates.',
    },
    stockLabel: { ml: 'പുതിയ വിളവ്', en: 'Fresh Crop' },
    inStock: true,
    image: '/src/assets/images/product_cardamom_pepper_1795803213938.jpg',
    minWholesaleUnits: 5,
    specs: {
      ml: ['8mm ബോൾഡ് ഏലക്ക', 'സുഗന്ധതൈലം 4.2%+', 'കൃത്രിമ നിറമില്ല'],
      en: ['8mm Bold Pod Grade', 'High Essential Oil (>4.2%)', 'Zero Artificial Coloring'],
    },
    variants: [
      { id: '250g', label: { ml: '250 ഗ്രാം', en: '250 g' }, weightKg: 0.25, retailPrice: 460, wholesalePrice: 390 },
      { id: '500g', label: { ml: '500 ഗ്രാം', en: '500 g' }, weightKg: 0.5, retailPrice: 890, wholesalePrice: 760 },
      { id: '1kg', label: { ml: '1 കിലോ', en: '1 kg' }, weightKg: 1, retailPrice: 1740, wholesalePrice: 1480 },
    ],
  },
  {
    id: 'virgin-coconut-oil',
    sku: 'PNV-OL-302',
    category: 'oils',
    categoryLabel: { ml: 'എണ്ണ & നെയ്യ്', en: 'Cold-Pressed Oils' },
    name: {
      ml: 'ശുദ്ധമായ വെർജിൻ വെളിച്ചെണ്ണ',
      en: 'Cold-Pressed Virgin Coconut Oil',
    },
    origin: { ml: 'തൃശ്ശൂർ ചക്ക്', en: 'Thrissur Rotary Mill' },
    description: {
      ml: 'സൾഫർ ചേർക്കാതെ ഉണക്കിയ കൊപ്രയിൽ നിന്നും മരച്ചക്കിൽ ആട്ടിയെടുത്ത തനി നാടൻ വെളിച്ചെണ്ണ.',
      en: 'Wood-pressed from sulfur-free sun-dried Kerala copra in small batches. Unrefined, crystal-clear, and rich in natural lauric aroma.',
    },
    stockLabel: { ml: 'സ്റ്റോക്കുണ്ട്', en: 'In Stock' },
    inStock: true,
    image: '/src/assets/images/product_coconut_oil_1795803215219.jpg',
    minWholesaleUnits: 6,
    specs: {
      ml: ['മരച്ചക്ക് ഉൽപ്പാദനം', 'സൾഫർ രഹിത കൊപ്ര', 'പൊരിച്ചെടുക്കാനും പാചകത്തിനും'],
      en: ['Traditional Rotary Pressed', 'Sulfur-Free Sun-Dried Copra', 'Zero Preservatives or Bleaching'],
    },
    variants: [
      { id: '500ml', label: { ml: '500 മി.ലി', en: '500 ml' }, weightKg: 0.5, retailPrice: 245, wholesalePrice: 205 },
      { id: '1l', label: { ml: '1 ലിറ്റർ', en: '1 Litre' }, weightKg: 1, retailPrice: 465, wholesalePrice: 395 },
      { id: '5l', label: { ml: '5 ലിറ്റർ കാൻ', en: '5 Litre Can' }, weightKg: 5, retailPrice: 2220, wholesalePrice: 1890 },
    ],
  },
  {
    id: 'munnar-orthodox-tea',
    sku: 'PNV-TE-408',
    category: 'tea',
    categoryLabel: { ml: 'ചായ & കാപ്പി', en: 'Tea & Coffee' },
    name: {
      ml: 'മൂന്നാർ ഹൈറേഞ്ച് തേയില',
      en: 'Munnar High-Range Loose Leaf Tea',
    },
    origin: { ml: 'മൂന്നാർ, 1,600m', en: 'Munnar Estates' },
    description: {
      ml: 'കടുപ്പവും സ്വാഭാവിക സുഗന്ധവുമുള്ള മൂന്നാർ മലനിരകളിലെ ഓർത്തഡോക്സ് ബ്ലാക്ക് ടീ ഇലകൾ.',
      en: 'Full-bodied orthodox black tea picked at 1,600 meters in Munnar. Yields a brisk amber liquor ideal for kattan chaya and milk tea.',
    },
    stockLabel: { ml: 'സ്റ്റോക്കുണ്ട്', en: 'In Stock' },
    inStock: true,
    image: '/src/assets/images/product_kerala_tea_1795803214951.jpg',
    minWholesaleUnits: 5,
    specs: {
      ml: ['സിംഗിൾ എസ്റ്റേറ്റ് ശേഖരം', 'ചതയ്ക്കാത്ത ഇലകൾ', 'എയർടൈറ്റ് പാക്കിംഗ്'],
      en: ['Single-Estate Harvest', 'Whole Rolled Orthodox Leaf', 'Aroma-Sealed Tin & Bulk Sacks'],
    },
    variants: [
      { id: '250g', label: { ml: '250 ഗ്രാം', en: '250 g' }, weightKg: 0.25, retailPrice: 210, wholesalePrice: 175 },
      { id: '500g', label: { ml: '500 ഗ്രാം', en: '500 g' }, weightKg: 0.5, retailPrice: 395, wholesalePrice: 330 },
      { id: '2kg', label: { ml: '2 കിലോ പായ്ക്ക്', en: '2 kg Trade Pack' }, weightKg: 2, retailPrice: 1490, wholesalePrice: 1240 },
    ],
  },
  {
    id: 'kollam-cashew-jaggery',
    sku: 'PNV-SP-512',
    category: 'spices',
    categoryLabel: { ml: 'അണ്ടിപ്പരിപ്പ് & ശർക്കര', en: 'Nuts & Jaggery' },
    name: {
      ml: 'കൊല്ലം കശുവണ്ടിയും മറയൂർ ശർക്കരയും',
      en: 'Kollam W180 Cashews & Marayoor Jaggery',
    },
    origin: { ml: 'കൊല്ലം & മറയൂർ', en: 'Kollam & Marayoor' },
    description: {
      ml: 'വലിപ്പമേറിയ W180 ഗ്രേഡ് കൊല്ലം അണ്ടിപ്പരിപ്പും പായസത്തിനും പലഹാരങ്ങൾക്കും ഉതകുന്ന മറയൂർ ഉണ്ട ശർക്കരയും.',
      en: 'King-size W180 whole Kollam cashews paired with GI-tagged dark Marayoor sugarcane jaggery blocks for traditional Kerala kitchens.',
    },
    stockLabel: { ml: 'പരിമിത ശേഖരം', en: 'Limited Batch' },
    inStock: true,
    image: '/src/assets/images/product_cashew_jaggery_1795803215637.jpg',
    minWholesaleUnits: 4,
    specs: {
      ml: ['W180 കൊല്ലം അണ്ടിപ്പരിപ്പ്', 'GI ടാഗ് ചെയ്ത മറയൂർ ശർക്കര', 'മധുരവും ക്രിസ്പ് ഗുണവും'],
      en: ['W180 Export Whole Cashews', 'GI-Certified Marayoor Jaggery', 'Zero Chemical Clarifiers'],
    },
    variants: [
      { id: '500g', label: { ml: '500 ഗ്രാം കോംബോ', en: '500 g Pair' }, weightKg: 0.5, retailPrice: 540, wholesalePrice: 460 },
      { id: '1kg', label: { ml: '1 കിലോ കോംബോ', en: '1 kg Pair' }, weightKg: 1, retailPrice: 1020, wholesalePrice: 870 },
      { id: '5kg', label: { ml: '5 കിലോ ബൾക്ക്', en: '5 kg Catering Box' }, weightKg: 5, retailPrice: 4850, wholesalePrice: 4150 },
    ],
  },
  {
    id: 'pnv-heritage-crate',
    sku: 'PNV-BN-600',
    category: 'bundles',
    categoryLabel: { ml: 'വ്യാപാര കിറ്റുകൾ', en: 'Trade Assortments' },
    name: {
      ml: 'PNV കലവറ സമ്മാന പെട്ടി',
      en: 'PNV Traders Pantry & Spice Crate',
    },
    origin: { ml: 'തൃശ്ശൂർ പാക്കിംഗ്', en: 'Curated in Thrissur' },
    description: {
      ml: 'മട്ട അരി (2kg), വെളിച്ചെണ്ണ (1L), ഏലക്ക (100g), കുരുമുളക് (200g), മൂന്നാർ ചായപ്പൊടി (250g) എന്നിവ അടങ്ങിയ സമഗ്ര പായ്ക്ക്.',
      en: 'Complete Kerala kitchen and gifting assortment: 2kg Matta Rice, 1L Virgin Coconut Oil, 100g Green Cardamom, 200g Black Pepper, and 250g Munnar Tea.',
    },
    stockLabel: { ml: 'ഓർഡറിന് ലഭ്യം', en: 'Made to Order' },
    inStock: true,
    image: 'crate-svg',
    minWholesaleUnits: 3,
    specs: {
      ml: ['5 പ്രധാന ഉൽപ്പന്നങ്ങൾ', 'കുടുംബങ്ങൾക്കും ഗിഫ്റ്റിംഗിനും', 'വ്യാപാര ഡിസ്കൗണ്ട് ബാധകം'],
      en: ['5 Essential Kerala Staples', 'Moisture-Sealed Gift Crate', 'Corporate & Festive Bulk Ready'],
    },
    variants: [
      { id: 'standard', label: { ml: 'സ്റ്റാൻഡേർഡ് ക്രെയ്റ്റ് (4kg)', en: 'Standard Crate (4 kg)' }, weightKg: 4, retailPrice: 1450, wholesalePrice: 1220 },
      { id: 'grand', label: { ml: 'സദ്യ സ്പെഷ്യൽ ക്രെയ്റ്റ് (8kg)', en: 'Grand Sadhya Crate (8 kg)' }, weightKg: 8, retailPrice: 2780, wholesalePrice: 2340 },
    ],
  },
];

export const UI_COPY: Record<
  Language,
  {
    navProducts: string;
    navWholesale: string;
    navAbout: string;
    navOrders: string;
    navBag: string;
    heroKicker: string;
    heroTitle: string;
    heroSubtitle: string;
    heroCta: string;
    heroSecondary: string;
    stat1Val: string;
    stat1Label: string;
    stat2Val: string;
    stat2Label: string;
    stat3Val: string;
    stat3Label: string;
    stat4Val: string;
    stat4Label: string;
    catalogTitle: string;
    catalogSubtitle: string;
    searchPlaceholder: string;
    retailMode: string;
    wholesaleMode: string;
    categories: Record<ProductCategory, string>;
    viewDetails: string;
    addToBag: string;
    addedFeedback: string;
    noResults: string;
    clearSearch: string;
    packSize: string;
    quantity: string;
    retailRate: string;
    wholesaleRate: string;
    perUnit: string;
    originLabel: string;
    skuLabel: string;
    wholesaleSectionKicker: string;
    wholesaleSectionTitle: string;
    wholesaleSectionDesc: string;
    storyTitle: string;
    storyBody: string;
    storyHighlights: Array<{ title: string; detail: string }>;
    calculatorTitle: string;
    selectProduct: string;
    selectPack: string;
    cartonQty: string;
    estimatedTotal: string;
    youSave: string;
    businessName: string;
    contactPhone: string;
    submitQuote: string;
    quoteSuccessTitle: string;
    quoteSuccessBody: string;
    newQuote: string;
    bagTitle: string;
    bagEmptyTitle: string;
    bagEmptyDesc: string;
    browseProducts: string;
    freeDeliveryRemaining: string;
    freeDeliveryUnlocked: string;
    subtotal: string;
    deliveryFee: string;
    free: string;
    total: string;
    checkoutTitle: string;
    customerName: string;
    phoneLabel: string;
    addressLabel: string;
    pinLabel: string;
    paymentMethodLabel: string;
    codLabel: string;
    upiLabel: string;
    placeOrder: string;
    orderConfirmedTitle: string;
    orderConfirmedSub: string;
    viewOrdersBtn: string;
    ordersTitle: string;
    ordersEmptyTitle: string;
    ordersEmptyDesc: string;
    orderStatusConfirmed: string;
    footerAddress: string;
    footerHours: string;
    footerRights: string;
  }
> = {
  ml: {
    navProducts: 'ഉൽപ്പന്നങ്ങൾ',
    navWholesale: 'മൊത്തവ്യാപാരം',
    navAbout: 'ഞങ്ങളെക്കുറിച്ച്',
    navOrders: 'ഓർഡറുകൾ',
    navBag: 'ബാഗ്',
    heroKicker: 'തൃശ്ശൂർ · 1998 മുതൽ വിശ്വാസ്യതയുടെ വ്യാപാരം',
    heroTitle: 'കേരളത്തിന്റെ ശുദ്ധമായ നാടൻ ഉൽപ്പന്നങ്ങളും സുഗന്ധവ്യഞ്ജനങ്ങളും',
    heroSubtitle:
      'ഇടുക്കിയിലെയും പാലക്കാട്ടെയും കർഷകരിൽ നിന്നും നേരിട്ട് ശേഖരിക്കുന്ന അരി, ഏലക്ക, കുരുമുളക്, മരച്ചക്ക് വെളിച്ചെണ്ണ എന്നിവ ചില്ലറയായും മൊത്തമായും.',
    heroCta: 'ഉൽപ്പന്നങ്ങൾ കാണുക',
    heroSecondary: 'മൊത്തവ്യാപാര നിരക്കുകൾ',
    stat1Val: '100%',
    stat1Label: 'കലർപ്പില്ലാത്ത നാടൻ ഗുണമേന്മ',
    stat2Val: '24 മണിക്കൂർ',
    stat2Label: 'കേരളത്തിലുടനീളം വേഗ ഡെലിവറി',
    stat3Val: '500+',
    stat3Label: 'സ്ഥിരം വ്യാപാര പങ്കാളികൾ',
    stat4Val: 'COD',
    stat4Label: 'ക്യാഷ് ഓൺ ഡെലിവറി സൗകര്യം',
    catalogTitle: 'ഞങ്ങളുടെ പ്രധാന ഉൽപ്പന്നങ്ങൾ',
    catalogSubtitle: 'വീട്ടാവശ്യത്തിനും കടകൾക്കും ഹോട്ടലുകൾക്കുമായി തിരഞ്ഞെടുത്ത മികച്ച ശേഖരം.',
    searchPlaceholder: 'ഉൽപ്പന്നങ്ങൾ തിരയുക (ഉദാ: അരി, ഏലക്ക)...',
    retailMode: 'ചില്ലറ നിരക്ക്',
    wholesaleMode: 'മൊത്തവ്യാപാരം',
    categories: {
      all: 'എല്ലാം',
      grains: 'ധാന്യങ്ങൾ',
      spices: 'സുഗന്ധവ്യഞ്ജനങ്ങൾ',
      oils: 'എണ്ണ & നെയ്യ്',
      tea: 'ചായ & കാപ്പി',
      bundles: 'കിറ്റുകൾ',
    },
    viewDetails: 'വിശദാംശങ്ങൾ',
    addToBag: 'ബാഗിൽ ചേർക്കുക',
    addedFeedback: 'ചേർത്തു',
    noResults: 'തിരച്ചിലിന് അനുയോജ്യമായ ഉൽപ്പന്നങ്ങൾ കണ്ടെത്തിയില്ല.',
    clearSearch: 'എല്ലാ ഉൽപ്പന്നങ്ങളും കാണിക്കുക',
    packSize: 'പായ്ക്ക് അളവ്',
    quantity: 'എണ്ണം',
    retailRate: 'ചില്ലറ വില',
    wholesaleRate: 'മൊത്തവ്യാപാര വില',
    perUnit: 'ഒരു പായ്ക്കിന്',
    originLabel: 'ഉറവിടം',
    skuLabel: 'കോഡ്',
    wholesaleSectionKicker: 'ബിസിനസ് & കാറ്ററിംഗ് വ്യാപാരം',
    wholesaleSectionTitle: 'കടകൾക്കും ഹോട്ടലുകൾക്കും പ്രത്യേക മൊത്തവ്യാപാര നിരക്ക്',
    wholesaleSectionDesc:
      'സൂപ്പർമാർക്കറ്റുകൾ, കാറ്ററിംഗ് സർവീസുകൾ, കല്യാണ സദ്യകൾ എന്നിവയ്ക്ക് നേരിട്ട് ഫാം-പ്രൈസിൽ ഉൽപ്പന്നങ്ങൾ നൽകുന്നു.',
    storyTitle: 'PNV Traders — ഗുണമേന്മയുടെ പാരമ്പര്യം',
    storyBody:
      'കഴിഞ്ഞ ഇരുപത്തിയഞ്ചിലധികം വർഷങ്ങളായി തൃശ്ശൂർ അങ്ങാടി കേന്ദ്രീകരിച്ച് പ്രവർത്തിക്കുന്ന PNV Traders, ഇടനിലക്കാരില്ലാതെ കർഷകരിൽ നിന്ന് മികച്ച വിളവുകൾ ഉപഭോക്താക്കളിലേക്ക് എത്തിക്കുന്നു. എല്ലാ ഉൽപ്പന്നങ്ങളും ലാബ് പരിശോധനയ്ക്കും കർശനമായ ശുചീകരണത്തിനും ശേഷമാണ് പായ്ക്ക് ചെയ്യുന്നത്.',
    storyHighlights: [
      { title: 'നേരിട്ടുള്ള കർഷക ശേഖരണം', detail: 'ഇടുക്കി, പാലക്കാട്, മറയൂർ തോട്ടങ്ങളിൽ നിന്നും നേരിട്ട്.' },
      { title: 'കൃത്യമായ തൂക്കവും വിലയും', detail: 'മറഞ്ഞിരിക്കുന്ന ചാർജുകളില്ലാത്ത സുതാര്യ ബില്ലിംഗ്.' },
      { title: 'ബൾക്ക് ക്രെഡിറ്റ് & GST ബിൽ', detail: 'രജിസ്റ്റേർഡ് വ്യാപാരികൾക്ക് കൃത്യമായ GST ഇൻവോയ്സ്.' },
    ],
    calculatorTitle: 'മൊത്തവ്യാപാര എസ്റ്റിമേറ്റും അന്വേഷണവും',
    selectProduct: 'ഉൽപ്പന്നം തിരഞ്ഞെടുക്കുക',
    selectPack: 'പായ്ക്ക് സൈസ്',
    cartonQty: 'ആവശ്യമുള്ള എണ്ണം',
    estimatedTotal: 'ഏകദേശ മൊത്തവ്യാപാര തുക',
    youSave: 'ചില്ലറ വിലയേക്കാൾ ലാഭം',
    businessName: 'സ്ഥാപനത്തിന്റെ / വ്യക്തിയുടെ പേര്',
    contactPhone: 'ഫോൺ നമ്പർ',
    submitQuote: 'വ്യാപാര നിരക്ക് അഭ്യർത്ഥിക്കുക',
    quoteSuccessTitle: 'അന്വേഷണം രേഖപ്പെടുത്തി',
    quoteSuccessBody: 'ഞങ്ങളുടെ ട്രേഡ് മാനേജർ ഉടൻ തന്നെ ബന്ധപ്പെടുന്നതാണ്.',
    newQuote: 'മറ്റൊരു അന്വേഷണം',
    bagTitle: 'നിങ്ങളുടെ ഷോപ്പിംഗ് ബാഗ്',
    bagEmptyTitle: 'നിങ്ങളുടെ ബാഗ് ഇപ്പോൾ ശൂന്യമാണ്',
    bagEmptyDesc: 'ശുദ്ധമായ നാടൻ ഉൽപ്പന്നങ്ങൾ തിരഞ്ഞെടുത്ത് ബാഗിൽ ചേർക്കുക.',
    browseProducts: 'ഉൽപ്പന്നങ്ങൾ കാണുക',
    freeDeliveryRemaining: 'സൗജന്യ ഡെലിവറിക്ക് ഇനി വേണ്ടത്',
    freeDeliveryUnlocked: 'ഈ ഓർഡറിന് സൗജന്യ ഡെലിവറി ലഭ്യമാണ്',
    subtotal: 'ഉൽപ്പന്നങ്ങളുടെ തുക',
    deliveryFee: 'ഡെലിവറി ചാർജ്',
    free: 'സൗജന്യം',
    total: 'ആകെ തുക',
    checkoutTitle: 'ഡെലിവറി വിവരങ്ങൾ',
    customerName: 'പേര്',
    phoneLabel: 'മൊബൈൽ നമ്പർ',
    addressLabel: 'വിലാസം',
    pinLabel: 'പിൻ കോഡ്',
    paymentMethodLabel: 'പേയ്‌മെന്റ് രീതി',
    codLabel: 'ക്യാഷ് ഓൺ ഡെലിവറി (COD)',
    upiLabel: 'ഡെലിവറി സമയത്ത് UPI',
    placeOrder: 'ഓർഡർ ഉറപ്പിക്കുക',
    orderConfirmedTitle: 'ഓർഡർ വിജയകരമായി സ്വീകരിച്ചു',
    orderConfirmedSub: 'പാക്കിംഗ് നടപടികൾ ആരംഭിച്ചിരിക്കുന്നു. വിശദാംശങ്ങൾ താഴെ കാണാം.',
    viewOrdersBtn: 'എന്റെ ഓർഡറുകൾ കാണുക',
    ordersTitle: 'ഓർഡർ വിവരങ്ങൾ',
    ordersEmptyTitle: 'ഇതുവരെ ഓർഡറുകൾ ഒന്നും നൽകിയിട്ടില്ല',
    ordersEmptyDesc: 'നിങ്ങൾ നൽകുന്ന ഓർഡറുകളും റസീപ്റ്റുകളും ഇവിടെ തത്സമയം കാണാം.',
    orderStatusConfirmed: 'ഓർഡർ സ്ഥിരീകരിച്ചു · ഡെലിവറിക്ക് തയ്യാറെടുക്കുന്നു',
    footerAddress: 'PNV Traders, അരി അങ്ങാടി, തൃശ്ശൂർ, കേരളം 680001',
    footerHours: 'തിങ്കൾ – ശനി · രാവിലെ 8:30 മുതൽ രാത്രി 8:00 വരെ',
    footerRights: '© 2026 PNV Traders. എല്ലാ അവകാശങ്ങളും നിക്ഷിപ്തം.',
  },
  en: {
    navProducts: 'Products',
    navWholesale: 'Wholesale',
    navAbout: 'About',
    navOrders: 'Orders',
    navBag: 'Bag',
    heroKicker: 'Thrissur · Trusted Provisions & Spice Merchants Since 1998',
    heroTitle: 'Authentic Kerala Staples & Highland Spices',
    heroSubtitle:
      'Direct-sourced Palakkadan Matta rice, Idukki green cardamom, Tellicherry pepper, and rotary-pressed virgin coconut oil for households and trade buyers.',
    heroCta: 'Browse Catalog',
    heroSecondary: 'Wholesale Rates',
    stat1Val: '100%',
    stat1Label: 'Pure Unadulterated Harvests',
    stat2Val: '24 hrs',
    stat2Label: 'Dispatch Across Kerala',
    stat3Val: '500+',
    stat3Label: 'Active Retail & Hotel Partners',
    stat4Val: 'COD',
    stat4Label: 'Cash & UPI on Delivery',
    catalogTitle: 'Curated Storefront Catalog',
    catalogSubtitle: 'Switch seamlessly between household retail packs and wholesale trade rates.',
    searchPlaceholder: 'Search rice, cardamom, oil, tea...',
    retailMode: 'Retail',
    wholesaleMode: 'Wholesale',
    categories: {
      all: 'All',
      grains: 'Grains',
      spices: 'Spices',
      oils: 'Oils',
      tea: 'Tea',
      bundles: 'Bundles',
    },
    viewDetails: 'Details',
    addToBag: 'Add to Bag',
    addedFeedback: 'Added',
    noResults: 'No products matched your current search or filter.',
    clearSearch: 'Reset Filters',
    packSize: 'Pack Size',
    quantity: 'Quantity',
    retailRate: 'Retail Price',
    wholesaleRate: 'Wholesale Rate',
    perUnit: 'per pack',
    originLabel: 'Origin',
    skuLabel: 'SKU',
    wholesaleSectionKicker: 'B2B & Catering Supply',
    wholesaleSectionTitle: 'Direct Wholesale Pricing for Grocers & Kitchens',
    wholesaleSectionDesc:
      'Supermarkets, restaurants, and sadhya caterers receive farm-gate wholesale rates with GST invoicing and scheduled dispatch.',
    storyTitle: 'PNV Traders — Built on Fair Weight & Provenance',
    storyBody:
      'Operating from Thrissur’s historic grain market for over two decades, PNV Traders partners directly with growers in Palakkad, Idukki, and Marayoor. Every batch is cleaned, graded, and packed to preserve natural aroma without additives.',
    storyHighlights: [
      { title: 'Direct Estate Sourcing', detail: 'Procured directly from Palakkad, Idukki & Marayoor farms.' },
      { title: 'Transparent Grading', detail: 'Clean, stone-free lots with exact net weight assurance.' },
      { title: 'Trade GST Billing', detail: 'Dedicated trade invoices and bulk dispatch scheduling.' },
    ],
    calculatorTitle: 'Wholesale Estimator & Inquiry',
    selectProduct: 'Select Product',
    selectPack: 'Pack Format',
    cartonQty: 'Order Quantity',
    estimatedTotal: 'Estimated Trade Total',
    youSave: 'Wholesale Savings vs Retail',
    businessName: 'Store / Caterer / Contact Name',
    contactPhone: 'Phone Number',
    submitQuote: 'Request Trade Dispatch',
    quoteSuccessTitle: 'Trade Inquiry Logged',
    quoteSuccessBody: 'Our Thrissur trade desk will confirm dispatch availability shortly.',
    newQuote: 'Submit Another',
    bagTitle: 'Your Shopping Bag',
    bagEmptyTitle: 'Your bag is currently empty',
    bagEmptyDesc: 'Add Kerala rice, highland spices, or cold-pressed oils to begin checkout.',
    browseProducts: 'Browse Catalog',
    freeDeliveryRemaining: 'Add more for free delivery:',
    freeDeliveryUnlocked: 'Free delivery unlocked on this order',
    subtotal: 'Subtotal',
    deliveryFee: 'Delivery Fee',
    free: 'Free',
    total: 'Total',
    checkoutTitle: 'Delivery & Payment Details',
    customerName: 'Full Name',
    phoneLabel: 'Mobile Number',
    addressLabel: 'Delivery Address',
    pinLabel: 'PIN Code',
    paymentMethodLabel: 'Payment Method',
    codLabel: 'Cash on Delivery (COD)',
    upiLabel: 'UPI on Delivery',
    placeOrder: 'Confirm Order',
    orderConfirmedTitle: 'Order Confirmed',
    orderConfirmedSub: 'Your order is queued for packing at our Thrissur depot.',
    viewOrdersBtn: 'View My Orders',
    ordersTitle: 'Order History & Tracking',
    ordersEmptyTitle: 'No orders placed yet',
    ordersEmptyDesc: 'Once you confirm an order from your bag, your receipt and status appear here.',
    orderStatusConfirmed: 'Confirmed · Preparing Dispatch',
    footerAddress: 'PNV Traders, Rice Bazaar Road, Thrissur, Kerala 680001',
    footerHours: 'Mon – Sat · 8:30 AM to 8:00 PM',
    footerRights: '© 2026 PNV Traders. All rights reserved.',
  },
};

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}
