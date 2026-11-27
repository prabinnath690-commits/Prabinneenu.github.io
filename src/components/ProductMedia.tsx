import { Package } from 'lucide-react';
import { useState } from 'react';

interface ProductMediaProps {
  src: string;
  alt: string;
  title: string;
  className?: string;
}

export function ProductMedia({ src, alt, title, className = '' }: ProductMediaProps) {
  const [hasError, setHasError] = useState(false);

  if (src === 'crate-svg') {
    return (
      <div
        className={`relative w-full h-full bg-[#EFECE6] flex items-center justify-center p-6 overflow-hidden ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg
          viewBox="0 0 360 270"
          className="w-full h-full max-w-[300px] max-h-[225px]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect x="30" y="54" width="300" height="170" rx="6" fill="#FAF8F4" stroke="#C9BFA9" strokeWidth="2" />
          <line x1="30" y1="98" x2="330" y2="98" stroke="#D8D0BE" strokeWidth="1.5" />
          <line x1="30" y1="180" x2="330" y2="180" stroke="#D8D0BE" strokeWidth="1.5" />
          {/* Inner Provision Jars & Sacks */}
          <rect x="64" y="108" width="66" height="62" rx="4" fill="#E6DEC8" stroke="#A6987A" strokeWidth="1.5" />
          <path d="M74 108 V94 H120 V108" stroke="#8C7D60" strokeWidth="1.5" fill="#F2ECE0" />
          <rect x="148" y="84" width="64" height="86" rx="6" fill="#1B4D3E" />
          <rect x="158" y="102" width="44" height="44" rx="2" fill="#F8F7F4" />
          <circle cx="180" cy="124" r="10" stroke="#1B4D3E" strokeWidth="1.5" fill="none" />
          <rect x="230" y="96" width="66" height="74" rx="4" fill="#D5BA8A" stroke="#8A6525" strokeWidth="1.5" />
          <circle cx="263" cy="133" r="15" fill="#FAF8F4" stroke="#8A6525" strokeWidth="1.5" />
          <text
            x="180"
            y="206"
            textAnchor="middle"
            fill="#17211C"
            fontSize="12"
            fontWeight="600"
            letterSpacing="2"
          >
            PNV TRADERS · THRISSUR
          </text>
        </svg>
      </div>
    );
  }

  if (hasError) {
    return (
      <div
        className={`w-full h-full bg-gradient-to-br from-[#EFECE6] to-[#E3DED3] flex flex-col items-center justify-center p-6 text-center ${className}`}
      >
        <Package className="w-8 h-8 text-[#1B4D3E] mb-2" aria-hidden="true" />
        <p className="text-sm font-medium text-[#17211C]">{title}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`w-full h-full object-cover ${className}`}
    />
  );
}
