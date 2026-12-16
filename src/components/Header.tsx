import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  Check,
  ChevronDown,
  Globe,
  Home,
  Menu,
  MessageCircle,
  Search,
  ShoppingBag,
  Store,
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
  cartSubtotal: number;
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
  cartSubtotal,
  cartOpen,
  onOpenCart,
  onOpenWhatsApp,
  onOpenLogin,
  userEmail,
}) => {
  const { lang, setLang, t } = useLanguage();
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const langMenuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (langMenuRef.current && !langMenuRef.current.contains(e.target as Node)) {
        setLangMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const currentLangOption = LANGUAGES.find((l) => l.code === lang) ?? LANGUAGES[0];

  const navItems: Array<{ id: NavSection; label: string }> = [
    { id: 'home', label: t.nav.home },
    { id: 'shop', label: t.nav.shop },
    { id: 'story', label: t.nav.story },
    { id: 'profile', label: t.nav.profile },
    { id: 'contact', label: t.nav.contact },
  ];

  const handleNavClick = (section: NavSection) => {
    onNavigate(section);
    setMobileMenuOpen(false);
  };

  const mobileTabs: Array<{
    id: 'home' | 'shop' | 'profile' | 'bag';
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
      label: t.nav.shop,
      icon: Store,
      isActive: !cartOpen && activeSection === 'shop',
      onClick: () => handleNavClick('shop'),
    },
    {
      id: 'profile',
      label: t.nav.profile,
      icon: User,
      isActive: !cartOpen && (activeSection === 'profile' || activeSection === 'privacy'),
      onClick: () => handleNavClick('profile'),
    },
    {
      id: 'bag',
      label: cartCount > 0 ? `₹${cartSubtotal}` : t.nav.bag,
      icon: ShoppingBag,
      isActive: cartOpen,
      onClick: () => {
        setMobileMenuOpen(false);
        onOpenCart();
      },
    },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#FAF8F5]/95 border-b border-[#E6DFD3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 md:h-16 flex items-center justify-between gap-3 lg:gap-6">
          {/* Zone 1: Single-line Krushimitraa Brand Emblem + Wordmark */}
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B3B2B] rounded-lg"
          >
            <KrushimitraaLogo size={34} />
            <span className="font-serif text-lg sm:text-2xl font-semibold tracking-tight text-[#1B3B2B]">
              {t.brand.name}
            </span>
          </button>

          {/* Zone 2: Centered single-line navigation links with gliding underline */}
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

          {/* Zone 3: Action controls + Compact Language Switcher (EN / हि / म) */}
          <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
            {/* Language Dropdown Switcher */}
            <div className="relative" ref={langMenuRef}>
              <button
                type="button"
                onClick={() => setLangMenuOpen((prev) => !prev)}
                className="min-h-[38px] px-2.5 rounded-lg border border-[#E2D9C8] bg-white hover:bg-[#EFEAE0] text-[#1B3B2B] text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                aria-label={t.nav.language}
                aria-expanded={langMenuOpen}
                aria-haspopup="listbox"
              >
                <Globe className="w-3.5 h-3.5 text-[#C88A2E]" />
                <span>{currentLangOption.shortLabel}</span>
                <ChevronDown className="w-3 h-3 text-[#64748B]" />
              </button>

              {langMenuOpen && (
                <div
                  role="listbox"
                  aria-label={t.nav.language}
                  className="absolute right-0 mt-1.5 w-40 bg-white rounded-xl border border-[#E6DFD3] shadow-lg py-1.5 z-50"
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
                        className={`w-full px-3 py-2 text-left text-xs flex items-center justify-between transition-colors cursor-pointer ${
                          selected
                            ? 'bg-[#1B3B2B]/8 text-[#1B3B2B] font-semibold'
                            : 'text-[#334155] hover:bg-[#FAF8F5]'
                        }`}
                      >
                        <span>
                          {opt.nativeName}{' '}
                          <span className="text-[10px] text-[#64748B]">({opt.shortLabel})</span>
                        </span>
                        {selected && <Check className="w-3.5 h-3.5 text-[#1B3B2B]" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              className="min-w-[38px] min-h-[38px] inline-flex items-center justify-center rounded-lg text-[#1E293B] hover:bg-[#EFEAE0] active:scale-95 transition-all cursor-pointer"
              aria-label="Toggle product search"
              aria-expanded={searchOpen}
            >
              {searchOpen ? <X className="w-5 h-5" /> : <Search className="w-5 h-5" />}
            </button>

            <button
              type="button"
              onClick={onOpenWhatsApp}
              className="hidden sm:inline-flex min-w-[38px] min-h-[38px] items-center justify-center rounded-lg text-[#1B3B2B] hover:bg-[#EFEAE0] active:scale-95 transition-all cursor-pointer"
              aria-label={t.concierge.fabLabel}
              title={t.concierge.fabLabel}
            >
              <MessageCircle className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              className="relative min-w-[38px] min-h-[38px] inline-flex items-center justify-center rounded-lg text-[#1E293B] hover:bg-[#EFEAE0] active:scale-95 transition-all cursor-pointer"
              aria-label={`${t.nav.bag} (${cartCount})`}
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute top-0.5 right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#1B3B2B] text-[#FAF8F5] text-[10px] font-semibold tabular-nums flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenLogin}
              className="hidden md:inline-flex items-center gap-1.5 ml-0.5 px-3.5 py-2 rounded-full bg-[#1B3B2B] text-[#FAF8F5] text-xs font-semibold hover:bg-[#142D20] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer"
            >
              <User className="w-3.5 h-3.5" />
              <span>{userEmail ? userEmail.split('@')[0] : t.nav.login}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden min-w-[38px] min-h-[38px] inline-flex items-center justify-center rounded-lg text-[#1E293B] hover:bg-[#EFEAE0] active:scale-95 transition-all cursor-pointer"
              aria-label="Open menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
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
                placeholder={t.nav.searchPlaceholder}
                className="w-full text-sm text-[#1E293B] placeholder:text-[#94A3B8] bg-transparent focus:outline-none"
                autoFocus
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  className="text-xs font-medium text-[#64748B] hover:text-[#1E293B] whitespace-nowrap cursor-pointer"
                >
                  {t.nav.clear}
                </button>
              )}
            </div>
          </div>
        )}

        {/* Mobile Drawer Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-[#E6DFD3] bg-[#FAF8F5] px-4 py-4 space-y-2 shadow-lg">
            {/* 3-Language Quick Toggle Bar inside Mobile Menu */}
            <div className="pb-2.5 mb-1 border-b border-[#E6DFD3]">
              <span className="block text-[11px] font-semibold text-[#64748B] uppercase tracking-wider mb-2">
                {t.nav.language}
              </span>
              <div className="grid grid-cols-3 gap-2">
                {LANGUAGES.map((opt) => {
                  const selected = opt.code === lang;
                  return (
                    <button
                      key={opt.code}
                      type="button"
                      onClick={() => setLang(opt.code)}
                      className={`min-h-[40px] rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[#1B3B2B] text-[#FAF8F5]'
                          : 'bg-white border border-[#E2D9C8] text-[#1E293B] hover:bg-[#EFEAE0]'
                      }`}
                    >
                      {opt.nativeName}
                    </button>
                  );
                })}
              </div>
            </div>

            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`w-full text-left px-3.5 py-3 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                  activeSection === item.id
                    ? 'bg-[#1B3B2B] text-[#FAF8F5] font-semibold'
                    : 'text-[#1E293B] hover:bg-[#EFEAE0]'
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="pt-2 border-t border-[#E6DFD3] flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenLogin();
                }}
                className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#1B3B2B] text-[#FAF8F5] text-sm font-semibold cursor-pointer"
              >
                <User className="w-4 h-4" />
                <span>{userEmail ? userEmail.split('@')[0] : t.nav.login}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenWhatsApp();
                }}
                className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl border border-[#1B3B2B] text-[#1B3B2B] text-sm font-semibold cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{t.nav.concierge}</span>
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Enhanced Mobile Fixed Bottom Thumb Navigation — Tactile, High-Contrast Active Pill & Full Hitbox */}
      <nav
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-[#DFD7C8] shadow-[0_-4px_20px_rgba(27,59,43,0.08)] pb-safe"
        aria-label="Mobile quick navigation"
      >
        <div className="grid grid-cols-4 h-[62px] px-1.5 gap-1 items-center">
          {mobileTabs.map((tab) => {
            const Icon = tab.icon;
            const isBag = tab.id === 'bag';
            return (
              <motion.button
                key={tab.id}
                type="button"
                whileTap={{ scale: 0.92 }}
                transition={{ duration: 0.12 }}
                onClick={tab.onClick}
                aria-current={tab.isActive ? 'page' : undefined}
                aria-label={isBag ? `${t.nav.bag} (${cartCount})` : tab.label}
                className={`relative h-[52px] w-full rounded-xl flex flex-col items-center justify-center gap-0.5 touch-manipulation select-none cursor-pointer transition-colors duration-150 [-webkit-tap-highlight-color:transparent] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B3B2B] ${
                  tab.isActive ? 'text-[#1B3B2B]' : 'text-[#64748B] active:bg-[#F3EFE8]'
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
                    className="absolute -top-[5px] left-1/2 -translate-x-1/2 w-8 h-[3px] rounded-full bg-[#1B3B2B]"
                    aria-hidden="true"
                  />
                )}

                <div className="relative z-10 flex items-center justify-center">
                  <Icon
                    className={`w-[21px] h-[21px] transition-transform duration-150 ${
                      tab.isActive ? 'scale-105 stroke-[2.3]' : 'stroke-[1.8]'
                    }`}
                  />
                  {isBag && cartCount > 0 && (
                    <span className="absolute -top-1.5 -right-2.5 min-w-[17px] h-[17px] px-1 rounded-full bg-[#B91C1C] text-white text-[9px] font-bold tabular-nums flex items-center justify-center shadow-xs">
                      {cartCount}
                    </span>
                  )}
                </div>

                <span
                  className={`relative z-10 text-[11px] leading-none tracking-tight tabular-nums ${
                    tab.isActive ? 'font-bold text-[#1B3B2B]' : 'font-medium text-[#475569]'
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
