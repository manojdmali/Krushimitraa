import React, { useState } from 'react';
import {
  ArrowLeft,
  Banknote,
  CheckCircle2,
  ExternalLink,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Smartphone,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import { CartItem, OrderConfirmation } from '../types';
import { FREE_SHIPPING_THRESHOLD, STANDARD_DELIVERY_FEE } from '../data/products';
import { WHATSAPP_NUMBER } from './ConciergeAndModals';
import { useLanguage } from '../i18n/LanguageContext';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (productId: string, delta: number, packLabel?: string) => void;
  onRemoveItem: (productId: string, packLabel?: string) => void;
  onClearCart: () => void;
  onOrderPlaced: (order: OrderConfirmation) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onOrderPlaced,
}) => {
  const { lang, t, getProductCopy, district, getDistrictLabel, formatText } = useLanguage();
  const [step, setStep] = useState<'cart' | 'checkout' | 'confirmed'>('cart');
  const [phone, setPhone] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [otpVerified, setOtpVerified] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [village, setVillage] = useState('');
  const [pincode, setPincode] = useState('');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'COD' | 'UPI'>('COD');
  const [formError, setFormError] = useState('');
  const [confirmation, setConfirmation] = useState<OrderConfirmation | null>(null);

  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + (item.unitPrice ?? item.product.price) * item.quantity,
    0
  );
  const mrpTotal = items.reduce(
    (sum, item) => sum + (item.unitMrp ?? item.product.mrp) * item.quantity,
    0
  );
  const totalSavings = Math.max(0, mrpTotal - subtotal);
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const shippingFee =
    subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_DELIVERY_FEE;
  const grandTotal = subtotal + shippingFee;
  const remainingForFree = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progressPercent = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));

  const buildWhatsAppOrderUrl = (order?: OrderConfirmation) => {
    const lines = order
      ? order.items.map(
          (it) => `• ${it.name} (${it.packLabel}) x ${it.quantity} = ₹${it.unitPrice * it.quantity}`
        )
      : items.map((it) => {
          const loc = getProductCopy(it.product);
          const pack = it.selectedPackLabel ?? it.product.weight;
          const uPrice = it.unitPrice ?? it.product.price;
          return `• ${loc.name} (${pack}) x ${it.quantity} = ₹${uPrice * it.quantity}`;
        });

    const header = order
      ? lang === 'mr'
        ? `नमस्कार कृषिमित्रा, माझी ऑर्डर #${order.orderId} कन्फर्म करा:`
        : lang === 'hi'
          ? `नमस्ते कृषिमित्रा, मेरा ऑर्डर #${order.orderId} कन्फर्म करें:`
          : `Hello Krushimitraa, please confirm Order #${order.orderId}:`
      : lang === 'mr'
        ? 'नमस्कार कृषिमित्रा, मला खालील उत्पादने ऑर्डर करायची आहेत:'
        : lang === 'hi'
          ? 'नमस्ते कृषिमित्रा, मुझे ये उत्पाद ऑर्डर करने हैं:'
          : 'Hello Krushimitraa, I want to order:';

    const addressPart = order
      ? `\n${order.customerName} | ${order.phone}\n${order.village}, ${order.address} - ${order.pincode}\n${order.paymentMethod} | Total: ₹${order.total}`
      : `\nTotal: ₹${grandTotal} (${paymentMethod})`;

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      `${header}\n${lines.join('\n')}${addressPart}`
    )}`;
  };

  const handleSendOtp = () => {
    if (phone.replace(/\D/g, '').length < 10) {
      setFormError(t.cart.validationError);
      return;
    }
    setFormError('');
    setOtpSent(true);
    setOtpCode('1234');
    setOtpVerified(true);
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanPhone = phone.replace(/\D/g, '');
    const cleanPin = pincode.replace(/\D/g, '');
    if (!customerName.trim() || cleanPhone.length < 10 || !address.trim() || cleanPin.length < 6) {
      setFormError(t.cart.validationError);
      return;
    }
    setFormError('');
    const orderId = `KM-${Math.floor(100000 + Math.random() * 900000)}`;
    const newOrder: OrderConfirmation = {
      orderId,
      createdAt: new Date().toISOString(),
      customerName: customerName.trim(),
      phone: phone.trim(),
      village: village.trim() || getDistrictLabel(district),
      address: address.trim(),
      city: getDistrictLabel(district),
      pincode: cleanPin,
      paymentMethod,
      subtotal,
      deliveryFee: shippingFee,
      total: grandTotal,
      itemCount,
      estimatedDispatch: t.cart.dispatchEta,
      items: items.map((it) => ({
        productId: it.product.id,
        name: getProductCopy(it.product).name,
        packLabel: it.selectedPackLabel ?? it.product.weight,
        quantity: it.quantity,
        unitPrice: it.unitPrice ?? it.product.price,
      })),
    };
    setConfirmation(newOrder);
    onOrderPlaced(newOrder);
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

        {/* Free-Delivery Progress Bar */}
        {step === 'cart' && (
          <div className="px-5 py-3.5 bg-[#F3EFE8] border-b border-[#E6DFD3]">
            <div className="flex items-center justify-between text-xs mb-2 gap-2">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#1E293B]">
                <Truck className="w-4 h-4 text-[#1B3B2B] shrink-0" />
                {remainingForFree === 0 && subtotal > 0 ? (
                  <span className="text-[#166534] font-bold">{t.cart.freeUnlocked}</span>
                ) : (
                  <span>
                    {formatText(t.cart.freeDeliveryProgress, { amount: remainingForFree })}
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
            <div className="bg-white rounded-2xl border border-[#E6DFD3] p-6 text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-[#DCFCE7] text-[#166534] mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <div>
                <p className="text-xs font-mono font-bold text-[#C88A2E]">
                  {formatText(t.cart.orderConfirmedTag, { id: confirmation.orderId })}
                </p>
                <h3 className="font-serif text-xl font-bold text-[#1E293B] mt-1">
                  {formatText(t.cart.thankYou, { name: confirmation.customerName })}
                </h3>
                <p className="text-xs text-[#475569] mt-1">{t.cart.confirmedNote}</p>
              </div>
              <div className="text-left bg-[#FAF8F5] rounded-xl p-4 space-y-2 text-xs border border-[#E6DFD3]">
                <div className="flex justify-between">
                  <span className="text-[#64748B]">{t.cart.itemsLabel}</span>
                  <span className="font-semibold text-[#1E293B] tabular-nums">
                    {confirmation.itemCount} {t.cart.itemsUnit}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#64748B]">{t.cart.totalPaid}</span>
                  <span className="font-bold text-[#1E293B] tabular-nums">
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

              <a
                href={buildWhatsAppOrderUrl(confirmation)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[50px] rounded-xl bg-[#166534] hover:bg-[#14532D] text-white text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{t.cart.whatsappOrderReceipt}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <button
                type="button"
                onClick={handleClose}
                className="w-full min-h-[48px] rounded-xl bg-[#FAF8F5] border border-[#1B3B2B] text-[#1B3B2B] text-sm font-bold hover:bg-[#EFEAE0] cursor-pointer"
              >
                {t.cart.continueExploring}
              </button>
            </div>
          ) : step === 'checkout' ? (
            <form id="checkout-form" onSubmit={handlePlaceOrder} className="space-y-4">
              <div className="px-3.5 py-2 rounded-xl bg-[#DCFCE7] border border-[#BBF7D0] text-xs font-bold text-[#166534] flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{t.cart.noLoginNeeded}</span>
              </div>

              {formError && (
                <div className="p-3 rounded-lg bg-[#FEF2F2] border border-[#FECACA] text-xs text-[#B91C1C]">
                  {formError}
                </div>
              )}

              {/* 1. Mobile Number + Quick OTP */}
              <div>
                <label className="block text-xs font-bold text-[#334155] mb-1">
                  {t.cart.phone}
                </label>
                <div className="flex gap-2">
                  <input
                    type="tel"
                    inputMode="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="98230 45612"
                    className="flex-1 min-h-[48px] px-3.5 rounded-xl bg-white border border-[#D6CEC0] text-base focus:outline-none focus:border-[#1B3B2B]"
                  />
                  <button
                    type="button"
                    onClick={handleSendOtp}
                    className="min-h-[48px] px-3.5 rounded-xl bg-[#1B3B2B] text-[#FAF8F5] text-xs font-bold cursor-pointer whitespace-nowrap"
                  >
                    {otpVerified ? t.cart.otpVerified : t.cart.otpSend}
                  </button>
                </div>
                {otpSent && (
                  <div className="mt-2 flex items-center gap-2">
                    <input
                      type="text"
                      maxLength={4}
                      value={otpCode}
                      onChange={(e) => setOtpCode(e.target.value)}
                      placeholder={t.cart.otpPlaceholder}
                      className="w-28 min-h-[38px] px-3 rounded-lg bg-white border border-[#1B3B2B] text-sm font-mono font-bold text-center"
                    />
                    <span className="text-xs font-semibold text-[#166534]">
                      {t.cart.otpSentBadge}
                    </span>
                  </div>
                )}
              </div>

              {/* 2. Name */}
              <div>
                <label className="block text-xs font-bold text-[#334155] mb-1">
                  {t.cart.fullName}
                </label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="राजेश्वर पाटील"
                  className="w-full min-h-[48px] px-3.5 rounded-xl bg-white border border-[#D6CEC0] text-base focus:outline-none focus:border-[#1B3B2B]"
                />
              </div>

              {/* 3. Pincode + Village */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#334155] mb-1">
                    {t.cart.pincode}
                  </label>
                  <input
                    type="text"
                    inputMode="numeric"
                    required
                    maxLength={6}
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))}
                    placeholder="422001"
                    className="w-full min-h-[48px] px-3.5 rounded-xl bg-white border border-[#D6CEC0] text-base font-mono tabular-nums focus:outline-none focus:border-[#1B3B2B]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#334155] mb-1">
                    {t.cart.village}
                  </label>
                  <input
                    type="text"
                    value={village}
                    onChange={(e) => setVillage(e.target.value)}
                    placeholder={t.cart.villagePlaceholder}
                    className="w-full min-h-[48px] px-3.5 rounded-xl bg-white border border-[#D6CEC0] text-base focus:outline-none focus:border-[#1B3B2B]"
                  />
                </div>
              </div>

              {/* 4. Address */}
              <div>
                <label className="block text-xs font-bold text-[#334155] mb-1">
                  {t.cart.address}
                </label>
                <textarea
                  rows={2}
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder={t.cart.address}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#D6CEC0] text-base focus:outline-none focus:border-[#1B3B2B]"
                />
              </div>

              {/* 5. Payment Method — COD FIRST & DEFAULT */}
              <div className="pt-1">
                <span className="block text-xs font-bold text-[#334155] mb-2">
                  {t.cart.paymentMethod}
                </span>
                <div className="grid grid-cols-1 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('COD')}
                    className={`min-h-[58px] px-4 py-2.5 rounded-xl border-2 text-left transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                      paymentMethod === 'COD'
                        ? 'border-[#1B3B2B] bg-[#1B3B2B]/8 text-[#1B3B2B]'
                        : 'border-[#D6CEC0] bg-white text-[#334155]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Banknote className="w-5 h-5 text-[#1B3B2B] shrink-0" />
                      <div>
                        <span className="block text-sm font-bold">{t.cart.codTitle}</span>
                        <span className="block text-xs text-[#475569]">{t.cart.codPayExplain}</span>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded bg-[#E5B769]/35 text-[#8A5A12] text-[10px] font-bold shrink-0">
                      {t.cart.codBadgeDefault}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('UPI')}
                    className={`min-h-[54px] px-4 py-2.5 rounded-xl border-2 text-left transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                      paymentMethod === 'UPI'
                        ? 'border-[#1B3B2B] bg-[#1B3B2B]/8 text-[#1B3B2B]'
                        : 'border-[#D6CEC0] bg-white text-[#334155]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Smartphone className="w-5 h-5 text-[#1B3B2B] shrink-0" />
                      <div>
                        <span className="block text-sm font-bold">{t.cart.upiTitle}</span>
                        <span className="block text-xs text-[#475569]">{t.cart.upiSub}</span>
                      </div>
                    </div>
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
                className="mt-5 min-h-[48px] px-6 rounded-xl bg-[#1B3B2B] text-[#FAF8F5] text-sm font-semibold hover:bg-[#142D20] cursor-pointer"
              >
                {t.cart.browseCatalog}
              </button>
            </div>
          ) : (
            <ul className="space-y-3.5">
              {items.map((item) => {
                const { product, quantity } = item;
                const packLabel = item.selectedPackLabel ?? product.weight;
                const unitPrice = item.unitPrice ?? product.price;
                const unitMrp = item.unitMrp ?? product.mrp;
                const localized = getProductCopy(product);
                return (
                  <li
                    key={`${product.id}-${packLabel}`}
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
                          <p className="text-[11px] font-bold text-[#C88A2E] truncate">
                            {packLabel}
                          </p>
                          <h4 className="font-serif text-sm font-bold text-[#1E293B] truncate">
                            {localized.name}
                          </h4>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(product.id, packLabel)}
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
                            onClick={() => onUpdateQty(product.id, -1, packLabel)}
                            className="min-w-[36px] min-h-[36px] inline-flex items-center justify-center text-[#1E293B] hover:bg-[#EFEAE0] cursor-pointer"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-7 text-center text-xs font-bold tabular-nums">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(product.id, 1, packLabel)}
                            className="min-w-[36px] min-h-[36px] inline-flex items-center justify-center text-[#1E293B] hover:bg-[#EFEAE0] cursor-pointer"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="text-right tabular-nums">
                          <span className="text-base font-bold text-[#1E293B]">
                            ₹{unitPrice * quantity}
                          </span>
                          <span className="block text-[11px] text-[#94A3B8] line-through">
                            ₹{unitMrp * quantity}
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
          <div className="p-4 sm:p-5 bg-white border-t border-[#E6DFD3] space-y-2.5 pb-safe">
            <div className="space-y-1 text-xs">
              <div className="flex justify-between text-[#475569]">
                <span>{t.cart.subtotal}</span>
                <span className="font-semibold text-[#1E293B] tabular-nums">₹{subtotal}</span>
              </div>
              {totalSavings > 0 && (
                <div className="flex justify-between text-[#166534] font-semibold">
                  <span>{t.cart.savings}</span>
                  <span className="tabular-nums">-₹{totalSavings}</span>
                </div>
              )}
              <div className="flex justify-between text-[#475569]">
                <span>{t.cart.delivery}</span>
                <span className="font-semibold text-[#1B3B2B] tabular-nums">
                  {shippingFee === 0 ? t.cart.free : `₹${shippingFee}`}
                </span>
              </div>
              <div className="pt-2 border-t border-[#EFEAE0] flex justify-between text-lg font-extrabold text-[#1E293B]">
                <span>{t.cart.total}</span>
                <span className="tabular-nums">₹{grandTotal}</span>
              </div>
              <p className="text-[11px] font-semibold text-[#1B3B2B]">
                {formatText(t.cart.totalExplain, {
                  subtotal,
                  delivery: shippingFee,
                  total: grandTotal,
                  note: paymentMethod === 'COD' ? t.cart.codPayExplain : t.cart.upiSub,
                })}
              </p>
            </div>

            {step === 'cart' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="w-full min-h-[52px] rounded-xl bg-[#1B3B2B] hover:bg-[#142D20] text-[#FAF8F5] text-sm sm:text-base font-bold transition-colors cursor-pointer"
              >
                {t.cart.proceedCheckout} · ₹{grandTotal}
              </button>
            ) : (
              <button
                type="submit"
                form="checkout-form"
                className="w-full min-h-[52px] rounded-xl bg-[#1B3B2B] hover:bg-[#142D20] text-[#FAF8F5] text-sm sm:text-base font-bold transition-colors cursor-pointer"
              >
                {formatText(t.cart.confirmOrder, { method: paymentMethod })} · ₹{grandTotal}
              </button>
            )}

            {/* Backup WhatsApp Order Button */}
            <a
              href={buildWhatsAppOrderUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[46px] rounded-xl border-2 border-[#166534] bg-[#F0FDF4] hover:bg-[#DCFCE7] text-[#166534] text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{t.cart.whatsappOrderBtn}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        )}
      </div>
    </div>
  );
};
