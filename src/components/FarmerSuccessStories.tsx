import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2, MapPin, Quote, ShoppingCart, Sprout } from 'lucide-react';
import { CategoryFilter, Product } from '../types';
import { FARMER_SUCCESS_META, PRODUCTS } from '../data/products';
import { useLanguage } from '../i18n/LanguageContext';

interface FarmerSuccessStoriesProps {
  onInspectProduct: (product: Product, startIn3D: boolean) => void;
  onAddToCart?: (product: Product, sourceEl?: HTMLElement | null) => void;
  onShopFarmerInputs: (category?: CategoryFilter) => void;
}

const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const FarmerSuccessStories: React.FC<FarmerSuccessStoriesProps> = ({
  onInspectProduct,
  onAddToCart,
  onShopFarmerInputs,
}) => {
  const { t, getProductCopy } = useLanguage();
  const section = t.successStories;

  return (
    <section
      aria-labelledby="farmer-success-heading"
      className="bg-[#F4EFE6]/80 border-y border-[#E6DFD3]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-9">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#C88A2E] uppercase">
              <Sprout className="w-3.5 h-3.5" />
              <span>{section.kicker}</span>
            </span>
            <h2
              id="farmer-success-heading"
              className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#1E293B] mt-1.5 text-balance"
            >
              {section.title}
            </h2>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed mt-2">
              {section.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onShopFarmerInputs('Desi Organic Seeds')}
            className="min-h-[46px] px-5 rounded-xl bg-[#1B3B2B] hover:bg-[#142D20] text-[#FAF8F5] text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer self-start lg:self-auto whitespace-nowrap shrink-0"
          >
            <ShoppingCart className="w-4 h-4 text-[#E5B769]" />
            <span>{section.ctaStartOrganic}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* 3-Column Editorial Farmer Success Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {section.stories.map((story, idx) => {
            const meta = FARMER_SUCCESS_META.find((m) => m.id === story.id) ?? FARMER_SUCCESS_META[0];
            const usedProducts = meta.productIds
              .map((pid) => PRODUCTS.find((p) => p.id === pid))
              .filter((p): p is Product => Boolean(p));

            return (
              <motion.article
                key={story.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE_OUT }}
                className="bg-white rounded-2xl border border-[#E6DFD3] overflow-hidden flex flex-col shadow-xs"
              >
                {/* Field Photography */}
                <div className="relative aspect-[16/10] bg-[#F3EFE8] overflow-hidden">
                  <img
                    src={meta.image}
                    alt={`${story.farmerName} — ${story.location}`}
                    referrerPolicy="no-referrer"
                    className={`w-full h-full object-cover ${meta.imagePosition ?? 'object-center'}`}
                    loading="lazy"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/75 via-black/35 to-transparent" />

                  <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#1B3B2B]/90 text-[#FAF8F5] text-[11px] font-semibold">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#E5B769]" />
                    <span>{section.verifiedBadge}</span>
                  </div>

                  <div className="absolute inset-x-4 bottom-3 text-[#FAF8F5]">
                    <p className="font-serif text-lg font-semibold leading-tight">
                      {story.farmerName}
                    </p>
                    <p className="text-[11px] text-[#FAF8F5]/85 inline-flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3 h-3 text-[#E5B769] shrink-0" />
                      <span>{story.location}</span>
                    </p>
                  </div>
                </div>

                {/* Story Content */}
                <div className="p-5 flex-1 flex flex-col">
                  <span className="text-[11px] font-semibold text-[#C88A2E] tracking-wide">
                    {story.farmSize}
                  </span>

                  <h3 className="font-serif text-lg font-semibold text-[#1E293B] leading-snug mt-1">
                    {story.headline}
                  </h3>

                  {/* Outcome Metrics Strip */}
                  <div className="mt-4 grid grid-cols-3 gap-2 py-3 px-2.5 rounded-xl bg-[#FAF8F5] border border-[#EFEAE0] text-center tabular-nums">
                    {story.metrics.map((m) => (
                      <div key={m.label}>
                        <span className="block font-serif text-base sm:text-lg font-bold text-[#1B3B2B] leading-tight">
                          {m.value}
                        </span>
                        <span className="block text-[10px] leading-tight text-[#64748B] mt-0.5">
                          {m.label}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Farmer Quote */}
                  <blockquote className="mt-4 text-xs sm:text-[13px] text-[#475569] leading-relaxed flex-1">
                    <Quote className="w-4 h-4 text-[#C88A2E]/60 mb-1" />
                    &ldquo;{story.quote}&rdquo;
                  </blockquote>

                  {/* Organic Inputs Used (Directly Shoppable) */}
                  <div className="mt-5 pt-4 border-t border-[#EFEAE0]">
                    <span className="block text-[11px] font-semibold text-[#64748B] uppercase tracking-wider mb-2">
                      {section.productsUsedLabel}
                    </span>
                    <div className="space-y-1.5">
                      {usedProducts.map((prod) => {
                        const localized = getProductCopy(prod);
                        return (
                          <div
                            key={prod.id}
                            className="flex items-center justify-between gap-2 p-2 rounded-lg bg-[#FAF8F5] border border-[#E6DFD3]"
                          >
                            <button
                              type="button"
                              onClick={() => onInspectProduct(prod, false)}
                              className="text-left min-w-0 flex-1 cursor-pointer group"
                            >
                              <span className="block text-xs font-semibold text-[#1E293B] group-hover:text-[#1B3B2B] truncate">
                                {localized.name}
                              </span>
                              <span className="block text-[11px] text-[#64748B] tabular-nums">
                                ₹{prod.price} · {prod.weight}
                              </span>
                            </button>
                            {onAddToCart ? (
                              <button
                                type="button"
                                onClick={(e) => onAddToCart(prod, e.currentTarget)}
                                className="min-h-[34px] px-3 rounded-lg bg-[#1B3B2B] hover:bg-[#142D20] text-[#FAF8F5] text-[11px] font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                              >
                                <ShoppingCart className="w-3.5 h-3.5 text-[#E5B769]" />
                                <span>{t.card.add}</span>
                              </button>
                            ) : (
                              <button
                                type="button"
                                onClick={() => onInspectProduct(prod, false)}
                                className="min-h-[32px] px-2.5 rounded-md border border-[#1B3B2B] text-[#1B3B2B] hover:bg-[#1B3B2B] hover:text-[#FAF8F5] text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
                              >
                                {section.shopThisInput}
                              </button>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
