import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Plus,
  ShoppingBag,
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

  const [[activeIndex, direction], setSlideState] = useState<[number, number]>([0, 1]);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const slideCount = slides.length;
  const safeIndex = ((activeIndex % slideCount) + slideCount) % slideCount;
  const currentSlide = slides[safeIndex];
  const featuredProduct =
    PRODUCTS.find((p) => p.id === currentSlide.productId) ?? PRODUCTS[0];
  const featuredCopy = getProductCopy(featuredProduct);
  const featuredQty = getCartQuantity(featuredProduct.id);
  const bgMeta = SLIDE_IMAGES[currentSlide.id] ?? { src: HOME_HERO_IMAGE, pos: 'object-center' };

  const goToIndex = useCallback((nextIdx: number) => {
    setSlideState(([prev]) => {
      const dir = nextIdx >= prev ? 1 : -1;
      return [nextIdx, dir];
    });
  }, []);

  const goNext = useCallback(() => {
    setSlideState(([prev]) => [(prev + 1) % slideCount, 1]);
  }, [slideCount]);

  const goPrev = useCallback(() => {
    setSlideState(([prev]) => [(prev - 1 + slideCount) % slideCount, -1]);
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
      className="bg-[#FAF8F5] pt-3 sm:pt-5 pb-3 sm:pb-4 select-none"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Traditional Indian Heritage Framed Card — Fixed Height Across All Slides */}
        <div className="relative h-[432px] sm:h-[490px] md:h-[420px] lg:h-[450px] rounded-2xl sm:rounded-3xl overflow-hidden bg-[#132E1F] border-2 border-[#D4A44D]/60 shadow-[0_14px_36px_-14px_rgba(19,46,31,0.38)]">
          {/* Subtle Inner Brass Hairline Frame */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-[5px] rounded-[13px] sm:rounded-[19px] border border-[#E5B769]/25 z-20"
          />

          {/* Top Traditional Indian Kangura / Brass Border Trim */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 right-0 w-full h-2.5 text-[#E5B769]/40 z-20"
            preserveAspectRatio="none"
            viewBox="0 0 400 10"
            fill="currentColor"
          >
            <pattern id="kangura-pattern" width="20" height="10" patternUnits="userSpaceOnUse">
              <path d="M0 0 H20 V2 L10 9 L0 2 Z" fillOpacity="0.35" />
              <circle cx="10" cy="3.5" r="1.1" fillOpacity="0.9" />
            </pattern>
            <rect width="400" height="10" fill="url(#kangura-pattern)" />
          </svg>

          {/* Subtle Traditional Lotus Mandala Corner Filigree */}
          <svg
            aria-hidden="true"
            viewBox="0 0 220 220"
            className="pointer-events-none absolute -bottom-14 -left-14 w-56 h-56 text-[#E5B769]/[0.11] z-0"
            fill="none"
            stroke="currentColor"
          >
            <circle cx="110" cy="110" r="95" strokeWidth="1.2" strokeDasharray="4 4" />
            <circle cx="110" cy="110" r="72" strokeWidth="1.2" />
            <circle cx="110" cy="110" r="46" strokeWidth="1" />
            {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
              <path
                key={deg}
                d="M110 18 C122 46, 122 72, 110 92 C98 72, 98 46, 110 18 Z"
                strokeWidth="1.1"
                transform={`rotate(${deg} 110 110)`}
              />
            ))}
          </svg>

          <AnimatePresence mode="wait" custom={direction} initial={false}>
            <motion.div
              key={currentSlide.id}
              custom={direction}
              initial={{ opacity: 0.2, x: direction * 26 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0.15, x: direction * -26 }}
              transition={{ duration: 0.34, ease: EASE_OUT }}
              className="relative z-10 h-full grid grid-cols-1 md:grid-cols-12"
            >
              {/* Jharokha-Inspired Arched Photography Panel */}
              <div className="order-1 md:order-2 md:col-span-7 h-[196px] sm:h-[250px] md:h-full p-2.5 pb-0 md:p-4 md:pl-0">
                <div className="relative w-full h-full rounded-t-[26px] rounded-b-xl md:rounded-t-[44px] md:rounded-b-2xl overflow-hidden border border-[#E5B769]/45 bg-[#0F2419] shadow-inner">
                  <img
                    src={bgMeta.src}
                    alt={currentSlide.title}
                    referrerPolicy="no-referrer"
                    className={`w-full h-full object-cover ${bgMeta.pos ?? 'object-center'}`}
                  />

                  {/* Subtle warm heritage vignette along bottom edge on tablet/desktop */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none hidden sm:block absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0D2116]/55 to-transparent"
                  />

                  {/* Discreet Single-Line Featured Item Chip on Tablet/Desktop Only */}
                  <div className="hidden sm:flex items-center gap-2.5 absolute bottom-3.5 right-3.5 bg-[#FFFDF8]/95 backdrop-blur-md text-[#1E293B] pl-3.5 pr-1.5 py-1.5 rounded-full shadow-lg border border-[#D4A44D]/60 max-w-[300px]">
                    <button
                      type="button"
                      onClick={() => onInspectProduct(featuredProduct, false)}
                      className="min-w-0 text-left cursor-pointer group"
                    >
                      <span className="block text-xs font-semibold text-[#1E293B] group-hover:text-[#1B3B2B] truncate">
                        {featuredCopy.name}
                      </span>
                    </button>
                    <span className="text-xs font-bold text-[#1B3B2B] tabular-nums shrink-0">
                      ₹{featuredProduct.price}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        featuredQty > 0
                          ? onUpdateQty(featuredProduct.id, 1)
                          : onAddToCart(featuredProduct)
                      }
                      className="w-7 h-7 rounded-full bg-[#1B3B2B] hover:bg-[#13291E] text-[#FAF8F5] inline-flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                      aria-label={`${slider.quickAdd} ${featuredCopy.name}`}
                      title={slider.quickAdd}
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Fixed-Height Traditional Indian Copy Panel (Locks Mobile Card Height!) */}
              <div className="order-2 md:order-1 md:col-span-5 h-[236px] sm:h-[240px] md:h-full flex flex-col justify-between px-5 py-4 sm:px-8 sm:py-6 lg:px-10 lg:py-9">
                <div className="min-w-0">
                  {/* Traditional Lotus-Tilak Brass Motif + Kicker */}
                  <div className="flex items-center gap-2.5">
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 14"
                      className="w-5 h-3 text-[#E5B769] shrink-0"
                      fill="currentColor"
                    >
                      <path d="M12 1 C14 4.5, 14 7.5, 12 11 C10 7.5, 10 4.5, 12 1 Z" />
                      <path d="M12 11 C15.5 7, 19.5 6.5, 22 9 C18.5 11.5, 15 12, 12 11 Z" fillOpacity="0.8" />
                      <path d="M12 11 C8.5 7, 4.5 6.5, 2 9 C5.5 11.5, 9 12, 12 11 Z" fillOpacity="0.8" />
                      <rect x="0" y="12.5" width="24" height="1" rx="0.5" fillOpacity="0.55" />
                    </svg>
                    <p className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#E5B769] truncate">
                      {currentSlide.badge}
                    </p>
                  </div>

                  <h1 className="font-serif text-[22px] sm:text-[28px] lg:text-[38px] leading-[1.16] font-semibold text-[#FFFDF7] mt-2 line-clamp-2 text-balance">
                    {currentSlide.title}
                  </h1>

                  <p className="text-[13px] sm:text-sm lg:text-[15px] text-[#FAF8F5]/82 leading-snug sm:leading-relaxed mt-2 line-clamp-2 max-w-sm">
                    {currentSlide.subtitle}
                  </p>
                </div>

                {/* Action Buttons Pinned Consistently at Bottom */}
                <div className="pt-2 flex items-center gap-2.5 flex-nowrap">
                  <button
                    type="button"
                    onClick={handlePrimaryAction}
                    className="min-h-[44px] sm:min-h-[46px] px-4 sm:px-6 rounded-xl bg-[#E5B769] hover:bg-[#D4A24E] active:scale-[0.98] text-[#10241A] text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 sm:gap-2 transition-all shadow-sm cursor-pointer whitespace-nowrap"
                  >
                    <ShoppingBag className="w-4 h-4 shrink-0" />
                    <span>{currentSlide.primaryCta}</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                  </button>

                  <button
                    type="button"
                    onClick={handleSecondaryAction}
                    className="min-h-[44px] sm:min-h-[46px] px-3.5 sm:px-4 rounded-xl border border-[#E5B769]/45 bg-[#1B3E2B]/70 hover:bg-[#1E4731] text-[#FAF8F5] text-xs sm:text-sm font-medium inline-flex items-center justify-center transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {currentSlide.secondaryCta}
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Traditional Brass-Trimmed Navigation Controls Below Card */}
        <div className="mt-3 flex items-center justify-between sm:justify-center gap-4 px-1">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous slide"
            className="w-9 h-9 rounded-full border border-[#D4C3A3] bg-[#FFFDF8] hover:bg-[#163322] hover:text-[#FFFDF8] hover:border-[#163322] text-[#1E293B] inline-flex items-center justify-center transition-colors cursor-pointer active:scale-95"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-2" role="tablist" aria-label="Hero slides">
            {slides.map((slide, idx) => {
              const isActive = idx === safeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={slide.shortTab}
                  onClick={() => goToIndex(idx)}
                  className="py-2 px-0.5 cursor-pointer touch-manipulation"
                >
                  <span
                    className={`block h-1.5 rounded-full overflow-hidden transition-all duration-300 ${
                      isActive ? 'w-9 bg-[#DDD0B8]' : 'w-2 bg-[#D4C3A3] hover:bg-[#B39B70]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        key={`${slide.id}-${isPaused ? 'p' : 'r'}-${isHovered ? 'h' : 'g'}`}
                        initial={{ width: '0%' }}
                        animate={{ width: isPaused || isHovered ? '45%' : '100%' }}
                        transition={{
                          duration: isPaused || isHovered ? 0.2 : AUTOPLAY_MS / 1000,
                          ease: 'linear',
                        }}
                        className="block h-full rounded-full bg-[#163322]"
                      />
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={goNext}
              aria-label="Next slide"
              className="w-9 h-9 rounded-full border border-[#D4C3A3] bg-[#FFFDF8] hover:bg-[#163322] hover:text-[#FFFDF8] hover:border-[#163322] text-[#1E293B] inline-flex items-center justify-center transition-colors cursor-pointer active:scale-95"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              aria-label={isPaused ? slider.play : slider.pause}
              title={isPaused ? slider.play : slider.pause}
              className="w-9 h-9 rounded-full border border-[#D4C3A3] bg-[#FFFDF8] hover:bg-[#EFEAE0] text-[#64748B] inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
