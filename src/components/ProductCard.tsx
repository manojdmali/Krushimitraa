import React, { useState } from 'react';
import { Box, Heart, Minus, Plus, ShoppingBag, Star } from 'lucide-react';
import { Product } from '../types';
import { useLanguage } from '../i18n/LanguageContext';

interface ProductCardProps {
  product: Product;
  cartQuantity: number;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (product: Product) => void;
  onUpdateQty: (productId: string, delta: number) => void;
  onInspectProduct: (product: Product, startIn3D: boolean) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  cartQuantity,
  isWishlisted,
  onToggleWishlist,
  onAddToCart,
  onUpdateQty,
  onInspectProduct,
}) => {
  const { t, getProductCopy } = useLanguage();
  const [imgError, setImgError] = useState(false);
  const localized = getProductCopy(product);

  return (
    <article className="group bg-white rounded-xl border border-[#E8E2D6] overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      {/* Media Container (4:3 uniform ratio) */}
      <div className="relative aspect-[4/3] bg-[#F3EFE8] overflow-hidden">
        <button
          type="button"
          onClick={() => onInspectProduct(product, false)}
          className="block w-full h-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1B3B2B]"
          aria-label={localized.name}
        >
          {!imgError ? (
            <img
              src={product.image}
              alt={`${localized.name} — ${localized.originRegion}`}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className={`w-full h-full object-cover ${
                product.imagePosition ?? 'object-center'
              } transition-transform duration-500 ease-out group-hover:scale-105 ${
                !product.inStock ? 'opacity-75 grayscale-[30%]' : ''
              }`}
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-[#F3EFE8] to-[#E5DDD0] flex flex-col items-center justify-center p-6 text-center">
              <span className="font-serif text-lg font-semibold text-[#1B3B2B]">
                {localized.name}
              </span>
              <span className="text-xs text-[#64748B] mt-1">{localized.originRegion}</span>
            </div>
          )}

          {/* Subtle bottom contrast scrim for origin tag */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/65 via-black/25 to-transparent" />
        </button>

        {/* Top-left Discount Badge or SOLD OUT */}
        <div className="absolute top-3 left-3 z-10 pointer-events-none">
          {!product.inStock ? (
            <span className="inline-block px-2.5 py-1 rounded text-[11px] font-bold tracking-wide bg-[#1E293B] text-[#FAF8F5]">
              {t.card.soldOutBadge}
            </span>
          ) : (
            <span className="inline-block px-2.5 py-1 rounded text-[11px] font-bold tracking-wide bg-[#B91C1C] text-white tabular-nums">
              -{product.discountPercent}%
            </span>
          )}
        </div>

        {/* Top-right 3D View & Wishlist Controls */}
        <div className="absolute top-2.5 right-2.5 z-10 flex items-center gap-1.5">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onInspectProduct(product, true);
            }}
            className="min-w-[38px] min-h-[38px] px-2 rounded-lg bg-white/95 text-[#1B3B2B] hover:bg-[#1B3B2B] hover:text-white border border-[#E6DFD3] inline-flex items-center justify-center gap-1 text-[11px] font-bold transition-colors cursor-pointer shadow-xs"
            aria-label={`${localized.name} 3D`}
            title={t.modal.interactive3D}
          >
            <Box className="w-3.5 h-3.5" />
            <span>{t.card.view3D}</span>
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleWishlist(product.id);
            }}
            className="min-w-[38px] min-h-[38px] rounded-lg bg-white/95 border border-[#E6DFD3] inline-flex items-center justify-center transition-colors hover:bg-white cursor-pointer shadow-xs"
            aria-label={localized.name}
            aria-pressed={isWishlisted}
          >
            <Heart
              className={`w-4 h-4 transition-colors ${
                isWishlisted ? 'fill-[#B91C1C] text-[#B91C1C]' : 'text-[#475569]'
              }`}
            />
          </button>
        </div>

        {/* Bottom-left Origin/Process Tag */}
        <div className="pointer-events-none absolute bottom-2.5 left-3 z-10">
          <span className="text-[11px] font-semibold tracking-wider text-[#FAF8F5]">
            {localized.originTag}
          </span>
        </div>
      </div>

      {/* Product Body */}
      <div className="p-4 flex-1 flex flex-col">
        {/* Micro-header + Weight/Volume aligned right */}
        <div className="flex items-center justify-between gap-2 text-[11px] font-semibold tracking-wide mb-1.5">
          <span className="text-[#C88A2E] truncate">{localized.microHeader}</span>
          <span className="text-[#64748B] font-mono tabular-nums whitespace-nowrap shrink-0">
            {product.weight}
          </span>
        </div>

        {/* Bold Product Title */}
        <button
          type="button"
          onClick={() => onInspectProduct(product, false)}
          className="text-left cursor-pointer focus-visible:outline-none focus-visible:underline"
        >
          <h3 className="font-serif text-[17px] leading-snug font-semibold text-[#1E293B] group-hover:text-[#1B3B2B] transition-colors line-clamp-1">
            {localized.name}
          </h3>
        </button>

        {/* 1-Line Subtitle */}
        <p className="text-xs text-[#64748B] mt-1 line-clamp-1">{localized.subtitle}</p>

        {/* 5-Star Rating & Review Count */}
        <div className="flex items-center gap-1.5 mt-3">
          <div className="flex items-center gap-0.5" aria-label={`${product.rating} / 5`}>
            {Array.from({ length: 5 }).map((_, idx) => (
              <Star
                key={idx}
                className={`w-3.5 h-3.5 ${
                  idx < Math.round(product.rating)
                    ? 'fill-[#C88A2E] text-[#C88A2E]'
                    : 'text-[#CBD5E1]'
                }`}
              />
            ))}
          </div>
          <span className="text-xs font-semibold text-[#1E293B] tabular-nums">
            {product.rating.toFixed(1)}
          </span>
          <span className="text-xs text-[#64748B] tabular-nums">({product.reviewCount})</span>
        </div>

        {/* Price + Highlighted Add to Cart CTA */}
        <div className="mt-auto pt-4 flex items-center justify-between gap-2.5">
          <div className="flex items-baseline gap-1.5 tabular-nums min-w-0">
            <span className="text-lg font-bold text-[#1E293B]">₹{product.price}</span>
            <span className="text-xs text-[#94A3B8] line-through">₹{product.mrp}</span>
          </div>

          {!product.inStock ? (
            <button
              type="button"
              disabled
              className="min-h-[40px] px-3.5 rounded-xl bg-[#E2E8F0] text-[#64748B] text-xs font-semibold cursor-not-allowed whitespace-nowrap shrink-0"
            >
              {t.card.soldOut}
            </button>
          ) : cartQuantity > 0 ? (
            <div className="inline-flex items-center rounded-xl border-2 border-[#1B3B2B] bg-[#FAF8F5] overflow-hidden shadow-2xs shrink-0">
              <button
                type="button"
                onClick={() => onUpdateQty(product.id, -1)}
                className="min-w-[34px] min-h-[38px] inline-flex items-center justify-center text-[#1B3B2B] hover:bg-[#EFEAE0] transition-colors cursor-pointer"
                aria-label="Decrease quantity"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="w-7 text-center text-xs font-bold text-[#1B3B2B] tabular-nums">
                {cartQuantity}
              </span>
              <button
                type="button"
                onClick={() => onUpdateQty(product.id, 1)}
                className="min-w-[34px] min-h-[38px] inline-flex items-center justify-center text-[#1B3B2B] hover:bg-[#EFEAE0] transition-colors cursor-pointer"
                aria-label="Increase quantity"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => onAddToCart(product)}
              className="min-h-[42px] px-3.5 sm:px-4 rounded-xl bg-[#E5B769] hover:bg-[#D4A24E] hover:-translate-y-0.5 active:scale-[0.97] text-[#10241A] border border-[#C88A2E]/60 shadow-[0_4px_14px_-2px_rgba(200,138,46,0.45)] text-xs font-bold inline-flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap shrink-0"
            >
              <ShoppingBag className="w-3.5 h-3.5 shrink-0" />
              <span>{t.card.add}</span>
            </button>
          )}
        </div>
      </div>
    </article>
  );
};
