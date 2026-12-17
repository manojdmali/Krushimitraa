import React, { useState } from 'react';
import { Box, Heart, Minus, Plus, ShoppingCart, Sprout, Star } from 'lucide-react';
import { Product } from '../types';
import { useLanguage } from '../i18n/LanguageContext';

interface ProductCardProps {
  product: Product;
  cartQuantity: number;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (product: Product, sourceEl?: HTMLElement | null) => void;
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
  const { t, getProductCopy, getCropLabel, formatText } = useLanguage();
  const [imgError, setImgError] = useState(false);
  const localized = getProductCopy(product);

  const cropText =
    product.crops.length > 0
      ? `${t.card.forCropsPrefix} ${product.crops
          .slice(0, 3)
          .map((c) => getCropLabel(c))
          .join(', ')}`
      : localized.originTag;

  return (
    <article className="group bg-white rounded-2xl border border-[#EAE3D5] overflow-hidden flex flex-col shadow-[0_2px_12px_rgba(27,59,43,0.04)] hover:shadow-[0_12px_28px_-6px_rgba(27,59,43,0.12)] hover:-translate-y-0.5 transition-all duration-200">
      {/* Clean Smooth Product Photo */}
      <div className="relative aspect-[4/3] bg-[#F7F4EE] overflow-hidden">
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
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/55 via-black/15 to-transparent" />
        </button>

        {/* Top-left Discount / Offer Tag */}
        <div className="absolute top-3 left-3 z-10 pointer-events-none flex items-center gap-1.5">
          {!product.inStock ? (
            <span className="inline-block px-2.5 py-1 rounded-lg text-[11px] font-bold tracking-wide bg-[#1E293B] text-[#FAF8F5]">
              {t.card.soldOutBadge}
            </span>
          ) : (
            <span className="inline-block px-2.5 py-1 rounded-lg text-xs font-bold tracking-wide bg-[#B91C1C] text-white tabular-nums shadow-xs">
              -{product.discountPercent}%
            </span>
          )}
        </div>

        {/* Top-right 3D & Wishlist Controls */}
        <div className="absolute top-2.5 right-2.5 z-10 flex items-center gap-1.5">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onInspectProduct(product, true);
            }}
            className="min-w-[38px] min-h-[38px] px-2.5 rounded-lg bg-white/95 text-[#1B3B2B] hover:bg-[#1B3B2B] hover:text-white border border-[#EAE3D5] inline-flex items-center justify-center gap-1 text-[11px] font-bold transition-colors cursor-pointer shadow-xs"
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
            className="min-w-[38px] min-h-[38px] rounded-lg bg-white/95 border border-[#EAE3D5] inline-flex items-center justify-center transition-colors hover:bg-white cursor-pointer shadow-xs"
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

        {/* Bottom-left Pack Size */}
        <div className="pointer-events-none absolute bottom-2.5 left-3 z-10">
          <span className="px-2.5 py-1 rounded-md bg-black/60 backdrop-blur-[2px] text-[11px] font-mono font-semibold text-[#FAF8F5]">
            {product.weight}
          </span>
        </div>
      </div>

      {/* Clear 3-Line Copy + High-Contrast Add to Cart Button */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col">
        {/* Line 1: Crisp Product Name */}
        <button
          type="button"
          onClick={() => onInspectProduct(product, false)}
          className="text-left cursor-pointer focus-visible:outline-none focus-visible:underline"
        >
          <h3 className="font-serif text-[18px] leading-snug font-bold text-[#111827] group-hover:text-[#1B3B2B] transition-colors line-clamp-2">
            {localized.name}
          </h3>
        </button>

        {/* Line 2: Clear What-It-Does Subtitle */}
        <p className="text-[14.5px] sm:text-[15px] leading-snug text-[#334155] font-medium mt-1.5 line-clamp-2">
          {localized.subtitle}
        </p>

        {/* Line 3: Target Crops Tag */}
        <div className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B3B2B] bg-[#F7F4EE] border border-[#EAE3D5] px-2.5 py-1.5 rounded-lg w-fit max-w-full">
          <Sprout className="w-3.5 h-3.5 text-[#C88A2E] shrink-0" />
          <span className="truncate">{cropText}</span>
        </div>

        {/* Rating + Verified Farmer Count */}
        <div className="flex items-center gap-1.5 mt-2.5 text-xs text-[#475569]">
          <Star className="w-3.5 h-3.5 fill-[#C88A2E] text-[#C88A2E] shrink-0" />
          <span className="font-bold text-[#1E293B] tabular-nums">{product.rating.toFixed(1)}</span>
          <span aria-hidden="true" className="text-[#CBD5E1]">|</span>
          <span className="font-medium tabular-nums">
            {formatText(t.card.farmersUsedShort, { count: product.farmerUsersCount })}
          </span>
        </div>

        {/* Price Row + Promoted High-Contrast Add to Cart Button */}
        <div className="mt-auto pt-4 space-y-3">
          <div className="flex items-center gap-2 tabular-nums">
            <span className="text-[22px] leading-none font-extrabold text-[#1B3B2B]">
              ₹{product.price}
            </span>
            <span className="text-sm text-[#94A3B8] line-through">₹{product.mrp}</span>
            <span className="ml-auto px-2 py-0.5 rounded-md bg-[#ECFDF5] border border-[#BBF7D0] text-[11px] font-bold text-[#15803D]">
              {formatText(t.modal.savePercent, { percent: product.discountPercent })}
            </span>
          </div>

          {!product.inStock ? (
            <button
              type="button"
              disabled
              className="w-full min-h-[52px] px-4 rounded-xl bg-[#E2E8F0] text-[#64748B] text-sm font-bold cursor-not-allowed"
            >
              {t.card.soldOut}
            </button>
          ) : cartQuantity > 0 ? (
            <div className="w-full min-h-[52px] inline-flex items-center justify-between rounded-xl border border-[#1B3B2B] bg-[#F2FBF5] overflow-hidden shadow-2xs px-2">
              <button
                type="button"
                onClick={() => onUpdateQty(product.id, -1)}
                className="min-w-[44px] min-h-[42px] inline-flex items-center justify-center bg-white border border-[#D4E2D8] text-[#1B3B2B] hover:bg-[#1B3B2B] hover:text-white rounded-lg transition-colors cursor-pointer"
                aria-label="Decrease quantity"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="text-sm font-extrabold text-[#1B3B2B] tabular-nums inline-flex items-center gap-1.5">
                <ShoppingCart className="w-4 h-4 text-[#15803D]" />
                <span>
                  {cartQuantity} {t.modal.inBag}
                </span>
              </span>
              <button
                type="button"
                onClick={() => onUpdateQty(product.id, 1)}
                className="min-w-[44px] min-h-[42px] inline-flex items-center justify-center bg-[#1B3B2B] text-white hover:bg-[#13291E] rounded-lg transition-colors cursor-pointer"
                aria-label="Increase quantity"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={(e) => onAddToCart(product, e.currentTarget)}
              className="group/btn w-full min-h-[52px] px-4 rounded-xl bg-[#1B3B2B] hover:bg-[#13291E] active:scale-[0.98] text-white shadow-[0_6px_16px_-4px_rgba(27,59,43,0.45)] text-[15px] font-bold inline-flex items-center justify-center gap-2.5 transition-all cursor-pointer whitespace-nowrap"
            >
              <span className="w-8 h-8 rounded-lg bg-[#E5B769] text-[#10241A] inline-flex items-center justify-center shrink-0 transition-transform group-hover/btn:scale-105">
                <ShoppingCart className="w-[18px] h-[18px] stroke-[2.4]" />
              </span>
              <span>{t.card.add}</span>
            </button>
          )}
        </div>
      </div>
    </article>
  );
};
