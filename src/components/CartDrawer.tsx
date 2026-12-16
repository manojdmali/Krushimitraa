import React, { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import { CartItem, OrderConfirmation } from '../types';
import { FREE_SHIPPING_THRESHOLD } from '../data/products';
import { useLanguage } from '../i18n/LanguageContext';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}) => {
  const { t, getProductCopy, formatText } = useLanguage();
  const [step, setStep] = useState<'cart' | 'checkout' | 'confirmed'>('cart');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [pincode, setPincode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'UPI' | 'COD'>('UPI');
  const [formError, setFormError] = useState('');
  const [confirmation, setConfirmation] = useState<OrderConfirmation | null>(null);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const mrpTotal = items.reduce((sum, item) => sum + item.product.mrp * item.quantity, 0);
  const totalSavings = Math.max(0, mrpTotal - subtotal);
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const shippingFee = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 79;
  const grandTotal = subtotal + shippingFee;
  const remainingForFree = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progressPercent = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || phone.trim().length < 10 || !address.trim() || pincode.trim().length < 6) {
      setFormError(t.cart.validationError);
      return;
    }
    setFormError('');
    const orderId = `KM-${Math.floor(100000 + Math.random() * 900000)}`;
    setConfirmation({
      orderId,
      customerName: customerName.trim(),
      phone: phone.trim(),
      city: city.trim() || 'India',
      paymentMethod,
      total: grandTotal,
      itemCount,
      estimatedDispatch: t.cart.dispatchEta,
    });
    onClearCart();
    setStep('confirmed');
  };

  const handleClose = () => {
    if (step === 'confirmed') {
      setStep('cart');
      setConfirmation(null);
    }
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45"
      role="dialog"
      aria-modal="true"
      aria-label={t.cart.title}
    >
      <div className="absolute inset-0" onClick={handleClose} />
      <div className="relative w-full max-w-md bg-[#FAF8F5] h-full flex flex-col shadow-2xl">
        {/* Drawer Header */}
        <div className="px-5 py-4 bg-white border-b border-[#E6DFD3] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => setStep('cart')}
                className="min-w-[36px] min-h-[36px] -ml-1.5 rounded-lg inline-flex items-center justify-center text-[#1E293B] hover:bg-[#F3EFE8] cursor-pointer"
                aria-label="Back to bag"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <ShoppingBag className="w-5 h-5 text-[#1B3B2B]" />
            <h2 className="font-serif text-lg font-semibold text-[#1E293B]">
              {step === 'cart'
                ? `${t.cart.title} (${itemCount})`
                : step === 'checkout'
                  ? t.cart.checkoutTitle
                  : t.cart.confirmedTitle}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="min-w-[40px] min-h-[40px] rounded-lg inline-flex items-center justify-center text-[#475569] hover:bg-[#F3EFE8] cursor-pointer"
            aria-label="Close bag"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free-Shipping Progress Bar */}
        {step === 'cart' && (
          <div className="px-5 py-3.5 bg-[#F3EFE8] border-b border-[#E6DFD3]">
            <div className="flex items-center justify-between text-xs mb-2 gap-2">
              <span className="inline-flex items-center gap-1.5 font-medium text-[#1E293B]">
                <Truck className="w-4 h-4 text-[#1B3B2B] shrink-0" />
                {remainingForFree === 0 && subtotal > 0 ? (
                  <span className="text-[#1B3B2B] font-semibold">{t.cart.freeUnlocked}</span>
                ) : (
                  <span>
                    {formatText(t.cart.addMoreFree, { amount: remainingForFree })}
                  </span>
                )}
              </span>
              <span className="font-mono text-[11px] text-[#64748B] tabular-nums shrink-0">
                {progressPercent}%
              </span>
            </div>
            <div className="w-full h-2 rounded-full bg-[#E2D9C8] overflow-hidden">
              <div
                className="h-full bg-[#1B3B2B] transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        )}

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-5 py-5">
          {step === 'confirmed' && confirmation ? (
            <div className="bg-white rounded-xl border border-[#E6DFD3] p-6 text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-[#1B3B2B]/10 text-[#1B3B2B] mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <div>
                <p className="text-xs font-mono font-semibold text-[#C88A2E]">
                  {formatText(t.cart.orderConfirmedTag, { id: confirmation.orderId })}
                </p>
                <h3 className="font-serif text-xl font-semibold text-[#1E293B] mt-1">
                  {formatText(t.cart.thankYou, { name: confirmation.customerName })}
                </h3>
                <p className="text-xs text-[#64748B] mt-1">{t.cart.confirmedNote}</p>
              </div>
              <div className="text-left bg-[#FAF8F5] rounded-lg p-4 space-y-2 text-xs border border-[#E6DFD3]">
                <div className="flex justify-between">
                  <span className="text-[#64748B]">{t.cart.itemsLabel}</span>
                  <span className="font-semibold text-[#1E293B] tabular-nums">
                    {confirmation.itemCount} {t.cart.itemsUnit}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#64748B]">{t.cart.totalPaid}</span>
                  <span className="font-semibold text-[#1E293B] tabular-nums">
                    ₹{confirmation.total} ({confirmation.paymentMethod})
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#64748B]">{t.cart.whatsappUpdates}</span>
                  <span className="font-mono text-[#1E293B]">{confirmation.phone}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-[#64748B]">{t.cart.dispatch}</span>
                  <span className="font-medium text-[#1B3B2B] text-right max-w-[190px]">
                    {confirmation.estimatedDispatch}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="w-full min-h-[46px] rounded-xl bg-[#1B3B2B] text-[#FAF8F5] text-sm font-semibold hover:bg-[#142D20] cursor-pointer"
              >
                {t.cart.continueExploring}
              </button>
            </div>
          ) : step === 'checkout' ? (
            <form id="checkout-form" onSubmit={handlePlaceOrder} className="space-y-4">
              {formError && (
                <div className="p-3 rounded-lg bg-[#FEF2F2] border border-[#FECACA] text-xs text-[#B91C1C]">
                  {formError}
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-[#334155] mb-1">
                  {t.cart.fullName}
                </label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Ananya Deshmukh"
                  className="w-full min-h-[44px] px-3.5 rounded-lg bg-white border border-[#D6CEC0] text-sm focus:outline-none focus:border-[#1B3B2B]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#334155] mb-1">
                  {t.cart.phone}
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full min-h-[44px] px-3.5 rounded-lg bg-white border border-[#D6CEC0] text-sm focus:outline-none focus:border-[#1B3B2B]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#334155] mb-1">
                  {t.cart.address}
                </label>
                <textarea
                  rows={2}
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="House/Farm No., Village/Locality, Landmark"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#D6CEC0] text-sm focus:outline-none focus:border-[#1B3B2B]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#334155] mb-1">
                    {t.cart.city}
                  </label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Pune / Nashik"
                    className="w-full min-h-[44px] px-3.5 rounded-lg bg-white border border-[#D6CEC0] text-sm focus:outline-none focus:border-[#1B3B2B]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#334155] mb-1">
                    {t.cart.pincode}
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={6}
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))}
                    placeholder="411004"
                    className="w-full min-h-[44px] px-3.5 rounded-lg bg-white border border-[#D6CEC0] text-sm font-mono tabular-nums focus:outline-none focus:border-[#1B3B2B]"
                  />
                </div>
              </div>

              <div className="pt-2">
                <span className="block text-xs font-semibold text-[#334155] mb-2">
                  {t.cart.paymentMethod}
                </span>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('UPI')}
                    className={`min-h-[48px] px-3 rounded-xl border text-left transition-colors cursor-pointer ${
                      paymentMethod === 'UPI'
                        ? 'border-[#1B3B2B] bg-[#1B3B2B]/5 text-[#1B3B2B]'
                        : 'border-[#D6CEC0] bg-white text-[#334155]'
                    }`}
                  >
                    <span className="block text-xs font-bold">{t.cart.upiTitle}</span>
                    <span className="block text-[11px] text-[#64748B]">{t.cart.upiSub}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('COD')}
                    className={`min-h-[48px] px-3 rounded-xl border text-left transition-colors cursor-pointer ${
                      paymentMethod === 'COD'
                        ? 'border-[#1B3B2B] bg-[#1B3B2B]/5 text-[#1B3B2B]'
                        : 'border-[#D6CEC0] bg-white text-[#334155]'
                    }`}
                  >
                    <span className="block text-xs font-bold">{t.cart.codTitle}</span>
                    <span className="block text-[11px] text-[#64748B]">{t.cart.codSub}</span>
                  </button>
                </div>
              </div>
            </form>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-14 h-14 rounded-full bg-[#EFEAE0] flex items-center justify-center text-[#1B3B2B] mb-4">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-lg font-semibold text-[#1E293B]">
                {t.cart.emptyTitle}
              </h3>
              <p className="text-xs text-[#64748B] max-w-[240px] mt-1.5">{t.cart.emptyDesc}</p>
              <button
                type="button"
                onClick={handleClose}
                className="mt-5 min-h-[44px] px-6 rounded-xl bg-[#1B3B2B] text-[#FAF8F5] text-sm font-semibold hover:bg-[#142D20] cursor-pointer"
              >
                {t.cart.browseCatalog}
              </button>
            </div>
          ) : (
            <ul className="space-y-3.5">
              {items.map(({ product, quantity }) => {
                const localized = getProductCopy(product);
                return (
                  <li
                    key={product.id}
                    className="bg-white rounded-xl border border-[#E6DFD3] p-3 flex gap-3.5"
                  >
                    <img
                      src={product.image}
                      alt={localized.name}
                      referrerPolicy="no-referrer"
                      className="w-20 h-20 rounded-lg object-cover bg-[#F3EFE8] shrink-0"
                    />
                    <div className="flex-1 min-w-0 flex flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-[10px] font-semibold text-[#C88A2E] tracking-wide truncate">
                            {localized.microHeader} · {product.weight}
                          </p>
                          <h4 className="font-serif text-sm font-semibold text-[#1E293B] truncate">
                            {localized.name}
                          </h4>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(product.id)}
                          className="p-1.5 text-[#94A3B8] hover:text-[#B91C1C] transition-colors cursor-pointer"
                          aria-label={localized.name}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="mt-auto pt-2 flex items-center justify-between">
                        <div className="inline-flex items-center rounded-lg border border-[#D6CEC0] bg-[#FAF8F5]">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(product.id, -1)}
                            className="min-w-[34px] min-h-[34px] inline-flex items-center justify-center text-[#1E293B] hover:bg-[#EFEAE0] cursor-pointer"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-7 text-center text-xs font-bold tabular-nums">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(product.id, 1)}
                            className="min-w-[34px] min-h-[34px] inline-flex items-center justify-center text-[#1E293B] hover:bg-[#EFEAE0] cursor-pointer"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="text-right tabular-nums">
                          <span className="text-sm font-bold text-[#1E293B]">
                            ₹{product.price * quantity}
                          </span>
                          <span className="block text-[11px] text-[#94A3B8] line-through">
                            ₹{product.mrp * quantity}
                          </span>
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Sticky Drawer Footer */}
        {step !== 'confirmed' && items.length > 0 && (
          <div className="p-5 bg-white border-t border-[#E6DFD3] space-y-3 pb-safe">
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-[#475569]">
                <span>{t.cart.subtotal}</span>
                <span className="font-semibold text-[#1E293B] tabular-nums">₹{subtotal}</span>
              </div>
              {totalSavings > 0 && (
                <div className="flex justify-between text-[#1B3B2B]">
                  <span>{t.cart.savings}</span>
                  <span className="font-semibold tabular-nums">-₹{totalSavings}</span>
                </div>
              )}
              <div className="flex justify-between text-[#475569]">
                <span>{t.cart.delivery}</span>
                <span className="font-semibold text-[#1B3B2B] tabular-nums">
                  {shippingFee === 0 ? t.cart.free : `₹${shippingFee}`}
                </span>
              </div>
              <div className="pt-2 border-t border-[#EFEAE0] flex justify-between text-base font-bold text-[#1E293B]">
                <span>{t.cart.total}</span>
                <span className="tabular-nums">₹{grandTotal}</span>
              </div>
            </div>

            {step === 'cart' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="w-full min-h-[48px] rounded-xl bg-[#1B3B2B] hover:bg-[#142D20] text-[#FAF8F5] text-sm font-semibold transition-colors cursor-pointer"
              >
                {t.cart.proceedCheckout} · ₹{grandTotal}
              </button>
            ) : (
              <button
                type="submit"
                form="checkout-form"
                className="w-full min-h-[48px] rounded-xl bg-[#1B3B2B] hover:bg-[#142D20] text-[#FAF8F5] text-sm font-semibold transition-colors cursor-pointer"
              >
                {formatText(t.cart.confirmOrder, { method: paymentMethod })} · ₹{grandTotal}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
