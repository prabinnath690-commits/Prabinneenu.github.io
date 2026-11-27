import { Check, Search, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { CartDrawer } from './components/CartDrawer';
import { Navbar } from './components/Navbar';
import { OrdersDrawer } from './components/OrdersDrawer';
import { ProductDetailModal } from './components/ProductDetailModal';
import { ProductMedia } from './components/ProductMedia';
import { WholesaleSection } from './components/WholesaleSection';
import {
  CartItem,
  formatINR,
  HERO_IMAGE,
  Language,
  PlacedOrder,
  PriceTier,
  Product,
  ProductCategory,
  PRODUCTS,
  UI_COPY,
} from './data/catalog';

const CART_STORAGE_KEY = 'pnv_traders_cart_v1';
const ORDERS_STORAGE_KEY = 'pnv_traders_orders_v1';
const LANG_STORAGE_KEY = 'pnv_traders_lang_v1';

const CATEGORIES: ProductCategory[] = ['all', 'grains', 'spices', 'oils', 'tea', 'bundles'];

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    return saved === 'en' ? 'en' : 'ml';
  });
  const [priceTier, setPriceTier] = useState<PriceTier>('retail');
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [orders, setOrders] = useState<PlacedOrder[]>(() => {
    try {
      const raw = localStorage.getItem(ORDERS_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as PlacedOrder[]) : [];
    } catch {
      return [];
    }
  });

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [bagOpen, setBagOpen] = useState(false);
  const [ordersOpen, setOrdersOpen] = useState(false);
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem(LANG_STORAGE_KEY, lang);
    document.documentElement.lang = lang;
  }, [lang]);

  const t = UI_COPY[lang];

  const bagCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchesCat = activeCategory === 'all' || product.category === activeCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        product.name.ml.toLowerCase().includes(q) ||
        product.name.en.toLowerCase().includes(q) ||
        product.origin.ml.toLowerCase().includes(q) ||
        product.origin.en.toLowerCase().includes(q) ||
        product.categoryLabel.ml.toLowerCase().includes(q) ||
        product.categoryLabel.en.toLowerCase().includes(q)
      );
    });
  }, [activeCategory, searchQuery]);

  const handleAddToBag = (productId: string, variantId: string, quantity = 1) => {
    setCart((prev) => {
      const idx = prev.findIndex(
        (item) => item.productId === productId && item.variantId === variantId
      );
      if (idx > -1) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: next[idx].quantity + quantity };
        return next;
      }
      return [...prev, { productId, variantId, quantity }];
    });
    setRecentlyAddedId(productId);
    setTimeout(() => {
      setRecentlyAddedId((curr) => (curr === productId ? null : curr));
    }, 1200);
  };

  const handleUpdateQty = (productId: string, variantId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.productId === productId && item.variantId === variantId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string, variantId: string) => {
    setCart((prev) =>
      prev.filter((item) => !(item.productId === productId && item.variantId === variantId))
    );
  };

  const handlePlaceOrder = (
    draft: Omit<PlacedOrder, 'id' | 'createdAt' | 'status'>
  ): PlacedOrder => {
    const newOrder: PlacedOrder = {
      ...draft,
      id: `PNV-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: new Date().toISOString(),
      status: 'confirmed',
    };
    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    return newOrder;
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F4] text-[#17211C]">
      <Navbar
        lang={lang}
        bagCount={bagCount}
        orderCount={orders.length}
        onOpenBag={() => setBagOpen(true)}
        onOpenOrders={() => setOrdersOpen(true)}
      />

      <main className="flex-1">
        {/* Section 1: Storefront Hero */}
        <section className="pt-8 pb-12 sm:pt-12 sm:pb-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-center py-2">
                <p className="text-xs font-medium text-[#1B4D3E]">{t.heroKicker}</p>
                <h1 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#17211C] leading-[1.15] [text-wrap:balance]">
                  {t.heroTitle}
                </h1>
                <p className="mt-4 text-base text-[#525C56] leading-relaxed max-w-xl">
                  {t.heroSubtitle}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-5">
                  <a
                    href="#catalog"
                    className="px-6 py-3 rounded-lg bg-[#1B4D3E] hover:bg-[#143B2F] text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0"
                  >
                    {t.heroCta}
                  </a>
                  <a
                    href="#wholesale"
                    className="text-sm font-medium text-[#17211C] hover:text-[#1B4D3E] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
                  >
                    {t.heroSecondary}
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="h-full min-h-[280px] sm:min-h-[340px] rounded-xl overflow-hidden border border-[#E6E3DC] bg-[#EFECE6]">
                  <ProductMedia
                    src={HERO_IMAGE}
                    alt="PNV Traders Kerala spices, brass balance scale, and Palakkadan Matta rice"
                    title="PNV Traders"
                    className="lg:h-full"
                  />
                </div>
              </div>
            </div>

            {/* 4-Column Merchant Guarantee Strip */}
            <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-6 border-y border-[#E6E3DC] py-6">
              <div>
                <div className="font-mono tabular-nums text-2xl font-semibold text-[#17211C]">
                  {t.stat1Val}
                </div>
                <div className="mt-1 text-xs text-[#525C56]">{t.stat1Label}</div>
              </div>
              <div>
                <div className="font-mono tabular-nums text-2xl font-semibold text-[#17211C]">
                  {t.stat2Val}
                </div>
                <div className="mt-1 text-xs text-[#525C56]">{t.stat2Label}</div>
              </div>
              <div>
                <div className="font-mono tabular-nums text-2xl font-semibold text-[#17211C]">
                  {t.stat3Val}
                </div>
                <div className="mt-1 text-xs text-[#525C56]">{t.stat3Label}</div>
              </div>
              <div>
                <div className="font-mono tabular-nums text-2xl font-semibold text-[#17211C]">
                  {t.stat4Val}
                </div>
                <div className="mt-1 text-xs text-[#525C56]">{t.stat4Label}</div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Storefront Product Catalog */}
        <section id="catalog" className="pb-16 sm:pb-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#17211C]">
                  {t.catalogTitle}
                </h2>
                <p className="mt-1.5 text-sm text-[#525C56]">{t.catalogSubtitle}</p>
              </div>

              {/* Workspace Controls: Price Tier & Language Switcher */}
              <div className="flex flex-wrap items-center gap-3">
                <div
                  role="group"
                  aria-label="Pricing Tier"
                  className="inline-flex items-center p-1 bg-[#EFECE6] rounded-lg border border-[#E6E3DC]"
                >
                  <button
                    type="button"
                    onClick={() => setPriceTier('retail')}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      priceTier === 'retail'
                        ? 'bg-white text-[#17211C] shadow-xs'
                        : 'text-[#525C56] hover:text-[#17211C]'
                    }`}
                  >
                    {t.retailMode}
                  </button>
                  <button
                    type="button"
                    onClick={() => setPriceTier('wholesale')}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      priceTier === 'wholesale'
                        ? 'bg-white text-[#17211C] shadow-xs'
                        : 'text-[#525C56] hover:text-[#17211C]'
                    }`}
                  >
                    {t.wholesaleMode}
                  </button>
                </div>

                <div
                  role="group"
                  aria-label="Language"
                  className="inline-flex items-center p-1 bg-[#EFECE6] rounded-lg border border-[#E6E3DC]"
                >
                  <button
                    type="button"
                    onClick={() => setLang('ml')}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      lang === 'ml'
                        ? 'bg-white text-[#17211C] shadow-xs'
                        : 'text-[#525C56] hover:text-[#17211C]'
                    }`}
                  >
                    മലയാളം
                  </button>
                  <button
                    type="button"
                    onClick={() => setLang('en')}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      lang === 'en'
                        ? 'bg-white text-[#17211C] shadow-xs'
                        : 'text-[#525C56] hover:text-[#17211C]'
                    }`}
                  >
                    EN
                  </button>
                </div>
              </div>
            </div>

            {/* Category Tabs + Search Bar */}
            <div className="mt-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[#E6E3DC]">
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0">
                {CATEGORIES.map((category) => {
                  const active = activeCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setActiveCategory(category)}
                      className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-[#1B4D3E] text-white'
                          : 'bg-white text-[#525C56] border border-[#E6E3DC] hover:text-[#17211C]'
                      }`}
                    >
                      {t.categories[category]}
                    </button>
                  );
                })}
              </div>

              <div className="relative w-full lg:w-72">
                <Search
                  className="w-4 h-4 text-[#525C56] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t.searchPlaceholder}
                  className="w-full pl-9 pr-8 py-2 text-sm rounded-lg border border-[#E6E3DC] bg-white text-[#17211C] placeholder:text-[#525C56]/70 focus:outline-none focus:border-[#1B4D3E]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#525C56] hover:text-[#17211C] cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* 3-Column Product Grid */}
            {filteredProducts.length === 0 ? (
              <div className="py-16 text-center bg-white rounded-xl border border-[#E6E3DC] mt-8">
                <p className="text-sm text-[#525C56]">{t.noResults}</p>
                <button
                  type="button"
                  onClick={() => {
                    setActiveCategory('all');
                    setSearchQuery('');
                  }}
                  className="mt-4 px-4 py-2 text-xs font-medium rounded-lg bg-[#1B4D3E] text-white hover:bg-[#143B2F] cursor-pointer"
                >
                  {t.clearSearch}
                </button>
              </div>
            ) : (
              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => {
                  const defaultVariant = product.variants[0];
                  const displayPrice =
                    priceTier === 'wholesale'
                      ? defaultVariant.wholesalePrice
                      : defaultVariant.retailPrice;
                  const wasAdded = recentlyAddedId === product.id;

                  return (
                    <article
                      key={product.id}
                      className="group bg-white rounded-xl border border-[#E6E3DC] overflow-hidden flex flex-col transition-transform duration-150 hover:-translate-y-0.5 hover:shadow-md"
                    >
                      <button
                        type="button"
                        onClick={() => setSelectedProduct(product)}
                        className="aspect-[4/3] w-full bg-[#EFECE6] overflow-hidden text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1B4D3E]"
                      >
                        <ProductMedia
                          src={product.image}
                          alt={product.name[lang]}
                          title={product.name[lang]}
                          className="transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                      </button>

                      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                        <div>
                          {/* Unboxed metadata with typographic separators (zero pills) */}
                          <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#525C56]">
                            <span>{product.categoryLabel[lang]}</span>
                            <span aria-hidden="true">·</span>
                            <span>{product.origin[lang]}</span>
                            <span aria-hidden="true">·</span>
                            <span className="text-[#1B4D3E] font-medium">
                              {product.stockLabel[lang]}
                            </span>
                          </div>

                          <button
                            type="button"
                            onClick={() => setSelectedProduct(product)}
                            className="mt-1.5 text-left block w-full cursor-pointer"
                          >
                            <h3 className="text-base font-semibold text-[#17211C] group-hover:text-[#1B4D3E] transition-colors leading-snug">
                              {product.name[lang]}
                            </h3>
                          </button>

                          <p className="mt-1.5 text-xs text-[#525C56] line-clamp-2 leading-relaxed">
                            {product.description[lang]}
                          </p>
                        </div>

                        <div className="pt-3 border-t border-[#E6E3DC] flex items-center justify-between gap-3">
                          <div>
                            <div className="flex items-baseline gap-2">
                              <span className="font-mono tabular-nums text-base font-semibold text-[#17211C]">
                                {formatINR(displayPrice)}
                              </span>
                              {priceTier === 'wholesale' && (
                                <span className="font-mono tabular-nums text-xs text-[#525C56] line-through">
                                  {formatINR(defaultVariant.retailPrice)}
                                </span>
                              )}
                            </div>
                            <div className="text-[11px] text-[#525C56]">
                              {defaultVariant.label[lang]}
                            </div>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() => setSelectedProduct(product)}
                              className="px-3 py-2 text-xs font-medium rounded-lg border border-[#E6E3DC] text-[#17211C] hover:bg-[#F8F7F4] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                            >
                              {t.viewDetails}
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                handleAddToBag(
                                  product.id,
                                  defaultVariant.id,
                                  priceTier === 'wholesale' ? product.minWholesaleUnits : 1
                                )
                              }
                              className="px-3.5 py-2 text-xs font-medium rounded-lg bg-[#1B4D3E] hover:bg-[#143B2F] text-white transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 cursor-pointer"
                            >
                              {wasAdded ? (
                                <>
                                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                                  <span>{t.addedFeedback}</span>
                                </>
                              ) : (
                                <span>{t.addToBag}</span>
                              )}
                            </button>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* Section 3: Wholesale Estimator & Merchant Story */}
        <WholesaleSection lang={lang} />
      </main>

      {/* Clean Minimal Footer */}
      <footer className="border-t border-[#E6E3DC] bg-white py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <div className="font-display text-lg font-bold text-[#17211C]">PNV Traders</div>
            <p className="mt-1 text-xs text-[#525C56]">{t.footerAddress}</p>
            <p className="mt-0.5 text-xs text-[#525C56]">{t.footerHours}</p>
          </div>
          <div className="flex flex-wrap items-center gap-6 text-xs text-[#525C56]">
            <a href="#catalog" className="hover:text-[#17211C]">
              {t.navProducts}
            </a>
            <a href="#wholesale" className="hover:text-[#17211C]">
              {t.navWholesale}
            </a>
            <button
              type="button"
              onClick={() => setOrdersOpen(true)}
              className="hover:text-[#17211C] cursor-pointer"
            >
              {t.navOrders}
            </button>
            <span>{t.footerRights}</span>
          </div>
        </div>
      </footer>

      <ProductDetailModal
        product={selectedProduct}
        lang={lang}
        priceTier={priceTier}
        onClose={() => setSelectedProduct(null)}
        onAddToBag={handleAddToBag}
      />

      <CartDrawer
        open={bagOpen}
        lang={lang}
        priceTier={priceTier}
        items={cart}
        onClose={() => setBagOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onPlaceOrder={handlePlaceOrder}
        onOpenOrders={() => setOrdersOpen(true)}
      />

      <OrdersDrawer
        open={ordersOpen}
        lang={lang}
        orders={orders}
        onClose={() => setOrdersOpen(false)}
      />
    </div>
  );
}
