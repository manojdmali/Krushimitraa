import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowDownUp,
  CheckCircle2,
  PackageCheck,
  PanelLeftClose,
  PanelLeftOpen,
  SlidersHorizontal,
  Sprout,
  Truck,
  X,
} from 'lucide-react';
import {
  CartItem,
  CategoryFilter,
  NavSection,
  PriceRangeKey,
  Product,
  SortOption,
  StoreSegment,
} from './types';
import { isFarmerCategory, PRODUCTS } from './data/products';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { BotanicalBackdrop, TraditionalCatalogBackdrop } from './components/KrushimitraaLogo';
import { CATEGORY_OPTIONS, FilterSidebar } from './components/FilterSidebar';
import { ProductCard } from './components/ProductCard';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';
import {
  CompactNMRProofBand,
  ContactSection,
  PuritySection,
  StoryAndCultureSection,
} from './components/HeritageSections';
import { Footer, LoginModal, WhatsAppConcierge } from './components/ConciergeAndModals';
import {
  MemberProfile,
  PrivacyPolicySection,
  ProfileSection,
} from './components/ProfileAndPrivacy';
import { useLanguage } from './i18n/LanguageContext';

function matchesPriceRange(price: number, range: PriceRangeKey): boolean {
  switch (range) {
    case 'under-250':
      return price < 250;
    case '250-500':
      return price >= 250 && price <= 500;
    case '500-1000':
      return price > 500 && price <= 1000;
    case 'over-1000':
      return price > 1000;
    default:
      return true;
  }
}

export default function App() {
  const { t, getCategoryLabel, getProductCopy, formatText } = useLanguage();

  const [activeSection, setActiveSection] = useState<NavSection>('home');
  const [storeSegment, setStoreSegment] = useState<StoreSegment>('all');
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All Products');
  const [selectedPrice, setSelectedPrice] = useState<PriceRangeKey>('all');
  const [minRating, setMinRating] = useState<number>(0);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const [desktopSidebarOpen, setDesktopSidebarOpen] = useState(true);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const [inspectedProduct, setInspectedProduct] = useState<{
    product: Product;
    initialMode: '3d' | 'photo';
  } | null>(null);

  const [cartOpen, setCartOpen] = useState(false);
  const [whatsAppOpen, setWhatsAppOpen] = useState(false);
  const [whatsAppProduct, setWhatsAppProduct] = useState<Product | null>(null);
  const [loginOpen, setLoginOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Persisted localStorage cart, wishlist, and member email
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('krushimitraa_cart_v1');
      if (saved) {
        const parsed = JSON.parse(saved) as Array<{ id: string; quantity: number }>;
        return parsed
          .map((entry) => {
            const product = PRODUCTS.find((p) => p.id === entry.id);
            return product && entry.quantity > 0 ? { product, quantity: entry.quantity } : null;
          })
          .filter((x): x is CartItem => x !== null);
      }
    } catch {
      // ignore storage errors
    }
    return [];
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('krushimitraa_wishlist_v1');
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [memberProfile, setMemberProfile] = useState<MemberProfile | null>(() => {
    try {
      const savedProfile = localStorage.getItem('krushimitraa_member_v1');
      if (savedProfile) return JSON.parse(savedProfile) as MemberProfile;
      const legacyEmail = localStorage.getItem('krushimitraa_member_email');
      if (legacyEmail) {
        return {
          name: legacyEmail.split('@')[0] || legacyEmail,
          contact: legacyEmail,
          role: 'customer',
        };
      }
      return null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(
        'krushimitraa_cart_v1',
        JSON.stringify(cart.map((c) => ({ id: c.product.id, quantity: c.quantity })))
      );
    } catch {
      // ignore
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem('krushimitraa_wishlist_v1', JSON.stringify(wishlist));
    } catch {
      // ignore
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      if (memberProfile) {
        localStorage.setItem('krushimitraa_member_v1', JSON.stringify(memberProfile));
        localStorage.setItem('krushimitraa_member_email', memberProfile.contact);
      } else {
        localStorage.removeItem('krushimitraa_member_v1');
        localStorage.removeItem('krushimitraa_member_email');
      }
    } catch {
      // ignore
    }
  }, [memberProfile]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2400);
  };

  const handleAddToCart = (product: Product) => {
    if (!product.inStock) return;
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    const localizedName = getProductCopy(product).name;
    showToast(formatText(t.shop.addedToBagToast, { name: localizedName }));
  };

  const handleUpdateQty = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === productId ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleToggleWishlist = (productId: string) => {
    setWishlist((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  const handleResetFilters = () => {
    setStoreSegment('all');
    setSelectedCategory('All Products');
    setSelectedPrice('all');
    setMinRating(0);
    setSearchQuery('');
  };

  const handleSelectCategory = (cat: CategoryFilter) => {
    setSelectedCategory(cat);
    if (cat === 'All Products') {
      setStoreSegment('all');
    } else if (isFarmerCategory(cat)) {
      setStoreSegment('farmer');
    } else {
      setStoreSegment('kitchen');
    }
  };

  const handleSelectSegment = (seg: StoreSegment) => {
    setStoreSegment(seg);
    setSelectedCategory('All Products');
  };

  const navigateTo = (section: NavSection) => {
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openShopWithCategory = (category?: CategoryFilter, farmerSegmentOnly?: boolean) => {
    if (farmerSegmentOnly && (!category || category === 'All Products')) {
      setStoreSegment('farmer');
      setSelectedCategory('All Products');
    } else if (category) {
      handleSelectCategory(category);
    } else {
      setStoreSegment('all');
      setSelectedCategory('All Products');
    }
    setActiveSection('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Live category counts respecting search, price, and rating filters (cross-language search!)
  const categoryCounts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const baseFiltered = PRODUCTS.filter((p) => {
      const loc = getProductCopy(p);
      const matchesSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.microHeader.toLowerCase().includes(q) ||
        p.originRegion.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        loc.name.toLowerCase().includes(q) ||
        loc.subtitle.toLowerCase().includes(q) ||
        loc.originRegion.toLowerCase().includes(q) ||
        getCategoryLabel(p.category).toLowerCase().includes(q);
      const matchesPrice = matchesPriceRange(p.price, selectedPrice);
      const matchesRating = minRating === 0 || p.rating >= minRating;
      return matchesSearch && matchesPrice && matchesRating;
    });

    const counts: Record<CategoryFilter, number> = {
      'All Products': baseFiltered.length,
      'Whole Spices': 0,
      'Stone Ground': 0,
      'Wild Forest Honey': 0,
      'Traditional Oils': 0,
      'Desi Organic Seeds': 0,
      'Organic Fertilizers': 0,
      'Bio-Pesticides': 0,
    };
    baseFiltered.forEach((p) => {
      counts[p.category] += 1;
    });
    return counts;
  }, [searchQuery, selectedPrice, minRating, getProductCopy, getCategoryLabel]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      const matchesSegment =
        storeSegment === 'all' ||
        (storeSegment === 'farmer' ? isFarmerCategory(p.category) : !isFarmerCategory(p.category));
      const matchesCat = selectedCategory === 'All Products' || p.category === selectedCategory;
      const matchesPrice = matchesPriceRange(p.price, selectedPrice);
      const matchesRating = minRating === 0 || p.rating >= minRating;
      const loc = getProductCopy(p);
      const matchesSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.microHeader.toLowerCase().includes(q) ||
        p.originRegion.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        loc.name.toLowerCase().includes(q) ||
        loc.subtitle.toLowerCase().includes(q) ||
        loc.originRegion.toLowerCase().includes(q) ||
        getCategoryLabel(p.category).toLowerCase().includes(q);
      return matchesSegment && matchesCat && matchesPrice && matchesRating && matchesSearch;
    });

    const sorted = [...list];
    switch (sortBy) {
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'rating-desc':
        sorted.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
        break;
      case 'newest':
        sorted.sort((a, b) => b.harvestDate.localeCompare(a.harvestDate));
        break;
      case 'featured':
      default:
        sorted.sort(
          (a, b) => Number(b.isFeatured) - Number(a.isFeatured) || b.reviewCount - a.reviewCount
        );
        break;
    }
    return sorted;
  }, [
    storeSegment,
    selectedCategory,
    selectedPrice,
    minRating,
    searchQuery,
    sortBy,
    getProductCopy,
    getCategoryLabel,
  ]);

  const hasActiveFilters =
    storeSegment !== 'all' ||
    selectedCategory !== 'All Products' ||
    selectedPrice !== 'all' ||
    minRating > 0 ||
    searchQuery.trim().length > 0;

  const activeFilterCount =
    (selectedCategory !== 'All Products' ? 1 : 0) +
    (selectedPrice !== 'all' ? 1 : 0) +
    (minRating > 0 ? 1 : 0);

  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  const getCartQuantity = (productId: string) =>
    cart.find((item) => item.product.id === productId)?.quantity ?? 0;

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#1E293B]">
      {/* Top Bar & Enhanced Mobile Bottom Thumb Bar */}
      <Header
        activeSection={activeSection}
        onNavigate={navigateTo}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        cartCount={totalCartItems}
        cartSubtotal={cartSubtotal}
        cartOpen={cartOpen}
        onOpenCart={() => setCartOpen(true)}
        onOpenWhatsApp={() => {
          setWhatsAppProduct(null);
          setWhatsAppOpen(true);
        }}
        onOpenLogin={() => navigateTo('profile')}
        userEmail={memberProfile?.name ?? memberProfile?.contact ?? null}
      />

      <main className="flex-1">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          >
            {activeSection === 'home' ? (
              <HomePage
                wishlist={wishlist}
                getCartQuantity={getCartQuantity}
                onToggleWishlist={handleToggleWishlist}
                onAddToCart={handleAddToCart}
                onUpdateQty={handleUpdateQty}
                onInspectProduct={(product, startIn3D) =>
                  setInspectedProduct({ product, initialMode: startIn3D ? '3d' : 'photo' })
                }
                onGoToShop={openShopWithCategory}
                onGoToStory={() => navigateTo('story')}
                onGoToPurity={() => navigateTo('purity')}
              />
            ) : activeSection === 'purity' ? (
              <PuritySection
                onInspectProduct={(product, startIn3D) =>
                  setInspectedProduct({ product, initialMode: startIn3D ? '3d' : 'photo' })
                }
                onGoToShop={() => openShopWithCategory('All Products')}
              />
            ) : activeSection === 'profile' ? (
              <ProfileSection
                member={memberProfile}
                wishlistCount={wishlist.length}
                cartCount={totalCartItems}
                onSignIn={setMemberProfile}
                onSignOut={() => setMemberProfile(null)}
                onOpenShop={() => openShopWithCategory('All Products')}
                onOpenBag={() => setCartOpen(true)}
                onOpenPurity={() => navigateTo('purity')}
                onOpenPrivacy={() => navigateTo('privacy')}
              />
            ) : activeSection === 'privacy' ? (
              <PrivacyPolicySection onBack={() => navigateTo('profile')} />
            ) : activeSection === 'story' ? (
              <StoryAndCultureSection
                onGoToShop={openShopWithCategory}
                onGoToPurity={() => navigateTo('purity')}
                onInspectProduct={(product, startIn3D) =>
                  setInspectedProduct({ product, initialMode: startIn3D ? '3d' : 'photo' })
                }
                onAddToCart={handleAddToCart}
              />
            ) : activeSection === 'contact' ? (
              <ContactSection
                onOpenWhatsApp={() => {
                  setWhatsAppProduct(null);
                  setWhatsAppOpen(true);
                }}
              />
            ) : (
              /* ORDER-FIRST PRODUCT LISTING & FILTERS PAGE (/shop) */
              <>
                {/* Compact Conversion-Focused Shop Header */}
                <section className="relative overflow-hidden bg-[#FAF8F5] border-b border-[#E6DFD3]">
                  <BotanicalBackdrop className="opacity-70" />
                  <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-8 space-y-4">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                      <div>
                        <span className="text-xs font-semibold tracking-wider text-[#C88A2E] uppercase">
                          {t.brand.domain} · {t.shop.storeKicker}
                        </span>
                        <h1 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#1E293B] mt-1">
                          {selectedCategory !== 'All Products'
                            ? getCategoryLabel(selectedCategory)
                            : storeSegment === 'farmer'
                              ? t.shop.segmentFarmer
                              : storeSegment === 'kitchen'
                                ? t.shop.segmentKitchen
                                : t.shop.storeTitle}
                        </h1>
                        <p className="text-xs sm:text-sm text-[#475569] mt-1">
                          {t.shop.storeSubtitle}
                        </p>
                      </div>

                      {/* Segment Switcher: Grid on mobile (no horizontal scroll), inline on desktop */}
                      <div className="grid grid-cols-3 sm:inline-flex items-center gap-1 p-1 rounded-xl bg-white border border-[#E2D9C8] w-full md:w-auto">
                        {(
                          [
                            { id: 'all', label: t.shop.segmentAll },
                            { id: 'farmer', label: t.shop.segmentFarmer, icon: true },
                            { id: 'kitchen', label: t.shop.segmentKitchen },
                          ] as Array<{ id: StoreSegment; label: string; icon?: boolean }>
                        ).map((seg) => {
                          const active = storeSegment === seg.id;
                          return (
                            <button
                              key={seg.id}
                              type="button"
                              onClick={() => handleSelectSegment(seg.id)}
                              className={`min-h-[38px] px-2 sm:px-3 rounded-lg text-[11px] sm:text-xs font-semibold inline-flex items-center justify-center gap-1 transition-colors cursor-pointer whitespace-nowrap min-w-0 ${
                                active
                                  ? 'bg-[#1B3B2B] text-[#FAF8F5]'
                                  : 'text-[#475569] hover:text-[#1B3B2B]'
                              }`}
                            >
                              {seg.icon && <Sprout className="w-3.5 h-3.5 shrink-0 hidden sm:inline" />}
                              <span className="truncate">{seg.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Wrapped Category Filter Tabs on Tablet/Desktop (Mobile uses tidy Filter Drawer + Dropdowns — ZERO horizontal scroll) */}
                    <div
                      className="hidden md:flex md:flex-wrap items-center gap-1.5 pt-1"
                      role="tablist"
                      aria-label={t.shop.categoryLabel}
                    >
                      {CATEGORY_OPTIONS.map((cat) => {
                        const active = selectedCategory === cat;
                        return (
                          <button
                            key={cat}
                            type="button"
                            role="tab"
                            aria-selected={active}
                            onClick={() => handleSelectCategory(cat)}
                            className={`min-h-[38px] px-3.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                              active
                                ? 'bg-[#1B3B2B] text-[#FAF8F5]'
                                : 'bg-white text-[#334155] border border-[#E2D9C8] hover:bg-[#EFEAE0]'
                            }`}
                          >
                            {getCategoryLabel(cat)}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </section>

                {/* Trust & Info Strip + Catalog Controls */}
                <section
                  className="bg-white border-b border-[#E6DFD3]"
                  aria-label="Storefront assurances and sorting"
                >
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
                    {/* Value Propositions Row */}
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-3 mb-3 border-b border-[#EFEAE0] text-xs text-[#334155]">
                      <div className="flex flex-wrap items-center gap-x-6 gap-y-1.5">
                        <span className="inline-flex items-center gap-1.5 font-medium">
                          <Truck className="w-4 h-4 text-[#1B3B2B]" />
                          <span>{t.shop.trustDelivery}</span>
                        </span>
                        <span className="inline-flex items-center gap-1.5 font-medium">
                          <CheckCircle2 className="w-4 h-4 text-[#1B3B2B]" />
                          <span>{t.shop.trustNatural}</span>
                        </span>
                        <span className="inline-flex items-center gap-1.5 font-medium">
                          <PackageCheck className="w-4 h-4 text-[#1B3B2B]" />
                          <span>{t.shop.trustPacked}</span>
                        </span>
                      </div>
                      <span className="text-xs font-medium text-[#64748B] tabular-nums">
                        {formatText(t.shop.showingOf, {
                          shown: filteredProducts.length,
                          total: PRODUCTS.length,
                        })}
                      </span>
                    </div>

                    {/* Clean Mobile & Desktop Controls Bar (No horizontal overflow) */}
                    <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center justify-between gap-2.5">
                      <button
                        type="button"
                        onClick={() => setDesktopSidebarOpen((v) => !v)}
                        className="hidden lg:inline-flex items-center gap-2 min-h-[40px] px-3.5 rounded-lg border border-[#E2D9C8] bg-[#FAF8F5] hover:bg-[#EFEAE0] text-xs font-semibold text-[#1E293B] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        {desktopSidebarOpen ? (
                          <PanelLeftClose className="w-4 h-4 text-[#1B3B2B]" />
                        ) : (
                          <PanelLeftOpen className="w-4 h-4 text-[#1B3B2B]" />
                        )}
                        <span>
                          {desktopSidebarOpen ? t.shop.hideFilters : t.shop.showFilters}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setMobileFiltersOpen(true)}
                        className="lg:hidden col-span-2 sm:col-span-1 w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[42px] px-4 rounded-xl border border-[#1B3B2B] bg-[#FAF8F5] hover:bg-[#EFEAE0] text-xs font-semibold text-[#1B3B2B] cursor-pointer whitespace-nowrap"
                      >
                        <SlidersHorizontal className="w-4 h-4" />
                        <span>{t.shop.filters}</span>
                        {activeFilterCount > 0 && (
                          <span className="w-5 h-5 rounded-full bg-[#1B3B2B] text-[#FAF8F5] text-[10px] font-bold inline-flex items-center justify-center tabular-nums">
                            {activeFilterCount}
                          </span>
                        )}
                      </button>

                      <label className="min-w-0 flex-1 sm:flex-initial">
                        <span className="sr-only">{t.shop.categoryLabel}</span>
                        <select
                          value={selectedCategory}
                          onChange={(e) => handleSelectCategory(e.target.value as CategoryFilter)}
                          className="w-full min-h-[42px] lg:min-h-[40px] px-3 rounded-xl sm:rounded-lg border border-[#E2D9C8] bg-[#FAF8F5] text-xs font-semibold text-[#1E293B] focus:outline-none focus:border-[#1B3B2B] cursor-pointer"
                        >
                          {CATEGORY_OPTIONS.map((cat) => (
                            <option key={cat} value={cat}>
                              {getCategoryLabel(cat)} ({categoryCounts[cat] ?? 0})
                            </option>
                          ))}
                        </select>
                      </label>

                      <div className="min-w-0 flex-1 sm:flex-initial sm:ml-auto flex items-center gap-2">
                        <ArrowDownUp className="w-3.5 h-3.5 text-[#64748B] hidden sm:block shrink-0" />
                        <label className="w-full inline-flex items-center gap-2 text-xs text-[#64748B]">
                          <span className="hidden sm:inline whitespace-nowrap">{t.shop.sortBy}</span>
                          <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value as SortOption)}
                            aria-label={t.shop.sortBy}
                            className="w-full min-h-[42px] lg:min-h-[40px] px-3 rounded-xl sm:rounded-lg border border-[#E2D9C8] bg-white text-xs font-semibold text-[#1E293B] focus:outline-none focus:border-[#1B3B2B] cursor-pointer"
                          >
                            <option value="featured">{t.shop.sortOptions.featured}</option>
                            <option value="price-asc">{t.shop.sortOptions['price-asc']}</option>
                            <option value="price-desc">{t.shop.sortOptions['price-desc']}</option>
                            <option value="rating-desc">{t.shop.sortOptions['rating-desc']}</option>
                            <option value="newest">{t.shop.sortOptions.newest}</option>
                          </select>
                        </label>
                      </div>
                    </div>

                    {/* Active Filter Summary Bar */}
                    {hasActiveFilters && (
                      <div className="mt-3 pt-2.5 border-t border-[#EFEAE0] flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs">
                        <span className="text-[#64748B]">{t.shop.active}:</span>
                        {storeSegment !== 'all' && selectedCategory === 'All Products' && (
                          <button
                            type="button"
                            onClick={() => setStoreSegment('all')}
                            className="inline-flex items-center gap-1 font-medium text-[#1B3B2B] hover:underline cursor-pointer"
                          >
                            <span>
                              {storeSegment === 'farmer'
                                ? t.shop.segmentFarmer
                                : t.shop.segmentKitchen}
                            </span>
                            <X className="w-3 h-3" />
                          </button>
                        )}
                        {selectedCategory !== 'All Products' && (
                          <button
                            type="button"
                            onClick={() => handleSelectCategory('All Products')}
                            className="inline-flex items-center gap-1 font-medium text-[#1B3B2B] hover:underline cursor-pointer"
                          >
                            <span>{getCategoryLabel(selectedCategory)}</span>
                            <X className="w-3 h-3" />
                          </button>
                        )}
                        {selectedPrice !== 'all' && (
                          <button
                            type="button"
                            onClick={() => setSelectedPrice('all')}
                            className="inline-flex items-center gap-1 font-medium text-[#1B3B2B] hover:underline cursor-pointer"
                          >
                            <span>{t.shop.priceOptions[selectedPrice]}</span>
                            <X className="w-3 h-3" />
                          </button>
                        )}
                        {minRating > 0 && (
                          <button
                            type="button"
                            onClick={() => setMinRating(0)}
                            className="inline-flex items-center gap-1 font-medium text-[#1B3B2B] hover:underline cursor-pointer"
                          >
                            <span>
                              {minRating}★ {t.shop.andUp}
                            </span>
                            <X className="w-3 h-3" />
                          </button>
                        )}
                        {searchQuery.trim() && (
                          <button
                            type="button"
                            onClick={() => setSearchQuery('')}
                            className="inline-flex items-center gap-1 font-medium text-[#1B3B2B] hover:underline cursor-pointer"
                          >
                            <span>&ldquo;{searchQuery.trim()}&rdquo;</span>
                            <X className="w-3 h-3" />
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={handleResetFilters}
                          className="ml-auto text-xs font-semibold text-[#B91C1C] hover:underline cursor-pointer"
                        >
                          {t.shop.clearAll}
                        </button>
                      </div>
                    )}
                  </div>
                </section>

                {/* Main Catalog: Traditional Indian Backdrop + Left Collapsible Sidebar + 3-Column Grid */}
                <section className="relative overflow-x-clip border-b border-[#E6DFD3]">
                  <TraditionalCatalogBackdrop />
                  <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-9">
                    <div className="flex items-start gap-8">
                    {desktopSidebarOpen && (
                      <FilterSidebar
                        selectedCategory={selectedCategory}
                        onSelectCategory={handleSelectCategory}
                        categoryCounts={categoryCounts}
                        selectedPrice={selectedPrice}
                        onSelectPrice={setSelectedPrice}
                        minRating={minRating}
                        onSelectMinRating={setMinRating}
                        onResetFilters={handleResetFilters}
                        hasActiveFilters={hasActiveFilters}
                        totalMatching={filteredProducts.length}
                        mobileOpen={mobileFiltersOpen}
                        onCloseMobile={() => setMobileFiltersOpen(false)}
                      />
                    )}

                    {!desktopSidebarOpen && mobileFiltersOpen && (
                      <FilterSidebar
                        selectedCategory={selectedCategory}
                        onSelectCategory={handleSelectCategory}
                        categoryCounts={categoryCounts}
                        selectedPrice={selectedPrice}
                        onSelectPrice={setSelectedPrice}
                        minRating={minRating}
                        onSelectMinRating={setMinRating}
                        onResetFilters={handleResetFilters}
                        hasActiveFilters={hasActiveFilters}
                        totalMatching={filteredProducts.length}
                        mobileOpen={mobileFiltersOpen}
                        onCloseMobile={() => setMobileFiltersOpen(false)}
                      />
                    )}

                    {/* Product Grid */}
                    <div className="flex-1 min-w-0">
                      {filteredProducts.length === 0 ? (
                        <div className="bg-white rounded-2xl border border-[#E6DFD3] p-10 text-center">
                          <h2 className="font-serif text-xl font-semibold text-[#1E293B]">
                            {t.shop.noMatchesTitle}
                          </h2>
                          <p className="text-sm text-[#64748B] mt-1.5 max-w-md mx-auto">
                            {t.shop.noMatchesDesc}
                          </p>
                          <button
                            type="button"
                            onClick={handleResetFilters}
                            className="mt-5 min-h-[44px] px-6 rounded-xl bg-[#1B3B2B] text-[#FAF8F5] text-sm font-semibold hover:bg-[#142D20] cursor-pointer"
                          >
                            {t.shop.resetAllFilters}
                          </button>
                        </div>
                      ) : (
                        <div
                          className={`grid grid-cols-1 sm:grid-cols-2 ${
                            desktopSidebarOpen ? 'xl:grid-cols-3' : 'lg:grid-cols-3 xl:grid-cols-4'
                          } gap-5 sm:gap-6`}
                        >
                          {filteredProducts.map((product) => (
                            <ProductCard
                              key={product.id}
                              product={product}
                              cartQuantity={getCartQuantity(product.id)}
                              isWishlisted={wishlist.includes(product.id)}
                              onToggleWishlist={handleToggleWishlist}
                              onAddToCart={handleAddToCart}
                              onUpdateQty={handleUpdateQty}
                              onInspectProduct={(p, startIn3D) =>
                                setInspectedProduct({
                                  product: p,
                                  initialMode: startIn3D ? '3d' : 'photo',
                                })
                              }
                            />
                          ))}
                        </div>
                      )}
                    </div>
                    </div>
                  </div>
                </section>

                <CompactNMRProofBand onGoToPurity={() => navigateTo('purity')} />
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Heritage & Compliance Footer */}
      <Footer
        onSelectCategory={handleSelectCategory}
        onNavigate={navigateTo}
        onOpenWhatsApp={() => {
          setWhatsAppProduct(null);
          setWhatsAppOpen(true);
        }}
      />

      {/* Interactive Product Detail & 3D Studio Modal */}
      <ProductDetailModal
        key={
          inspectedProduct
            ? `${inspectedProduct.product.id}-${inspectedProduct.initialMode}`
            : 'closed'
        }
        product={inspectedProduct?.product ?? null}
        initialMode={inspectedProduct?.initialMode ?? 'photo'}
        cartQuantity={inspectedProduct ? getCartQuantity(inspectedProduct.product.id) : 0}
        isWishlisted={
          inspectedProduct ? wishlist.includes(inspectedProduct.product.id) : false
        }
        onClose={() => setInspectedProduct(null)}
        onAddToCart={handleAddToCart}
        onUpdateQty={handleUpdateQty}
        onToggleWishlist={handleToggleWishlist}
        onAskWhatsApp={(p) => {
          setInspectedProduct(null);
          setWhatsAppProduct(p);
          setWhatsAppOpen(true);
        }}
      />

      {/* Slide-Out Cart Drawer */}
      <CartDrawer
        isOpen={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCart([])}
      />

      {/* Floating WhatsApp Concierge */}
      <WhatsAppConcierge
        isOpen={whatsAppOpen}
        contextProduct={whatsAppProduct}
        onToggle={() => setWhatsAppOpen((v) => !v)}
        onClose={() => setWhatsAppOpen(false)}
      />

      {/* Member Login Modal */}
      <LoginModal
        isOpen={loginOpen}
        userEmail={memberProfile?.contact ?? null}
        wishlistCount={wishlist.length}
        onClose={() => setLoginOpen(false)}
        onSignIn={(email) =>
          setMemberProfile({
            name: email.split('@')[0] || email,
            contact: email,
            role: 'customer',
          })
        }
        onSignOut={() => setMemberProfile(null)}
      />

      {/* Crisp Cart Feedback Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-[82px] md:bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-xl bg-[#1B3B2B] text-[#FAF8F5] text-xs font-semibold shadow-lg flex items-center gap-2 whitespace-nowrap"
        >
          <CheckCircle2 className="w-4 h-4 text-[#E5B769]" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
