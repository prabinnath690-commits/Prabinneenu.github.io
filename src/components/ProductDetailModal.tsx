import { Check, Minus, Plus, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { formatINR, Language, PriceTier, Product, UI_COPY } from '../data/catalog';
import { ProductMedia } from './ProductMedia';

interface ProductDetailModalProps {
  product: Product | null;
  lang: Language;
  priceTier: PriceTier;
  onClose: () => void;
  onAddToBag: (productId: string, variantId: string, quantity: number) => void;
}

export function ProductDetailModal({
  product,
  lang,
  priceTier,
  onClose,
  onAddToBag,
}: ProductDetailModalProps) {
  const [selectedVariantId, setSelectedVariantId] = useState<string>('');
  const [qty, setQty] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedVariantId(product.variants[0]?.id ?? '');
      setQty(priceTier === 'wholesale' ? product.minWholesaleUnits : 1);
      setJustAdded(false);
    }
  }, [product, priceTier]);

  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  if (!product) return null;

  const t = UI_COPY[lang];
  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0];
  const activePrice =
    priceTier === 'wholesale' ? activeVariant.wholesalePrice : activeVariant.retailPrice;

  const handleAdd = () => {
    onAddToBag(product.id, activeVariant.id, qty);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1600);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl bg-white rounded-xl border border-[#E6E3DC] shadow-xl overflow-hidden max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-4 right-4 z-10 w-10 h-10 inline-flex items-center justify-center rounded-lg bg-white/90 border border-[#E6E3DC] text-[#17211C] hover:bg-[#EFECE6] cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Left media column */}
          <div className="bg-[#EFECE6] aspect-[4/3] md:aspect-auto md:min-h-[380px]">
            <ProductMedia
              src={product.image}
              alt={product.name[lang]}
              title={product.name[lang]}
            />
          </div>

          {/* Right contiguous purchase module */}
          <div className="p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#525C56]">
                <span>{product.categoryLabel[lang]}</span>
                <span aria-hidden="true">·</span>
                <span>{product.origin[lang]}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono">{product.sku}</span>
              </div>

              <h2
                id="pdp-title"
                className="mt-2 font-display text-2xl font-bold text-[#17211C] leading-snug"
              >
                {product.name[lang]}
              </h2>

              <p className="mt-3 text-sm text-[#525C56] leading-relaxed">
                {product.description[lang]}
              </p>

              <ul className="mt-4 space-y-1.5 border-t border-[#E6E3DC] pt-4 text-xs text-[#17211C]">
                {product.specs[lang].map((spec) => (
                  <li key={spec} className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#1B4D3E] shrink-0" aria-hidden="true" />
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4 border-t border-[#E6E3DC] pt-5">
              <div>
                <div className="text-xs font-medium text-[#525C56] mb-2">{t.packSize}</div>
                <div className="flex flex-wrap gap-2">
                  {product.variants.map((variant) => {
                    const selected = variant.id === activeVariant.id;
                    return (
                      <button
                        key={variant.id}
                        type="button"
                        onClick={() => setSelectedVariantId(variant.id)}
                        className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          selected
                            ? 'bg-[#1B4D3E] text-white border-[#1B4D3E]'
                            : 'bg-[#F8F7F4] text-[#17211C] border-[#E6E3DC] hover:border-[#1B4D3E]'
                        }`}
                      >
                        {variant.label[lang]}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-end justify-between gap-4">
                <div>
                  <div className="text-xs text-[#525C56]">
                    {priceTier === 'wholesale' ? t.wholesaleRate : t.retailRate} · {t.perUnit}
                  </div>
                  <div className="mt-0.5 flex items-baseline gap-2.5">
                    <span className="font-mono tabular-nums text-2xl font-semibold text-[#17211C]">
                      {formatINR(activePrice)}
                    </span>
                    {priceTier === 'wholesale' && (
                      <span className="font-mono tabular-nums text-xs text-[#525C56] line-through">
                        {formatINR(activeVariant.retailPrice)}
                      </span>
                    )}
                  </div>
                </div>

                {/* Quantity Stepper */}
                <div className="flex items-center border border-[#E6E3DC] rounded-lg bg-[#F8F7F4]">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    className="w-9 h-9 inline-flex items-center justify-center text-[#17211C] hover:bg-[#EFECE6] rounded-l-lg cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-10 text-center font-mono tabular-nums text-sm font-medium text-[#17211C]">
                    {qty}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setQty((q) => q + 1)}
                    className="w-9 h-9 inline-flex items-center justify-center text-[#17211C] hover:bg-[#EFECE6] rounded-r-lg cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className="w-full py-3 px-4 rounded-lg bg-[#1B4D3E] hover:bg-[#143B2F] text-white text-sm font-medium transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                {justAdded ? (
                  <>
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>
                      {t.addedFeedback} · {formatINR(activePrice * qty)}
                    </span>
                  </>
                ) : (
                  <span>
                    {t.addToBag} · {formatINR(activePrice * qty)}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
