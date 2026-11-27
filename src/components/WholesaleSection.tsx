import { CheckCircle2 } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { formatINR, Language, PRODUCTS, UI_COPY } from '../data/catalog';

interface WholesaleSectionProps {
  lang: Language;
}

export function WholesaleSection({ lang }: WholesaleSectionProps) {
  const t = UI_COPY[lang];
  const [selectedProductId, setSelectedProductId] = useState(PRODUCTS[0].id);
  const selectedProduct = PRODUCTS.find((p) => p.id === selectedProductId) ?? PRODUCTS[0];

  const [selectedVariantId, setSelectedVariantId] = useState(
    selectedProduct.variants[selectedProduct.variants.length - 1].id
  );
  const activeVariant =
    selectedProduct.variants.find((v) => v.id === selectedVariantId) ??
    selectedProduct.variants[selectedProduct.variants.length - 1];

  const [cartons, setCartons] = useState(10);
  const [businessName, setBusinessName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [quoteRef, setQuoteRef] = useState<string | null>(null);

  const handleProductChange = (newId: string) => {
    setSelectedProductId(newId);
    const nextProd = PRODUCTS.find((p) => p.id === newId) ?? PRODUCTS[0];
    setSelectedVariantId(nextProd.variants[nextProd.variants.length - 1].id);
  };

  const wholesaleTotal = activeVariant.wholesalePrice * cartons;
  const retailEquivalent = activeVariant.retailPrice * cartons;
  const savings = retailEquivalent - wholesaleTotal;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!businessName.trim() || contactPhone.trim().length < 10) return;
    const refId = `TRD-${Math.floor(1000 + Math.random() * 9000)}`;
    setQuoteRef(refId);
    setBusinessName('');
    setContactPhone('');
  };

  return (
    <section id="wholesale" className="py-16 sm:py-20 border-t border-[#E6E3DC]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Story & Trade Heritage Column */}
        <div id="story" className="lg:col-span-6 space-y-6">
          <div>
            <p className="text-xs font-medium text-[#1B4D3E]">{t.wholesaleSectionKicker}</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#17211C] leading-tight [text-wrap:balance]">
              {t.wholesaleSectionTitle}
            </h2>
            <p className="mt-4 text-base text-[#525C56] leading-relaxed">
              {t.wholesaleSectionDesc}
            </p>
          </div>

          <div className="border-t border-[#E6E3DC] pt-6 space-y-4">
            <h3 className="font-display text-xl font-bold text-[#17211C]">{t.storyTitle}</h3>
            <p className="text-sm text-[#525C56] leading-relaxed">{t.storyBody}</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              {t.storyHighlights.map((item) => (
                <div key={item.title} className="pt-3 border-t border-[#E6E3DC]">
                  <div className="text-sm font-semibold text-[#17211C]">{item.title}</div>
                  <p className="mt-1 text-xs text-[#525C56] leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Interactive Wholesale Estimator & Quote Form */}
        <div className="lg:col-span-6 bg-white rounded-xl border border-[#E6E3DC] p-6 sm:p-8">
          <h3 className="font-display text-xl font-bold text-[#17211C]">{t.calculatorTitle}</h3>

          {quoteRef ? (
            <div className="mt-6 p-6 rounded-xl bg-[#F8F7F4] border border-[#E6E3DC] space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-[#1B4D3E] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <div className="font-mono text-xs font-semibold text-[#1B4D3E]">{quoteRef}</div>
                  <h4 className="mt-1 text-base font-semibold text-[#17211C]">
                    {t.quoteSuccessTitle}
                  </h4>
                  <p className="mt-1 text-sm text-[#525C56]">{t.quoteSuccessBody}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setQuoteRef(null)}
                className="px-4 py-2 text-xs font-medium rounded-lg border border-[#E6E3DC] bg-white hover:bg-[#EFECE6] text-[#17211C] cursor-pointer"
              >
                {t.newQuote}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div>
                <label className="block text-xs font-medium text-[#525C56] mb-1.5">
                  {t.selectProduct}
                </label>
                <select
                  value={selectedProductId}
                  onChange={(e) => handleProductChange(e.target.value)}
                  className="w-full px-3 py-2.5 text-sm rounded-lg border border-[#E6E3DC] bg-[#F8F7F4] text-[#17211C] focus:outline-none focus:border-[#1B4D3E]"
                >
                  {PRODUCTS.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name[lang]}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#525C56] mb-1.5">
                    {t.selectPack}
                  </label>
                  <select
                    value={activeVariant.id}
                    onChange={(e) => setSelectedVariantId(e.target.value)}
                    className="w-full px-3 py-2.5 text-sm rounded-lg border border-[#E6E3DC] bg-[#F8F7F4] text-[#17211C] focus:outline-none focus:border-[#1B4D3E]"
                  >
                    {selectedProduct.variants.map((v) => (
                      <option key={v.id} value={v.id}>
                        {v.label[lang]} — {formatINR(v.wholesalePrice)}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#525C56] mb-1.5">
                    {t.cartonQty}
                  </label>
                  <input
                    type="number"
                    min={selectedProduct.minWholesaleUnits}
                    max={500}
                    value={cartons}
                    onChange={(e) =>
                      setCartons(Math.max(selectedProduct.minWholesaleUnits, Number(e.target.value) || 1))
                    }
                    className="w-full px-3 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-[#E6E3DC] bg-[#F8F7F4] text-[#17211C] focus:outline-none focus:border-[#1B4D3E]"
                  />
                </div>
              </div>

              <div className="p-4 rounded-lg bg-[#F8F7F4] border border-[#E6E3DC] flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="text-xs text-[#525C56]">{t.estimatedTotal}</div>
                  <div className="font-mono tabular-nums text-2xl font-semibold text-[#17211C]">
                    {formatINR(wholesaleTotal)}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-[#525C56]">{t.youSave}</div>
                  <div className="font-mono tabular-nums text-sm font-semibold text-[#1B4D3E]">
                    {formatINR(savings)}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-[#525C56] mb-1">
                    {t.businessName}
                  </label>
                  <input
                    type="text"
                    required
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-[#E6E3DC] bg-[#F8F7F4] text-[#17211C] focus:outline-none focus:border-[#1B4D3E]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#525C56] mb-1">
                    {t.contactPhone}
                  </label>
                  <input
                    type="tel"
                    required
                    value={contactPhone}
                    onChange={(e) => setContactPhone(e.target.value)}
                    placeholder="98470 00000"
                    className="w-full px-3 py-2 text-sm font-mono rounded-lg border border-[#E6E3DC] bg-[#F8F7F4] text-[#17211C] focus:outline-none focus:border-[#1B4D3E]"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 px-4 rounded-lg bg-[#1B4D3E] hover:bg-[#143B2F] text-white text-sm font-medium transition-colors cursor-pointer"
              >
                {t.submitQuote}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
