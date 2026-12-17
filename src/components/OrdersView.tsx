import React from 'react';
import {
  CheckCircle2,
  MapPin,
  MessageCircle,
  PackageCheck,
  RotateCcw,
  ShoppingBag,
} from 'lucide-react';
import { OrderConfirmation } from '../types';
import { WHATSAPP_NUMBER } from './ConciergeAndModals';
import { useLanguage } from '../i18n/LanguageContext';

interface OrdersViewProps {
  orders: OrderConfirmation[];
  onReorder: (order: OrderConfirmation) => void;
  onGoToShop: () => void;
}

export const OrdersView: React.FC<OrdersViewProps> = ({
  orders,
  onReorder,
  onGoToShop,
}) => {
  const { t } = useLanguage();

  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 min-h-[60vh]">
      <div className="mb-6">
        <span className="text-xs font-bold tracking-wider text-[#C88A2E] uppercase">
          {t.orders.kicker}
        </span>
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#1E293B] mt-1">
          {t.orders.title}
        </h1>
        <p className="text-sm text-[#475569] mt-1">{t.orders.subtitle}</p>
      </div>

      {orders.length === 0 ? (
        <div className="bg-white rounded-2xl border border-[#E6DFD3] p-8 sm:p-12 text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-[#F3EFE8] text-[#1B3B2B] mx-auto flex items-center justify-center">
            <PackageCheck className="w-8 h-8" />
          </div>
          <h2 className="font-serif text-xl font-bold text-[#1E293B]">{t.orders.emptyTitle}</h2>
          <p className="text-sm text-[#64748B] max-w-md mx-auto">{t.orders.emptyDesc}</p>
          <button
            type="button"
            onClick={onGoToShop}
            className="min-h-[52px] px-7 rounded-xl bg-[#1B3B2B] hover:bg-[#142D20] text-[#FAF8F5] text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>{t.orders.shopNow}</span>
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => {
            const waText = encodeURIComponent(
              `Krushimitraa Order #${order.orderId} (${order.customerName}, ${order.pincode})`
            );
            return (
              <article
                key={order.orderId}
                className="bg-white rounded-2xl border border-[#E6DFD3] p-4 sm:p-5 space-y-4 shadow-2xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#EFEAE0]">
                  <div>
                    <span className="font-mono text-xs font-bold text-[#C88A2E]">
                      #{order.orderId}
                    </span>
                    <p className="text-sm font-bold text-[#1E293B] mt-0.5">
                      {order.customerName} · {order.phone}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#DCFCE7] text-[#166534] text-xs font-bold">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{t.orders.statusPacked}</span>
                    </span>
                    <span className="px-2.5 py-1 rounded-lg bg-[#F3EFE8] text-[#1B3B2B] text-xs font-bold">
                      {order.paymentMethod === 'COD'
                        ? t.orders.paymentCodTag
                        : t.orders.paymentUpiTag}
                    </span>
                  </div>
                </div>

                <ul className="space-y-1.5 text-sm">
                  {order.items.map((it, idx) => (
                    <li
                      key={`${order.orderId}-${idx}`}
                      className="flex items-center justify-between gap-2 text-[#334155]"
                    >
                      <span className="truncate">
                        {it.name} ({it.packLabel}) × {it.quantity}
                      </span>
                      <span className="font-bold text-[#1E293B] tabular-nums shrink-0">
                        ₹{it.unitPrice * it.quantity}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="pt-3 border-t border-[#EFEAE0] flex flex-wrap items-center justify-between gap-3">
                  <div className="text-xs text-[#475569] inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#1B3B2B] shrink-0" />
                    <span>
                      {order.village}, {order.pincode}
                    </span>
                  </div>
                  <div className="text-lg font-extrabold text-[#1E293B] tabular-nums">
                    ₹{order.total}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => onReorder(order)}
                    className="min-h-[48px] px-4 rounded-xl bg-[#E5B769] hover:bg-[#D4A24E] text-[#10241A] text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>{t.orders.reorderBtn}</span>
                  </button>
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}?text=${waText}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[48px] px-4 rounded-xl border border-[#1B3B2B] text-[#1B3B2B] hover:bg-[#FAF8F5] text-sm font-bold inline-flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>{t.orders.helpWhatsapp}</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};
