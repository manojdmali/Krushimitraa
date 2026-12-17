import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Droplets,
  MapPin,
  Mic,
  MicOff,
  PhoneCall,
  Search,
  Sparkles,
  Sprout,
  Truck,
} from 'lucide-react';
import { CategoryFilter, CropKey, DistrictKey, ProblemKey, Product } from '../types';
import {
  CROP_KEYS,
  DISTRICTS,
  HERO_IMAGE,
  isFarmerCategory,
  PRODUCTS,
} from '../data/products';
import { ProductCard } from './ProductCard';
import { HeroBannerSlider } from './HeroBannerSlider';
import {
  ACTION_TILE_STYLES,
  ActionVectorIcon,
  CROP_CARD_THEMES,
  CropIcon,
  QuickActionIconId,
} from './CropIcons';
import { FarmerSuccessStories } from './FarmerSuccessStories';
import { useLanguage } from '../i18n/LanguageContext';

interface HomePageProps {
  wishlist: string[];
  getCartQuantity: (productId: string) => number;
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (product: Product, sourceEl?: HTMLElement | null) => void;
  onUpdateQty: (productId: string, delta: number) => void;
  onInspectProduct: (product: Product, startIn3D: boolean) => void;
  onGoToShop: (opts?: {
    category?: CategoryFilter;
    crop?: CropKey;
    problem?: ProblemKey;
    farmerSegmentOnly?: boolean;
    offersOnly?: boolean;
    searchQuery?: string;
  }) => void;
  onGoToPurity: () => void;
  onOpenWhatsApp: () => void;
}

interface SpeechRecognitionAlternativeLike {
  transcript: string;
}

interface SpeechRecognitionEventLike {
  results: ArrayLike<ArrayLike<SpeechRecognitionAlternativeLike>>;
}

interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((e: SpeechRecognitionEventLike) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  wishlist,
  getCartQuantity,
  onToggleWishlist,
  onAddToCart,
  onUpdateQty,
  onInspectProduct,
  onGoToShop,
  onGoToPurity,
  onOpenWhatsApp,
}) => {
  const {
    lang,
    t,
    district,
    setDistrict,
    getDistrictLabel,
    getCropLabel,
    formatText,
  } = useLanguage();

  const [homeQuery, setHomeQuery] = useState('');
  const [listening, setListening] = useState(false);
  const [voiceHint, setVoiceHint] = useState<string | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const storiesSectionRef = useRef<HTMLDivElement | null>(null);

  const selectedDistrictMeta =
    DISTRICTS.find((d) => d.key === district) ?? DISTRICTS[0];

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {
          // ignore
        }
      }
    };
  }, []);

  const handleVoiceSearch = () => {
    if (listening && recognitionRef.current) {
      recognitionRef.current.stop();
      setListening(false);
      return;
    }

    const win = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionLike;
      webkitSpeechRecognition?: new () => SpeechRecognitionLike;
    };
    const SpeechRec = win.SpeechRecognition || win.webkitSpeechRecognition;

    if (!SpeechRec) {
      setVoiceHint(t.home.voiceUnsupported);
      searchInputRef.current?.focus();
      window.setTimeout(() => setVoiceHint(null), 3200);
      return;
    }

    try {
      const rec = new SpeechRec();
      recognitionRef.current = rec;
      rec.lang = lang === 'mr' ? 'mr-IN' : lang === 'hi' ? 'hi-IN' : 'en-IN';
      rec.interimResults = false;
      rec.maxAlternatives = 1;
      setListening(true);
      setVoiceHint(t.home.voiceListening);

      rec.onresult = (event) => {
        const transcript = event.results?.[0]?.[0]?.transcript?.trim() ?? '';
        setListening(false);
        setVoiceHint(null);
        if (transcript) {
          setHomeQuery(transcript);
          onGoToShop({ searchQuery: transcript });
        }
      };

      rec.onerror = () => {
        setListening(false);
        setVoiceHint(t.home.voiceUnsupported);
        window.setTimeout(() => setVoiceHint(null), 2600);
      };

      rec.onend = () => {
        setListening(false);
      };

      rec.start();
    } catch {
      setListening(false);
      setVoiceHint(t.home.voiceUnsupported);
      searchInputRef.current?.focus();
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onGoToShop({ searchQuery: homeQuery.trim() });
  };

  // Exactly 4 Today Offer products
  const todayOffers = useMemo(() => {
    const flagged = PRODUCTS.filter((p) => p.inStock && p.isTodayOffer);
    return flagged.slice(0, 4);
  }, []);

  // Top Bestselling farmer + organic products
  const bestsellers = useMemo(
    () =>
      PRODUCTS.filter((p) => p.inStock && isFarmerCategory(p.category))
        .sort((a, b) => b.farmerUsersCount - a.farmerUsersCount)
        .slice(0, 6),
    []
  );

  // 6 Big Visual Problem & Action Tiles with custom vector emblems
  const quickActionTiles: Array<{
    id: QuickActionIconId;
    label: string;
    onClick: () => void;
  }> = [
    {
      id: 'insects',
      label: t.home.quickTiles.insects,
      onClick: () => onGoToShop({ problem: 'insects', farmerSegmentOnly: true }),
    },
    {
      id: 'disease',
      label: t.home.quickTiles.disease,
      onClick: () => onGoToShop({ problem: 'disease', farmerSegmentOnly: true }),
    },
    {
      id: 'fertilizer',
      label: t.home.quickTiles.fertilizer,
      onClick: () => onGoToShop({ category: 'Organic Fertilizers', farmerSegmentOnly: true }),
    },
    {
      id: 'seeds',
      label: t.home.quickTiles.seeds,
      onClick: () => onGoToShop({ category: 'Desi Organic Seeds', farmerSegmentOnly: true }),
    },
    {
      id: 'traps',
      label: t.home.quickTiles.traps,
      onClick: () => onGoToShop({ category: 'Traps & Lures', farmerSegmentOnly: true }),
    },
    {
      id: 'offers',
      label: t.home.quickTiles.offers,
      onClick: () => onGoToShop({ offersOnly: true }),
    },
  ];

  return (
    <div className="bg-[#FAF8F5]">
      {/* 0. TRADITIONAL HERO SLIDER ON TOP */}
      <HeroBannerSlider
        getCartQuantity={getCartQuantity}
        onAddToCart={onAddToCart}
        onUpdateQty={onUpdateQty}
        onInspectProduct={onInspectProduct}
        onGoToShop={(category, farmerSegmentOnly) =>
          onGoToShop({ category, farmerSegmentOnly })
        }
        onGoToPurity={onGoToPurity}
        onScrollToStories={() =>
          storiesSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
      />

      {/* 1. DISTRICT + DELIVERY STRIP */}
      <section className="bg-[#1B3B2B] text-[#FAF8F5] border-b border-[#E5B769]/30">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-2">
          <label className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold">
            <MapPin className="w-4 h-4 text-[#E5B769] shrink-0" />
            <span>{t.home.districtLabel}</span>
            <select
              value={district}
              onChange={(e) => setDistrict(e.target.value as DistrictKey)}
              className="min-h-[34px] px-2.5 rounded-lg bg-[#132E1F] border border-[#E5B769]/50 text-[#FAF8F5] text-xs sm:text-sm font-bold focus:outline-none cursor-pointer"
            >
              {DISTRICTS.map((d) => (
                <option key={d.key} value={d.key}>
                  {getDistrictLabel(d.key)}
                </option>
              ))}
            </select>
          </label>

          <span className="text-xs text-[#E5B769] font-medium tabular-nums">
            {formatText(t.home.districtEtaNote, {
              days: selectedDistrictMeta.deliveryDays,
            })}
          </span>
        </div>
      </section>

      {/* 2. PROMINENT SEARCH BAR WITH VOICE MIC */}
      <section className="bg-white border-b border-[#E6DFD3]">
        <div className="max-w-4xl mx-auto px-3 sm:px-6 lg:px-8 py-3.5 sm:py-4">
          <form onSubmit={handleSearchSubmit} className="relative flex items-center gap-2">
            <div className="relative flex-1 flex items-center">
              <Search className="w-5 h-5 text-[#1B3B2B] absolute left-3.5 pointer-events-none" />
              <input
                ref={searchInputRef}
                type="search"
                value={homeQuery}
                onChange={(e) => setHomeQuery(e.target.value)}
                placeholder={t.home.voiceSearchPlaceholder}
                className="w-full min-h-[52px] pl-11 pr-12 rounded-2xl border-2 border-[#1B3B2B]/30 focus:border-[#1B3B2B] bg-[#FAF8F5] text-base text-[#1E293B] placeholder:text-[#64748B] focus:outline-none"
              />
              <button
                type="button"
                onClick={handleVoiceSearch}
                aria-label="Voice Search"
                className={`absolute right-1.5 min-w-[42px] min-h-[42px] rounded-xl inline-flex items-center justify-center transition-colors cursor-pointer ${
                  listening
                    ? 'bg-[#B91C1C] text-white animate-pulse'
                    : 'bg-[#1B3B2B] text-[#E5B769] hover:bg-[#142D20]'
                }`}
              >
                {listening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
              </button>
            </div>
          </form>

          {voiceHint && (
            <p className="mt-1.5 text-xs font-semibold text-[#1B3B2B]">{voiceHint}</p>
          )}

          {/* Quick problem search tags */}
          <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
            {t.home.voiceQuickTags.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => onGoToShop({ searchQuery: tag })}
                className="min-h-[34px] px-3 rounded-lg bg-[#F3EFE8] hover:bg-[#E6DFD3] text-xs font-semibold text-[#1E293B] transition-colors cursor-pointer"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 3. SIX BIG PROBLEM / ACTION TILES */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pt-5 sm:pt-7 pb-4">
        <h2 className="font-serif text-lg sm:text-2xl font-bold text-[#1E293B] mb-3.5">
          {t.home.quickTilesTitle}
        </h2>
        <div className="grid grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-4">
          {quickActionTiles.map((tile) => {
            const tileStyle = ACTION_TILE_STYLES[tile.id];
            return (
              <button
                key={tile.id}
                type="button"
                onClick={tile.onClick}
                className={`group relative overflow-hidden min-h-[108px] sm:min-h-[124px] p-3 rounded-2xl border ${tileStyle.cardBg} flex flex-col items-center justify-center gap-2.5 text-center shadow-2xs hover:shadow-md active:scale-[0.97] transition-all cursor-pointer`}
              >
                <div
                  className={`relative w-14 h-14 sm:w-16 sm:h-16 rounded-2xl ${tileStyle.iconFrameBg} flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform`}
                >
                  <ActionVectorIcon action={tile.id} className="w-9 h-9 sm:w-10 sm:h-10" />
                </div>
                <span className="relative text-sm sm:text-base font-bold text-[#1E293B] leading-tight">
                  {tile.label}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 4. SHOP BY CROP CIRCLES */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-5 sm:py-7">
        <div className="flex items-end justify-between gap-2 mb-4">
          <div>
            <h2 className="font-serif text-lg sm:text-2xl font-bold text-[#1E293B]">
              {t.home.shopByCropTitle}
            </h2>
            <p className="text-xs sm:text-sm text-[#475569]">{t.home.shopByCropSub}</p>
          </div>
          <button
            type="button"
            onClick={() => onGoToShop({ farmerSegmentOnly: true })}
            className="text-xs sm:text-sm font-bold text-[#1B3B2B] inline-flex items-center gap-1 hover:underline cursor-pointer shrink-0"
          >
            <span>{t.home.viewAllOffers}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-4 sm:grid-cols-7 gap-2.5 sm:gap-4">
          {CROP_KEYS.map((crop) => {
            const cropTheme = CROP_CARD_THEMES[crop];
            return (
              <button
                key={crop}
                type="button"
                onClick={() => onGoToShop({ crop, farmerSegmentOnly: true })}
                className="group flex flex-col items-center gap-2 p-2 rounded-2xl hover:bg-white transition-colors cursor-pointer"
              >
                <div
                  className={`relative w-[68px] h-[68px] sm:w-20 sm:h-20 rounded-full ${cropTheme.circleBg} border-2 ${cropTheme.ringBorder} shadow-xs flex items-center justify-center transition-all group-hover:scale-105 group-hover:shadow-md`}
                >
                  <div
                    aria-hidden="true"
                    className={`absolute inset-1.5 rounded-full border border-white/80 ${cropTheme.accentGlow} pointer-events-none`}
                  />
                  <CropIcon
                    crop={crop}
                    className="relative w-11 h-11 sm:w-12 sm:h-12 transition-transform group-hover:scale-110"
                  />
                </div>
                <span className="text-xs sm:text-sm font-bold text-[#1E293B] text-center leading-tight">
                  {getCropLabel(crop)}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 5. TODAY'S OFFER (ONLY 4 PRODUCTS, BIG PRICE) */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-5 sm:py-8">
        <div className="flex items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-lg bg-[#B91C1C] text-white text-xs font-bold inline-flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t.home.todayOfferBadge}</span>
            </span>
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#1E293B]">
              {t.home.todayOfferTitle}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onGoToShop({ offersOnly: true })}
            className="text-xs sm:text-sm font-bold text-[#1B3B2B] inline-flex items-center gap-1 hover:underline cursor-pointer"
          >
            <span>{t.home.viewAllOffers}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {todayOffers.map((product) => (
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

      {/* 6. FARMER TRUST STRIP */}
      <section className="bg-[#1B3B2B] text-[#FAF8F5] border-y border-[#E5B769]/30 my-4">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm font-semibold">
          <div className="flex items-center justify-center sm:justify-start gap-2.5 bg-white/5 rounded-xl px-4 py-3">
            <CheckCircle2 className="w-5 h-5 text-[#E5B769] shrink-0" />
            <span>{t.home.trustCod}</span>
          </div>
          <div className="flex items-center justify-center sm:justify-start gap-2.5 bg-white/5 rounded-xl px-4 py-3">
            <Truck className="w-5 h-5 text-[#E5B769] shrink-0" />
            <span>{t.home.trustHomeDelivery}</span>
          </div>
          <button
            type="button"
            onClick={onOpenWhatsApp}
            className="flex items-center justify-center sm:justify-start gap-2.5 bg-[#E5B769]/20 hover:bg-[#E5B769]/30 border border-[#E5B769]/40 rounded-xl px-4 py-3 cursor-pointer transition-colors text-left"
          >
            <PhoneCall className="w-5 h-5 text-[#E5B769] shrink-0" />
            <span>{t.home.trustFreeAdvice}</span>
          </button>
        </div>
      </section>

      {/* 7. BEST SELLING PRODUCTS */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-9">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5">
          <div>
            <span className="text-xs font-bold tracking-wider text-[#C88A2E] uppercase">
              {t.home.bestsellersKicker}
            </span>
            <h2 className="font-serif text-xl sm:text-3xl font-bold text-[#1E293B] mt-0.5">
              {t.home.bestsellersTitle}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onGoToShop({})}
            className="min-h-[48px] px-5 rounded-xl bg-[#1B3B2B] hover:bg-[#142D20] text-[#FAF8F5] text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer self-start sm:self-auto"
          >
            <span>{formatText(t.home.viewAllProducts, { count: PRODUCTS.length })}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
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
      </section>

      {/* 8. 1-MINUTE GUIDE: HOW TO USE? */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="bg-white rounded-3xl border border-[#E6DFD3] overflow-hidden shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Visual Farm Preview */}
            <div className="lg:col-span-5 relative aspect-[16/10] lg:aspect-auto bg-[#132E1F]">
              <img
                src={HERO_IMAGE}
                alt={t.home.guideTitle}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover opacity-90"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="inline-block px-2.5 py-0.5 rounded bg-[#E5B769] text-[#10241A] text-[11px] font-bold mb-1">
                  {t.home.guideKicker}
                </span>
                <h2 className="font-serif text-xl sm:text-2xl font-bold">
                  {t.home.guideTitle}
                </h2>
              </div>
            </div>

            {/* 3 Clear Pictorial Usage Steps */}
            <div className="lg:col-span-7 p-5 sm:p-7 grid grid-cols-1 sm:grid-cols-3 gap-4 items-stretch">
              {t.home.guideSteps.map((step, idx) => {
                const StepIcon = idx === 0 ? Droplets : idx === 1 ? Sprout : Sparkles;
                return (
                  <div
                    key={step.step}
                    className="rounded-2xl bg-[#FAF8F5] border border-[#E6DFD3] p-4 flex flex-col gap-2"
                  >
                    <div className="flex items-center justify-between">
                      <span className="w-8 h-8 rounded-full bg-[#1B3B2B] text-[#E5B769] font-bold text-sm inline-flex items-center justify-center">
                        {step.step}
                      </span>
                      <StepIcon className="w-5 h-5 text-[#C88A2E]" />
                    </div>
                    <h3 className="font-serif text-base font-bold text-[#1E293B] leading-snug">
                      {step.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 9. FARMER REVIEWS WITH VILLAGE NAME + CROP PHOTO */}
      <div ref={storiesSectionRef}>
        <FarmerSuccessStories
          onInspectProduct={onInspectProduct}
          onAddToCart={onAddToCart}
          onShopFarmerInputs={(cat) =>
            onGoToShop({ category: cat ?? 'All Products', farmerSegmentOnly: true })
          }
        />
      </div>
    </div>
  );
};
