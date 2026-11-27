import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import {
  CartItem,
  formatINR,
  FREE_DELIVERY_THRESHOLD,
  Language,
  PlacedOrder,
  PriceTier,
  PRODUCTS,
  STANDARD_DELIVERY_FEE,
  UI_COPY,
} from '../data/catalog';
import { ProductMedia } from './ProductMedia';

interface CartDrawerProps {
  open: boolean;
  lang: Language;
  priceTier: PriceTier;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (productId: string, variantId: string, delta: number) => void;
  onRemoveItem: (productId: string, variantId: string) => void;
  onPlaceOrder: (order: Omit<PlacedOrder, 'id' | 'createdAt' | 'status'>) => PlacedOrder;
  onOpenOrders: () => void;
}

export function CartDrawer({
  open,
  lang,
  priceTier,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onPlaceOrder,
  onOpenOrders,
}: CartDrawerProps) {
  const t = UI_COPY[lang];
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [pinCode, setPinCode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'upi'>('cod');
  const [formError, setFormError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<PlacedOrder | null>(null);

  useEffect(() => {
    if (!open) {
      setConfirmedOrder(null);
      setFormError('');
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const detailedItems = items
    .map((item) => {
      const product = PRODUCTS.find((p) => p.id === item.productId);
      const variant = product?.variants.find((v) => v.id === item.variantId);
      if (!product || !variant) return null;
      const unitPrice =
        priceTier === 'wholesale' ? variant.wholesalePrice : variant.retailPrice;
      return {
        ...item,
        product,
        variant,
        unitPrice,
        lineTotal: unitPrice * item.quantity,
      };
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  const subtotal = detailedItems.reduce((sum, entry) => sum + entry.lineTotal, 0);
  const deliveryFee =
    subtotal === 0 || subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : STANDARD_DELIVERY_FEE;
  const total = subtotal + deliveryFee;
  const remainingForFree = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || phone.trim().length < 10 || !address.trim() || pinCode.trim().length < 6) {
      setFormError(
        lang === 'ml'
          ? 'ദയവായി പേര്, 10 അക്ക ഫോൺ നമ്പർ, വിലാസം, 6 അക്ക പിൻ കോഡ് എന്നിവ നൽകുക.'
          : 'Please enter your name, 10-digit phone, delivery address, and 6-digit PIN code.'
      );
      return;
    }

    setFormError('');
    const created = onPlaceOrder({
      customerName: customerName.trim(),
      phone: phone.trim(),
      address: address.trim(),
      pinCode: pinCode.trim(),
      paymentMethod,
      priceTier,
      items: detailedItems.map((entry) => ({
        productId: entry.product.id,
        productName: entry.product.name,
        variantLabel: entry.variant.label,
        unitPrice: entry.unitPrice,
        quantity: entry.quantity,
      })),
      subtotal,
      deliveryFee,
      total,
    });
    setConfirmedOrder(created);
    setCustomerName('');
    setPhone('');
    setAddress('');
    setPinCode('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45"
      role="dialog"
      aria-modal="true"
      aria-labelledby="bag-drawer-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-white h-full flex flex-col border-l border-[#E6E3DC] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-[#E6E3DC] flex items-center justify-between gap-4">
          <h2 id="bag-drawer-title" className="font-display text-lg font-bold text-[#17211C]">
            {confirmedOrder ? t.orderConfirmedTitle : t.bagTitle}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close bag"
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-[#E6E3DC] text-[#17211C] hover:bg-[#EFECE6] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {confirmedOrder ? (
            <div className="space-y-6">
              <div className="p-5 rounded-xl bg-[#F8F7F4] border border-[#E6E3DC]">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#1B4D3E] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="font-mono text-xs text-[#1B4D3E] font-semibold">
                      {confirmedOrder.id}
                    </div>
                    <h3 className="mt-1 text-base font-semibold text-[#17211C]">
                      {t.orderConfirmedTitle}
                    </h3>
                    <p className="mt-1 text-sm text-[#525C56]">{t.orderConfirmedSub}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-[#525C56]">
                  <span>{t.customerName}</span>
                  <span className="font-medium text-[#17211C]">{confirmedOrder.customerName}</span>
                </div>
                <div className="flex justify-between text-[#525C56]">
                  <span>{t.phoneLabel}</span>
                  <span className="font-mono tabular-nums text-[#17211C]">
                    {confirmedOrder.phone}
                  </span>
                </div>
                <div className="flex justify-between gap-4 text-[#525C56]">
                  <span className="shrink-0">{t.addressLabel}</span>
                  <span className="text-right text-[#17211C]">
                    {confirmedOrder.address}, {confirmedOrder.pinCode}
                  </span>
                </div>
              </div>

              <div className="border-t border-[#E6E3DC] pt-4 space-y-2.5">
                {confirmedOrder.items.map((item, idx) => (
                  <div key={`${item.productId}-${idx}`} className="flex justify-between text-sm">
                    <span className="text-[#17211C]">
                      {item.productName[lang]} ({item.variantLabel[lang]}) × {item.quantity}
                    </span>
                    <span className="font-mono tabular-nums text-[#17211C]">
                      {formatINR(item.unitPrice * item.quantity)}
                    </span>
                  </div>
                ))}
                <div className="border-t border-[#E6E3DC] pt-3 flex justify-between font-semibold text-[#17211C]">
                  <span>{t.total}</span>
                  <span className="font-mono tabular-nums">{formatINR(confirmedOrder.total)}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenOrders();
                }}
                className="w-full py-3 px-4 rounded-lg bg-[#1B4D3E] hover:bg-[#143B2F] text-white text-sm font-medium transition-colors cursor-pointer"
              >
                {t.viewOrdersBtn}
              </button>
            </div>
          ) : detailedItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-16">
              <div className="w-12 h-12 rounded-xl bg-[#F8F7F4] border border-[#E6E3DC] flex items-center justify-center text-[#525C56] mb-4">
                <ShoppingBag className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="text-base font-semibold text-[#17211C]">{t.bagEmptyTitle}</h3>
              <p className="mt-1.5 text-sm text-[#525C56] max-w-xs">{t.bagEmptyDesc}</p>
              <a
                href="#catalog"
                onClick={onClose}
                className="mt-6 px-4 py-2.5 rounded-lg bg-[#1B4D3E] text-white text-sm font-medium hover:bg-[#143B2F] transition-colors"
              >
                {t.browseProducts}
              </a>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Free delivery progress */}
              <div className="p-3.5 rounded-lg bg-[#F8F7F4] border border-[#E6E3DC] text-xs text-[#17211C]">
                {remainingForFree === 0 ? (
                  <span className="font-medium text-[#1B4D3E]">{t.freeDeliveryUnlocked}</span>
                ) : (
                  <span>
                    {t.freeDeliveryRemaining}{' '}
                    <span className="font-mono tabular-nums font-semibold">
                      {formatINR(remainingForFree)}
                    </span>
                  </span>
                )}
              </div>

              {/* Itemized list */}
              <div className="divide-y divide-[#E6E3DC]">
                {detailedItems.map((entry) => (
                  <div
                    key={`${entry.productId}-${entry.variantId}`}
                    className="py-4 flex gap-4"
                  >
                    <div className="w-20 h-16 rounded-lg overflow-hidden bg-[#EFECE6] shrink-0">
                      <ProductMedia
                        src={entry.product.image}
                        alt={entry.product.name[lang]}
                        title={entry.product.name[lang]}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="text-sm font-semibold text-[#17211C] truncate">
                            {entry.product.name[lang]}
                          </h3>
                          <p className="text-xs text-[#525C56]">
                            {entry.variant.label[lang]} ·{' '}
                            <span className="font-mono tabular-nums">
                              {formatINR(entry.unitPrice)}
                            </span>
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(entry.productId, entry.variantId)}
                          aria-label={`Remove ${entry.product.name[lang]}`}
                          className="p-1.5 text-[#525C56] hover:text-[#9E2A2B] cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="mt-2.5 flex items-center justify-between">
                        <div className="flex items-center border border-[#E6E3DC] rounded-md bg-[#F8F7F4]">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(entry.productId, entry.variantId, -1)}
                            aria-label="Decrease item quantity"
                            className="w-7 h-7 inline-flex items-center justify-center text-[#17211C] hover:bg-[#EFECE6] cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-8 text-center font-mono tabular-nums text-xs font-medium">
                            {entry.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(entry.productId, entry.variantId, 1)}
                            aria-label="Increase item quantity"
                            className="w-7 h-7 inline-flex items-center justify-center text-[#17211C] hover:bg-[#EFECE6] cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <span className="font-mono tabular-nums text-sm font-semibold text-[#17211C]">
                          {formatINR(entry.lineTotal)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Totals */}
              <div className="border-t border-[#E6E3DC] pt-4 space-y-2 text-sm">
                <div className="flex justify-between text-[#525C56]">
                  <span>{t.subtotal}</span>
                  <span className="font-mono tabular-nums text-[#17211C]">
                    {formatINR(subtotal)}
                  </span>
                </div>
                <div className="flex justify-between text-[#525C56]">
                  <span>{t.deliveryFee}</span>
                  <span className="font-mono tabular-nums text-[#17211C]">
                    {deliveryFee === 0 ? t.free : formatINR(deliveryFee)}
                  </span>
                </div>
                <div className="flex justify-between pt-2 border-t border-[#E6E3DC] text-base font-semibold text-[#17211C]">
                  <span>{t.total}</span>
                  <span className="font-mono tabular-nums">{formatINR(total)}</span>
                </div>
              </div>

              {/* COD / UPI Checkout Form */}
              <form onSubmit={handleSubmit} className="border-t border-[#E6E3DC] pt-5 space-y-4">
                <h3 className="text-sm font-semibold text-[#17211C]">{t.checkoutTitle}</h3>

                {formError && (
                  <p className="text-xs text-[#9E2A2B] bg-[#9E2A2B]/8 border border-[#9E2A2B]/25 rounded-lg px-3 py-2">
                    {formError}
                  </p>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-[#525C56] mb-1">
                      {t.customerName}
                    </label>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full px-3 py-2 text-sm rounded-lg border border-[#E6E3DC] bg-[#F8F7F4] text-[#17211C] focus:outline-none focus:border-[#1B4D3E]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#525C56] mb-1">
                      {t.phoneLabel}
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="98470 00000"
                      className="w-full px-3 py-2 text-sm font-mono rounded-lg border border-[#E6E3DC] bg-[#F8F7F4] text-[#17211C] focus:outline-none focus:border-[#1B4D3E]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#525C56] mb-1">
                    {t.addressLabel}
                  </label>
                  <textarea
                    required
                    rows={2}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-[#E6E3DC] bg-[#F8F7F4] text-[#17211C] focus:outline-none focus:border-[#1B4D3E]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-[#525C56] mb-1">
                      {t.pinLabel}
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={6}
                      value={pinCode}
                      onChange={(e) => setPinCode(e.target.value.replace(/\D/g, ''))}
                      placeholder="680001"
                      className="w-full px-3 py-2 text-sm font-mono rounded-lg border border-[#E6E3DC] bg-[#F8F7F4] text-[#17211C] focus:outline-none focus:border-[#1B4D3E]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#525C56] mb-1">
                      {t.paymentMethodLabel}
                    </label>
                    <div className="grid grid-cols-2 gap-1.5">
                      <button
                        type="button"
                        onClick={() => setPaymentMethod('cod')}
                        className={`px-2.5 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer truncate ${
                          paymentMethod === 'cod'
                            ? 'bg-[#1B4D3E] text-white border-[#1B4D3E]'
                            : 'bg-[#F8F7F4] text-[#17211C] border-[#E6E3DC]'
                        }`}
                      >
                        COD
                      </button>
                      <button
                        type="button"
                        onClick={() => setPaymentMethod('upi')}
                        className={`px-2.5 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer truncate ${
                          paymentMethod === 'upi'
                            ? 'bg-[#1B4D3E] text-white border-[#1B4D3E]'
                            : 'bg-[#F8F7F4] text-[#17211C] border-[#E6E3DC]'
                        }`}
                      >
                        UPI
                      </button>
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 px-4 rounded-lg bg-[#1B4D3E] hover:bg-[#143B2F] text-white text-sm font-medium transition-colors cursor-pointer"
                >
                  {t.placeOrder} · {formatINR(total)}
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
