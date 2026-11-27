import { CheckCircle2, ClipboardList, X } from 'lucide-react';
import { useEffect } from 'react';
import { formatINR, Language, PlacedOrder, UI_COPY } from '../data/catalog';

interface OrdersDrawerProps {
  open: boolean;
  lang: Language;
  orders: PlacedOrder[];
  onClose: () => void;
}

export function OrdersDrawer({ open, lang, orders, onClose }: OrdersDrawerProps) {
  const t = UI_COPY[lang];

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45"
      role="dialog"
      aria-modal="true"
      aria-labelledby="orders-drawer-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-white h-full flex flex-col border-l border-[#E6E3DC] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-[#E6E3DC] flex items-center justify-between gap-4">
          <h2 id="orders-drawer-title" className="font-display text-lg font-bold text-[#17211C]">
            {t.ordersTitle}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close orders"
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-[#E6E3DC] text-[#17211C] hover:bg-[#EFECE6] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {orders.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-16">
              <div className="w-12 h-12 rounded-xl bg-[#F8F7F4] border border-[#E6E3DC] flex items-center justify-center text-[#525C56] mb-4">
                <ClipboardList className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="text-base font-semibold text-[#17211C]">{t.ordersEmptyTitle}</h3>
              <p className="mt-1.5 text-sm text-[#525C56] max-w-xs">{t.ordersEmptyDesc}</p>
              <a
                href="#catalog"
                onClick={onClose}
                className="mt-6 px-4 py-2.5 rounded-lg bg-[#1B4D3E] text-white text-sm font-medium hover:bg-[#143B2F] transition-colors"
              >
                {t.browseProducts}
              </a>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => (
                <article
                  key={order.id}
                  className="p-5 rounded-xl border border-[#E6E3DC] bg-[#F8F7F4] space-y-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="font-mono text-xs font-semibold text-[#17211C]">
                        {order.id}
                      </div>
                      <div className="text-xs text-[#525C56] mt-0.5">
                        {new Date(order.createdAt).toLocaleString(
                          lang === 'ml' ? 'ml-IN' : 'en-IN',
                          { dateStyle: 'medium', timeStyle: 'short' }
                        )}
                      </div>
                    </div>
                    <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1B4D3E]">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{t.orderStatusConfirmed}</span>
                    </div>
                  </div>

                  <div className="border-t border-[#E6E3DC] pt-3 space-y-1.5 text-sm">
                    {order.items.map((item, i) => (
                      <div key={`${item.productId}-${i}`} className="flex justify-between gap-2">
                        <span className="text-[#17211C]">
                          {item.productName[lang]} ({item.variantLabel[lang]}) × {item.quantity}
                        </span>
                        <span className="font-mono tabular-nums text-[#17211C] shrink-0">
                          {formatINR(item.unitPrice * item.quantity)}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-[#E6E3DC] pt-3 flex items-center justify-between text-sm">
                    <span className="text-xs text-[#525C56]">
                      {order.customerName} ·{' '}
                      {order.paymentMethod === 'cod' ? t.codLabel : t.upiLabel}
                    </span>
                    <span className="font-mono tabular-nums font-semibold text-[#17211C]">
                      {formatINR(order.total)}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
