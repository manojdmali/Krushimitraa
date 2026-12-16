import React, { useState } from 'react';
import {
  Box,
  CheckCircle2,
  FlaskConical,
  Heart,
  Image as ImageIcon,
  MapPin,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Star,
  X,
} from 'lucide-react';
import { Product } from '../types';
import { Product3DViewer } from './Product3DViewer';
import { useLanguage } from '../i18n/LanguageContext';

interface ProductDetailModalProps {
  product: Product | null;
  initialMode: '3d' | 'photo';
  cartQuantity: number;
  isWishlisted: boolean;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
  onUpdateQty: (productId: string, delta: number) => void;
  onToggleWishlist: (productId: string) => void;
  onAskWhatsApp: (product: Product) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  initialMode,
  cartQuantity,
  isWishlisted,
  onClose,
  onAddToCart,
  onUpdateQty,
  onToggleWishlist,
  onAskWhatsApp,
}) => {
  const { t, getProductCopy, formatText } = useLanguage();
  const [viewMode, setViewMode] = useState<'3d' | 'photo'>(initialMode);
  const [showFullReport, setShowFullReport] = useState(false);

  if (!product) return null;

  const localized = getProductCopy(product);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/55 p-0 sm:p-4 lg:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={localized.name}
    >
      <div className="absolute inset-0" onClick={onClose} />
      <div className="relative w-full max-w-5xl max-h-[94vh] bg-[#FAF8F5] rounded-t-3xl sm:rounded-2xl overflow-hidden shadow-2xl flex flex-col lg:grid lg:grid-cols-12">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3 right-3 z-30 min-w-[40px] min-h-[40px] rounded-full bg-white/95 border border-[#E6DFD3] text-[#1E293B] hover:bg-[#EFEAE0] inline-flex items-center justify-center cursor-pointer shadow-xs"
          aria-label="Close product preview"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Stage: Interactive Three.js 3D Viewer OR Studio Photo */}
        <div className="lg:col-span-7 bg-[#F3EFE8] flex flex-col">
          <div className="px-4 py-3 border-b border-[#E6DFD3] bg-white flex items-center justify-between gap-2">
            <div className="inline-flex items-center p-1 rounded-lg bg-[#F3EFE8]">
              <button
                type="button"
                onClick={() => setViewMode('3d')}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                  viewMode === '3d'
                    ? 'bg-[#1B3B2B] text-[#FAF8F5]'
                    : 'text-[#475569] hover:text-[#1E293B]'
                }`}
              >
                <Box className="w-3.5 h-3.5" />
                <span>{t.modal.interactive3D}</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('photo')}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                  viewMode === 'photo'
                    ? 'bg-[#1B3B2B] text-[#FAF8F5]'
                    : 'text-[#475569] hover:text-[#1E293B]'
                }`}
              >
                <ImageIcon className="w-3.5 h-3.5" />
                <span>{t.modal.studioPhoto}</span>
              </button>
            </div>

            <span className="hidden sm:inline text-xs text-[#64748B] font-mono tabular-nums pr-10 lg:pr-0">
              {t.modal.batch} {product.labReport.batchCode}
            </span>
          </div>

          <div className="relative h-[320px] sm:h-[380px] lg:h-[520px] w-full">
            {viewMode === '3d' ? (
              <Product3DViewer product={product} className="w-full h-full" />
            ) : (
              <img
                src={product.image}
                alt={localized.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            )}
          </div>
        </div>

        {/* Right Contiguous Purchase & NMR Provenance Module */}
        <div className="lg:col-span-5 overflow-y-auto p-5 sm:p-6 flex flex-col bg-white border-t lg:border-t-0 lg:border-l border-[#E6DFD3]">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#C88A2E] tracking-wide">
            <span>{localized.microHeader}</span>
            <span aria-hidden="true" className="text-[#CBD5E1]">·</span>
            <span className="text-[#475569] font-mono">{product.weight}</span>
          </div>

          <h2 className="font-serif text-2xl font-semibold text-[#1E293B] mt-1.5 text-balance pr-8">
            {localized.name}
          </h2>

          <div className="flex items-center gap-2 mt-2">
            <div className="flex items-center gap-0.5">
              {Array.from({ length: 5 }).map((_, idx) => (
                <Star
                  key={idx}
                  className={`w-4 h-4 ${
                    idx < Math.round(product.rating)
                      ? 'fill-[#C88A2E] text-[#C88A2E]'
                      : 'text-[#CBD5E1]'
                  }`}
                />
              ))}
            </div>
            <span className="text-sm font-semibold text-[#1E293B] tabular-nums">
              {product.rating.toFixed(1)}
            </span>
            <span className="text-xs text-[#64748B] tabular-nums">
              ({product.reviewCount} {t.modal.verifiedReviews})
            </span>
          </div>

          {/* Pricing */}
          <div className="flex items-baseline gap-3 mt-4 pb-4 border-b border-[#EFEAE0] tabular-nums">
            <span className="text-2xl font-bold text-[#1E293B]">₹{product.price}</span>
            <span className="text-sm text-[#94A3B8] line-through">₹{product.mrp}</span>
            <span className="text-xs font-bold text-[#B91C1C]">
              {formatText(t.modal.savePercent, { percent: product.discountPercent })}
            </span>
            <span className="text-xs text-[#64748B] ml-auto">{t.modal.inclTaxes}</span>
          </div>

          {/* Story & Origin */}
          <p className="text-sm text-[#334155] leading-relaxed mt-4">{localized.description}</p>

          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#475569]">
            <span className="inline-flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-[#1B3B2B]" />
              {localized.originRegion}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {t.modal.elevation} {product.elevation}
            </span>
          </div>

          {/* Profile / Key Attributes */}
          <div className="mt-4 pt-3 border-t border-[#EFEAE0]">
            <span className="text-xs font-semibold text-[#64748B] block mb-1">
              {t.modal.tastingProfile}
            </span>
            <p className="text-sm font-medium text-[#1E293B]">
              {localized.tastingNotes.join(' · ')}
            </p>
          </div>

          {/* NMR / NABL Lab Report Highlight */}
          <div className="mt-4 p-4 rounded-xl bg-[#FAF8F5] border border-[#E6DFD3]">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                <FlaskConical className="w-4 h-4 text-[#1B3B2B] shrink-0" />
                <div>
                  <p className="text-xs font-semibold text-[#1B3B2B]">
                    {t.modal.labVerified} · {product.labReport.batchCode}
                  </p>
                  <p className="text-[11px] text-[#64748B]">{product.labReport.method}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowFullReport((prev) => !prev)}
                className="text-xs font-semibold text-[#1B3B2B] underline cursor-pointer whitespace-nowrap"
              >
                {showFullReport ? t.modal.hide : t.modal.certificate}
              </button>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
              <div>
                <span className="text-[#64748B] block">{product.labReport.keyMetricLabel}</span>
                <span className="font-semibold text-[#1E293B] font-mono tabular-nums">
                  {product.labReport.keyMetricValue}
                </span>
              </div>
              <div>
                <span className="text-[#64748B] block">{t.modal.purityStatus}</span>
                <span className="font-semibold text-[#1B3B2B] inline-flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  <span>{product.labReport.purityScore}</span>
                </span>
              </div>
            </div>

            {showFullReport && (
              <div className="mt-3 pt-3 border-t border-[#E6DFD3] space-y-1.5 text-xs text-[#334155]">
                <div className="flex justify-between gap-2">
                  <span className="text-[#64748B]">{t.modal.accreditedLab}</span>
                  <span className="font-medium text-right">{product.labReport.labName}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-[#64748B]">{t.modal.testedOn}</span>
                  <span className="font-mono tabular-nums">{product.labReport.testedDate}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-[#64748B]">{t.modal.adulterationScreen}</span>
                  <span className="font-medium text-[#1B3B2B] text-right">
                    {product.labReport.adulterationResult}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-[#64748B]">{t.modal.pesticidesMetals}</span>
                  <span className="font-medium text-[#1B3B2B] text-right">
                    {product.labReport.pesticides}
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Sticky Bottom Purchase Actions */}
          <div className="mt-auto pt-5 flex items-center gap-2.5">
            {!product.inStock ? (
              <button
                type="button"
                disabled
                className="flex-1 min-h-[48px] rounded-xl bg-[#E2E8F0] text-[#64748B] text-sm font-semibold cursor-not-allowed"
              >
                {t.modal.soldOutLong}
              </button>
            ) : cartQuantity > 0 ? (
              <div className="flex-1 min-h-[48px] flex items-center justify-between rounded-xl border-2 border-[#1B3B2B] bg-[#FAF8F5] px-2">
                <button
                  type="button"
                  onClick={() => onUpdateQty(product.id, -1)}
                  className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center text-[#1B3B2B] cursor-pointer"
                  aria-label="Decrease quantity"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="text-sm font-bold text-[#1B3B2B] tabular-nums">
                  {cartQuantity} {t.modal.inBag} · ₹{product.price * cartQuantity}
                </span>
                <button
                  type="button"
                  onClick={() => onUpdateQty(product.id, 1)}
                  className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center text-[#1B3B2B] cursor-pointer"
                  aria-label="Increase quantity"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => onAddToCart(product)}
                className="flex-1 min-h-[48px] rounded-xl bg-[#1B3B2B] hover:bg-[#142D20] text-[#FAF8F5] text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>
                  {t.modal.addToBag} — ₹{product.price}
                </span>
              </button>
            )}

            <button
              type="button"
              onClick={() => onToggleWishlist(product.id)}
              className="min-w-[48px] min-h-[48px] rounded-xl border border-[#E6DFD3] hover:bg-[#FAF8F5] inline-flex items-center justify-center cursor-pointer"
              aria-label="Toggle wishlist"
            >
              <Heart
                className={`w-5 h-5 ${
                  isWishlisted ? 'fill-[#B91C1C] text-[#B91C1C]' : 'text-[#475569]'
                }`}
              />
            </button>

            <button
              type="button"
              onClick={() => onAskWhatsApp(product)}
              className="min-w-[48px] min-h-[48px] rounded-xl border border-[#1B3B2B]/25 text-[#1B3B2B] hover:bg-[#FAF8F5] inline-flex items-center justify-center cursor-pointer"
              aria-label={t.concierge.fabLabel}
              title={t.concierge.fabLabel}
            >
              <MessageCircle className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
