import { ShoppingBag, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Language, UI_COPY } from '../data/catalog';

interface NavbarProps {
  lang: Language;
  bagCount: number;
  orderCount: number;
  onOpenBag: () => void;
  onOpenOrders: () => void;
}

export function Navbar({ lang, bagCount, orderCount, onOpenBag, onOpenOrders }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = UI_COPY[lang];

  return (
    <header className="sticky top-0 z-30 bg-[#F8F7F4]/95 backdrop-blur-sm border-b border-[#E6E3DC]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#"
          className="font-display text-xl font-bold tracking-tight text-[#17211C] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4D3E] rounded"
        >
          PNV Traders
        </a>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#525C56]"
        >
          <a
            href="#catalog"
            className="hover:text-[#17211C] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {t.navProducts}
          </a>
          <a
            href="#wholesale"
            className="hover:text-[#17211C] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {t.navWholesale}
          </a>
          <a
            href="#story"
            className="hover:text-[#17211C] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {t.navAbout}
          </a>
          <button
            type="button"
            onClick={onOpenOrders}
            className="hover:text-[#17211C] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.navOrders}
            {orderCount > 0 ? (
              <span className="ml-1.5 font-mono tabular-nums text-xs text-[#1B4D3E]">
                ({orderCount})
              </span>
            ) : null}
          </button>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenBag}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#1B4D3E] hover:bg-[#143B2F] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4D3E] focus-visible:ring-offset-2"
          >
            <ShoppingBag className="w-4 h-4" aria-hidden="true" />
            <span>{t.navBag}</span>
            <span className="font-mono tabular-nums text-xs bg-white/15 px-1.5 py-0.5 rounded">
              {bagCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E6E3DC] text-[#17211C] hover:bg-[#EFECE6] cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#E6E3DC] bg-[#F8F7F4] px-4 py-3 flex flex-col gap-2 text-sm font-medium text-[#525C56]">
          <a
            href="#catalog"
            onClick={() => setMobileMenuOpen(false)}
            className="py-2 px-2 hover:text-[#17211C] rounded"
          >
            {t.navProducts}
          </a>
          <a
            href="#wholesale"
            onClick={() => setMobileMenuOpen(false)}
            className="py-2 px-2 hover:text-[#17211C] rounded"
          >
            {t.navWholesale}
          </a>
          <a
            href="#story"
            onClick={() => setMobileMenuOpen(false)}
            className="py-2 px-2 hover:text-[#17211C] rounded"
          >
            {t.navAbout}
          </a>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenOrders();
            }}
            className="py-2 px-2 text-left hover:text-[#17211C] rounded cursor-pointer"
          >
            {t.navOrders} {orderCount > 0 ? `(${orderCount})` : ''}
          </button>
        </div>
      )}
    </header>
  );
}
