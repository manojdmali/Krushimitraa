import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  Box,
  ChevronLeft,
  ChevronRight,
  Minus,
  Pause,
  Play,
  Plus,
  ShoppingBag,
  Sparkles,
  Star,
} from 'lucide-react';
import { CategoryFilter, Product } from '../types';
import { FARMER_SUCCESS_IMAGE, HOME_HERO_IMAGE, PRODUCTS } from '../data/products';
import { useLanguage } from '../i18n/LanguageContext';

interface HeroBannerSliderProps {
  getCartQuantity: (productId: string) => number;
  onAddToCart: (product: Product) => void;
  onUpdateQty: (productId: string, delta: number) => void;
  onInspectProduct: (product: Product, startIn3D: boolean) => void;
  onGoToShop: (category?: CategoryFilter, farmerSegmentOnly?: boolean) => void;
  onGoToPurity: () => void;
  onScrollToStories: () => void;
}

const SLIDE_IMAGES: Record<string, { src: string; pos?: string }> = {
  'slide-harvest': { src: HOME_HERO_IMAGE, pos: 'object-center' },
  'slide-seeds': {
    src: '/src/assets/images/product_desi_seeds_1797394571860.jpg',
    pos: 'object-center',
  },
  'slide-biopesticide': {
    src: '/src/assets/images/product_bio_pesticide_1797394571880.jpg',
    pos: 'object-center',
  },
  'slide-stories': { src: FARMER_SUCCESS_IMAGE, pos: 'object-top' },
};

const AUTOPLAY_MS = 6500;
const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const HeroBannerSlider: React.FC<HeroBannerSliderProps> = ({
  getCartQuantity,
  onAddToCart,
  onUpdateQty,
  onInspectProduct,
  onGoToShop,
  onGoToPurity,
  onScrollToStories,
}) => {
  const { t, getProductCopy } = useLanguage();
  const slider = t.home.heroSlider;
  const slides = slider.slides;

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const slideCount = slides.length;
  const safeIndex = activeIndex % slideCount;
  const currentSlide = slides[safeIndex];
  const featuredProduct =
    PRODUCTS.find((p) => p.id === currentSlide.productId) ?? PRODUCTS[0];
  const featuredCopy = getProductCopy(featuredProduct);
  const featuredQty = getCartQuantity(featuredProduct.id);
  const bgMeta = SLIDE_IMAGES[currentSlide.id] ?? { src: HOME_HERO_IMAGE, pos: 'object-center' };

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % slideCount);
  }, [slideCount]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + slideCount) % slideCount);
  }, [slideCount]);

  useEffect(() => {
    if (isPaused || isHovered) return;
    const timer = window.setInterval(goNext, AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, isHovered, goNext, safeIndex]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const deltaX = (e.changedTouches[0]?.clientX ?? touchStartX.current) - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(deltaX) > 40) {
      if (deltaX < 0) goNext();
      else goPrev();
    }
  };

  const handlePrimaryAction = () => {
    switch (currentSlide.actionType) {
      case 'shop-seeds':
        onGoToShop('Desi Organic Seeds', true);
        break;
      case 'shop-pesticides':
        onGoToShop('Bio-Pesticides', true);
        break;
      case 'scroll-stories':
        onScrollToStories();
        break;
      case 'shop-kitchen':
      default:
        onGoToShop('All Products', false);
        break;
    }
  };

  const handleSecondaryAction = () => {
    switch (currentSlide.actionType) {
      case 'shop-pesticides':
        onGoToPurity();
        break;
      case 'shop-seeds':
      case 'scroll-stories':
        onInspectProduct(featuredProduct, false);
        break;
      case 'shop-kitchen':
      default:
        onInspectProduct(featuredProduct, true);
        break;
    }
  };

  return (
    <section
      aria-roledescription="carousel"
      aria-label={t.brand.name}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative overflow-hidden bg-[#0F2419] text-[#FAF8F5] select-none"
    >
      {/* Full-Bleed Animated Hero Stage */}
      <div className="relative min-h-[420px] sm:min-h-[500px] lg:min-h-[560px] flex flex-col justify-between">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={currentSlide.id}
            initial={{ opacity: 0.25, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0.15 }}
            transition={{
              opacity: { duration: 0.55, ease: EASE_OUT },
              scale: { duration: 6.8, ease: 'easeOut' },
            }}
            className="absolute inset-0 z-0"
          >
            <img
              src={bgMeta.src}
              alt={currentSlide.title}
              referrerPolicy="no-referrer"
              className={`w-full h-full object-cover ${bgMeta.pos ?? 'object-center'}`}
            />
          </motion.div>
        </AnimatePresence>

        {/* Responsive Contrast Scrims: Bottom-heavy on mobile, Left-heavy on desktop */}
        <div
          className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-[#0B1912] via-[#0D1E15]/65 to-[#0B1912]/25 lg:bg-gradient-to-r lg:from-[#0B1912]/95 lg:via-[#0F2419]/75 lg:to-[#0F2419]/25"
          aria-hidden="true"
        />
        <div
          className="hidden lg:block pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-[#0B1912] via-transparent to-transparent"
          aria-hidden="true"
        />

        {/* Minimal Top Utility Bar: Pure Badge + Compact Counter & Play/Pause */}
        <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-14 pt-3.5 sm:pt-5 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/35 backdrop-blur-sm border border-white/15 text-[10px] sm:text-xs font-semibold tracking-wider text-[#E5B769] uppercase truncate max-w-[75%]">
            <Sparkles className="w-3 h-3 shrink-0" />
            <span className="truncate">{currentSlide.badge}</span>
          </span>

          <div className="flex items-center gap-1.5 shrink-0">
            <span className="font-mono text-[11px] text-[#FAF8F5]/80 tabular-nums px-1.5">
              0{safeIndex + 1}/0{slideCount}
            </span>
            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              className="w-8 h-8 sm:w-auto sm:h-8 sm:px-2.5 rounded-full bg-black/40 hover:bg-black/60 border border-white/15 text-[#FAF8F5] text-[11px] font-semibold inline-flex items-center justify-center gap-1.5 backdrop-blur-sm transition-colors cursor-pointer"
              aria-label={isPaused ? slider.play : slider.pause}
              title={isPaused ? slider.play : slider.pause}
            >
              {isPaused ? (
                <Play className="w-3 h-3 text-[#E5B769]" />
              ) : (
                <Pause className="w-3 h-3 text-[#E5B769]" />
              )}
              <span className="hidden sm:inline">{isPaused ? slider.play : slider.pause}</span>
            </button>
          </div>
        </div>

        {/* Center Main Stage */}
        <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-14 pt-14 pb-5 sm:py-8 lg:py-10 mt-auto lg:my-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end lg:items-center">
            {/* Left Copy Block (Clean & Scannable on Mobile) */}
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={`${currentSlide.id}-copy`}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.34, ease: EASE_OUT }}
                >
                  <h1 className="font-serif text-[26px] sm:text-4xl lg:text-[48px] leading-[1.14] font-semibold text-[#FAF8F5] text-balance drop-shadow-xs">
                    {currentSlide.title}
                  </h1>

                  <p className="text-xs sm:text-base text-[#FAF8F5]/85 leading-relaxed mt-2.5 sm:mt-3.5 max-w-xl line-clamp-2 sm:line-clamp-none">
                    {currentSlide.subtitle}
                  </p>

                  {/* Clean Metadata Row (Desktop & Tablet only to keep mobile hero airy) */}
                  <div className="hidden sm:flex mt-4 flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold">
                    {currentSlide.metaPoints.map((pt, i) => (
                      <React.Fragment key={pt}>
                        {i > 0 && (
                          <span aria-hidden="true" className="text-white/40">
                            ·
                          </span>
                        )}
                        <span className="text-[#FAF8F5]/95">{pt}</span>
                      </React.Fragment>
                    ))}
                  </div>

                  {/* Primary & Secondary CTAs (Compact Side-by-Side on Mobile) */}
                  <div className="mt-4 sm:mt-6 flex items-center gap-2.5 sm:gap-3">
                    <button
                      type="button"
                      onClick={handlePrimaryAction}
                      className="min-h-[44px] sm:min-h-[48px] px-4 sm:px-7 rounded-xl bg-[#E5B769] hover:bg-[#D4A24E] active:scale-[0.98] text-[#10241A] text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 sm:gap-2 transition-all shadow-lg cursor-pointer whitespace-nowrap"
                    >
                      <ShoppingBag className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                      <span>{currentSlide.primaryCta}</span>
                      <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                    </button>

                    <button
                      type="button"
                      onClick={handleSecondaryAction}
                      className="min-h-[44px] sm:min-h-[48px] px-3.5 sm:px-5 rounded-xl bg-white/12 hover:bg-white/22 border border-white/25 text-[#FAF8F5] text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 backdrop-blur-sm transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Box className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#E5B769] shrink-0" />
                      <span>{currentSlide.secondaryCta}</span>
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Desktop Floating Featured Product Spotlight Card (lg+) */}
            <div className="hidden lg:block lg:col-span-5">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={`${featuredProduct.id}-spotlight-desktop`}
                  initial={{ opacity: 0, y: 14, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.98 }}
                  transition={{ duration: 0.34, ease: EASE_OUT }}
                  className="bg-[#FAF8F5]/95 backdrop-blur-md text-[#1E293B] rounded-2xl border border-white/30 shadow-2xl p-4 max-w-md ml-auto"
                >
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span className="text-[10px] font-bold tracking-wider uppercase text-[#1B3B2B]">
                      {slider.featuredSpotlight}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-[#B91C1C] text-white text-[10px] font-bold tabular-nums">
                      -{featuredProduct.discountPercent}%
                    </span>
                  </div>

                  <div className="flex gap-3.5 items-center">
                    <button
                      type="button"
                      onClick={() => onInspectProduct(featuredProduct, false)}
                      className="w-24 h-24 rounded-xl overflow-hidden bg-[#F3EFE8] shrink-0 border border-[#E6DFD3] cursor-pointer group"
                      aria-label={featuredCopy.name}
                    >
                      <img
                        src={featuredProduct.image}
                        alt={featuredCopy.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </button>

                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] font-semibold text-[#C88A2E] tracking-wide truncate">
                        {featuredCopy.microHeader} · {featuredProduct.weight}
                      </p>
                      <button
                        type="button"
                        onClick={() => onInspectProduct(featuredProduct, false)}
                        className="text-left cursor-pointer"
                      >
                        <h2 className="font-serif text-lg font-semibold text-[#1E293B] hover:text-[#1B3B2B] leading-snug line-clamp-1 mt-0.5">
                          {featuredCopy.name}
                        </h2>
                      </button>

                      <div className="flex items-center gap-1 mt-1">
                        <Star className="w-3.5 h-3.5 fill-[#C88A2E] text-[#C88A2E]" />
                        <span className="text-xs font-bold tabular-nums">
                          {featuredProduct.rating.toFixed(1)}
                        </span>
                        <span className="text-[11px] text-[#64748B] tabular-nums">
                          ({featuredProduct.reviewCount})
                        </span>
                      </div>

                      <div className="flex items-baseline gap-2 mt-1.5 tabular-nums">
                        <span className="text-lg font-bold text-[#1B3B2B]">
                          ₹{featuredProduct.price}
                        </span>
                        <span className="text-xs text-[#94A3B8] line-through">
                          ₹{featuredProduct.mrp}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-3 pt-3 border-t border-[#E6DFD3] flex items-center gap-2">
                    {featuredQty > 0 ? (
                      <div className="flex-1 min-h-[40px] flex items-center justify-between rounded-xl border border-[#1B3B2B] bg-white px-1.5">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(featuredProduct.id, -1)}
                          className="min-w-[36px] min-h-[36px] inline-flex items-center justify-center text-[#1B3B2B] hover:bg-[#EFEAE0] rounded-lg cursor-pointer"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="text-xs font-bold text-[#1B3B2B] tabular-nums">
                          {featuredQty} · ₹{featuredProduct.price * featuredQty}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(featuredProduct.id, 1)}
                          className="min-w-[36px] min-h-[36px] inline-flex items-center justify-center text-[#1B3B2B] hover:bg-[#EFEAE0] rounded-lg cursor-pointer"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onAddToCart(featuredProduct)}
                        className="flex-1 min-h-[40px] px-4 rounded-xl bg-[#1B3B2B] hover:bg-[#142D20] text-[#FAF8F5] text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>{slider.quickAdd}</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => onInspectProduct(featuredProduct, true)}
                      className="min-h-[40px] px-3 rounded-xl border border-[#1B3B2B]/25 bg-white hover:bg-[#EFEAE0] text-[#1B3B2B] text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Box className="w-3.5 h-3.5 text-[#C88A2E]" />
                      <span>{slider.inspect3D}</span>
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Left / Right Edge Arrows (Tablet & Desktop) */}
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous slide"
          className="hidden md:inline-flex absolute left-3 lg:left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/40 hover:bg-black/70 border border-white/20 text-white items-center justify-center backdrop-blur-sm transition-all cursor-pointer active:scale-95"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={goNext}
          aria-label="Next slide"
          className="hidden md:inline-flex absolute right-3 lg:right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/40 hover:bg-black/70 border border-white/20 text-white items-center justify-center backdrop-blur-sm transition-all cursor-pointer active:scale-95"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Bottom Indicators: Clean Progress Pills on Mobile, Thumbnail Strip on Tablet/Desktop */}
        <div className="relative z-10 bg-gradient-to-t from-[#0B1912]/90 to-transparent sm:border-t sm:border-white/10 sm:bg-black/35 sm:backdrop-blur-md">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 sm:py-3">
            {/* Mobile Sleek Progress Pill Indicators (Zero Text Clutter!) */}
            <div
              className="flex sm:hidden items-center gap-2"
              role="tablist"
              aria-label="Hero slides"
            >
              {slides.map((slide, idx) => {
                const isActive = idx === safeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={slide.shortTab}
                    onClick={() => setActiveIndex(idx)}
                    className="flex-1 py-2 cursor-pointer touch-manipulation"
                  >
                    <span className="block h-1.5 w-full rounded-full bg-white/25 overflow-hidden">
                      {isActive ? (
                        <motion.span
                          key={`${slide.id}-m-${isPaused ? 'p' : 'r'}`}
                          initial={{ width: '0%' }}
                          animate={{ width: isPaused ? '45%' : '100%' }}
                          transition={{
                            duration: isPaused ? 0.2 : AUTOPLAY_MS / 1000,
                            ease: 'linear',
                          }}
                          className="block h-full rounded-full bg-[#E5B769]"
                        />
                      ) : (
                        <span className="block h-full w-0" />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Tablet & Desktop 4-Card Thumbnail Strip */}
            <div
              className="hidden sm:grid grid-cols-4 gap-3"
              role="tablist"
              aria-label="Hero showcase slides"
            >
              {slides.map((slide, idx) => {
                const isActive = idx === safeIndex;
                const thumb = SLIDE_IMAGES[slide.id]?.src ?? HOME_HERO_IMAGE;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveIndex(idx)}
                    className={`group relative rounded-xl overflow-hidden text-left transition-all cursor-pointer border ${
                      isActive
                        ? 'bg-white/15 border-[#E5B769]/80 shadow-sm'
                        : 'bg-white/5 border-white/10 hover:bg-white/10 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <div className="h-[3px] w-full bg-white/15 overflow-hidden">
                      {isActive ? (
                        <motion.div
                          key={`${slide.id}-${isPaused ? 'paused' : 'run'}-${isHovered ? 'hov' : 'go'}`}
                          initial={{ width: '0%' }}
                          animate={{ width: isPaused || isHovered ? '45%' : '100%' }}
                          transition={{
                            duration: isPaused || isHovered ? 0.2 : AUTOPLAY_MS / 1000,
                            ease: 'linear',
                          }}
                          className="h-full bg-[#E5B769]"
                        />
                      ) : (
                        <div className="h-full w-0" />
                      )}
                    </div>

                    <div className="p-2.5 flex items-center gap-2.5">
                      <img
                        src={thumb}
                        alt={slide.shortTab}
                        referrerPolicy="no-referrer"
                        className="w-11 h-8 rounded-md object-cover shrink-0 border border-white/15"
                      />
                      <div className="min-w-0 flex-1">
                        <span className="block font-mono text-[10px] text-[#E5B769] leading-none">
                          0{idx + 1}
                        </span>
                        <span
                          className={`block text-xs leading-snug truncate mt-0.5 ${
                            isActive ? 'font-semibold text-white' : 'font-medium text-white/80'
                          }`}
                        >
                          {slide.shortTab}
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Compact Docked Featured Product Bar (Keeps Hero Image Uncluttered!) */}
      <div className="lg:hidden bg-[#153123] border-t border-white/10 px-4 py-2.5">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onInspectProduct(featuredProduct, false)}
            className="flex items-center gap-2.5 min-w-0 flex-1 text-left cursor-pointer"
          >
            <img
              src={featuredProduct.image}
              alt={featuredCopy.name}
              referrerPolicy="no-referrer"
              className="w-11 h-11 rounded-lg object-cover shrink-0 border border-white/15 bg-[#F3EFE8]"
            />
            <div className="min-w-0">
              <span className="block text-[10px] font-semibold tracking-wide text-[#E5B769] truncate">
                {slider.featuredSpotlight} · {featuredProduct.weight}
              </span>
              <p className="font-serif text-sm font-semibold text-[#FAF8F5] truncate">
                {featuredCopy.name}
              </p>
              <div className="flex items-baseline gap-1.5 text-xs tabular-nums">
                <span className="font-bold text-white">₹{featuredProduct.price}</span>
                <span className="text-[11px] text-white/55 line-through">
                  ₹{featuredProduct.mrp}
                </span>
              </div>
            </div>
          </button>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => onInspectProduct(featuredProduct, true)}
              className="w-10 h-10 rounded-xl border border-white/20 bg-white/10 text-[#E5B769] inline-flex items-center justify-center cursor-pointer active:scale-95"
              aria-label={slider.inspect3D}
              title={slider.inspect3D}
            >
              <Box className="w-4 h-4" />
            </button>

            {featuredQty > 0 ? (
              <div className="h-10 inline-flex items-center rounded-xl bg-[#FAF8F5] text-[#1B3B2B] px-1">
                <button
                  type="button"
                  onClick={() => onUpdateQty(featuredProduct.id, -1)}
                  className="w-8 h-8 inline-flex items-center justify-center cursor-pointer"
                  aria-label="Decrease quantity"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-5 text-center text-xs font-bold tabular-nums">
                  {featuredQty}
                </span>
                <button
                  type="button"
                  onClick={() => onUpdateQty(featuredProduct.id, 1)}
                  className="w-8 h-8 inline-flex items-center justify-center cursor-pointer"
                  aria-label="Increase quantity"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => onAddToCart(featuredProduct)}
                className="h-10 px-3.5 rounded-xl bg-[#E5B769] hover:bg-[#D4A24E] active:scale-95 text-[#10241A] text-xs font-bold inline-flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>{t.card.add}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
