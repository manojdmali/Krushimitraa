import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Box,
  CalendarClock,
  CheckCircle2,
  Droplets,
  FlaskConical,
  Heart,
  Image as ImageIcon,
  MapPin,
  Minus,
  PhoneCall,
  Plus,
  ShoppingCart,
  Sprout,
  Star,
  Sun,
  Truck,
  X,
} from 'lucide-react';
import { PackOption, Product } from '../types';
import { PRODUCTS } from '../data/products';
import { Product3DViewer } from './Product3DViewer';
import { useLanguage } from '../i18n/LanguageContext';

interface ProductDetailModalProps {
  product: Product | null;
  initialMode: '3d' | 'photo';
  cartQuantity: number;
  isWishlisted: boolean;
  onClose: () => void;
  onAddToCart: (
    product: Product,
    qty?: number,
    pack?: PackOption,
    sourceEl?: HTMLElement | null
  ) => void;
  onUpdateQty: (productId: string, delta: number, packLabel?: string) => void;
  onToggleWishlist: (productId: string) => void;
  onInspectOther: (product: Product) => void;
  onAskWhatsApp: (product: Product) => void;
}

const ACRE_OPTIONS = [0.5, 1, 2, 5];

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  initialMode,
  cartQuantity,
  isWishlisted,
  onClose,
  onAddToCart,
  onUpdateQty,
  onToggleWishlist,
  onInspectOther,
  onAskWhatsApp,
}) => {
  const { t, getProductCopy, getCropLabel, formatText } = useLanguage();
  const [viewMode, setViewMode] = useState<'3d' | 'photo'>(initialMode);
  const [showFullReport, setShowFullReport] = useState(false);
  const [selectedPackIdx, setSelectedPackIdx] = useState<number>(0);
  const [selectedAcres, setSelectedAcres] = useState<number>(1);
  const [pincodeInput, setPincodeInput] = useState<string>('');
  const [deliveryStatus, setDeliveryStatus] = useState<string | null>(null);
  const [deliveryError, setDeliveryError] = useState<string | null>(null);

  // Pick default pack option matching base product.weight when available
  useEffect(() => {
    if (!product) return;
    const matchIdx = product.packOptions.findIndex((o) => o.label === product.weight);
    setSelectedPackIdx(matchIdx >= 0 ? matchIdx : 0);
    setDeliveryStatus(null);
    setDeliveryError(null);
  }, [product]);

  const similarProducts = useMemo(() => {
    if (!product) return [];
    const targetCrops = product.crops;
    return PRODUCTS.filter(
      (p) =>
        p.id !== product.id &&
        p.inStock &&
        (targetCrops.length > 0
          ? p.crops.some((c) => targetCrops.includes(c))
          : p.category === product.category)
    ).slice(0, 3);
  }, [product]);

  if (!product) return null;

  const localized = getProductCopy(product);
  const activePack = product.packOptions[selectedPackIdx] ?? product.packOptions[0];
  const savedAmount = Math.max(0, activePack.mrp - activePack.price);
  const neededPacks = Math.max(1, Math.ceil(selectedAcres * activePack.unitsPerAcre));

  const dosageStrings = t.modal.dosageStrings as Record<string, string>;
  const dosage = product.dosageGuide;
  const waterMixText = dosage ? dosageStrings[dosage.waterMixKey] ?? '' : '';
  const whenSprayText = dosage ? dosageStrings[dosage.whenToSprayKey] ?? '' : '';
  const day0Text = dosage ? dosageStrings[dosage.day0Key] ?? '' : '';
  const day7Text = dosage ? dosageStrings[dosage.day7Key] ?? '' : '';

  const handleCheckPincode = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = pincodeInput.replace(/\D/g, '');
    if (clean.length !== 6) {
      setDeliveryError(t.modal.deliveryInvalidPin);
      setDeliveryStatus(null);
      return;
    }
    setDeliveryError(null);
    const days =
      clean.startsWith('411') || clean.startsWith('422')
        ? '1-2'
        : clean.startsWith('41') || clean.startsWith('42') || clean.startsWith('43')
          ? '2-3'
          : '3-4';
    setDeliveryStatus(formatText(t.modal.deliveryAvailable, { days }));
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/55 p-0 sm:p-4 lg:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={localized.name}
    >
      <div className="absolute inset-0" onClick={onClose} />
      <div className="relative w-full max-w-4xl max-h-[94vh] bg-[#FAF8F5] rounded-t-3xl sm:rounded-2xl overflow-hidden shadow-2xl flex flex-col">
        {/* Top Modal Header */}
        <div className="px-4 py-3 bg-white border-b border-[#E6DFD3] flex items-center justify-between gap-2 shrink-0">
          <div className="inline-flex items-center p-1 rounded-lg bg-[#F3EFE8]">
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
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => onToggleWishlist(product.id)}
              className="min-w-[40px] min-h-[40px] rounded-full border border-[#E6DFD3] bg-[#FAF8F5] inline-flex items-center justify-center cursor-pointer"
              aria-label="Toggle wishlist"
            >
              <Heart
                className={`w-4 h-4 ${
                  isWishlisted ? 'fill-[#B91C1C] text-[#B91C1C]' : 'text-[#475569]'
                }`}
              />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="min-w-[40px] min-h-[40px] rounded-full bg-[#FAF8F5] border border-[#E6DFD3] text-[#1E293B] hover:bg-[#EFEAE0] inline-flex items-center justify-center cursor-pointer"
              aria-label="Close product preview"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Single-Scroll Linear Farmer Sales Body (Zero Hidden Info Tabs) */}
        <div className="flex-1 overflow-y-auto divide-y divide-[#E6DFD3]">
          {/* 1. Big Photo / 3D Stage */}
          <div className="bg-[#F3EFE8] relative h-[250px] sm:h-[320px] w-full">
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
            {product.labReport && (
              <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-lg bg-[#1B3B2B]/90 text-[#FAF8F5] text-xs font-mono">
                {t.modal.batch} {product.labReport.batchCode}
              </span>
            )}
          </div>

          {/* 2. Name, Simple Job, Rating & Price */}
          <div className="p-4 sm:p-6 bg-white space-y-3.5">
            <div className="min-w-0">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#111827] leading-snug">
                {localized.name}
              </h2>
              <p className="text-base text-[#334155] font-medium mt-1">{localized.subtitle}</p>
            </div>

            {product.crops.length > 0 && (
              <div className="inline-flex flex-wrap items-center gap-1.5 text-xs font-bold text-[#1B3B2B] bg-[#F3EFE8] px-3 py-1.5 rounded-lg">
                <Sprout className="w-4 h-4 text-[#C88A2E]" />
                <span>
                  {t.card.forCropsPrefix}{' '}
                  {product.crops.map((c) => getCropLabel(c)).join(' · ')}
                </span>
              </div>
            )}

            {/* ⭐ 4.9 | 420 शेतकरी वापरले */}
            <div className="flex items-center gap-2 text-sm text-[#334155]">
              <Star className="w-4 h-4 fill-[#C88A2E] text-[#C88A2E]" />
              <span className="font-bold text-[#1E293B] tabular-nums">
                {product.rating.toFixed(1)}
              </span>
              <span aria-hidden="true">|</span>
              <span className="font-semibold tabular-nums">
                {formatText(t.modal.farmersUsedLabel, { count: product.farmerUsersCount })}
              </span>
            </div>

            {/* Big Price + Savings */}
            <div className="flex flex-wrap items-baseline gap-3 pt-2 border-t border-[#EFEAE0] tabular-nums">
              <span className="text-3xl font-extrabold text-[#1E293B]">₹{activePack.price}</span>
              <span className="text-base text-[#94A3B8] line-through">₹{activePack.mrp}</span>
              {savedAmount > 0 && (
                <span className="px-2.5 py-1 rounded-lg bg-[#DCFCE7] text-[#166534] text-xs font-bold">
                  {formatText(t.modal.youSaved, { amount: savedAmount })}
                </span>
              )}
              <span className="text-xs text-[#64748B] ml-auto">{t.modal.inclTaxes}</span>
            </div>
          </div>

          {/* 3. Pack Size Selector (Big Buttons) */}
          <div className="p-4 sm:p-6 bg-[#FAF8F5] space-y-3">
            <h3 className="text-sm font-bold text-[#1E293B]">{t.modal.packSizeLabel}</h3>
            <div className="grid grid-cols-3 gap-2.5">
              {product.packOptions.map((opt, idx) => {
                const selected = idx === selectedPackIdx;
                return (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={() => setSelectedPackIdx(idx)}
                    className={`min-h-[54px] px-2.5 py-2 rounded-xl border-2 text-center transition-all cursor-pointer ${
                      selected
                        ? 'border-[#1B3B2B] bg-[#1B3B2B] text-[#FAF8F5] shadow-sm'
                        : 'border-[#D6CEC0] bg-white text-[#1E293B] hover:border-[#1B3B2B]'
                    }`}
                  >
                    <span className="block text-sm font-bold">{opt.label}</span>
                    <span
                      className={`block text-xs tabular-nums ${
                        selected ? 'text-[#E5B769]' : 'text-[#64748B]'
                      }`}
                    >
                      ₹{opt.price}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4. Interactive Dosage Calculator (डोस कॅल्क्युलेटर) */}
          <div className="p-4 sm:p-6 bg-white space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-serif text-lg font-bold text-[#1E293B]">
                {t.modal.dosageCalcTitle}
              </h3>
              <span className="text-xs font-semibold text-[#64748B]">{t.modal.yourAreaLabel}</span>
            </div>

            <div className="grid grid-cols-4 gap-2">
              {ACRE_OPTIONS.map((acres) => {
                const active = selectedAcres === acres;
                return (
                  <button
                    key={acres}
                    type="button"
                    onClick={() => setSelectedAcres(acres)}
                    className={`min-h-[46px] rounded-xl border text-xs sm:text-sm font-bold tabular-nums cursor-pointer transition-colors ${
                      active
                        ? 'bg-[#1B3B2B] text-[#FAF8F5] border-[#1B3B2B]'
                        : 'bg-[#FAF8F5] text-[#1E293B] border-[#D6CEC0] hover:bg-[#EFEAE0]'
                    }`}
                  >
                    {acres} {t.modal.acreUnit}
                  </button>
                );
              })}
            </div>

            <div className="p-3.5 rounded-xl bg-[#F0FDF4] border border-[#BBF7D0] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="text-xs text-[#166534] font-semibold block">
                  {t.modal.youWillNeed}
                </span>
                <span className="text-base sm:text-lg font-extrabold text-[#1B3B2B] tabular-nums">
                  {activePack.label} × {neededPacks}
                </span>
              </div>
              {product.inStock && (
                <button
                  type="button"
                  onClick={(e) => onAddToCart(product, neededPacks, activePack, e.currentTarget)}
                  className="min-h-[46px] px-4 rounded-xl bg-[#1B3B2B] hover:bg-[#142D20] text-[#FAF8F5] text-xs font-bold inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap shadow-xs"
                >
                  <ShoppingCart className="w-4 h-4 text-[#E5B769]" />
                  <span>{formatText(t.modal.addNeededQty, { count: neededPacks })}</span>
                </button>
              )}
            </div>
          </div>

          {/* 5. Pincode Delivery & COD Check */}
          <div className="p-4 sm:p-6 bg-[#FAF8F5] space-y-2.5">
            <h3 className="text-sm font-bold text-[#1E293B] flex items-center gap-2">
              <Truck className="w-4 h-4 text-[#1B3B2B]" />
              <span>{t.modal.deliveryCheckTitle}</span>
            </h3>
            <form onSubmit={handleCheckPincode} className="flex gap-2">
              <input
                type="text"
                inputMode="numeric"
                maxLength={6}
                value={pincodeInput}
                onChange={(e) => setPincodeInput(e.target.value.replace(/\D/g, ''))}
                placeholder={t.modal.pincodePlaceholder}
                className="flex-1 min-h-[48px] px-3.5 rounded-xl bg-white border border-[#D6CEC0] text-base font-mono tabular-nums focus:outline-none focus:border-[#1B3B2B]"
              />
              <button
                type="submit"
                className="min-h-[48px] px-5 rounded-xl bg-[#1B3B2B] text-[#FAF8F5] text-sm font-bold cursor-pointer"
              >
                {t.modal.checkBtn}
              </button>
            </form>
            {deliveryStatus && (
              <p className="text-xs sm:text-sm font-bold text-[#166534] inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{deliveryStatus}</span>
              </p>
            )}
            {deliveryError && (
              <p className="text-xs font-semibold text-[#B91C1C]">{deliveryError}</p>
            )}
          </div>

          {/* 6. Visual Dosage & Safety Warning (खाली माहिती चित्रात) */}
          {dosage && (
            <div className="p-4 sm:p-6 bg-white space-y-3.5">
              <h3 className="font-serif text-lg font-bold text-[#1E293B]">
                {t.modal.dosageVisualTitle}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-3.5 rounded-xl bg-[#FFFBEB] border border-[#FDE68A] flex items-start gap-3">
                  <Sun className="w-6 h-6 text-[#C88A2E] shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-[11px] font-bold text-[#92400E] uppercase">
                      {t.modal.whenToSprayLabel}
                    </span>
                    <span className="text-sm font-bold text-[#1E293B]">{whenSprayText}</span>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-[#EFF6FF] border border-[#BFDBFE] flex items-start gap-3">
                  <Droplets className="w-6 h-6 text-[#1D4ED8] shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-[11px] font-bold text-[#1E40AF] uppercase">
                      {t.modal.waterMixLabel}
                    </span>
                    <span className="text-sm font-bold text-[#1E293B]">{waterMixText}</span>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-[#F0FDF4] border border-[#BBF7D0] flex items-start gap-3">
                  <CalendarClock className="w-6 h-6 text-[#15803D] shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-[11px] font-bold text-[#166534] uppercase">
                      {t.modal.repeatSprayLabel}
                    </span>
                    <span className="text-sm font-bold text-[#1E293B]">
                      {formatText(t.modal.repeatDaysVal, { days: dosage.repeatDays })}
                    </span>
                  </div>
                </div>
              </div>

              {/* Safety Box */}
              <div className="p-3.5 rounded-xl bg-[#FEF2F2] border border-[#FECACA] flex items-center gap-2.5 text-sm font-bold text-[#991B1B]">
                <AlertTriangle className="w-5 h-5 shrink-0" />
                <span>{t.modal.safetyWarning}</span>
              </div>
            </div>
          )}

          {/* 7. Trust & Field Result (Day 0 -> Day 7 + Optional Lab Report + Expert Call) */}
          <div className="p-4 sm:p-6 bg-[#FAF8F5] space-y-4">
            <h3 className="font-serif text-lg font-bold text-[#1E293B]">
              {t.modal.trustTitle}
            </h3>

            {dosage && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3.5 rounded-xl bg-white border border-[#E6DFD3]">
                  <span className="inline-block px-2 py-0.5 rounded bg-[#FEF3C7] text-[#92400E] text-[11px] font-bold mb-1">
                    {t.modal.day0Label}
                  </span>
                  <p className="text-sm font-medium text-[#334155]">{day0Text}</p>
                </div>
                <div className="p-3.5 rounded-xl bg-white border border-[#BBF7D0]">
                  <span className="inline-block px-2 py-0.5 rounded bg-[#DCFCE7] text-[#166534] text-[11px] font-bold mb-1">
                    {t.modal.day7Label}
                  </span>
                  <p className="text-sm font-semibold text-[#1B3B2B]">{day7Text}</p>
                </div>
              </div>
            )}

            <p className="text-sm text-[#334155] leading-relaxed">{localized.description}</p>

            {/* Optional Lab Report Toggle */}
            {product.labReport && (
              <div className="p-3.5 rounded-xl bg-white border border-[#EAE3D5]">
                <button
                  type="button"
                  onClick={() => setShowFullReport((prev) => !prev)}
                  className="w-full flex items-center justify-between gap-2 text-left cursor-pointer"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <FlaskConical className="w-4 h-4 text-[#64748B] shrink-0" />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[#334155] truncate">
                        {t.modal.labVerified} · {product.labReport.batchCode}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-[#1B3B2B] underline shrink-0">
                    {showFullReport ? t.modal.hide : t.modal.certificate}
                  </span>
                </button>
                {showFullReport && (
                  <div className="mt-3 pt-3 border-t border-[#EFEAE0] space-y-1.5 text-xs text-[#334155]">
                    <div className="flex justify-between gap-2">
                      <span className="text-[#64748B]">{t.modal.accreditedLab}</span>
                      <span className="font-medium text-right">{product.labReport.labName}</span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-[#64748B]">{t.modal.pesticidesMetals}</span>
                      <span className="font-medium text-[#1B3B2B] text-right">
                        {product.labReport.pesticides}
                      </span>
                    </div>
                    <div className="flex items-center gap-1 text-[#475569] pt-1">
                      <MapPin className="w-3.5 h-3.5 text-[#1B3B2B]" />
                      <span>{localized.originRegion}</span>
                    </div>
                  </div>
                )}
              </div>
            )}

            <button
              type="button"
              onClick={() => onAskWhatsApp(product)}
              className="w-full min-h-[48px] px-4 rounded-xl border border-[#1B3B2B] bg-white hover:bg-[#EFEAE0] text-[#1B3B2B] text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <PhoneCall className="w-4 h-4 text-[#C88A2E]" />
              <span>{t.modal.noResultCta}</span>
            </button>
          </div>

          {/* 8. Similar Products for Same Crop */}
          {similarProducts.length > 0 && (
            <div className="p-4 sm:p-6 bg-white space-y-3">
              <h3 className="font-serif text-lg font-bold text-[#1E293B]">
                {t.modal.similarCropsTitle}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {similarProducts.map((sim) => {
                  const simLoc = getProductCopy(sim);
                  return (
                    <button
                      key={sim.id}
                      type="button"
                      onClick={() => onInspectOther(sim)}
                      className="flex items-center gap-3 p-2.5 rounded-xl border border-[#E6DFD3] bg-[#FAF8F5] hover:border-[#1B3B2B] text-left cursor-pointer"
                    >
                      <img
                        src={sim.image}
                        alt={simLoc.name}
                        className="w-14 h-14 rounded-lg object-cover shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-[#1E293B] line-clamp-2">
                          {simLoc.name}
                        </p>
                        <p className="text-sm font-extrabold text-[#1B3B2B] tabular-nums mt-0.5">
                          ₹{sim.price}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Sticky Bottom Bar: [ 📞 सल्ला घ्या ] [ 🛒 Cart मध्ये टाका ] */}
        <div className="p-3 sm:p-4 bg-white border-t border-[#E6DFD3] flex items-center gap-2.5 pb-safe shrink-0 shadow-[0_-4px_16px_rgba(0,0,0,0.06)]">
          <button
            type="button"
            onClick={() => onAskWhatsApp(product)}
            className="min-h-[52px] px-4 sm:px-5 rounded-xl border-2 border-[#1B3B2B] text-[#1B3B2B] hover:bg-[#FAF8F5] text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer shrink-0"
          >
            <PhoneCall className="w-4 h-4 text-[#C88A2E]" />
            <span>{t.modal.askExpertSticky}</span>
          </button>

          {!product.inStock ? (
            <button
              type="button"
              disabled
              className="flex-1 min-h-[52px] rounded-xl bg-[#E2E8F0] text-[#64748B] text-sm font-bold cursor-not-allowed"
            >
              {t.modal.soldOutLong}
            </button>
          ) : cartQuantity > 0 ? (
            <div className="flex-1 min-h-[52px] flex items-center justify-between rounded-xl border-2 border-[#1B3B2B] bg-[#FAF8F5] px-2">
              <button
                type="button"
                onClick={() => onUpdateQty(product.id, -1, activePack.label)}
                className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center text-[#1B3B2B] cursor-pointer"
                aria-label="Decrease quantity"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="text-sm font-bold text-[#1B3B2B] tabular-nums">
                {cartQuantity} {t.modal.inBag} · ₹{activePack.price * cartQuantity}
              </span>
              <button
                type="button"
                onClick={() => onUpdateQty(product.id, 1, activePack.label)}
                className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center text-[#1B3B2B] cursor-pointer"
                aria-label="Increase quantity"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={(e) => onAddToCart(product, 1, activePack, e.currentTarget)}
              className="flex-1 min-h-[52px] px-4 rounded-xl bg-[#1B3B2B] hover:bg-[#13291E] active:scale-[0.98] text-white text-sm sm:text-base font-bold inline-flex items-center justify-center gap-2.5 transition-all cursor-pointer shadow-[0_6px_16px_-4px_rgba(27,59,43,0.45)]"
            >
              <span className="w-8 h-8 rounded-lg bg-[#E5B769] text-[#10241A] inline-flex items-center justify-center shrink-0">
                <ShoppingCart className="w-[18px] h-[18px] stroke-[2.4]" />
              </span>
              <span>
                {t.modal.addToCartSticky} — ₹{activePack.price}
              </span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
