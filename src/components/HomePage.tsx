import React, { useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Box,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  FlaskConical,
  HeartPulse,
  Leaf,
  PackageCheck,
  ShieldCheck,
  Sparkles,
  Sprout,
  Star,
  Truck,
} from 'lucide-react';
import { CategoryFilter, Product } from '../types';
import {
  CATEGORY_SHOWCASE,
  FARMER_EMPOWERMENT_IMAGE,
  FARMER_INPUT_SHOWCASE,
  isFarmerCategory,
  PRODUCTS,
} from '../data/products';
import { HeroBannerSlider } from './HeroBannerSlider';
import { ProductCard } from './ProductCard';
import { Product3DViewer } from './Product3DViewer';
import { CompactNMRProofBand } from './HeritageSections';
import { FarmerSuccessStories } from './FarmerSuccessStories';
import { useLanguage } from '../i18n/LanguageContext';

interface HomePageProps {
  wishlist: string[];
  getCartQuantity: (productId: string) => number;
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (product: Product) => void;
  onUpdateQty: (productId: string, delta: number) => void;
  onInspectProduct: (product: Product, startIn3D: boolean) => void;
  onGoToShop: (category?: CategoryFilter, farmerSegmentOnly?: boolean) => void;
  onGoToStory: () => void;
  onGoToPurity: () => void;
}

const SIGNATURE_3D_IDS = ['shy-honey-01', 'shy-oil-01', 'shy-spice-01', 'shy-ground-01'];
const HEALTH_ICONS = [Leaf, HeartPulse, ShieldCheck, Sparkles];
const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const HomePage: React.FC<HomePageProps> = ({
  wishlist,
  getCartQuantity,
  onToggleWishlist,
  onAddToCart,
  onUpdateQty,
  onInspectProduct,
  onGoToShop,
  onGoToStory,
  onGoToPurity,
}) => {
  const { t, getCategoryLabel, getCategorySubtitle, getProductCopy, formatText } = useLanguage();
  const [featured3DId, setFeatured3DId] = useState<string>(SIGNATURE_3D_IDS[0]);
  const spotlightRailRef = useRef<HTMLDivElement | null>(null);
  const storiesSectionRef = useRef<HTMLDivElement | null>(null);

  const scrollSpotlightRail = (direction: 'left' | 'right') => {
    const el = spotlightRailRef.current;
    if (!el) return;
    const step = Math.max(260, el.clientWidth * 0.72);
    el.scrollBy({ left: direction === 'left' ? -step : step, behavior: 'smooth' });
  };

  const scrollToStories = () => {
    storiesSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // Curated Netflix/MX Player-style horizontal Featured Spotlight Row mixing top harvests & farmer inputs
  const spotlightProducts = useMemo(() => {
    const ids = [
      'shy-honey-01',
      'km-seed-01',
      'km-pest-01',
      'shy-oil-01',
      'km-fert-01',
      'shy-ground-01',
      'km-seed-02',
      'shy-spice-01',
    ];
    return ids.map((id) => PRODUCTS.find((p) => p.id === id)!).filter(Boolean);
  }, []);

  const bestsellers = useMemo(
    () =>
      PRODUCTS.filter((p) => p.inStock && !isFarmerCategory(p.category))
        .sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured) || b.reviewCount - a.reviewCount)
        .slice(0, 6),
    []
  );

  const featuredFarmerInputs = useMemo(
    () => PRODUCTS.filter((p) => p.inStock && isFarmerCategory(p.category)).slice(0, 3),
    []
  );

  const signature3DProducts = useMemo(
    () => SIGNATURE_3D_IDS.map((id) => PRODUCTS.find((p) => p.id === id)!).filter(Boolean),
    []
  );
  const active3DProduct = signature3DProducts.find((p) => p.id === featured3DId) ?? PRODUCTS[0];

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    PRODUCTS.forEach((p) => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });
    return counts;
  }, []);

  return (
    <div className="bg-[#FAF8F5]">
      {/* 1. NETFLIX / MX PLAYER–STYLE FULL-BLEED CINEMATIC HERO BANNER SLIDER */}
      <HeroBannerSlider
        getCartQuantity={getCartQuantity}
        onAddToCart={onAddToCart}
        onUpdateQty={onUpdateQty}
        onInspectProduct={onInspectProduct}
        onGoToShop={onGoToShop}
        onGoToPurity={onGoToPurity}
        onScrollToStories={scrollToStories}
      />

      {/* Subtle Value Assurance Bar */}
      <div className="bg-white border-b border-[#E6DFD3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-center sm:justify-between gap-x-8 gap-y-2 text-xs text-[#334155]">
          <span className="inline-flex items-center gap-2 font-medium">
            <Truck className="w-4 h-4 text-[#1B3B2B]" />
            <span>{t.home.stripDelivery}</span>
          </span>
          <span className="inline-flex items-center gap-2 font-medium">
            <CheckCircle2 className="w-4 h-4 text-[#1B3B2B]" />
            <span>{t.home.stripVerified}</span>
          </span>
          <span className="inline-flex items-center gap-2 font-medium">
            <PackageCheck className="w-4 h-4 text-[#1B3B2B]" />
            <span>{t.home.stripFarmers}</span>
          </span>
        </div>
      </div>

      {/* 1B. NETFLIX / MX PLAYER–STYLE HORIZONTAL FEATURED SPOTLIGHT RAIL */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10 pb-2">
        <div className="flex items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2">
            <span className="w-1 h-5 rounded-full bg-[#C88A2E]" aria-hidden="true" />
            <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#1E293B]">
              {t.home.heroSlider.trendingRailTitle}
            </h2>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => scrollSpotlightRail('left')}
              aria-label="Scroll highlights left"
              className="hidden sm:inline-flex w-9 h-9 rounded-full border border-[#E2D9C8] bg-white hover:bg-[#1B3B2B] hover:text-white text-[#1E293B] items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollSpotlightRail('right')}
              aria-label="Scroll highlights right"
              className="hidden sm:inline-flex w-9 h-9 rounded-full border border-[#E2D9C8] bg-white hover:bg-[#1B3B2B] hover:text-white text-[#1E293B] items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Horizontal Swipeable Poster-Style Product Rail */}
        <div
          ref={spotlightRailRef}
          className="flex gap-3.5 sm:gap-4 overflow-x-auto pb-3 snap-x snap-mandatory [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {spotlightProducts.map((product) => {
            const loc = getProductCopy(product);
            return (
              <div
                key={product.id}
                className="group relative snap-start shrink-0 w-[235px] sm:w-[265px] rounded-2xl overflow-hidden border border-[#E6DFD3] bg-[#10241A] shadow-xs hover:shadow-lg transition-all duration-300"
              >
                <button
                  type="button"
                  onClick={() => onInspectProduct(product, false)}
                  className="block w-full text-left cursor-pointer"
                >
                  <div className="relative aspect-[16/11] overflow-hidden">
                    <img
                      src={product.image}
                      alt={loc.name}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-108"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D1E15] via-[#0D1E15]/35 to-transparent" />

                    <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded bg-[#B91C1C] text-white text-[10px] font-bold tabular-nums">
                      -{product.discountPercent}%
                    </span>
                    <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-0.5 px-2 py-0.5 rounded bg-black/55 backdrop-blur-xs text-[#E5B769] text-[10px] font-bold tabular-nums">
                      <Star className="w-2.5 h-2.5 fill-[#E5B769]" />
                      {product.rating.toFixed(1)}
                    </span>

                    <div className="absolute inset-x-3 bottom-2.5 text-[#FAF8F5]">
                      <span className="block text-[10px] font-semibold tracking-wider text-[#E5B769] uppercase truncate">
                        {loc.originTag}
                      </span>
                      <h3 className="font-serif text-sm sm:text-[15px] font-semibold leading-snug line-clamp-1 mt-0.5">
                        {loc.name}
                      </h3>
                    </div>
                  </div>
                </button>

                <div className="px-3 py-2.5 bg-white flex items-center justify-between gap-2">
                  <div className="tabular-nums">
                    <span className="text-sm font-bold text-[#1E293B]">₹{product.price}</span>
                    <span className="text-[11px] text-[#94A3B8] line-through ml-1.5">
                      ₹{product.mrp}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onAddToCart(product)}
                    className="min-h-[32px] px-3 rounded-lg bg-[#1B3B2B] hover:bg-[#142D20] text-[#FAF8F5] text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap"
                  >
                    + {t.card.add}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 2. DEDICATED PURE ORGANIC & HEALTHY LIVING EDITORIAL BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10 pb-4">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: EASE_OUT }}
          className="relative overflow-hidden rounded-2xl bg-[#1B3B2B] text-[#FAF8F5] border border-[#142D20] shadow-sm"
        >
          <svg
            className="pointer-events-none absolute -right-10 -top-10 w-72 h-72 text-[#E5B769]/[0.08]"
            viewBox="0 0 240 240"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="120" cy="120" r="108" stroke="currentColor" strokeWidth="1.5" strokeDasharray="5 6" />
            <path
              d="M120 210V70M120 170C75 162 46 130 42 84C82 90 106 118 120 154M120 170C165 162 194 130 198 84C158 90 134 118 120 154"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </svg>

          <div className="relative p-6 sm:p-8 lg:p-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-7 border-b border-white/15">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#E5B769] uppercase">
                  <Leaf className="w-3.5 h-3.5" />
                  <span>{t.home.organicKicker}</span>
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl lg:text-[34px] leading-snug font-semibold text-[#FAF8F5] mt-2 text-balance">
                  {t.home.organicTitle}
                </h2>
                <p className="text-sm text-[#FAF8F5]/80 leading-relaxed mt-2.5">
                  {t.home.organicDesc}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => onGoToShop('All Products')}
                  className="min-h-[46px] px-6 rounded-xl bg-[#FAF8F5] hover:bg-[#EFEAE0] text-[#1B3B2B] text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>{t.home.organicCta}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {t.home.healthPillars.map((pillar, index) => {
                const Icon = HEALTH_ICONS[index % HEALTH_ICONS.length];
                return (
                  <div
                    key={pillar.title}
                    className="rounded-xl bg-white/[0.06] border border-white/10 p-4 sm:p-5 flex flex-col"
                  >
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div className="w-9 h-9 rounded-lg bg-[#E5B769]/15 text-[#E5B769] flex items-center justify-center">
                        <Icon className="w-4.5 h-4.5" />
                      </div>
                      <span className="font-mono text-xs font-semibold text-[#E5B769] tabular-nums">
                        {pillar.metric}
                      </span>
                    </div>
                    <h3 className="font-serif text-base font-semibold text-[#FAF8F5]">
                      {pillar.title}
                    </h3>
                    <p className="text-xs text-[#FAF8F5]/75 leading-relaxed mt-1.5">
                      {pillar.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </section>

      {/* 3. FOR FARMERS: DESI SEEDS, ORGANIC FERTILIZERS & RESIDUE-FREE BIO-PESTICIDES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#C88A2E] uppercase">
              <Sprout className="w-3.5 h-3.5" />
              <span>{t.home.farmerStoreKicker}</span>
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1E293B] mt-1 text-balance">
              {t.home.farmerStoreTitle}
            </h2>
            <p className="text-sm text-[#475569] mt-1.5 leading-relaxed">
              {t.home.farmerStoreDesc}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onGoToShop('All Products', true)}
            className="min-h-[44px] px-5 rounded-xl bg-[#1B3B2B] hover:bg-[#142D20] text-[#FAF8F5] text-xs font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer self-start sm:self-auto whitespace-nowrap shrink-0"
          >
            <span>{t.home.farmerStoreCta}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* 3 Farmer Input Category Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-7">
          {FARMER_INPUT_SHOWCASE.map((cat, idx) => (
            <motion.button
              key={cat.category}
              type="button"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.05, ease: EASE_OUT }}
              onClick={() => onGoToShop(cat.category, true)}
              className="group text-left bg-white rounded-xl border border-[#E6DFD3] overflow-hidden flex flex-col hover:-translate-y-1 hover:shadow-md transition-all duration-200 cursor-pointer"
            >
              <div className="relative aspect-[16/10] bg-[#F3EFE8] overflow-hidden">
                <img
                  src={cat.image}
                  alt={getCategoryLabel(cat.category)}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/60 to-transparent" />
                <span className="absolute bottom-2.5 left-3 text-[11px] font-mono text-[#FAF8F5] tabular-nums">
                  {categoryCounts[cat.category] ?? 0} {t.home.inputsLabel} · {t.home.fromPrice} ₹
                  {cat.startingPrice}
                </span>
              </div>
              <div className="p-4 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <h3 className="font-serif text-lg font-semibold text-[#1E293B] group-hover:text-[#1B3B2B] truncate">
                    {getCategoryLabel(cat.category)}
                  </h3>
                  <p className="text-xs text-[#64748B] mt-0.5 line-clamp-1">
                    {getCategorySubtitle(cat.category)}
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 text-[#1B3B2B] shrink-0 transition-transform group-hover:translate-x-0.5" />
              </div>
            </motion.button>
          ))}
        </div>

        {/* Direct Quick-Order Farmer Products Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {featuredFarmerInputs.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              cartQuantity={getCartQuantity(product.id)}
              isWishlisted={wishlist.includes(product.id)}
              onToggleWishlist={onToggleWishlist}
              onAddToCart={onAddToCart}
              onUpdateQty={onUpdateQty}
              onInspectProduct={onInspectProduct}
            />
          ))}
        </div>
      </section>

      {/* 4. FARMER SUCCESS STORIES SECTION (MULTILINGUAL VIA STATIC JSON) */}
      <div ref={storiesSectionRef}>
        <FarmerSuccessStories
          onInspectProduct={onInspectProduct}
          onAddToCart={onAddToCart}
          onShopFarmerInputs={(cat) => onGoToShop(cat ?? 'All Products', true)}
        />
      </div>

      {/* 5. SHOP BY HARVEST CATEGORY (4-COLUMN VISUAL GRID) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
          <div>
            <span className="text-xs font-semibold tracking-wider text-[#C88A2E] uppercase">
              {t.home.collectionsKicker}
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1E293B] mt-1">
              {t.home.collectionsTitle}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onGoToShop('All Products')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B3B2B] hover:text-[#C88A2E] transition-colors cursor-pointer self-start sm:self-auto"
          >
            <span>{t.home.browseCatalog}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CATEGORY_SHOWCASE.map((cat, idx) => (
            <motion.button
              key={cat.category}
              type="button"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.05, ease: EASE_OUT }}
              onClick={() => onGoToShop(cat.category)}
              className="group text-left bg-white rounded-xl border border-[#E6DFD3] overflow-hidden flex flex-col hover:-translate-y-1 hover:shadow-md transition-all duration-200 cursor-pointer"
            >
              <div className="relative aspect-[4/3] bg-[#F3EFE8] overflow-hidden">
                <img
                  src={cat.image}
                  alt={getCategoryLabel(cat.category)}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/55 to-transparent" />
                <span className="absolute bottom-2.5 left-3 text-[11px] font-mono text-[#FAF8F5] tabular-nums">
                  {categoryCounts[cat.category] ?? 0} {t.home.harvestsLabel} · {t.home.fromPrice} ₹
                  {cat.startingPrice}
                </span>
              </div>
              <div className="p-4 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <h3 className="font-serif text-lg font-semibold text-[#1E293B] group-hover:text-[#1B3B2B] truncate">
                    {getCategoryLabel(cat.category)}
                  </h3>
                  <p className="text-xs text-[#64748B] mt-0.5 line-clamp-1">
                    {getCategorySubtitle(cat.category)}
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 text-[#1B3B2B] shrink-0 transition-transform group-hover:translate-x-0.5" />
              </div>
            </motion.button>
          ))}
        </div>
      </section>

      {/* 6. BESTSELLING ORGANIC HARVESTS — QUICK ADD-TO-CART GRID */}
      <section className="bg-[#F4EFE6]/70 border-y border-[#E6DFD3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-semibold tracking-wider text-[#C88A2E] uppercase">
                {t.home.bestsellersKicker}
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1E293B] mt-1">
                {t.home.bestsellersTitle}
              </h2>
              <p className="text-sm text-[#475569] mt-1">{t.home.bestsellersDesc}</p>
            </div>
            <button
              type="button"
              onClick={() => onGoToShop('All Products')}
              className="min-h-[44px] px-5 rounded-xl bg-[#1B3B2B] hover:bg-[#142D20] text-[#FAF8F5] text-xs font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer self-start sm:self-auto whitespace-nowrap"
            >
              <span>{formatText(t.home.viewAllProducts, { count: PRODUCTS.length })}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {bestsellers.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                cartQuantity={getCartQuantity(product.id)}
                isWishlisted={wishlist.includes(product.id)}
                onToggleWishlist={onToggleWishlist}
                onAddToCart={onAddToCart}
                onUpdateQty={onUpdateQty}
                onInspectProduct={onInspectProduct}
              />
            ))}
          </div>

          <div className="mt-9 text-center">
            <button
              type="button"
              onClick={() => onGoToShop('All Products')}
              className="min-h-[48px] px-8 rounded-xl border border-[#1B3B2B] bg-white hover:bg-[#1B3B2B] hover:text-[#FAF8F5] text-[#1B3B2B] text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              <span>{t.home.openFullListing}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 7. FARMER EMPOWERMENT STORY + INTERACTIVE 3D VESSEL ATTRACTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: EASE_OUT }}
            className="lg:col-span-7 bg-white rounded-2xl border border-[#E6DFD3] overflow-hidden flex flex-col"
          >
            <div className="aspect-[16/9] sm:aspect-[16/8] bg-[#F3EFE8] overflow-hidden">
              <img
                src={FARMER_EMPOWERMENT_IMAGE}
                alt={t.home.farmerTitle}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>

            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
              <div>
                <span className="text-xs font-semibold tracking-wider text-[#C88A2E] uppercase">
                  {t.brand.tagline}
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1E293B] mt-1.5 text-balance">
                  {t.home.farmerTitle}
                </h2>
                <p className="text-sm text-[#475569] leading-relaxed mt-3">{t.home.farmerDesc}</p>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 pt-5 border-t border-[#EFEAE0]">
                  <div className="flex items-start gap-2.5">
                    <svg className="w-5 h-5 text-[#1B3B2B] shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M12 21V9M12 13C8 12.5 5.5 9.5 5 5.5C9 6 11.5 8.5 12 13ZM12 11C15.5 10.5 18 8 18.5 4.5C15 5 12.5 7.5 12 11Z"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <div>
                      <p className="text-xs font-semibold text-[#1E293B]">
                        {t.home.farmerPillar1Title}
                      </p>
                      <p className="text-[11px] text-[#64748B]">{t.home.farmerPillar1Desc}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <svg className="w-5 h-5 text-[#C88A2E] shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M9 3H15M10 3V8.5L5.5 17.5C4.8 18.9 5.8 20.5 7.3 20.5H16.7C18.2 20.5 19.2 18.9 18.5 17.5L14 8.5V3"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <div>
                      <p className="text-xs font-semibold text-[#1E293B]">
                        {t.home.farmerPillar2Title}
                      </p>
                      <p className="text-[11px] text-[#64748B]">{t.home.farmerPillar2Desc}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <svg className="w-5 h-5 text-[#1B3B2B] shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M4 12L9 17L20 6"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <div>
                      <p className="text-xs font-semibold text-[#1E293B]">
                        {t.home.farmerPillar3Title}
                      </p>
                      <p className="text-[11px] text-[#64748B]">{t.home.farmerPillar3Desc}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onGoToStory}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B3B2B] hover:text-[#C88A2E] transition-colors cursor-pointer"
                >
                  <span>{t.home.farmerCta}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={onGoToPurity}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#64748B] hover:text-[#1B3B2B] transition-colors cursor-pointer"
                >
                  <FlaskConical className="w-3.5 h-3.5" />
                  <span>{t.home.ctaPurity}</span>
                </button>
              </div>
            </div>
          </motion.div>

          {/* Interactive 3D Packaging Showcase Attraction (5 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08, ease: EASE_OUT }}
            className="lg:col-span-5 bg-white rounded-2xl border border-[#E6DFD3] overflow-hidden flex flex-col"
          >
            <div className="px-5 py-4 border-b border-[#EFEAE0] flex items-center justify-between gap-2">
              <div>
                <span className="text-[11px] font-semibold tracking-wider text-[#C88A2E] uppercase inline-flex items-center gap-1.5">
                  <Box className="w-3.5 h-3.5" />
                  <span>{t.home.vessel3DKicker}</span>
                </span>
                <h3 className="font-serif text-lg font-semibold text-[#1E293B] mt-0.5">
                  {t.home.vessel3DTitle}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onAddToCart(active3DProduct)}
                className="min-h-[38px] px-3.5 rounded-lg bg-[#1B3B2B] hover:bg-[#142D20] text-[#FAF8F5] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                {t.card.add} ₹{active3DProduct.price}
              </button>
            </div>

            <div className="px-4 py-2.5 bg-[#FAF8F5] border-b border-[#EFEAE0] grid grid-cols-4 gap-1.5">
              {signature3DProducts.map((item) => {
                const selected = item.id === active3DProduct.id;
                const shortLabel =
                  item.category === 'Wild Forest Honey'
                    ? t.home.vesselTabs.honey
                    : item.category === 'Traditional Oils'
                      ? t.home.vesselTabs.oil
                      : item.category === 'Whole Spices'
                        ? t.home.vesselTabs.pepper
                        : t.home.vesselTabs.turmeric;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setFeatured3DId(item.id)}
                    className={`min-h-[36px] rounded-lg text-xs font-semibold transition-colors cursor-pointer truncate px-1 ${
                      selected
                        ? 'bg-[#1B3B2B] text-[#FAF8F5]'
                        : 'bg-white text-[#475569] border border-[#E6DFD3] hover:bg-[#EFEAE0]'
                    }`}
                  >
                    {shortLabel}
                  </button>
                );
              })}
            </div>

            <div className="flex-1 min-h-[320px] sm:min-h-[360px]">
              <Product3DViewer
                product={active3DProduct}
                compact
                className="w-full h-full min-h-[320px] sm:min-h-[360px]"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* 8. NMR LAB VERIFICATION CALLOUT */}
      <CompactNMRProofBand onGoToPurity={onGoToPurity} />
    </div>
  );
};
