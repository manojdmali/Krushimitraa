import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  User,
  X,
} from 'lucide-react';
import { CategoryFilter, NavSection, Product } from '../types';
import { HeritagePromiseStrip } from './HeritageSections';
import { KrushimitraaLogo } from './KrushimitraaLogo';
import { useLanguage } from '../i18n/LanguageContext';

interface WhatsAppConciergeProps {
  isOpen: boolean;
  contextProduct: Product | null;
  onToggle: () => void;
  onClose: () => void;
}

const WHATSAPP_NUMBER = '919823045612';

export const WhatsAppConcierge: React.FC<WhatsAppConciergeProps> = ({
  isOpen,
  contextProduct,
  onToggle,
  onClose,
}) => {
  const { lang, t, getProductCopy } = useLanguage();
  const [selectedPrompt, setSelectedPrompt] = useState<string>(t.concierge.defaultPrompt);

  useEffect(() => {
    if (contextProduct) {
      const loc = getProductCopy(contextProduct);
      setSelectedPrompt(
        `${t.concierge.title}: ${loc.name} (${t.modal.batch} ${contextProduct.labReport.batchCode})`
      );
    } else {
      setSelectedPrompt(t.concierge.defaultPrompt);
    }
  }, [contextProduct, lang, t, getProductCopy]);

  const quickPrompts = contextProduct
    ? [
        `${getProductCopy(contextProduct).name} — ${t.modal.certificate}`,
        ...t.concierge.quickPrompts.slice(1),
      ]
    : t.concierge.quickPrompts;

  const encodedMessage = encodeURIComponent(selectedPrompt);
  const waHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;

  return (
    <div className="fixed bottom-[78px] md:bottom-6 right-4 md:right-6 z-40 flex flex-col items-end">
      {isOpen && (
        <div className="mb-3 w-[320px] sm:w-[348px] bg-white rounded-2xl border border-[#E6DFD3] shadow-2xl overflow-hidden">
          <div className="bg-[#1B3B2B] text-[#FAF8F5] px-4 py-3.5 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <KrushimitraaLogo size={34} variant="inverted" />
              <div>
                <p className="text-sm font-semibold leading-tight">{t.concierge.title}</p>
                <p className="text-[11px] text-[#FAF8F5]/75">{t.concierge.subtitle}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg text-[#FAF8F5]/80 hover:bg-white/10 cursor-pointer"
              aria-label="Close WhatsApp concierge"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-4 bg-[#FAF8F5] space-y-3">
            <p className="text-xs text-[#475569] leading-relaxed">{t.concierge.intro}</p>

            <div className="space-y-1.5">
              {quickPrompts.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => setSelectedPrompt(q)}
                  className={`w-full text-left px-3 py-2 rounded-lg text-xs border transition-colors cursor-pointer ${
                    selectedPrompt.includes(q)
                      ? 'bg-[#1B3B2B] text-[#FAF8F5] border-[#1B3B2B]'
                      : 'bg-white text-[#1E293B] border-[#E6DFD3] hover:bg-[#EFEAE0]'
                  }`}
                >
                  {q}
                </button>
              ))}
            </div>

            <textarea
              rows={2}
              value={selectedPrompt}
              onChange={(e) => setSelectedPrompt(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-white border border-[#D6CEC0] text-xs text-[#1E293B] focus:outline-none focus:border-[#1B3B2B]"
              aria-label="WhatsApp message"
            />

            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[44px] rounded-xl bg-[#1B3B2B] hover:bg-[#142D20] text-[#FAF8F5] text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{t.concierge.continueWhatsapp}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={onToggle}
        className="h-12 sm:h-13 px-4 rounded-full bg-[#1B3B2B] hover:bg-[#142D20] text-[#FAF8F5] shadow-lg border border-[#FAF8F5]/15 inline-flex items-center gap-2 text-xs font-semibold transition-transform active:scale-95 cursor-pointer"
        aria-label={t.concierge.fabLabel}
      >
        <MessageCircle className="w-5 h-5 text-[#E5B769]" />
        <span className="hidden sm:inline">{t.concierge.fabLabel}</span>
      </button>
    </div>
  );
};

interface LoginModalProps {
  isOpen: boolean;
  userEmail: string | null;
  wishlistCount: number;
  onClose: () => void;
  onSignIn: (email: string) => void;
  onSignOut: () => void;
}

export const LoginModal: React.FC<LoginModalProps> = ({
  isOpen,
  userEmail,
  wishlistCount,
  onClose,
  onSignIn,
  onSignOut,
}) => {
  const { t } = useLanguage();
  const [email, setEmail] = useState(userEmail ?? '');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    onSignIn(email.trim());
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-label={t.login.signInTitle}
    >
      <div className="absolute inset-0" onClick={onClose} />
      <div className="relative w-full max-w-sm bg-white rounded-2xl border border-[#E6DFD3] p-6 shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3.5 right-3.5 p-2 rounded-lg text-[#64748B] hover:bg-[#F3EFE8] cursor-pointer"
          aria-label="Close sign in dialog"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="mb-4">
          <KrushimitraaLogo size={44} />
        </div>

        {userEmail ? (
          <div className="space-y-4">
            <div>
              <h2 className="font-serif text-xl font-semibold text-[#1E293B]">
                {t.login.memberTitle}
              </h2>
              <p className="text-xs text-[#64748B] mt-1">{userEmail}</p>
            </div>
            <div className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#E6DFD3] text-xs space-y-1.5">
              <div className="flex justify-between">
                <span className="text-[#64748B]">{t.login.savedWishlist}</span>
                <span className="font-semibold text-[#1E293B] tabular-nums">{wishlistCount}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#64748B]">{t.login.memberPerk}</span>
                <span className="font-semibold text-[#1B3B2B] inline-flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {t.login.earlyAccess}
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                onSignOut();
                onClose();
              }}
              className="w-full min-h-[44px] rounded-xl border border-[#D6CEC0] text-[#334155] text-sm font-semibold hover:bg-[#FAF8F5] cursor-pointer"
            >
              {t.login.signOut}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <h2 className="font-serif text-xl font-semibold text-[#1E293B]">
                {t.login.signInTitle}
              </h2>
              <p className="text-xs text-[#64748B] mt-1">{t.login.signInDesc}</p>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#334155] mb-1">
                {t.login.emailLabel}
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full min-h-[44px] px-3.5 rounded-lg bg-[#FAF8F5] border border-[#D6CEC0] text-sm focus:outline-none focus:border-[#1B3B2B]"
                autoFocus
              />
            </div>
            <button
              type="submit"
              className="w-full min-h-[46px] rounded-xl bg-[#1B3B2B] hover:bg-[#142D20] text-[#FAF8F5] text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <User className="w-4 h-4" />
              <span>{t.login.continueBtn}</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

interface FooterProps {
  onSelectCategory: (cat: CategoryFilter) => void;
  onNavigate: (section: NavSection) => void;
  onOpenWhatsApp: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onSelectCategory,
  onNavigate,
  onOpenWhatsApp,
}) => {
  const { t, getCategoryLabel } = useLanguage();

  const footerCategories: CategoryFilter[] = [
    'Desi Organic Seeds',
    'Organic Fertilizers',
    'Bio-Pesticides',
    'Wild Forest Honey',
    'Whole Spices',
    'Stone Ground',
    'Traditional Oils',
  ];

  return (
    <footer className="relative bg-[#132E1F] text-[#FAF8F5] mt-8 sm:mt-12 pb-[68px] md:pb-0 border-t-2 border-[#D4A44D]/65">
      {/* Subtle Top Traditional Brass Kangura Trim */}
      <svg
        aria-hidden="true"
        className="pointer-events-none block w-full h-2 text-[#E5B769]/40"
        preserveAspectRatio="none"
        viewBox="0 0 400 8"
        fill="currentColor"
      >
        <pattern id="footer-kangura" width="20" height="8" patternUnits="userSpaceOnUse">
          <path d="M0 0 H20 V1.5 L10 7.5 L0 1.5 Z" fillOpacity="0.4" />
        </pattern>
        <rect width="400" height="8" fill="url(#footer-kangura)" />
      </svg>

      {/* Certification Strip (Desktop & Tablet Only to Keep Mobile Footer Compact) */}
      <div className="hidden md:block border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <HeritagePromiseStrip />
        </div>
      </div>

      {/* Compact Mobile + Rich Desktop Footer Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-10 grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-8">
        {/* Brand Row (Compact on Mobile, Full Blurb on sm+) */}
        <div className="md:col-span-4 space-y-2.5">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <KrushimitraaLogo size={36} variant="inverted" />
              <div>
                <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#FAF8F5] leading-none">
                  {t.brand.name}
                </h3>
                <p className="text-[11px] font-mono text-[#E5B769] mt-0.5">{t.brand.domain}</p>
              </div>
            </div>
            <span className="md:hidden inline-flex items-center gap-1 text-[10px] font-mono text-[#E5B769]">
              <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
              <span>FSSAI Verified</span>
            </span>
          </div>

          <p className="hidden sm:block text-xs sm:text-sm text-[#FAF8F5]/75 leading-relaxed">
            {t.footer.blurb}
          </p>
          <div className="hidden md:inline-flex items-center gap-2 text-xs font-mono text-[#E5B769] pt-1">
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span>FSSAI Lic. No. 11524036000482</span>
          </div>
        </div>

        {/* Desktop Categories Column */}
        <div className="hidden md:block md:col-span-2">
          <h4 className="font-serif text-base font-semibold text-[#E5B769] mb-3">
            {t.footer.collections}
          </h4>
          <ul className="space-y-1.5 text-xs text-[#FAF8F5]/75">
            {footerCategories.map((cat) => (
              <li key={cat}>
                <button
                  type="button"
                  onClick={() => {
                    onSelectCategory(cat);
                    onNavigate('shop');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-[#E5B769] transition-colors cursor-pointer text-left"
                >
                  {getCategoryLabel(cat)}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Compact 2-Column Mobile Links & Desktop Heritage + Help */}
        <div className="grid grid-cols-2 gap-4 pt-3 border-t border-white/10 md:border-t-0 md:pt-0 md:contents">
          {/* Heritage / Quick Links */}
          <div className="md:col-span-3">
            <h4 className="font-serif text-sm sm:text-base font-semibold text-[#E5B769] mb-2.5 md:mb-3">
              {t.footer.heritage}
            </h4>
            <ul className="space-y-1.5 md:space-y-2 text-xs text-[#FAF8F5]/80">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('shop')}
                  className="hover:text-[#E5B769] transition-colors cursor-pointer text-left"
                >
                  {t.nav.shop}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('story')}
                  className="hover:text-[#E5B769] transition-colors cursor-pointer text-left"
                >
                  {t.footer.farmerCovenant}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('purity')}
                  className="hover:text-[#E5B769] transition-colors cursor-pointer text-left"
                >
                  {t.footer.labReports}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('profile')}
                  className="hover:text-[#E5B769] transition-colors cursor-pointer text-left"
                >
                  {t.profile.title}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('privacy')}
                  className="hover:text-[#E5B769] transition-colors cursor-pointer text-left"
                >
                  {t.footer.privacyPolicy}
                </button>
              </li>
            </ul>
          </div>

          {/* Help & Contact */}
          <div className="md:col-span-3">
            <h4 className="font-serif text-sm sm:text-base font-semibold text-[#E5B769] mb-2.5 md:mb-3">
              {t.footer.concierge}
            </h4>
            <ul className="space-y-2 text-xs text-[#FAF8F5]/80">
              <li className="flex items-start gap-2">
                <Phone className="w-3.5 h-3.5 text-[#E5B769] mt-0.5 shrink-0" />
                <span className="font-mono">+91 98230 45612</span>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="w-3.5 h-3.5 text-[#E5B769] mt-0.5 shrink-0" />
                <span className="truncate">care@krushimitraa.com</span>
              </li>
              <li className="hidden md:flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#E5B769] mt-0.5 shrink-0" />
                <span>{t.contact.hubAddress}</span>
              </li>
              <li className="pt-0.5">
                <button
                  type="button"
                  onClick={onOpenWhatsApp}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E5B769] hover:underline cursor-pointer"
                >
                  <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{t.footer.whatsappQuickChat}</span>
                </button>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col sm:flex-row items-center justify-between gap-1 text-[11px] text-[#FAF8F5]/65 text-center sm:text-left">
          <span>{t.footer.copyright}</span>
          <span className="hidden sm:inline">{t.footer.bottomLine}</span>
        </div>
      </div>
    </footer>
  );
};
