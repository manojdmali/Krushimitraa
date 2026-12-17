import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  Check,
  ChevronDown,
  Globe,
  Home,
  MessageCircle,
  PackageCheck,
  Phone,
  Search,
  ShoppingBag,
  ShoppingCart,
  Sprout,
  User,
  X,
} from 'lucide-react';
import { NavSection } from '../types';
import { KrushimitraaLogo } from './KrushimitraaLogo';
import { LANGUAGES, useLanguage } from '../i18n/LanguageContext';

interface HeaderProps {
  activeSection: NavSection;
  onNavigate: (section: NavSection) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  cartCount: number;
  cartOpen: boolean;
  onOpenCart: () => void;
  onOpenWhatsApp: () => void;
  onOpenLogin: () => void;
  userEmail: string | null;
}

export const Header: React.FC<HeaderProps> = ({
  activeSection,
  onNavigate,
  searchQuery,
  onSearchChange,
  cartCount,
  cartOpen,
  onOpenCart,
  onOpenWhatsApp,
  onOpenLogin,
  userEmail,
}) => {
  const { lang, setLang, t } = useLanguage();
  const [searchOpen, setSearchOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [cartBump, setCartBump] = useState(false);
  const prevCartCount = useRef(cartCount);
  const langMenuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (cartCount > prevCartCount.current) {
      setCartBump(true);
      const timer = window.setTimeout(() => setCartBump(false), 450);
      prevCartCount.current = cartCount;
      return () => window.clearTimeout(timer);
    }
    prevCartCount.current = cartCount;
  }, [cartCount]);

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (langMenuRef.current && !langMenuRef.current.contains(e.target as Node)) {
        setLangMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const navItems: Array<{ id: NavSection; label: string }> = [
    { id: 'home', label: t.nav.home },
    { id: 'shop', label: t.nav.cropShop },
    { id: 'orders', label: t.nav.orders },
    { id: 'story', label: t.nav.story },
    { id: 'profile', label: t.nav.profile },
  ];

  const handleNavClick = (section: NavSection) => {
    onNavigate(section);
  };

  const mobileTabs: Array<{
    id: 'home' | 'shop' | 'bag' | 'orders' | 'help';
    label: string;
    icon: React.FC<{ className?: string }>;
    isActive: boolean;
    onClick: () => void;
  }> = [
    {
      id: 'home',
      label: t.nav.home,
      icon: Home,
      isActive: !cartOpen && activeSection === 'home',
      onClick: () => handleNavClick('home'),
    },
    {
      id: 'shop',
      label: t.nav.cropShop,
      icon: Sprout,
      isActive: !cartOpen && activeSection === 'shop',
      onClick: () => handleNavClick('shop'),
    },
    {
      id: 'bag',
      label: t.nav.bag,
      icon: ShoppingBag,
      isActive: cartOpen,
      onClick: () => onOpenCart(),
    },
    {
      id: 'orders',
      label: t.nav.orders,
      icon: PackageCheck,
      isActive: !cartOpen && activeSection === 'orders',
      onClick: () => handleNavClick('orders'),
    },
    {
      id: 'help',
      label: t.nav.callWhatsapp,
      icon: Phone,
      isActive: false,
      onClick: () => onOpenWhatsApp(),
    },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#FAF8F5]/95 border-b border-[#E6DFD3]">
        {/* Mobile: strictly 4 things (Logo | भाषा ▾ | Search | Cart badge). Desktop: clean full bar */}
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-14 md:h-16 flex items-center justify-between gap-2 lg:gap-6">
          {/* 1. Brand Logo */}
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B3B2B] rounded-lg"
          >
            <KrushimitraaLogo size={32} />
            <span className="font-serif text-lg sm:text-2xl font-semibold tracking-tight text-[#1B3B2B]">
              {t.brand.name}
            </span>
          </button>

          {/* Desktop Nav Links */}
          <nav
            className="hidden md:flex items-center gap-5 lg:gap-7 text-sm font-medium"
            aria-label="Main navigation"
          >
            {navItems.map((item) => {
              const isActive =
                activeSection === item.id ||
                (item.id === 'profile' && activeSection === 'privacy');
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive
                      ? 'text-[#1B3B2B] font-semibold'
                      : 'text-[#475569] hover:text-[#1B3B2B]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="desktopNavUnderline"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute left-0 right-0 -bottom-0.5 h-[2.5px] rounded-full bg-[#C88A2E]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Controls: 2. भाषा ▾ | 3. Search | 4. Cart (+ Desktop Login/Help) */}
          <div className="flex items-center gap-1.5 shrink-0">
            {/* Language Switcher Pill */}
            <div className="relative" ref={langMenuRef}>
              <button
                type="button"
                onClick={() => setLangMenuOpen((prev) => !prev)}
                className="min-h-[38px] px-2.5 sm:px-3 rounded-lg border border-[#E2D9C8] bg-white hover:bg-[#EFEAE0] text-[#1B3B2B] text-xs font-bold inline-flex items-center gap-1 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                aria-label={t.nav.language}
                aria-expanded={langMenuOpen}
                aria-haspopup="listbox"
              >
                <Globe className="w-3.5 h-3.5 text-[#C88A2E] shrink-0" />
                <span>{t.nav.languageBtn}</span>
                <ChevronDown className="w-3.5 h-3.5 text-[#64748B] shrink-0" />
              </button>

              {langMenuOpen && (
                <div
                  role="listbox"
                  aria-label={t.nav.language}
                  className="absolute right-0 mt-1.5 w-44 bg-white rounded-xl border border-[#E6DFD3] shadow-lg py-1.5 z-50"
                >
                  {LANGUAGES.map((opt) => {
                    const selected = opt.code === lang;
                    return (
                      <button
                        key={opt.code}
                        type="button"
                        role="option"
                        aria-selected={selected}
                        onClick={() => {
                          setLang(opt.code);
                          setLangMenuOpen(false);
                        }}
                        className={`w-full px-3.5 py-2.5 text-left text-sm flex items-center justify-between transition-colors cursor-pointer ${
                          selected
                            ? 'bg-[#1B3B2B]/8 text-[#1B3B2B] font-bold'
                            : 'text-[#334155] hover:bg-[#FAF8F5]'
                        }`}
                      >
                        <span>{opt.nativeName}</span>
                        {selected && <Check className="w-4 h-4 text-[#1B3B2B]" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Search Toggle */}
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-lg text-[#1E293B] hover:bg-[#EFEAE0] active:scale-95 transition-all cursor-pointer"
              aria-label="Toggle product search"
              aria-expanded={searchOpen}
            >
              {searchOpen ? <X className="w-5 h-5" /> : <Search className="w-5 h-5" />}
            </button>

            {/* Desktop WhatsApp */}
            <button
              type="button"
              onClick={onOpenWhatsApp}
              className="hidden md:inline-flex min-w-[40px] min-h-[40px] items-center justify-center rounded-lg text-[#1B3B2B] hover:bg-[#EFEAE0] active:scale-95 transition-all cursor-pointer"
              aria-label={t.concierge.fabLabel}
              title={t.concierge.fabLabel}
            >
              <MessageCircle className="w-5 h-5" />
            </button>

            {/* Cart Icon + Badge (Fly-To-Cart Target) */}
            <motion.button
              type="button"
              data-cart-target="header"
              onClick={onOpenCart}
              animate={cartBump ? { scale: [1, 1.24, 0.94, 1] } : { scale: 1 }}
              transition={{ duration: 0.42, ease: 'easeOut' }}
              className={`relative min-w-[44px] min-h-[42px] inline-flex items-center justify-center rounded-xl transition-colors cursor-pointer ${
                cartCount > 0
                  ? 'bg-[#1B3B2B] text-[#FAF8F5] shadow-xs'
                  : 'text-[#1E293B] hover:bg-[#EFEAE0]'
              }`}
              aria-label={`${t.nav.bag} (${cartCount})`}
            >
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[19px] h-[19px] px-1 rounded-full bg-[#B91C1C] border-2 border-[#FAF8F5] text-white text-[10px] font-bold tabular-nums flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </motion.button>

            {/* Desktop Login/Profile */}
            <button
              type="button"
              onClick={onOpenLogin}
              className="hidden md:inline-flex items-center gap-1.5 ml-0.5 px-3.5 py-2 rounded-full bg-[#1B3B2B] text-[#FAF8F5] text-xs font-semibold hover:bg-[#142D20] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer"
            >
              <User className="w-3.5 h-3.5" />
              <span>{userEmail ? userEmail.split('@')[0] : t.nav.login}</span>
            </button>
          </div>
        </div>

        {/* Expandable Search Bar */}
        {searchOpen && (
          <div className="border-t border-[#E6DFD3] bg-white">
            <div className="max-w-3xl mx-auto px-4 py-3 flex items-center gap-3">
              <Search className="w-4 h-4 text-[#64748B] shrink-0" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => {
                  onSearchChange(e.target.value);
                  if (activeSection !== 'shop') onNavigate('shop');
                }}
                placeholder={t.home.voiceSearchPlaceholder}
                className="w-full text-base text-[#1E293B] placeholder:text-[#94A3B8] bg-transparent focus:outline-none"
                autoFocus
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  className="text-xs font-semibold text-[#64748B] hover:text-[#1E293B] whitespace-nowrap cursor-pointer"
                >
                  {t.nav.clear}
                </button>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Fixed 5-Tab Mobile Bottom Thumb Navigation */}
      <nav
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-[#DFD7C8] shadow-[0_-4px_20px_rgba(27,59,43,0.1)] pb-safe"
        aria-label="Mobile quick navigation"
      >
        <div className="grid grid-cols-5 h-[66px] px-1 gap-0.5 items-center">
          {mobileTabs.map((tab) => {
            const Icon = tab.icon;
            const isBag = tab.id === 'bag';
            const isHelp = tab.id === 'help';
            return (
              <motion.button
                key={tab.id}
                type="button"
                data-cart-target={isBag ? 'mobile-bottom' : undefined}
                whileTap={{ scale: 0.92 }}
                animate={
                  isBag && cartBump
                    ? { scale: [1, 1.18, 0.95, 1] }
                    : { scale: 1 }
                }
                transition={{ duration: 0.3 }}
                onClick={tab.onClick}
                aria-current={tab.isActive ? 'page' : undefined}
                aria-label={isBag ? `${t.nav.bag} (${cartCount})` : tab.label}
                className={`relative h-[54px] w-full rounded-xl flex flex-col items-center justify-center gap-0.5 touch-manipulation select-none cursor-pointer transition-colors duration-150 [-webkit-tap-highlight-color:transparent] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B3B2B] ${
                  tab.isActive
                    ? 'text-[#1B3B2B]'
                    : isHelp
                      ? 'text-[#1B3B2B] bg-[#E5B769]/15'
                      : 'text-[#475569] active:bg-[#F3EFE8]'
                }`}
              >
                {tab.isActive && (
                  <motion.span
                    layoutId="mobileBottomActivePill"
                    transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                    className="absolute inset-0 rounded-xl bg-[#1B3B2B]/[0.1] border border-[#1B3B2B]/15"
                    aria-hidden="true"
                  />
                )}

                {tab.isActive && (
                  <motion.span
                    layoutId="mobileBottomTopIndicator"
                    transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                    className="absolute -top-[5px] left-1/2 -translate-x-1/2 w-7 h-[3px] rounded-full bg-[#1B3B2B]"
                    aria-hidden="true"
                  />
                )}

                <div className="relative z-10 flex items-center justify-center">
                  <Icon
                    className={`w-[20px] h-[20px] transition-transform duration-150 ${
                      tab.isActive ? 'scale-105 stroke-[2.3]' : 'stroke-[1.9]'
                    }`}
                  />
                  {isBag && cartCount > 0 && (
                    <span className="absolute -top-1.5 -right-2.5 min-w-[17px] h-[17px] px-1 rounded-full bg-[#B91C1C] text-white text-[9px] font-bold tabular-nums flex items-center justify-center shadow-xs">
                      {cartCount}
                    </span>
                  )}
                </div>

                <span
                  className={`relative z-10 text-[10px] leading-tight tracking-tight truncate max-w-full px-0.5 tabular-nums ${
                    tab.isActive || isHelp ? 'font-bold text-[#1B3B2B]' : 'font-medium text-[#475569]'
                  }`}
                >
                  {tab.label}
                </span>
              </motion.button>
            );
          })}
        </div>
      </nav>
    </>
  );
};
