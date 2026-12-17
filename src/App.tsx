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
  AgriExpertLead,
  CartItem,
  CategoryFilter,
  CropKey,
  NavSection,
  OrderConfirmation,
  PackOption,
  PriceRangeKey,
  ProblemKey,
  Product,
  SortOption,
  StoreSegment,
} from './types';
import { CROP_KEYS, isFarmerCategory, PROBLEM_KEYS, PRODUCTS } from './data/products';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { BotanicalBackdrop, TraditionalCatalogBackdrop } from './components/KrushimitraaLogo';
import { CATEGORY_OPTIONS, FilterSidebar } from './components/FilterSidebar';
import { ProductCard } from './components/ProductCard';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { OrdersView } from './components/OrdersView';
import { FlyToCartItem, FlyToCartOverlay } from './components/FlyToCartOverlay';
import {
  CompactNMRProofBand,
  ContactSection,
  PuritySection,
  StoryAndCultureSection,
} from './components/HeritageSections';
import {
  Footer,
  LanguageSplashModal,
  LoginModal,
  WhatsAppConcierge,
} from './components/ConciergeAndModals';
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
  const {
    t,
    getCategoryLabel,
    getCropLabel,
    getProblemLabel,
    getProductCopy,
    formatText,
  } = useLanguage();

  const [activeSection, setActiveSection] = useState<NavSection>('home');
  const [storeSegment, setStoreSegment] = useState<StoreSegment>('all');
  const [selectedCrop, setSelectedCrop] = useState<CropKey>('all');
  const [selectedProblem, setSelectedProblem] = useState<ProblemKey>('all');
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All Products');
  const [offersOnly, setOffersOnly] = useState<boolean>(false);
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
  const [confirmAlert, setConfirmAlert] = useState<string | null>(null);
  const [flyItems, setFlyItems] = useState<FlyToCartItem[]>([]);

  // Persisted cart
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('krushimitraa_cart_v1');
      if (saved) {
        const parsed = JSON.parse(saved) as Array<{
          id: string;
          quantity: number;
          selectedPackLabel?: string;
          unitPrice?: number;
          unitMrp?: number;
        }>;
        return parsed
          .map((entry): CartItem | null => {
            const product = PRODUCTS.find((p) => p.id === entry.id);
            if (!product || entry.quantity <= 0) return null;
            return {
              product,
              quantity: entry.quantity,
              selectedPackLabel: entry.selectedPackLabel ?? product.weight,
              unitPrice: entry.unitPrice ?? product.price,
              unitMrp: entry.unitMrp ?? product.mrp,
            };
          })
          .filter((x): x is CartItem => x !== null);
      }
    } catch {
      // ignore storage errors
    }
    return [];
  });

  const [orders, setOrders] = useState<OrderConfirmation[]>(() => {
    try {
      const saved = localStorage.getItem('krushimitraa_orders_v1');
      return saved ? (JSON.parse(saved) as OrderConfirmation[]) : [];
    } catch {
      return [];
    }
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
      return null;
    } catch {
      return null;
    }
  });

  const [expertLeads, setExpertLeads] = useState<AgriExpertLead[]>(() => {
    try {
      const savedLeads = localStorage.getItem('krushimitraa_expert_leads_v1');
      return savedLeads ? (JSON.parse(savedLeads) as AgriExpertLead[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(
        'krushimitraa_cart_v1',
        JSON.stringify(
          cart.map((c) => ({
            id: c.product.id,
            quantity: c.quantity,
            selectedPackLabel: c.selectedPackLabel ?? c.product.weight,
            unitPrice: c.unitPrice ?? c.product.price,
            unitMrp: c.unitMrp ?? c.product.mrp,
          }))
        )
      );
    } catch {
      // ignore
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem('krushimitraa_orders_v1', JSON.stringify(orders));
    } catch {
      // ignore
    }
  }, [orders]);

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
      } else {
        localStorage.removeItem('krushimitraa_member_v1');
      }
    } catch {
      // ignore
    }
  }, [memberProfile]);

  useEffect(() => {
    try {
      localStorage.setItem('krushimitraa_expert_leads_v1', JSON.stringify(expertLeads));
    } catch {
      // ignore
    }
  }, [expertLeads]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2400);
  };

  const handleExpertLeadCaptured = (lead: AgriExpertLead) => {
    setExpertLeads((prev) => [lead, ...prev]);
    const alertText = formatText(t.concierge.confirmAlertToast, {
      id: lead.leadId,
      phone: lead.phone,
    });
    setConfirmAlert(alertText);
    window.setTimeout(() => {
      setConfirmAlert((prev) => (prev === alertText ? null : prev));
    }, 6500);
  };

  const triggerFlyToCart = (product: Product, sourceEl?: HTMLElement | null) => {
    if (typeof window === 'undefined' || typeof document === 'undefined') return;

    const targetEl = document.querySelector<HTMLElement>('[data-cart-target="header"]');
    const targetRect = targetEl?.getBoundingClientRect();
    const endX =
      targetRect && targetRect.width > 0
        ? targetRect.left + targetRect.width / 2
        : window.innerWidth - 36;
    const endY =
      targetRect && targetRect.height > 0 ? targetRect.top + targetRect.height / 2 : 28;

    let startX = window.innerWidth / 2;
    let startY = window.innerHeight * 0.65;

    if (sourceEl) {
      const cardImg = sourceEl.closest('article')?.querySelector('img');
      const rect = (cardImg ?? sourceEl).getBoundingClientRect();
      startX = rect.left + rect.width / 2;
      startY = rect.top + rect.height / 2;
    }

    const id = Date.now() + Math.random();
    setFlyItems((prev) => [
      ...prev,
      { id, image: product.image, startX, startY, endX, endY },
    ]);
  };

  const handleAddToCart = (
    product: Product,
    qty = 1,
    pack?: PackOption,
    sourceEl?: HTMLElement | null
  ) => {
    if (!product.inStock) return;
    const packLabel = pack?.label ?? product.weight;
    const unitPrice = pack?.price ?? product.price;
    const unitMrp = pack?.mrp ?? product.mrp;

    setCart((prev) => {
      const existing = prev.find(
        (item) =>
          item.product.id === product.id &&
          (item.selectedPackLabel ?? item.product.weight) === packLabel
      );
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id &&
          (item.selectedPackLabel ?? item.product.weight) === packLabel
            ? { ...item, quantity: item.quantity + qty }
            : item
        );
      }
      return [
        ...prev,
        { product, quantity: qty, selectedPackLabel: packLabel, unitPrice, unitMrp },
      ];
    });
    triggerFlyToCart(product, sourceEl);
    const localizedName = getProductCopy(product).name;
    showToast(formatText(t.shop.addedToBagToast, { name: localizedName }));
  };

  const handleUpdateQty = (productId: string, delta: number, packLabel?: string) => {
    setCart((prev) =>
      prev
        .map((item) => {
          const matchesId = item.product.id === productId;
          const matchesPack =
            !packLabel || (item.selectedPackLabel ?? item.product.weight) === packLabel;
          return matchesId && matchesPack
            ? { ...item, quantity: item.quantity + delta }
            : item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string, packLabel?: string) => {
    setCart((prev) =>
      prev.filter((item) => {
        const matchesId = item.product.id === productId;
        const matchesPack =
          !packLabel || (item.selectedPackLabel ?? item.product.weight) === packLabel;
        return !(matchesId && matchesPack);
      })
    );
  };

  const handleToggleWishlist = (productId: string) => {
    setWishlist((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  const handleResetFilters = () => {
    setStoreSegment('all');
    setSelectedCrop('all');
    setSelectedProblem('all');
    setSelectedCategory('All Products');
    setOffersOnly(false);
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

  const openShopWithOpts = (opts?: {
    category?: CategoryFilter;
    crop?: CropKey;
    problem?: ProblemKey;
    farmerSegmentOnly?: boolean;
    offersOnly?: boolean;
    searchQuery?: string;
  }) => {
    setSelectedCrop(opts?.crop ?? 'all');
    setSelectedProblem(opts?.problem ?? 'all');
    setOffersOnly(Boolean(opts?.offersOnly));
    setSearchQuery(opts?.searchQuery ?? '');

    if (opts?.category && opts.category !== 'All Products') {
      handleSelectCategory(opts.category);
    } else if (opts?.farmerSegmentOnly) {
      setStoreSegment('farmer');
      setSelectedCategory('All Products');
    } else {
      setStoreSegment('all');
      setSelectedCategory('All Products');
    }
    setActiveSection('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReorder = (order: OrderConfirmation) => {
    order.items.forEach((it) => {
      const prod = PRODUCTS.find((p) => p.id === it.productId);
      if (prod && prod.inStock) {
        const pack = prod.packOptions.find((pk) => pk.label === it.packLabel);
        handleAddToCart(prod, it.quantity, pack);
      }
    });
    setCartOpen(true);
  };

  const matchesSearchQuery = (p: Product, q: string) => {
    if (!q) return true;
    const loc = getProductCopy(p);
    const terms = q.split(/\s+/).filter(Boolean);
    const haystack = [
      p.name,
      p.subtitle,
      p.microHeader,
      p.originRegion,
      p.category,
      p.searchKeywords,
      loc.name,
      loc.subtitle,
      loc.originRegion,
      getCategoryLabel(p.category),
      ...p.crops.map((c) => getCropLabel(c)),
      ...p.problems.map((pr) => getProblemLabel(pr)),
    ]
      .join(' ')
      .toLowerCase();
    return terms.every((term) => haystack.includes(term));
  };

  const categoryCounts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const baseFiltered = PRODUCTS.filter((p) => {
      const matchesCrop = selectedCrop === 'all' || p.crops.includes(selectedCrop);
      const matchesProblem = selectedProblem === 'all' || p.problems.includes(selectedProblem);
      const matchesOffer = !offersOnly || Boolean(p.isTodayOffer);
      const matchesPrice = matchesPriceRange(p.price, selectedPrice);
      const matchesRating = minRating === 0 || p.rating >= minRating;
      return (
        matchesCrop &&
        matchesProblem &&
        matchesOffer &&
        matchesPrice &&
        matchesRating &&
        matchesSearchQuery(p, q)
      );
    });

    const counts: Record<CategoryFilter, number> = {
      'All Products': baseFiltered.length,
      'Bio-Pesticides': 0,
      'Organic Fertilizers': 0,
      'Desi Organic Seeds': 0,
      'Traps & Lures': 0,
      'Wild Forest Honey': 0,
      'Whole Spices': 0,
      'Stone Ground': 0,
      'Traditional Oils': 0,
    };
    baseFiltered.forEach((p) => {
      counts[p.category] += 1;
    });
    return counts;
  }, [
    searchQuery,
    selectedCrop,
    selectedProblem,
    offersOnly,
    selectedPrice,
    minRating,
    getProductCopy,
    getCategoryLabel,
  ]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      const matchesSegment =
        storeSegment === 'all' ||
        (storeSegment === 'farmer' ? isFarmerCategory(p.category) : !isFarmerCategory(p.category));
      const matchesCrop = selectedCrop === 'all' || p.crops.includes(selectedCrop);
      const matchesProblem = selectedProblem === 'all' || p.problems.includes(selectedProblem);
      const matchesOffer = !offersOnly || Boolean(p.isTodayOffer);
      const matchesCat = selectedCategory === 'All Products' || p.category === selectedCategory;
      const matchesPrice = matchesPriceRange(p.price, selectedPrice);
      const matchesRating = minRating === 0 || p.rating >= minRating;
      return (
        matchesSegment &&
        matchesCrop &&
        matchesProblem &&
        matchesOffer &&
        matchesCat &&
        matchesPrice &&
        matchesRating &&
        matchesSearchQuery(p, q)
      );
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
          (a, b) =>
            Number(isFarmerCategory(b.category)) - Number(isFarmerCategory(a.category)) ||
            b.farmerUsersCount - a.farmerUsersCount
        );
        break;
    }
    return sorted;
  }, [
    storeSegment,
    selectedCrop,
    selectedProblem,
    offersOnly,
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
    selectedCrop !== 'all' ||
    selectedProblem !== 'all' ||
    offersOnly ||
    selectedCategory !== 'All Products' ||
    selectedPrice !== 'all' ||
    minRating > 0 ||
    searchQuery.trim().length > 0;

  const activeFilterCount =
    (selectedCrop !== 'all' ? 1 : 0) +
    (selectedProblem !== 'all' ? 1 : 0) +
    (offersOnly ? 1 : 0) +
    (selectedCategory !== 'All Products' ? 1 : 0) +
    (selectedPrice !== 'all' ? 1 : 0) +
    (minRating > 0 ? 1 : 0);

  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const getCartQuantity = (productId: string) =>
    cart
      .filter((item) => item.product.id === productId)
      .reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#1E293B]">
      {/* First-Visit Full-Screen Language Picker */}
      <LanguageSplashModal />

      {/* Clean 4-item Mobile Header + 5-tab Fixed Bottom Navigation */}
      <Header
        activeSection={activeSection}
        onNavigate={navigateTo}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        cartCount={totalCartItems}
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
                onAddToCart={(p, sourceEl) => handleAddToCart(p, 1, undefined, sourceEl)}
                onUpdateQty={(id, delta) => handleUpdateQty(id, delta)}
                onInspectProduct={(product, startIn3D) =>
                  setInspectedProduct({ product, initialMode: startIn3D ? '3d' : 'photo' })
                }
                onGoToShop={openShopWithOpts}
                onGoToPurity={() => navigateTo('purity')}
                onOpenWhatsApp={() => {
                  setWhatsAppProduct(null);
                  setWhatsAppOpen(true);
                }}
              />
            ) : activeSection === 'orders' ? (
              <OrdersView
                orders={orders}
                onReorder={handleReorder}
                onGoToShop={() => openShopWithOpts({ farmerSegmentOnly: true })}
              />
            ) : activeSection === 'purity' ? (
              <PuritySection
                onInspectProduct={(product, startIn3D) =>
                  setInspectedProduct({ product, initialMode: startIn3D ? '3d' : 'photo' })
                }
                onGoToShop={() => openShopWithOpts({})}
              />
            ) : activeSection === 'profile' ? (
              <ProfileSection
                member={memberProfile}
                wishlistCount={wishlist.length}
                cartCount={totalCartItems}
                expertLeads={expertLeads}
                onSignIn={setMemberProfile}
                onSignOut={() => setMemberProfile(null)}
                onOpenShop={() => openShopWithOpts({})}
                onOpenBag={() => setCartOpen(true)}
                onOpenPurity={() => navigateTo('purity')}
                onOpenPrivacy={() => navigateTo('privacy')}
              />
            ) : activeSection === 'privacy' ? (
              <PrivacyPolicySection onBack={() => navigateTo('profile')} />
            ) : activeSection === 'story' ? (
              <StoryAndCultureSection
                onGoToShop={(cat) => openShopWithOpts({ category: cat })}
                onGoToPurity={() => navigateTo('purity')}
                onInspectProduct={(product, startIn3D) =>
                  setInspectedProduct({ product, initialMode: startIn3D ? '3d' : 'photo' })
                }
                onAddToCart={(p) => handleAddToCart(p)}
              />
            ) : activeSection === 'contact' ? (
              <ContactSection
                onOpenWhatsApp={() => {
                  setWhatsAppProduct(null);
                  setWhatsAppOpen(true);
                }}
              />
            ) : (
              /* PROBLEM-FIRST & CROP-FIRST SHOP PAGE */
              <>
                <section className="relative overflow-hidden bg-[#FAF8F5] border-b border-[#E6DFD3]">
                  <BotanicalBackdrop className="opacity-70" />
                  <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-7 space-y-4">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                      <div>
                        <span className="text-xs font-semibold tracking-wider text-[#C88A2E] uppercase">
                          {t.brand.domain} · {t.shop.storeKicker}
                        </span>
                        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#1E293B] mt-1">
                          {selectedCrop !== 'all'
                            ? getCropLabel(selectedCrop)
                            : selectedProblem !== 'all'
                              ? getProblemLabel(selectedProblem)
                              : selectedCategory !== 'All Products'
                                ? getCategoryLabel(selectedCategory)
                                : t.shop.storeTitle}
                        </h1>
                      </div>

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
                              className={`min-h-[40px] px-2 sm:px-3 rounded-lg text-[11px] sm:text-xs font-semibold inline-flex items-center justify-center gap-1 transition-colors cursor-pointer whitespace-nowrap min-w-0 ${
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

                    {/* Wrapped Quick Crop & Problem Selectors (Zero horizontal scroll) */}
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-xs font-bold text-[#1B3B2B] mr-1">
                          {t.shop.shopByCrop}:
                        </span>
                        {(['all', ...CROP_KEYS] as CropKey[]).map((crop) => {
                          const active = selectedCrop === crop;
                          return (
                            <button
                              key={crop}
                              type="button"
                              onClick={() => setSelectedCrop(crop)}
                              className={`min-h-[36px] px-3 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                                active
                                  ? 'bg-[#1B3B2B] text-[#FAF8F5]'
                                  : 'bg-white text-[#334155] border border-[#E2D9C8] hover:bg-[#EFEAE0]'
                              }`}
                            >
                              {getCropLabel(crop)}
                            </button>
                          );
                        })}
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-xs font-bold text-[#C88A2E] mr-1">
                          {t.shop.shopByProblem}:
                        </span>
                        {(['all', ...PROBLEM_KEYS] as ProblemKey[]).map((problem) => {
                          const active = selectedProblem === problem;
                          return (
                            <button
                              key={problem}
                              type="button"
                              onClick={() => setSelectedProblem(problem)}
                              className={`min-h-[36px] px-3 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                                active
                                  ? 'bg-[#B91C1C] text-white'
                                  : 'bg-white text-[#334155] border border-[#E2D9C8] hover:bg-[#EFEAE0]'
                              }`}
                            >
                              {getProblemLabel(problem)}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </section>

                {/* Controls & Sort Bar */}
                <section className="bg-white border-b border-[#E6DFD3]">
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-3 mb-3 border-b border-[#EFEAE0] text-xs text-[#334155]">
                      <div className="flex flex-wrap items-center gap-x-6 gap-y-1.5">
                        <span className="inline-flex items-center gap-1.5 font-semibold">
                          <Truck className="w-4 h-4 text-[#1B3B2B]" />
                          <span>{t.home.trustCod}</span>
                        </span>
                        <span className="inline-flex items-center gap-1.5 font-semibold">
                          <CheckCircle2 className="w-4 h-4 text-[#1B3B2B]" />
                          <span>{t.shop.trustNatural}</span>
                        </span>
                        <span className="inline-flex items-center gap-1.5 font-semibold">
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
                        className="lg:hidden col-span-2 sm:col-span-1 w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-xl border border-[#1B3B2B] bg-[#FAF8F5] hover:bg-[#EFEAE0] text-xs font-bold text-[#1B3B2B] cursor-pointer whitespace-nowrap"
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
                          className="w-full min-h-[44px] lg:min-h-[40px] px-3 rounded-xl sm:rounded-lg border border-[#E2D9C8] bg-[#FAF8F5] text-xs font-semibold text-[#1E293B] focus:outline-none focus:border-[#1B3B2B] cursor-pointer"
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
                            className="w-full min-h-[44px] lg:min-h-[40px] px-3 rounded-xl sm:rounded-lg border border-[#E2D9C8] bg-white text-xs font-semibold text-[#1E293B] focus:outline-none focus:border-[#1B3B2B] cursor-pointer"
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

                    {hasActiveFilters && (
                      <div className="mt-3 pt-2.5 border-t border-[#EFEAE0] flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs">
                        <span className="text-[#64748B]">{t.shop.active}:</span>
                        {selectedCrop !== 'all' && (
                          <button
                            type="button"
                            onClick={() => setSelectedCrop('all')}
                            className="inline-flex items-center gap-1 font-semibold text-[#1B3B2B] hover:underline cursor-pointer"
                          >
                            <span>{getCropLabel(selectedCrop)}</span>
                            <X className="w-3 h-3" />
                          </button>
                        )}
                        {selectedProblem !== 'all' && (
                          <button
                            type="button"
                            onClick={() => setSelectedProblem('all')}
                            className="inline-flex items-center gap-1 font-semibold text-[#B91C1C] hover:underline cursor-pointer"
                          >
                            <span>{getProblemLabel(selectedProblem)}</span>
                            <X className="w-3 h-3" />
                          </button>
                        )}
                        {offersOnly && (
                          <button
                            type="button"
                            onClick={() => setOffersOnly(false)}
                            className="inline-flex items-center gap-1 font-semibold text-[#C88A2E] hover:underline cursor-pointer"
                          >
                            <span>{t.shop.todayOffersOnly}</span>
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
                          className="ml-auto text-xs font-bold text-[#B91C1C] hover:underline cursor-pointer"
                        >
                          {t.shop.clearAll}
                        </button>
                      </div>
                    )}
                  </div>
                </section>

                <section className="relative overflow-x-clip border-b border-[#E6DFD3]">
                  <TraditionalCatalogBackdrop />
                  <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-9">
                    <div className="flex items-start gap-8">
                      {(desktopSidebarOpen || mobileFiltersOpen) && (
                        <FilterSidebar
                          selectedCrop={selectedCrop}
                          onSelectCrop={setSelectedCrop}
                          selectedProblem={selectedProblem}
                          onSelectProblem={setSelectedProblem}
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
                              className="mt-5 min-h-[48px] px-6 rounded-xl bg-[#1B3B2B] text-[#FAF8F5] text-sm font-semibold hover:bg-[#142D20] cursor-pointer"
                            >
                              {t.shop.resetAllFilters}
                            </button>
                          </div>
                        ) : (
                          <div
                            className={`grid grid-cols-1 sm:grid-cols-2 ${
                              desktopSidebarOpen
                                ? 'xl:grid-cols-3'
                                : 'lg:grid-cols-3 xl:grid-cols-4'
                            } gap-5 sm:gap-6`}
                          >
                            {filteredProducts.map((product) => (
                              <ProductCard
                                key={product.id}
                                product={product}
                                cartQuantity={getCartQuantity(product.id)}
                                isWishlisted={wishlist.includes(product.id)}
                                onToggleWishlist={handleToggleWishlist}
                                onAddToCart={(p, sourceEl) => handleAddToCart(p, 1, undefined, sourceEl)}
                                onUpdateQty={(id, delta) => handleUpdateQty(id, delta)}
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

      <Footer
        onSelectCategory={handleSelectCategory}
        onNavigate={navigateTo}
        onOpenWhatsApp={() => {
          setWhatsAppProduct(null);
          setWhatsAppOpen(true);
        }}
      />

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
        onInspectOther={(other) => setInspectedProduct({ product: other, initialMode: 'photo' })}
        onAskWhatsApp={(p) => {
          setInspectedProduct(null);
          setWhatsAppProduct(p);
          setWhatsAppOpen(true);
        }}
      />

      <CartDrawer
        isOpen={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCart([])}
        onOrderPlaced={(newOrder) => setOrders((prev) => [newOrder, ...prev])}
      />

      <WhatsAppConcierge
        isOpen={whatsAppOpen}
        contextProduct={whatsAppProduct}
        defaultFarmerName={memberProfile?.name ?? ''}
        defaultPhone={
          memberProfile?.contact && /^\d{10}$/.test(memberProfile.contact.replace(/\D/g, ''))
            ? memberProfile.contact.replace(/\D/g, '')
            : ''
        }
        onToggle={() => setWhatsAppOpen((v) => !v)}
        onClose={() => setWhatsAppOpen(false)}
        onLeadCaptured={handleExpertLeadCaptured}
      />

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

      <FlyToCartOverlay
        items={flyItems}
        onDone={(doneId) => setFlyItems((prev) => prev.filter((item) => item.id !== doneId))}
      />

      {confirmAlert && (
        <div
          role="alert"
          aria-live="assertive"
          className="fixed top-4 left-1/2 -translate-x-1/2 z-[75] w-[calc(100%-2rem)] max-w-md px-4 py-3 rounded-2xl bg-[#ECFDF5] border-2 border-[#16A34A] text-[#14532D] shadow-xl flex items-center justify-between gap-3"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <CheckCircle2 className="w-5 h-5 text-[#16A34A] shrink-0" />
            <span className="text-xs sm:text-sm font-bold leading-snug">{confirmAlert}</span>
          </div>
          <button
            type="button"
            onClick={() => setConfirmAlert(null)}
            className="p-1 rounded-lg hover:bg-[#DCFCE7] text-[#14532D] shrink-0 cursor-pointer"
            aria-label="Dismiss confirmation alert"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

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
